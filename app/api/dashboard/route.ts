import { NextResponse } from "next/server";
import { getAlerts, getAudit } from "@/lib/store";

export async function GET() {
  const alerts = getAlerts();
  return NextResponse.json({
    total: alerts.length,
    pending: alerts.filter(a => ["New", "Under Review"].includes(a.status)).length,
    high: alerts.filter(a => a.priority === "High").length,
    escalated: alerts.filter(a => a.status === "Escalated").length,
    dismissed: alerts.filter(a => a.status === "Dismissed").length,
    recentActivity: getAudit().slice(0, 5),
  });
}
