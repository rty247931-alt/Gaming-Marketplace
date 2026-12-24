import { NextResponse } from "next/server";
import { createHmac, randomBytes } from "node:crypto";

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
    const authSecret = process.env.AUTH_SECRET;
    if (!authSecret) return NextResponse.json({ error: "بوابة الإدارة غير مهيأة" }, { status: 503 });
    const expires = Date.now() + 5 * 60 * 1000;
    const signature = createHmac("sha256", authSecret).update("manager-login:" + expires).digest("hex");
    const response = NextResponse.json({ ok: true });
    response.cookies.set("nova_manager_gate", expires + "." + signature, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/manager-login", maxAge: 300 });
    return response;
  } catch {
    return NextResponse.json({ error: "طلب غير صالح" }, { status: 400 });
  }
}
