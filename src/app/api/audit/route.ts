import { NextRequest, NextResponse } from "next/server";
import { AuditError, audit } from "@/lib/audit";
import { allow } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 15;

export async function GET(request: NextRequest) {
  if (!allow(request, "audit", 10)) return NextResponse.json({ error: "busy" }, { status: 429 });
  try {
    return NextResponse.json(await audit(request.nextUrl.searchParams.get("url") ?? ""), { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    if (err instanceof AuditError) return NextResponse.json({ error: err.code }, { status: err.code === "invalid" ? 400 : 422 });
    console.error("Audit failed:", err);
    return NextResponse.json({ error: "unreachable" }, { status: 500 });
  }
}
