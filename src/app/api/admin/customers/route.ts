import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {requireAdmin} from "@/lib/auth";
export async function GET(){const a=await requireAdmin();if(!a)return NextResponse.json({error:"غير مصرح"},{status:403});const users=await prisma.user.findMany({where:{role:"CUSTOMER"},select:{id:true,name:true,username:true,email:true,isActive:true,createdAt:true,_count:{select:{orders:true,reviews:true}}},orderBy:{createdAt:"desc"},take:500});return NextResponse.json({users});}
