import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const expected = process.env.ADMIN_BOOTSTRAP_KEY;
    const body = await request.json();
    const supplied = typeof body.code === "string" ? body.code : "";
    if (!expected || !supplied || supplied.length !== expected.length) {
      return NextResponse.json({ ok: false }, { status: 401 });
    }
    const valid = timingSafeEqual(Buffer.from(supplied), Buffer.from(expected));
    if (!valid) return NextResponse.json({ ok: false }, { status: 401 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
