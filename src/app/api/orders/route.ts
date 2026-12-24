import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {currentUser} from "@/lib/auth";
export async function POST(req:Request){
 const u=await currentUser(); if(!u)return NextResponse.json({error:"سجل الدخول أولاً لإرسال طلبك"},{status:401});
 if(u.role!=="CUSTOMER")return NextResponse.json({error:"الطلب متاح من حساب العميل فقط"},{status:403});
 try {
  const b=await req.json(); const productId=String(b.productId||""); const quantity=Math.max(1,Math.min(10,Number(b.quantity||1)));
  const paymentMethodId=String(b.paymentMethodId||""); const paymentReference=String(b.paymentReference||"").trim().slice(0,120); const paymentProofUrl=String(b.paymentProofUrl||"").trim();
  if(!/^https:\/\//i.test(paymentProofUrl))return NextResponse.json({error:"ارفع صورة التحويل أولاً قبل إرسال الطلب"},{status:400});
  const [product,paymentMethod]=await Promise.all([prisma.product.findFirst({where:{id:productId,isActive:true}}),prisma.paymentMethod.findFirst({where:{id:paymentMethodId,isEnabled:true}})]);
  if(!product)return NextResponse.json({error:"المنتج غير متاح حالياً"},{status:404});
  if(!paymentMethod)return NextResponse.json({error:"اختر وسيلة دفع متاحة قبل إرسال الطلب"},{status:400});
  const price=Number(product.price)*(1-Number(product.discountPercent||0)/100); const total=price*quantity;
  const order=await prisma.order.create({data:{userId:u.id,status:"PENDING",total,currency:"EGP",paymentMethodId:paymentMethod.id,paymentReference:paymentReference||null,paymentProofUrl,paymentStatus:"AWAITING_REVIEW",items:{create:{productId:product.id,quantity,unitPrice:price}}},include:{items:{include:{product:true}},paymentMethod:true}});
  const admins=await prisma.user.findMany({where:{role:"ADMIN",isActive:true},select:{id:true}});
  if(admins.length)await prisma.notification.createMany({data:admins.map(x=>({userId:x.id,type:"ORDER",title:"طلب جديد بانتظار مراجعة الدفع",body:u.name+" طلب "+product.name+" عبر "+paymentMethod.name+" — "+total.toFixed(2)+" جنيه. صورة إثبات التحويل مرفقة وتحتاج مراجعتك."}))});
  await prisma.notification.create({data:{userId:u.id,type:"ORDER",title:"تم استلام طلبك",body:"تم تسجيل طلبك عبر "+paymentMethod.name+" وهو بانتظار مراجعة الدفع من فريق المتجر."}});
  return NextResponse.json({ok:true,order},{status:201});
 } catch { return NextResponse.json({error:"تعذر إنشاء الطلب حالياً. حاول مرة أخرى."},{status:400}); }
}