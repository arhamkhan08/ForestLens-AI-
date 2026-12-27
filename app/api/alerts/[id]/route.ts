import { NextResponse } from "next/server";
import { z } from "zod";
import { getAlert, updateAlert } from "@/lib/store";

const patchSchema = z.object({
  status: z.enum(["New", "Under Review", "Escalated", "Dismissed", "Needs More Evidence"]),
  reason: z.string().optional(),
  note: z.string().optional(),
});

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const alert = getAlert(id);
  if (!alert) return NextResponse.json({ error: "Alert not found" }, { status: 404 });
  return NextResponse.json({ alert });
}

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const body = patchSchema.parse(await request.json());
    if (body.status === "Dismissed" && !body.reason) {
      return NextResponse.json({ error: "A dismissal reason is required" }, { status: 400 });
    }
    const alert = updateAlert(id, body.status, body.reason, body.note);
    if (!alert) return NextResponse.json({ error: "Alert not found" }, { status: 404 });
    return NextResponse.json({ alert });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid request" }, { status: 400 });
  }
}
