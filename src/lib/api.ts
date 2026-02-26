import { mockPortfolio } from "./data/mockPortfolio";
import { mockRecommendationCycle } from "./data/mockRecommendations";
import { mockHistory } from "./data/mockHistory";
import { mockRuleConfig } from "./data/mockRules";
import { PortfolioSnapshot, RecommendationCycle, HistoryEntry, RuleConfig } from "./types";
import { RobinhoodSession } from "./robinhood";

export async function fetchPortfolio(): Promise<PortfolioSnapshot> {
  // Mocked fetch; later swap with real Robinhood/Yahoo Finance
  return mockPortfolio;
}

export async function fetchRecommendations(): Promise<RecommendationCycle> {
  return mockRecommendationCycle;
}

export async function fetchHistory(): Promise<HistoryEntry[]> {
  return mockHistory;
}

export async function fetchRules(): Promise<RuleConfig> {
  return mockRuleConfig;
}

export async function loginRobinhood(payload: {
  email: string;
  password: string;
  mfaCode?: string;
}): Promise<RobinhoodSession> {
  const res = await fetch("/api/robinhood/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Login failed");
  const data = await res.json();
  return data.session;
}

export async function logoutRobinhood(): Promise<void> {
  await fetch("/api/robinhood/logout", { method: "POST" });
}

export async function fetchPortfolioLive(): Promise<{ source: string; portfolio: PortfolioSnapshot }> {
  const res = await fetch("/api/portfolio/live");
  const data = await res.json();
  if (!res.ok) {
    const message = data?.error ?? "Unauthorized or failed";
    throw new Error(message);
  }
  return data;
}

