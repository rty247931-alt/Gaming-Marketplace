import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 const product=await prisma.product.findFirst({where:{id,isActive:true},include:{images:{orderBy:{sortOrder:"asc"}}}});
 if(!product)return NextResponse.json({error:"المنتج غير موجود أو لم يعد متاحاً"},{status:404});
 return NextResponse.json({product});
}