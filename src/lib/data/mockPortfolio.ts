import { PortfolioSnapshot } from "../types";

const holdings = [
  {
    ticker: "AAPL",
    name: "Apple Inc.",
    quantity: 50,
    avgBuyPrice: 155,
    currentPrice: 192,
    allocationPct: 18,
    sector: "Tech",
    sparkline: [
      { date: "2024-12-01", close: 186 },
      { date: "2024-12-08", close: 188 },
      { date: "2024-12-15", close: 185 },
      { date: "2024-12-22", close: 191 },
      { date: "2024-12-29", close: 192 },
    ],
  },
  {
    ticker: "MSFT",
    name: "Microsoft",
    quantity: 20,
    avgBuyPrice: 280,
    currentPrice: 405,
    allocationPct: 16,
    sector: "Tech",
    sparkline: [
      { date: "2024-12-01", close: 384 },
      { date: "2024-12-08", close: 390 },
      { date: "2024-12-15", close: 395 },
      { date: "2024-12-22", close: 400 },
      { date: "2024-12-29", close: 405 },
    ],
  },
  {
    ticker: "VOO",
    name: "Vanguard S&P 500 ETF",
    quantity: 30,
    avgBuyPrice: 380,
    currentPrice: 465,
    allocationPct: 25,
    sector: "ETF",
    isIndexEtf: true,
    sparkline: [
      { date: "2024-12-01", close: 450 },
      { date: "2024-12-08", close: 452 },
      { date: "2024-12-15", close: 455 },
      { date: "2024-12-22", close: 460 },
      { date: "2024-12-29", close: 465 },
    ],
  },
  {
    ticker: "AMZN",
    name: "Amazon",
    quantity: 25,
    avgBuyPrice: 115,
    currentPrice: 171,
    allocationPct: 14,
    sector: "Consumer",
    sparkline: [
      { date: "2024-12-01", close: 160 },
      { date: "2024-12-08", close: 162 },
      { date: "2024-12-15", close: 158 },
      { date: "2024-12-22", close: 168 },
      { date: "2024-12-29", close: 171 },
    ],
  },
  {
    ticker: "TSLA",
    name: "Tesla",
    quantity: 12,
    avgBuyPrice: 210,
    currentPrice: 185,
    allocationPct: 9,
    sector: "Auto",
    sparkline: [
      { date: "2024-12-01", close: 198 },
      { date: "2024-12-08", close: 193 },
      { date: "2024-12-15", close: 188 },
      { date: "2024-12-22", close: 186 },
      { date: "2024-12-29", close: 185 },
    ],
  },
  {
    ticker: "NFLX",
    name: "Netflix",
    quantity: 10,
    avgBuyPrice: 320,
    currentPrice: 505,
    allocationPct: 8,
    sector: "Media",
    sparkline: [
      { date: "2024-12-01", close: 470 },
      { date: "2024-12-08", close: 480 },
      { date: "2024-12-15", close: 490 },
      { date: "2024-12-22", close: 500 },
      { date: "2024-12-29", close: 505 },
    ],
  },
  {
    ticker: "NVDA",
    name: "NVIDIA",
    quantity: 8,
    avgBuyPrice: 320,
    currentPrice: 615,
    allocationPct: 10,
    sector: "Semis",
    sparkline: [
      { date: "2024-12-01", close: 560 },
      { date: "2024-12-08", close: 575 },
      { date: "2024-12-15", close: 590 },
      { date: "2024-12-22", close: 605 },
      { date: "2024-12-29", close: 615 },
    ],
  },
];

const totalValue = holdings.reduce(
  (acc, h) => acc + h.quantity * h.currentPrice,
  0,
);

const allocation = [
  { sector: "Tech", value: 34, pct: 34 },
  { sector: "ETF", value: 25, pct: 25 },
  { sector: "Consumer", value: 14, pct: 14 },
  { sector: "Auto", value: 9, pct: 9 },
  { sector: "Media", value: 8, pct: 8 },
  { sector: "Semis", value: 10, pct: 10 },
];

export const mockPortfolio: PortfolioSnapshot = {
  totalValue,
  dailyPnL: 2100,
  holdings,
  allocation,
};

