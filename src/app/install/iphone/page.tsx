import Link from "next/link";

export const metadata = {
  title: "تثبيت NOVA على iPhone",
  description: "أضف متجر NOVA إلى الشاشة الرئيسية على iPhone."
};

export default function IPhoneInstallPage() {
  return (
    <main className="nova-install-page" dir="rtl">
      <Link className="nova-install-back" href="/install">← اختيار نوع هاتف آخر</Link>
      <section className="nova-install-panel">
        <div className="nova-install-brand">N</div>
        <span className="nova-install-eyebrow">NOVA FOR IPHONE</span>
        <h1>افتح NOVA من شاشتك الرئيسية</h1>
        <p>تقدر تضيف نسخة المتجر الحالية إلى iPhone من Safari، من غير الحاجة إلى حساب App Store.</p>
        <ol className="nova-iphone-steps">
          <li><b>1</b><span>افتح متجر NOVA باستخدام متصفح <strong>Safari</strong>.</span></li>
          <li><b>2</b><span>اضغط زر المشاركة أسفل الشاشة.</span></li>
          <li><b>3</b><span>اختار «إضافة إلى الشاشة الرئيسية».</span></li>
          <li><b>4</b><span>اضغط «إضافة». هتلاقي أيقونة NOVA على شاشتك.</span></li>
        </ol>
        <a className="nova-install-download" href="/">افتح متجر NOVA</a>
        <small className="nova-install-footnote">دي نسخة ويب قابلة للإضافة للشاشة الرئيسية، وليست تطبيق App Store مستقلًا حتى الآن.</small>
      </section>
    </main>
  );
}
