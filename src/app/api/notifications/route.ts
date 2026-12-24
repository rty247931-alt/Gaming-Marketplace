import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {currentUser} from "@/lib/auth";
export async function GET(){const u=await currentUser();if(!u)return NextResponse.json({error:"سجل الدخول أولاً"},{status:401});const [notifications,unread]=await Promise.all([prisma.notification.findMany({where:{userId:u.id},orderBy:{createdAt:"desc"},take:60}),prisma.notification.count({where:{userId:u.id,readAt:null}})]);return NextResponse.json({notifications,unread});}
export async function PATCH(req:Request){const u=await currentUser();if(!u)return NextResponse.json({error:"سجل الدخول أولاً"},{status:401});const b=await req.json().catch(()=>({}));if(b.all){await prisma.notification.updateMany({where:{userId:u.id,readAt:null},data:{readAt:new Date()}});}else if(b.id){await prisma.notification.updateMany({where:{id:String(b.id),userId:u.id,readAt:null},data:{readAt:new Date()}});}return NextResponse.json({ok:true});}
