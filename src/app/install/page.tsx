import Link from "next/link";

export const metadata = {
  title: "تثبيت NOVA | اختر هاتفك",
  description: "اختر نوع هاتفك لتثبيت متجر NOVA."
};

export default function InstallPage() {
  return (
    <main className="nova-install-page" dir="rtl">
      <a className="nova-install-back" href="/">← العودة إلى المتجر</a>
      <section className="nova-install-panel">
        <div className="nova-install-brand">N</div>
        <span className="nova-install-eyebrow">NOVA • PLAY • COMPETE • LEVEL UP</span>
        <h1>متجر NOVA معاك في كل مكان</h1>
        <p>اختار نوع هاتفك علشان نعرض لك طريقة التثبيت المناسبة.</p>
        <div className="nova-install-choices">
          <Link href="/install/android" className="nova-install-choice">
            <span className="nova-platform-icon">◉</span>
            <strong>Android</strong>
            <small>تحميل تطبيق APK</small>
            <b>متابعة ←</b>
          </Link>
          <Link href="/install/iphone" className="nova-install-choice">
            <span className="nova-platform-icon apple">●</span>
            <strong>iPhone</strong>
            <small>إضافة NOVA للشاشة الرئيسية</small>
            <b>متابعة ←</b>
          </Link>
        </div>
        <small className="nova-install-footnote">التطبيق يستخدم نفس متجر NOVA وبيانات حسابك الحالية.</small>
      </section>
    </main>
  );
}
