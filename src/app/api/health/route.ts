import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await db.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true, service: "novastore-api", database: "connected" });
  } catch {
    return NextResponse.json(
      { ok: false, service: "novastore-api", database: "unavailable" },
      { status: 503 },
    );
  }
}
