import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {requireAdmin,currentUser} from "@/lib/auth";

export async function GET(){
  try {
    const user=await currentUser(); if(user?.role==="ADMIN")await prisma.paymentMethod.upsert({where:{id:"fawry-default"},create:{id:"fawry-default",name:"فوري",type:"FAWRY",isEnabled:false,instructions:"سيتم تفعيل فوري بعد إتمام إعداد الخدمة."},update:{}}); const methods=await prisma.paymentMethod.findMany({where:user?.role==="ADMIN"?{}:{isEnabled:true},orderBy:[{sortOrder:"asc"},{createdAt:"asc"}]});
    return NextResponse.json({methods});
  } catch { return NextResponse.json({methods:[]}); }
}
export async function POST(req:Request){
  const admin=await requireAdmin(); if(!admin)return NextResponse.json({error:"غير مصرح"},{status:403});
  try {
    const b=await req.json(); const name=String(b.name||"").trim(); const type=String(b.type||"WALLET");
    if(!name)return NextResponse.json({error:"اكتب اسم وسيلة الدفع"},{status:400});
    if(!["WALLET","BANK","FAWRY"].includes(type))return NextResponse.json({error:"نوع وسيلة الدفع غير صالح"},{status:400});
    const method=await prisma.paymentMethod.create({data:{name,type,accountName:String(b.accountName||"").trim()||null,accountNumber:String(b.accountNumber||"").trim()||null,instructions:String(b.instructions||"").trim()||null,isEnabled:type==="FAWRY"?false:b.isEnabled!==false,sortOrder:Number(b.sortOrder||0)}});
    return NextResponse.json({method},{status:201});
  } catch { return NextResponse.json({error:"تعذر حفظ وسيلة الدفع"},{status:400}); }
}
export async function PATCH(req:Request){
  const admin=await requireAdmin(); if(!admin)return NextResponse.json({error:"غير مصرح"},{status:403});
  try {
    const b=await req.json(); const id=String(b.id||""); if(!id)return NextResponse.json({error:"وسيلة الدفع غير محددة"},{status:400});
    const data:any={}; for(const key of ["name","accountName","accountNumber","instructions","type"])if(key in b)data[key]=b[key]===null?null:String(b[key]).trim();
    if("isEnabled" in b)data.isEnabled=Boolean(b.isEnabled); if("sortOrder" in b)data.sortOrder=Number(b.sortOrder||0);
    if(data.type==="FAWRY"&&!("isEnabled" in b))data.isEnabled=false;
    const method=await prisma.paymentMethod.update({where:{id},data}); return NextResponse.json({method});
  } catch { return NextResponse.json({error:"تعذر تحديث وسيلة الدفع"},{status:400}); }
}
export async function DELETE(req:Request){
  const admin=await requireAdmin(); if(!admin)return NextResponse.json({error:"غير مصرح"},{status:403});
  try { const id=new URL(req.url).searchParams.get("id"); if(!id)return NextResponse.json({error:"وسيلة الدفع غير محددة"},{status:400}); await prisma.paymentMethod.delete({where:{id}}); return NextResponse.json({ok:true}); }
  catch { return NextResponse.json({error:"لا يمكن حذف الوسيلة المرتبطة بطلب قائم؛ عطّلها بدلاً من ذلك."},{status:409}); }
}