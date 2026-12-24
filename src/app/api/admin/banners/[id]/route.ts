import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {requireStaff} from "@/lib/auth";
export async function DELETE(_req:Request,{params}:{params:Promise<{id:string}>}){const u=await requireStaff();if(!u)return NextResponse.json({error:"غير مصرح"},{status:403});const p=await prisma.staffPermission.findUnique({where:{userId:u.id}});if(u.role!=="ADMIN"&&!p?.canManageBanners)return NextResponse.json({error:"ليست لديك صلاحية حذف الإعلانات"},{status:403});const {id}=await params;try{await prisma.promoBanner.update({where:{id},data:{isActive:false}});return NextResponse.json({ok:true});}catch{return NextResponse.json({error:"تعذر حذف الإعلان"},{status:400});}}
