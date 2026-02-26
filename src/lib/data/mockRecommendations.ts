import { RecommendationCycle, RuleTrigger } from "../types";

const rules = {
  stopLoss: { id: "stopLoss", label: "Stop loss >15% drawdown" } as const,
  profitBooking: { id: "profitBooking", label: "Profit >40% & momentum weak" } as const,
  concentration: { id: "concentration", label: "Position >25% of portfolio" } as const,
  technicalBreakdown: {
    id: "technicalBreakdown",
    label: "Price <200 DMA & RSI <40",
  } as const,
  earningsRisk: { id: "earningsRisk", label: "Earnings <7 days (flag)" } as const,
  trendConfirmation: {
    id: "trendConfirmation",
    label: "Price >20/50/200 DMA",
  } as const,
  healthyPullback: {
    id: "healthyPullback",
    label: "RSI 35–45 & above 200 DMA",
  } as const,
  portfolioBalance: {
    id: "portfolioBalance",
    label: "Sector <15% of portfolio",
  } as const,
  qualityFilter: { id: "qualityFilter", label: "Mkt cap > $5B & revenue growth" } as const,
  riskControl: { id: "riskControl", label: "Avoid penny/speculative" } as const,
};

const ruleSet = (ids: (keyof typeof rules)[], overrides?: Partial<RuleTrigger>) =>
  ids.map((id) => ({ ...rules[id], passed: true, ...overrides }));

export const mockRecommendationCycle: RecommendationCycle = {
  id: "cycle-open-2025-01-05",
  timestamp: "2025-01-05T09:35:00Z",
  phase: "open",
  recommendations: [
    {
      id: "rec-aapl-buy",
      ticker: "AAPL",
      name: "Apple Inc.",
      price: 192,
      action: "BUY",
      confidence: 82,
      summary: "Uptrend intact; healthy pullback to 20/50 DMA with neutral RSI.",
      explanation:
        "Price is above 20/50/200 DMA with a controlled pullback; revenue and cash flow trends remain strong. No concentrated sector risk.",
      riskNote: "Watch for macro demand softness in hardware cycle.",
      indicators: {
        rsi14: 48,
        dma20: 191,
        dma50: 187,
        dma200: 172,
        volumeTrend: 1.05,
        volatility: 0.22,
      },
      rulesTriggered: ruleSet(["trendConfirmation", "healthyPullback", "qualityFilter"]),
      news: [
        { headline: "Steady iPhone demand in holiday quarter", sentiment: "positive" },
        { headline: "Regulatory noise remains contained", sentiment: "neutral" },
      ],
    },
    {
      id: "rec-tsla-sell",
      ticker: "TSLA",
      name: "Tesla",
      price: 185,
      action: "SELL",
      confidence: 74,
      summary: "Below 200 DMA with weak RSI; risk of breakdown outweighs upside.",
      explanation:
        "Price lost 200 DMA and RSI is sub-40 signaling weakening momentum; position is not oversized but trend risk justifies trimming.",
      riskNote: "Potential squeeze on positive delivery surprise.",
      indicators: {
        rsi14: 38,
        dma20: 188,
        dma50: 195,
        dma200: 205,
        volumeTrend: 1.12,
        volatility: 0.35,
      },
      rulesTriggered: ruleSet(["technicalBreakdown", "riskControl"]),
      news: [
        { headline: "Price cuts continue in EU markets", sentiment: "negative" },
        { headline: "Cybertruck ramp slower than expected", sentiment: "negative" },
      ],
    },
    {
      id: "rec-voo-hold",
      ticker: "VOO",
      name: "Vanguard S&P 500 ETF",
      price: 465,
      action: "HOLD",
      confidence: 68,
      summary: "Index ETF; keep as core allocation.",
      explanation:
        "Hard rule: never sell index ETFs. Trend is stable and allocation is within target range.",
      riskNote: "Broad market volatility could widen; stay hedged via sizing.",
      indicators: {
        rsi14: 55,
        dma20: 462,
        dma50: 455,
        dma200: 430,
        volumeTrend: 1.0,
        volatility: 0.14,
      },
      rulesTriggered: [
        { ...rules.riskControl, passed: true },
        { ...rules.concentration, passed: true, note: "Within 25% cap" },
      ],
      news: [{ headline: "Markets stable ahead of CPI print", sentiment: "neutral" }],
    },
    {
      id: "rec-nvda-buy",
      ticker: "NVDA",
      name: "NVIDIA",
      price: 615,
      action: "BUY",
      confidence: 88,
      summary: "Strong AI momentum; price holding above all key DMAs.",
      explanation:
        "Price >20/50/200 DMA, revenue growth strong, volume trend supportive; sector weight still below 15% target.",
      riskNote: "High expectations into next earnings could add volatility.",
      indicators: {
        rsi14: 62,
        dma20: 605,
        dma50: 590,
        dma200: 540,
        volumeTrend: 1.15,
        volatility: 0.28,
      },
      rulesTriggered: ruleSet(["trendConfirmation", "portfolioBalance", "qualityFilter"]),
      news: [
        { headline: "Cloud GPU demand remains elevated", sentiment: "positive" },
        { headline: "Export controls risk persists", sentiment: "negative" },
      ],
    },
    {
      id: "rec-amzn-hold",
      ticker: "AMZN",
      name: "Amazon",
      price: 171,
      action: "HOLD",
      confidence: 64,
      summary: "Balanced signals; fundamentals solid but momentum cooling.",
      explanation:
        "Price above 200 DMA but RSI near neutral; no strong buy/sell triggers; maintain position size.",
      riskNote: "Macro consumption slowdown could pressure retail segment.",
      indicators: {
        rsi14: 52,
        dma20: 169,
        dma50: 165,
        dma200: 150,
        volumeTrend: 0.97,
        volatility: 0.2,
      },
      rulesTriggered: [
        { ...rules.trendConfirmation, passed: true },
        { ...rules.healthyPullback, passed: false, note: "RSI above pullback band" },
      ],
      news: [
        { headline: "AWS growth re-accelerates modestly", sentiment: "positive" },
        { headline: "Retail margins steady", sentiment: "neutral" },
      ],
    },
  ],
};

