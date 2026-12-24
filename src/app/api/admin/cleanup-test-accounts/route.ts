import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";

export const runtime = "nodejs";

const PRIMARY_ADMIN_ID = "cmy1iti290000ni02gu1ffn0c";

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  try {
    const expectedCode = process.env.ADMIN_BOOTSTRAP_KEY;
    if (!expectedCode) return NextResponse.json({ error: "إعداد إعادة التهيئة غير متاح" }, { status: 503 });

    const body = await request.json();
    const code = String(body.code || "");
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!safeEqual(code, expectedCode)) return NextResponse.json({ error: "رمز التهيئة غير صحيح" }, { status: 404 });
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || password.length < 8) {
      return NextResponse.json({ error: "تأكد من البريد وكلمة المرور" }, { status: 400 });
    }

    const result = await prisma.$transaction(async (tx) => {
      const primary = await tx.user.findUnique({ where: { id: PRIMARY_ADMIN_ID }, select: { id: true } });
      if (!primary) throw new Error("PRIMARY_ADMIN_MISSING");
      const removed = await tx.user.deleteMany({ where: { id: { not: PRIMARY_ADMIN_ID } } });
      const admin = await tx.user.update({
        where: { id: PRIMARY_ADMIN_ID },
        data: {
          name: "Mostaf",
          username: "Mostaf",
          email,
          passwordHash: hashPassword(password),
          role: "ADMIN",
          isActive: true
        },
        select: { id: true, name: true, email: true, role: true, isActive: true }
      });
      return { removedCount: removed.count, admin };
    });

    return NextResponse.json({ ok: true, removedCount: result.removedCount, admin: result.admin });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message === "PRIMARY_ADMIN_MISSING") return NextResponse.json({ error: "حساب المدير الأساسي غير موجود" }, { status: 409 });
    console.error("Manager cleanup failed", error);
    return NextResponse.json({ error: "لم تكتمل إعادة التهيئة؛ لم يتم اعتماد العملية" }, { status: 500 });
  }
}
