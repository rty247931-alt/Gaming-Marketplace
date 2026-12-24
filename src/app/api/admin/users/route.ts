import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, requireAdmin } from "@/lib/auth";
export const runtime = "nodejs";
export async function GET() { const admin = await requireAdmin(); if (!admin) return NextResponse.json({ error: "غير مصرح" }, { status: 403 }); const users = await prisma.user.findMany({ where: { role: { in: ["ADMIN", "STAFF"] } }, select: { id:true,name:true,username:true,email:true,role:true,title:true,avatarUrl:true,isActive:true,staffPermissions:true,createdAt:true }, orderBy:{createdAt:"desc"} }); return NextResponse.json({ users }); }
export async function POST(request: Request) {
 const admin = await requireAdmin(); if (!admin) return NextResponse.json({error:"غير مصرح"},{status:403});
 try { const b=await request.json(); const name=String(b.name||"").trim(), username=String(b.username||"").trim(), password=String(b.password||""); if(name.length<2||username.length<4||password.length<12||!["ADMIN","STAFF"].includes(b.role)) return NextResponse.json({error:"راجع البيانات وكلمة المرور (12 حرفاً على الأقل)"},{status:400});
 const user=await prisma.user.create({data:{name,username,email:String(b.email||username+"@novastore.local").toLowerCase(),passwordHash:hashPassword(password),role:b.role,title:String(b.title||"")||null,avatarUrl:String(b.avatarUrl||"")||null,staffPermissions:b.role==="STAFF"?{create:{canAddProducts:!!b.canAddProducts,canEditProducts:!!b.canEditProducts,canManageContests:!!b.canManageContests,canManageBanners:!!b.canManageBanners,canReplyChats:b.canReplyChats!==false,canManageOrders:!!b.canManageOrders}}:undefined},select:{id:true,name:true,username:true,role:true,title:true,avatarUrl:true}});
 return NextResponse.json({user},{status:201}); } catch { return NextResponse.json({error:"تعذر إنشاء الحساب، تأكد أن اسم المستخدم غير مستخدم"},{status:400}); }
}
