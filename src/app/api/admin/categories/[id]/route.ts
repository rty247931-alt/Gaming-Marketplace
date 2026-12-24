import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {requireAdmin} from "@/lib/auth";
export async function DELETE(_req:Request,{params}:{params:Promise<{id:string}>}){const a=await requireAdmin();if(!a)return NextResponse.json({error:"غير مصرح"},{status:403});const {id}=await params;try{await prisma.category.update({where:{id},data:{isActive:false}});return NextResponse.json({ok:true});}catch{return NextResponse.json({error:"تعذر حذف القسم"},{status:400});}}
