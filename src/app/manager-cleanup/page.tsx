"use client";

import { useState } from "react";

export default function ManagerCleanupPage() {
  const [code,setCode]=useState("");
  const [email,setEmail]=useState("mostafam212324@gmail.com");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [done,setDone]=useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!window.confirm("سيتم حذف جميع حسابات التجربة والإبقاء على حساب المدير الأساسي فقط. هل تريد المتابعة؟")) return;
    setBusy(true); setMessage("");
    try {
      const response=await fetch("/api/admin/cleanup-test-accounts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code,email,password})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error || "تعذرت إعادة التهيئة");
      setDone(true);
      setMessage("تم تنظيف حسابات التجربة وتحديث حساب المدير. عدد الحسابات المحذوفة: "+data.removedCount);
    } catch(err) {
      setMessage(err instanceof Error?err.message:"حدث خطأ");
    } finally { setBusy(false); }
  }

  return <main dir="rtl" style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:20,background:"#080611",color:"#fff",fontFamily:"Arial"}}>
    <form onSubmit={submit} style={{width:"min(460px,100%)",display:"grid",gap:14,padding:28,background:"#160d23",border:"1px solid #64378a",borderRadius:18}}>
      <b style={{fontSize:23}}>NOVA<span style={{color:"#d32cff"}}>STORE</span></b>
      <h1 style={{fontSize:24,margin:0}}>تنظيف حسابات التجربة</h1>
      <p style={{color:"#c7b8d4",lineHeight:1.8,margin:0}}>سيتم الاحتفاظ بحساب المدير الأساسي فقط. لن يتم حذف المنتجات أو الطلبات أو إعدادات المتجر.</p>
      <label>شفرة التهيئة</label>
      <input required value={code} onChange={e=>setCode(e.target.value)} autoComplete="off" style={inputStyle}/>
      <label>البريد الإلكتروني للمدير</label>
      <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" style={inputStyle}/>
      <label>كلمة المرور الجديدة</label>
      <input required type="password" minLength={8} value={password} onChange={e=>setPassword(e.target.value)} autoComplete="new-password" style={inputStyle}/>
      <button disabled={busy||done} style={{padding:14,border:0,borderRadius:9,background:"#a52bea",color:"#fff",fontWeight:800}}>{busy?"جارٍ تنظيف الحسابات...":done?"اكتملت العملية":"حذف حسابات التجربة وتحديث المدير"}</button>
      {message&&<p role="status" style={{color:done?"#8df0ad":"#ffb1c2",lineHeight:1.7}}>{message}</p>}
      {done&&<a href="/manager-login" style={{color:"#d8a5ff"}}>الانتقال إلى تسجيل دخول المدير</a>}
    </form>
  </main>;
}

const inputStyle: React.CSSProperties = {padding:13,borderRadius:9,border:"1px solid #56346e",background:"#0b0812",color:"#fff"};
