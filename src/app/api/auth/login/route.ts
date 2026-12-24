import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, verifyPassword } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const body = await request.json(); const login = String(body.login || "").trim(); const password = String(body.password || "");
    if (!login || !password) return NextResponse.json({ error: "اكتب اسم المستخدم وكلمة المرور" }, { status: 400 });
    const user = await prisma.user.findFirst({ where: { OR: [{ email: login.toLowerCase() }, { username: login }], isActive: true } });
    if (!user || !verifyPassword(password, user.passwordHash)) return NextResponse.json({ error: "بيانات الدخول غير صحيحة" }, { status: 401 });
    if (body.adminOnly === true && user.role !== "ADMIN" && user.role !== "STAFF") return NextResponse.json({ error: "بيانات الدخول غير صحيحة" }, { status: 401 });
    await createSession(user.id);
    return NextResponse.json({ user: { id: user.id, name: user.name, username: user.username, role: user.role, title: user.title, avatarUrl: user.avatarUrl } });
  } catch { return NextResponse.json({ error: "تعذر تسجيل الدخول حالياً" }, { status: 500 }); }
}
