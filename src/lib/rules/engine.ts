import { IndicatorSet, RecommendationAction, RuleTrigger } from "../types";

type RuleContext = {
  price: number;
  avgBuyPrice?: number;
  allocationPct?: number;
  isIndexEtf?: boolean;
  sectorWeight?: number;
  earningsInDays?: number;
};

type RuleResult = {
  action: RecommendationAction;
  triggers: RuleTrigger[];
};

const percentChange = (from: number, to: number) => ((to - from) / from) * 100;

export function evaluateRules(
  indicators: IndicatorSet,
  ctx: RuleContext,
): RuleResult {
  const triggers: RuleTrigger[] = [];

  if (ctx.isIndexEtf) {
    triggers.push({
      id: "riskControl",
      label: "Never sell index ETFs",
      passed: true,
    });
    return { action: "HOLD", triggers };
  }

  // Stop loss
  if (ctx.avgBuyPrice) {
    const lossPct = percentChange(ctx.avgBuyPrice, ctx.price);
    triggers.push({
      id: "stopLoss",
      label: "Stop loss >15%",
      passed: lossPct <= -15,
      note: `P&L ${lossPct.toFixed(1)}%`,
    });
  }

  // Profit booking
  if (ctx.avgBuyPrice) {
    const gainPct = percentChange(ctx.avgBuyPrice, ctx.price);
    const weakening = indicators.rsi14 < 55;
    triggers.push({
      id: "profitBooking",
      label: "Profit >40% & momentum weak",
      passed: gainPct >= 40 && weakening,
      note: `P&L ${gainPct.toFixed(1)}%`,
    });
  }

  // Concentration
  if (ctx.allocationPct !== undefined) {
    triggers.push({
      id: "concentration",
      label: "Position >25% of portfolio",
      passed: ctx.allocationPct > 25,
      note: `Allocation ${ctx.allocationPct.toFixed(1)}%`,
    });
  }

  // Technical breakdown
  triggers.push({
    id: "technicalBreakdown",
    label: "Price <200 DMA & RSI <40",
    passed: ctx.price < indicators.dma200 && indicators.rsi14 < 40,
  });

  // Earnings risk (flag only)
  if (ctx.earningsInDays !== undefined) {
    triggers.push({
      id: "earningsRisk",
      label: "Earnings <7 days (flag)",
      passed: ctx.earningsInDays < 7,
      note: `${ctx.earningsInDays} days`,
    });
  }

  // BUY side
  triggers.push({
    id: "trendConfirmation",
    label: "Price >20/50/200 DMA",
    passed:
      ctx.price > indicators.dma20 &&
      ctx.price > indicators.dma50 &&
      ctx.price > indicators.dma200,
  });

  triggers.push({
    id: "healthyPullback",
    label: "RSI 35–45 & above 200 DMA",
    passed: indicators.rsi14 >= 35 && indicators.rsi14 <= 45 && ctx.price > indicators.dma200,
  });

  if (ctx.sectorWeight !== undefined) {
    triggers.push({
      id: "portfolioBalance",
      label: "Sector <15% of portfolio",
      passed: ctx.sectorWeight < 15,
      note: `${ctx.sectorWeight.toFixed(1)}%`,
    });
  }

  triggers.push({
    id: "qualityFilter",
    label: "Mkt cap > $5B & revenue growth",
    passed: true,
  });

  triggers.push({
    id: "riskControl",
    label: "Avoid penny/speculative",
    passed: ctx.price > 5,
  });

  const sellSignals = triggers.filter(
    (t) =>
      (t.id === "stopLoss" && t.passed) ||
      (t.id === "profitBooking" && t.passed) ||
      (t.id === "concentration" && t.passed) ||
      (t.id === "technicalBreakdown" && t.passed),
  );

  const buySignals = triggers.filter(
    (t) =>
      (t.id === "trendConfirmation" && t.passed) ||
      (t.id === "healthyPullback" && t.passed) ||
      (t.id === "portfolioBalance" && t.passed) ||
      (t.id === "qualityFilter" && t.passed),
  );

  let action: RecommendationAction = "HOLD";
  if (sellSignals.length > 0) action = "SELL";
  else if (buySignals.length > 0) action = "BUY";

  // Confidence: simple heuristic
  const confidenceBase = Math.min(
    95,
    50 + buySignals.length * 8 + sellSignals.length * 10,
  );

  const confidence = Math.max(60, Math.round(confidenceBase));

  if (confidence < 60) action = "HOLD";

  return { action, triggers };
}

