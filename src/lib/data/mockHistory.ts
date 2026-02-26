import { HistoryEntry } from "../types";

export const mockHistory: HistoryEntry[] = [
  {
    recommendationId: "rec-aapl-buy",
    ticker: "AAPL",
    action: "BUY",
    timestamp: "2024-12-15T09:35:00Z",
    takenStatus: "taken",
    realizedRoi: 0.12,
    holdingPeriodDays: 45,
    benchmarkDiff: 0.03,
  },
  {
    recommendationId: "rec-tsla-sell",
    ticker: "TSLA",
    action: "SELL",
    timestamp: "2024-12-20T09:35:00Z",
    takenStatus: "not_taken",
    missedOpportunity: {
      maxUpsidePct: 0.04,
      priceChange7d: -0.03,
      priceChange30d: -0.08,
      priceChange90d: -0.12,
    },
  },
  {
    recommendationId: "rec-voo-hold",
    ticker: "VOO",
    action: "HOLD",
    timestamp: "2024-12-10T09:35:00Z",
    takenStatus: "taken",
    realizedRoi: 0.05,
    holdingPeriodDays: 90,
    benchmarkDiff: 0.0,
  },
];

