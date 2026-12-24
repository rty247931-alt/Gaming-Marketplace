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
        <p>حمّل أحدث نسخة APK من NOVA وثبّتها على هاتفك.</p>
        <div className="nova-install-download-state">
          <strong>نسخة Android APK</strong>
          <span>ملف التثبيت الرسمي، مع أيقونة المتجر المحفوظة في إعدادات NOVA.</span>
        </div>
        <a className="nova-install-download" href="https://github.com/rty247931-alt/Gaming-Marketplace/releases/download/android-latest/NOVA-Android.apk">تحميل تطبيق NOVA APK</a>
        <small className="nova-install-footnote">إذا ظهرت رسالة تعذّر تحليل الحزمة، تأكد من اكتمال التنزيل ثم أعد المحاولة باستخدام النسخة المنشورة هنا.</small>
      </section>
    </main>
  );
}
