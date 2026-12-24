import {NextResponse} from "next/server";
import {handleUpload} from "@vercel/blob/client";
import {requireStaff} from "@/lib/auth";
export const runtime="nodejs";
export async function POST(request:Request){
 try{
  const body=await request.json();
  const result=await handleUpload({
   body,request,
   onBeforeGenerateToken:async(_pathname,clientPayload)=>{
    const staff=await requireStaff();
    if(!staff)throw new Error("يجب تسجيل الدخول بحساب من فريق المتجر");
    let kind="image";try{kind=JSON.parse(clientPayload||"{}").kind||"image"}catch{}
    const isVideo=kind==="video";
    return {allowedContentTypes:isVideo?["video/mp4","video/webm","video/quicktime"]:["image/jpeg","image/png","image/webp","image/gif"],maximumSizeInBytes:isVideo?100*1024*1024:10*1024*1024,addRandomSuffix:true,tokenPayload:JSON.stringify({userId:staff.id})};
   },
   onUploadCompleted:async()=>{}
  });
  return NextResponse.json(result);
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"تعذر رفع الملف"},{status:400});}
}