import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {requireStaff} from "@/lib/auth";
export async function GET(){const u=await requireStaff();if(!u)return NextResponse.json({error:"غير مصرح"},{status:403});const p=await prisma.staffPermission.findUnique({where:{userId:u.id}});if(u.role!=="ADMIN"&&!p?.canManageOrders)return NextResponse.json({error:"ليست لديك صلاحية متابعة الطلبات"},{status:403});const orders=await prisma.order.findMany({include:{user:{select:{id:true,name:true,username:true,email:true}},items:{include:{product:{select:{id:true,name:true}}}},topUps:{include:{game:true}}},orderBy:{createdAt:"desc"},take:250});return NextResponse.json({orders});}
