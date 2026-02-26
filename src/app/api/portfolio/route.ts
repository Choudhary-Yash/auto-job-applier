import { NextResponse } from "next/server";
import { mockPortfolio } from "@/lib/data/mockPortfolio";

export async function GET() {
  return NextResponse.json(mockPortfolio);
}

