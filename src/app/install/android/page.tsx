import Link from "next/link";

export const metadata = {
  title: "تطبيق NOVA للأندرويد",
  description: "تحميل تطبيق NOVA Store لهواتف Android."
};

export default function AndroidInstallPage() {
  return (
    <main className="nova-install-page" dir="rtl">
      <Link className="nova-install-back" href="/install">← اختيار نوع هاتف آخر</Link>
      <section className="nova-install-panel">
        <div className="nova-install-brand">N</div>
        <span className="nova-install-eyebrow">NOVA FOR ANDROID</span>
        <h1>تطبيق NOVA للأندرويد</h1>
        <p>نسخة Android ستُحمّل كملف APK. بعد اكتمال تجهيز النسخة، استخدم زر التحميل بالأسفل.</p>
        <div className="nova-install-download-state">
          <strong>نسخة APK</strong>
          <span>سيظهر رابط التحميل هنا بعد اكتمال بناء التطبيق واختباره.</span>
        </div>
        <a className="nova-install-download disabled" aria-disabled="true">سيتم تفعيل التحميل بعد تجهيز الملف</a>
        <small className="nova-install-footnote">لا تحمّل ملفات APK من مصادر غير موثوقة. سنوفر النسخة من قناة NOVA الرسمية.</small>
      </section>
    </main>
  );
}
