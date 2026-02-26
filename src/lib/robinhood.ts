import crypto from "crypto";
import { PortfolioSnapshot, Holding } from "./types";

const ROBINHOOD_TOKEN_URL = "https://api.robinhood.com/oauth2/token/";
const ROBINHOOD_POSITIONS_URL = "https://api.robinhood.com/positions/?nonzero=true";
const ROBINHOOD_QUOTES_URL = "https://api.robinhood.com/quotes/?symbols=";
const ROBINHOOD_CLIENT_ID = "c82SH0WZOsabOXGP2sxqcj34FxkvfnWRZBKlBjFS"; // public mobile client id

export type RobinhoodSession = {
  token: string;
  expiresAt: string;
};

export type RobinhoodAuthError = {
  error: string;
  challengeId?: string;
};

type TokenResponse = {
  access_token: string;
  expires_in: number;
  mfa_required?: boolean;
  challenge?: { id: string };
};

export async function authenticateRobinhood(params: {
  email: string;
  password: string;
  mfaCode?: string;
}): Promise<RobinhoodSession> {
  const deviceToken = crypto.randomUUID();

  const body = new URLSearchParams({
    grant_type: "password",
    client_id: ROBINHOOD_CLIENT_ID,
    scope: "internal",
    device_token: deviceToken,
    username: params.email,
    password: params.password,
    mfa_code: params.mfaCode ?? "",
    challenge_type: "email",
  });

  const res = await fetch(ROBINHOOD_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const data = (await res.json()) as TokenResponse & { error?: string };

  if (!res.ok) {
    const err: RobinhoodAuthError = { error: data.error || "Auth failed" };
    if (data.challenge?.id) err.challengeId = data.challenge.id;
    throw err;
  }

  if (data.mfa_required && !params.mfaCode) {
    const err: RobinhoodAuthError = {
      error: "MFA required",
      challengeId: data.challenge?.id,
    };
    throw err;
  }

  const expiresAt = new Date(Date.now() + data.expires_in * 1000).toISOString();
  return { token: data.access_token, expiresAt };
}

export async function fetchLivePortfolio(token: string): Promise<PortfolioSnapshot> {
  // Fetch positions
  const positionsRes = await fetch(ROBINHOOD_POSITIONS_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (positionsRes.status === 401) throw new Error("Unauthorized");
  if (!positionsRes.ok) throw new Error("Failed to fetch positions");
  const positionsData = await positionsRes.json();

  const instrumentUrls: string[] = positionsData.results.map((p: any) => p.instrument);
  const quantitiesByInstrument: Record<string, number> = {};
  const avgPriceByInstrument: Record<string, number> = {};
  instrumentUrls.forEach((url: string, idx: number) => {
    const p = positionsData.results[idx];
    quantitiesByInstrument[url] = parseFloat(p.quantity);
    avgPriceByInstrument[url] = parseFloat(p.average_buy_price);
  });

  // Fetch instruments for symbols
  const instruments = await Promise.all(
    instrumentUrls.map((url) =>
      fetch(url, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
    ),
  );

  const symbols = instruments.map((i: any) => i.symbol).join(",");
  const quotesRes = await fetch(`${ROBINHOOD_QUOTES_URL}${symbols}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!quotesRes.ok) throw new Error("Failed to fetch quotes");
  const quotesData = await quotesRes.json();
  const quotesBySymbol: Record<string, any> = {};
  quotesData.results.forEach((q: any) => {
    quotesBySymbol[q.symbol] = q;
  });

  const holdings: Holding[] = instruments.map((inst: any) => {
    const qty = quantitiesByInstrument[inst.url] ?? 0;
    const avg = avgPriceByInstrument[inst.url] ?? 0;
    const quote = quotesBySymbol[inst.symbol];
    const currentPrice = quote ? parseFloat(quote.last_trade_price) : avg;
    return {
      ticker: inst.symbol,
      name: inst.simple_name || inst.name || inst.symbol,
      quantity: qty,
      avgBuyPrice: avg,
      currentPrice,
      allocationPct: 0, // filled later
      sector: inst.fundamentals?.sector || "Unknown",
      sparkline: [],
    };
  });

  const totalValue = holdings.reduce((acc, h) => acc + h.quantity * h.currentPrice, 0);
  holdings.forEach((h) => {
    h.allocationPct = totalValue ? (h.quantity * h.currentPrice * 100) / totalValue : 0;
  });

  const allocationMap: Record<string, number> = {};
  holdings.forEach((h) => {
    allocationMap[h.sector] = (allocationMap[h.sector] ?? 0) + h.quantity * h.currentPrice;
  });
  const allocation = Object.entries(allocationMap).map(([sector, value]) => ({
    sector,
    value,
    pct: totalValue ? Math.round((value * 1000) / totalValue) / 10 : 0,
  }));

  return {
    totalValue,
    dailyPnL: 0,
    holdings,
    allocation,
  };
}

