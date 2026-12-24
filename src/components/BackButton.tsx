"use client";

import { usePathname, useRouter } from "next/navigation";

export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();

  if (!pathname || pathname === "/") return null;

  function goBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label="العودة إلى الصفحة السابقة"
      title="رجوع"
      style={{
        position: "fixed",
        top: "max(14px, env(safe-area-inset-top))",
        right: "14px",
        zIndex: 1000,
        width: "44px",
        height: "44px",
        display: "grid",
        placeItems: "center",
        borderRadius: "14px",
        border: "1px solid rgba(168, 85, 247, .42)",
        background: "rgba(15, 12, 27, .92)",
        color: "#fff",
        boxShadow: "0 8px 28px rgba(0, 0, 0, .32), 0 0 18px rgba(139, 92, 246, .18)",
        backdropFilter: "blur(12px)",
        cursor: "pointer"
      }}
    >
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M19 12H5M5 12l7-7M5 12l7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
