import { NextResponse } from "next/server";
import { getAlerts } from "@/lib/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  let alerts = getAlerts();
  const search = searchParams.get("search")?.toLowerCase();
  const status = searchParams.get("status");
  const priority = searchParams.get("priority");
  const source = searchParams.get("source");
  if (search) alerts = alerts.filter(a => `${a.id} ${a.region}`.toLowerCase().includes(search));
  if (status) alerts = alerts.filter(a => a.status === status);
  if (priority) alerts = alerts.filter(a => a.priority === priority);
  if (source) alerts = alerts.filter(a => a.source === source);
  return NextResponse.json({ alerts });
}
