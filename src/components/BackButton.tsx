"use client";

import { usePathname, useRouter } from "next/navigation";

export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();
  if (!pathname || pathname === "/") return null;

  function goBack() {
    if (window.history.length > 1) router.back();
    else router.replace("/");
  }

  return (
    <button type="button" onClick={goBack} aria-label="العودة إلى الصفحة السابقة" title="رجوع"
      style={{position:"fixed",top:"max(16px, env(safe-area-inset-top))",right:16,zIndex:10000,
        minWidth:46,height:46,padding:"0 13px",display:"inline-flex",alignItems:"center",justifyContent:"center",gap:7,
        borderRadius:14,border:"1px solid rgba(192,132,252,.7)",background:"rgba(13,9,24,.96)",color:"#fff",
        boxShadow:"0 8px 28px rgba(0,0,0,.48),0 0 20px rgba(168,85,247,.3)",backdropFilter:"blur(14px)",
        cursor:"pointer",fontFamily:"inherit",fontWeight:800}}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12h14m0 0-7-7m7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span style={{fontSize:12}}>رجوع</span>
    </button>
  );
}
