"use client";

import { useState } from "react";

export default function ManagerLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ login: email, password, adminOnly: true }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "تعذر تسجيل الدخول");
      location.href = "/admin";
    } catch (err) { setError(err instanceof Error ? err.message : "حدث خطأ"); }
    finally { setBusy(false); }
  }
  return <main dir="rtl" style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#080611",color:"#fff",padding:20,fontFamily:"Arial"}}>
    <form onSubmit={submit} style={{width:"min(440px,100%)",display:"grid",gap:14,padding:30,background:"#160d23",border:"1px solid #64378a",borderRadius:18}}>
      <b style={{fontSize:24}}>NOVA<span style={{color:"#d32cff"}}>STORE</span></b>
      <h1 style={{margin:0}}>دخول فريق الإدارة</h1>
      <p style={{color:"#b9a9c8",lineHeight:1.8}}>سجّل الدخول بالبريد الإلكتروني وكلمة المرور.</p>
      <input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="البريد الإلكتروني" style={{padding:14,borderRadius:9,border:"1px solid #56346e",background:"#0b0812",color:"#fff"}}/>
      <input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="كلمة المرور" style={{padding:14,borderRadius:9,border:"1px solid #56346e",background:"#0b0812",color:"#fff"}}/>
      {error&&<p role="alert" style={{color:"#ff9db6"}}>{error}</p>}
      <button disabled={busy} style={{padding:14,border:0,borderRadius:9,background:"linear-gradient(110deg,#d32cff,#6e35ee)",color:"#fff",fontWeight:800}}>{busy?"جارٍ التحقق...":"تسجيل الدخول"}</button>
    </form>
  </main>;
}
