import { NextResponse } from "next/server";
import { mockRecommendationCycle } from "@/lib/data/mockRecommendations";

export async function GET() {
  return NextResponse.json(mockRecommendationCycle);
}

