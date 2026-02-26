import { NextRequest, NextResponse } from "next/server";
import { mockPortfolio } from "@/lib/data/mockPortfolio";
import { fetchLivePortfolio } from "@/lib/robinhood";

export async function GET(req: NextRequest) {
  const session = req.cookies.get("rh_session");
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const portfolio = await fetchLivePortfolio(session.value);
    return NextResponse.json({ source: "robinhood-live", portfolio });
  } catch (err: any) {
    const status = err?.message === "Unauthorized" ? 401 : 502;
    return NextResponse.json(
      { error: err?.message || "Failed to fetch live portfolio", fallback: mockPortfolio },
      { status },
    );
  }
}

