import { NextResponse } from "next/server";
import { mockHistory } from "@/lib/data/mockHistory";

export async function GET() {
  return NextResponse.json(mockHistory);
}

