import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, hashPassword } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const key = request.headers.get("x-setup-key") || "";
    if (!process.env.ADMIN_BOOTSTRAP_KEY || key !== process.env.ADMIN_BOOTSTRAP_KEY) return NextResponse.json({ error: "غير مصرح" }, { status: 403 });
    const count = await prisma.user.count({ where: { role: "ADMIN" } });
    if (count > 0) return NextResponse.json({ error: "تم إنشاء المدير الأول بالفعل" }, { status: 409 });
    const body = await request.json(); const name = String(body.name || "").trim(); const username = String(body.username || "").trim(); const password = String(body.password || "");
    if (name.length < 2 || username.length < 4 || password.length < 12) return NextResponse.json({ error: "الاسم واسم المستخدم مطلوبان، وكلمة المرور يجب أن تكون 12 حرفاً على الأقل" }, { status: 400 });
    const user = await prisma.user.create({ data: { name, username, email: String(body.email || (username + "@novastore.local")).toLowerCase(), passwordHash: hashPassword(password), role: "ADMIN", title: "مالك المتجر" } });
    await createSession(user.id);
    return NextResponse.json({ ok: true, user: { id: user.id, name: user.name, username: user.username, role: user.role } });
  } catch { return NextResponse.json({ error: "تعذر إعداد حساب المدير" }, { status: 500 }); }
}
