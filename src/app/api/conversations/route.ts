import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {currentUser} from "@/lib/auth";
export async function GET(){
 const u=await currentUser(); if(!u)return NextResponse.json({error:"سجل الدخول أولاً"},{status:401});
 const isStaff=u.role==="ADMIN"||u.role==="STAFF";const links=await prisma.conversationParticipant.findMany({where:isStaff?{conversation:{participants:{some:{user:{role:"CUSTOMER"}}}}}:{userId:u.id},include:{conversation:{include:{participants:{include:{user:{select:{id:true,name:true,username:true,title:true,avatarUrl:true,role:true}}}},messages:{orderBy:{createdAt:"desc"},take:1}}}},orderBy:{conversation:{updatedAt:"desc"}}});
 const unique=[...new Map(links.map(x=>[x.conversation.id,x.conversation])).values()];return NextResponse.json({conversations:unique});
}
export async function POST(req:Request){
 const u=await currentUser(); if(!u)return NextResponse.json({error:"سجّل الدخول بحساب العميل أولاً لبدء المحادثة."},{status:401});
 try{
  const b=await req.json(); const targetId=String(b.staffId||"");
  const staff=await prisma.user.findFirst({where:{id:targetId,role:{in:["ADMIN","STAFF"]},isActive:true}});
  if(!staff)return NextResponse.json({error:"حساب فريق العمل غير متاح حالياً."},{status:404});
  if(staff.id===u.id)return NextResponse.json({error:"هذا حسابك الحالي. اختر مديراً أو موظفاً آخر للتواصل معه."},{status:400});
  const existing=await prisma.conversation.findFirst({where:{participants:{some:{userId:u.id}},AND:{participants:{some:{userId:staff.id}}}},include:{participants:true}});
  if(existing){
   const isPair=existing.participants.length===2;
   if(isPair)return NextResponse.json({conversation:existing,existing:true});
  }
  const conversation=await prisma.conversation.create({data:{subject:String(b.subject||"استفسار من المتجر").slice(0,120),participants:{create:[{userId:u.id},{userId:staff.id}]},messages:{create:{senderId:u.id,body:String(b.message||"مرحباً، أحتاج مساعدة").slice(0,4000)}}},include:{participants:true,messages:true}});
  await prisma.notification.create({data:{userId:staff.id,type:"MESSAGE",title:"محادثة جديدة من عميل",body:"بدأ أحد العملاء محادثة جديدة معك. افتح صندوق الرسائل للرد."}});return NextResponse.json({conversation},{status:201});
 }catch(e){return NextResponse.json({error:"تعذر بدء المحادثة. تأكد من تسجيل الدخول ثم جرّب مرة أخرى."},{status:400});}
}