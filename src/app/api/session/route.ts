import { NextResponse } from "next/server";

export async function GET() {
  const res = NextResponse.json({ status: "ok", session: "demo-session" });
  res.cookies.set("session", "demo-session", { httpOnly: true, sameSite: "lax", path: "/" });
  return res;
}

