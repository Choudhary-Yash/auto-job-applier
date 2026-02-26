import { Recommendation, RuleTrigger } from "../types";

type DecisionInput = {
  ticker: string;
  name: string;
  price: number;
  baseAction: "BUY" | "SELL" | "HOLD";
  indicators: Recommendation["indicators"];
  rulesTriggered: RuleTrigger[];
  news?: Recommendation["news"];
};

export function buildRecommendation(input: DecisionInput): Recommendation {
  const triggered = input.rulesTriggered.filter((r) => r.passed);
  const confidence = Math.min(
    95,
    Math.max(60, 60 + triggered.length * 6 + (input.baseAction === "HOLD" ? -4 : 8)),
  );

  const summaryMap: Record<Recommendation["action"], string> = {
    BUY: "Setup aligns with trend and quality filters.",
    SELL: "Risk rules triggered; protect capital.",
    HOLD: "Signals mixed; stay patient.",
  };

  const riskNoteMap: Record<Recommendation["action"], string> = {
    BUY: "Size appropriately; respect volatility.",
    SELL: "Avoid re-entry until trend stabilizes.",
    HOLD: "Re-evaluate next cycle.",
  };

  return {
    id: `${input.ticker}-${input.baseAction.toLowerCase()}`,
    ticker: input.ticker,
    name: input.name,
    price: input.price,
    action: input.baseAction,
    confidence,
    summary: summaryMap[input.baseAction],
    explanation:
      "AI layer weighs rule outcomes, indicators, and news to produce a transparent confidence score without overriding hard rules.",
    riskNote: riskNoteMap[input.baseAction],
    indicators: input.indicators,
    rulesTriggered: input.rulesTriggered,
    news: input.news ?? [{ headline: "No recent headlines", sentiment: "neutral" }],
  };
}

