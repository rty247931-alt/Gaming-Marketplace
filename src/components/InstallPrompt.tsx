"use client";

import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";

export default function InstallPrompt() {
  const [visible, setVisible] = useState(false);
  const [platform, setPlatform] = useState<"ios" | "android" | "other">("other");

  useEffect(() => {
    // The prompt is for browser visitors only; an installed/native app does not need it.
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (Capacitor.isNativePlatform() || isStandalone) return;

    const ua = window.navigator.userAgent;
    const isIOS =
      /iPhone|iPad|iPod/i.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    setPlatform(isIOS ? "ios" : isAndroid ? "android" : "other");

    // Do not persist dismissal in localStorage: an old dismissal must not hide
    // the install entry forever. A visitor can dismiss it for this page view.
    const timer = window.setTimeout(() => setVisible(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <aside className="nova-install-prompt" aria-label="تثبيت تطبيق نوفا">
      <button
        className="nova-install-dismiss"
        type="button"
        aria-label="إغلاق"
        onClick={() => setVisible(false)}
      >
        ×
      </button>
      <div className="nova-install-mark" aria-hidden="true">N</div>
      <div className="nova-install-copy">
        <strong>خلّي NOVA أقرب ليك!</strong>
        <span>
          {platform === "ios"
            ? "أضف المتجر إلى الشاشة الرئيسية على iPhone."
            : platform === "android"
              ? "ثبّت تطبيق NOVA للوصول الأسرع للمتجر."
              : "اختار نسخة هاتفك وثبّت NOVA بسهولة."}
        </span>
        <a href="/install">ثبّت الآن <span aria-hidden="true">←</span></a>
      </div>
    </aside>
  );
}
