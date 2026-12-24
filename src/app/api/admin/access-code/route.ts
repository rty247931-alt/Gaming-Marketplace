import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const expected = process.env.ADMIN_BOOTSTRAP_KEY;
    if (!expected) return NextResponse.json({ error: "بوابة الإدارة غير مفعلة" }, { status: 503 });
    const body = await request.json();
    const supplied = String(body.code || "");
    if (supplied.length !== expected.length || supplied !== expected) {
      return NextResponse.json({ error: "غير موجود" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }
}
