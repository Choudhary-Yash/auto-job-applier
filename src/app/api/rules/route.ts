import { NextResponse } from "next/server";
import { mockRuleConfig } from "@/lib/data/mockRules";

export async function GET() {
  return NextResponse.json(mockRuleConfig);
}

export async function POST(request: Request) {
  // In-memory mock update; echoes payload back
  const body = await request.json();
  return NextResponse.json({ ...mockRuleConfig, ...body });
}

