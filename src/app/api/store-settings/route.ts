import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {requireAdmin} from "@/lib/auth";
export async function GET(){
 try { const settings=await prisma.storeSettings.upsert({where:{id:"main"},create:{id:"main"},update:{}}); return NextResponse.json({settings}); }
 catch { return NextResponse.json({settings:{storeName:"NovaStore",logoUrl:null,heroImageUrl:null,iconUrl:null,heroLogoUrl:null}}); }
}
export async function PATCH(req:Request){
 const admin=await requireAdmin(); if(!admin)return NextResponse.json({error:"غير مصرح"},{status:403});
 try { const b=await req.json(); const data={storeName:String(b.storeName||"NovaStore").slice(0,60),logoUrl:b.logoUrl||null,heroImageUrl:b.heroImageUrl||null,iconUrl:b.iconUrl||null,heroLogoUrl:b.heroLogoUrl||null,accountsSectionImageUrl:b.accountsSectionImageUrl||null,topUpsSectionImageUrl:b.topUpsSectionImageUrl||null,accessoriesSectionImageUrl:b.accessoriesSectionImageUrl||null}; const settings=await prisma.storeSettings.upsert({where:{id:"main"},create:{id:"main",...data},update:data}); return NextResponse.json({settings}); }
 catch { return NextResponse.json({error:"تعذر حفظ هوية المتجر"},{status:400}); }
}