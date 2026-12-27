import { NextResponse } from "next/server";
import { getAudit } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ audit: getAudit() });
}
