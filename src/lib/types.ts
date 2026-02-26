export type Ticker = string;

export type IndicatorSet = {
  rsi14: number;
  dma20: number;
  dma50: number;
  dma200: number;
  volumeTrend: number;
  volatility: number;
};

export type Holding = {
  ticker: Ticker;
  name: string;
  quantity: number;
  avgBuyPrice: number;
  currentPrice: number;
  allocationPct: number;
  sector: string;
  isIndexEtf?: boolean;
  sparkline: { date: string; close: number }[];
};

export type PortfolioSnapshot = {
  totalValue: number;
  dailyPnL: number;
  holdings: Holding[];
  allocation: { sector: string; value: number; pct: number }[];
};

export type RuleId =
  | "stopLoss"
  | "profitBooking"
  | "concentration"
  | "technicalBreakdown"
  | "earningsRisk"
  | "trendConfirmation"
  | "healthyPullback"
  | "portfolioBalance"
  | "qualityFilter"
  | "riskControl";

export type RuleTrigger = {
  id: RuleId;
  label: string;
  passed: boolean;
  note?: string;
};

export type RecommendationAction = "BUY" | "SELL" | "HOLD";

export type Recommendation = {
  id: string;
  ticker: Ticker;
  name: string;
  price: number;
  action: RecommendationAction;
  confidence: number;
  summary: string;
  explanation: string;
  riskNote: string;
  indicators: IndicatorSet;
  rulesTriggered: RuleTrigger[];
  news: { headline: string; sentiment: "positive" | "neutral" | "negative" }[];
};

export type RecommendationCycle = {
  id: string;
  timestamp: string;
  phase: "open" | "mid";
  recommendations: Recommendation[];
};

export type HistoryEntry = {
  recommendationId: string;
  ticker: Ticker;
  action: RecommendationAction;
  timestamp: string;
  takenStatus: "taken" | "not_taken";
  realizedRoi?: number;
  holdingPeriodDays?: number;
  benchmarkDiff?: number;
  missedOpportunity?: {
    maxUpsidePct: number;
    priceChange7d: number;
    priceChange30d: number;
    priceChange90d: number;
  };
};

export type RuleConfig = {
  stopLossPct: number;
  profitBookingPct: number;
  concentrationPct: number;
  earningsWindowDays: number;
  minConfidence: number;
};

