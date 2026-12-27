import { NextResponse } from "next/server";
import { getClusters } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ clusters: getClusters() });
}
