import { authenticateRobinhood } from "@/lib/robinhood";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, mfaCode } = body ?? {};

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    const session = await authenticateRobinhood({ email, password, mfaCode });

    const res = NextResponse.json({ status: "ok", session });
    res.cookies.set("rh_session", session.token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 30, // 30 minutes
    });
    return res;
  } catch (err: any) {
    const status = err?.error === "MFA required" ? 401 : 500;
    return NextResponse.json({ error: err?.error || "Auth failed", challengeId: err?.challengeId }, { status });
  }
}

