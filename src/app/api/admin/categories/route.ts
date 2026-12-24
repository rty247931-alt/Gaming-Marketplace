import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {requireAdmin} from "@/lib/auth";
const slugify=(s:string)=>s.toLowerCase().trim().replace(/[^a-z0-9\u0600-\u06ff]+/g,"-").replace(/^-|-$/g,"")||"category";
export async function GET(){const a=await requireAdmin();if(!a)return NextResponse.json({error:"غير مصرح"},{status:403});return NextResponse.json({categories:await prisma.category.findMany({orderBy:{createdAt:"desc"},include:{_count:{select:{products:true}}}})});}
export async function POST(req:Request){const a=await requireAdmin();if(!a)return NextResponse.json({error:"غير مصرح"},{status:403});try{const b=await req.json();const name=String(b.name||"").trim();if(name.length<2)return NextResponse.json({error:"اسم القسم مطلوب"},{status:400});const category=await prisma.category.create({data:{name,slug:slugify(name)+"-"+Date.now().toString(36),sortOrder:Number(b.sortOrder||0)}});return NextResponse.json({category},{status:201});}catch{return NextResponse.json({error:"اسم القسم مستخدم بالفعل أو البيانات غير صحيحة"},{status:400});}}
