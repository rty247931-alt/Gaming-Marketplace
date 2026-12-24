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
        <p>حمّل ملف APK من قناة NOVA الرسمية وثبّت التطبيق على هاتفك.</p>
        <div className="nova-install-download-state">
          <strong>نسخة Android APK</strong>
          <span>ملف التثبيت الرسمي لأحدث نسخة منشورة من NOVA.</span>
        </div>
        <a className="nova-install-download" href="https://github.com/rty247931-alt/Gaming-Marketplace/releases/download/android-latest/app-debug.apk">تحميل تطبيق NOVA APK</a>
        <small className="nova-install-footnote">قد يعرض Android تنبيهًا لأن التطبيق تم تنزيله من خارج Google Play. تابع فقط إذا كان الملف من إصدار NOVA الرسمي.</small>
      </section>
    </main>
  );
}
