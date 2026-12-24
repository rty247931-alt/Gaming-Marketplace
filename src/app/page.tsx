"use client";

import { useMemo, useState } from "react";

const games = [
  { id:"pubg", name:"PUBG MOBILE", ar:"ببجي موبايل", subtitle:"شدّ حيلك.. ساحة المعركة مستنياك", tag:"الأكثر طلباً", symbol:"PUBG", tone:"pubg", kind:"شحن ألعاب" },
  { id:"freefire", name:"FREE FIRE", ar:"فري فاير", subtitle:"اشحن الجواهر وارجع للمعركة", tag:"شحن سريع", symbol:"FF", tone:"fire", kind:"شحن ألعاب" },
  { id:"efootball", name:"eFOOTBALL", ar:"إي فوتبول", subtitle:"كوّن فريق الأحلام", tag:"مميز", symbol:"eF", tone:"football", kind:"شحن ألعاب" },
  { id:"cod", name:"CALL OF DUTY", ar:"كول أوف ديوتي", subtitle:"جهّز عتادك للمعركة", tag:"قريباً", symbol:"COD", tone:"cod", kind:"شحن ألعاب" },
  { id:"accounts", name:"GAME ACCOUNTS", ar:"حسابات ألعاب", subtitle:"حسابات بتفاصيل ومواصفات واضحة", tag:"تصفح الحسابات", symbol:"ID", tone:"accounts", kind:"حسابات" },
  { id:"gear", name:"GAMING GEAR", ar:"إكسسوارات الجيمينج", subtitle:"كل تجهيزاتك في مكان واحد", tag:"قريباً", symbol:"GEAR", tone:"gear", kind:"إكسسوارات" },
];
const categories = ["الكل", "شحن ألعاب", "حسابات", "إكسسوارات"];

export default function HomePage() {
  const [active, setActive] = useState("الكل");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof games)[number] | null>(null);
  const visible = useMemo(() => games.filter(g => (active === "الكل" || g.kind === active) && (g.name + g.ar).toLowerCase().includes(query.toLowerCase())), [active, query]);
  const add = (id: string) => setCart(old => [...old, id]);
  const cartItems = cart.map(id => games.find(g => g.id === id)).filter(Boolean);

  return (
    <main className="store" dir="rtl">
      <div className="announcement"><span className="live-dot" /> أهلاً بيك في NovaStore <b>وجهتك لعالم الألعاب والشحن الرقمي</b></div>
      <header className="header">
        <a className="logo" href="#"><span className="logo-mark">N</span><span className="logo-type">NOVA<span>STORE</span><small>GAMING & DIGITAL</small></span></a>
        <nav><a href="#games">الألعاب</a><a href="#deals">العروض</a><a href="#why">ليه NovaStore؟</a><a href="#footer">تواصل معنا</a></nav>
        <div className="header-actions"><button className="icon-btn" aria-label="السلة" onClick={() => setCartOpen(true)}>السلة <span>{cart.length}</span></button><a className="account-btn" href="#footer">حسابي <span>↗</span></a></div>
      </header>

      <section className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-content">
          <div className="hero-kicker"><i /> THE NEXT LEVEL STARTS HERE</div>
          <h1>كل اللي بتحبه<br />في عالم الألعاب،<br /><em>في مكان واحد.</em></h1>
          <p>اشحن لعبتك المفضلة، اكتشف أقوى العروض، وجهّز نفسك للمستوى اللي بعده مع NovaStore.</p>
          <div className="hero-buttons"><a className="btn-primary" href="#games">ابدأ التسوق <span>←</span></a><a className="btn-ghost" href="#deals">اكتشف الأقسام</a></div>
          <div className="hero-meta"><span><b>01</b> GAMING STORE</span><span>PLAY MORE. LEVEL UP.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" />
          <div className="hero-game-art"><div className="art-glow" /><span className="art-small">YOUR NEXT</span><strong>LEVEL</strong><span className="art-line">STARTS NOW_</span><div className="art-chip">NOVA / 001</div></div>
          <div className="floating-card float-top"><span>✦</span><div><b>TOP UP</b><small>باقات ألعاب متنوعة</small></div></div>
          <div className="floating-card float-bottom"><span>⚡</span><div><b>LEVEL UP</b><small>خليك دايماً سابق</small></div></div>
          <div className="hero-number">N° 01</div>
        </div>
        <div className="hero-side-label">NOVA STORE — DIGITAL EXPERIENCE</div>
      </section>

      <section className="benefits" id="why">
        <div><span className="benefit-icon">⚡</span><p><b>تجربة سهلة</b><small>خطوات واضحة من البداية</small></p></div>
        <div><span className="benefit-icon">◈</span><p><b>أقسام متنوعة</b><small>ألعاب ومنتجات رقمية</small></p></div>
        <div><span className="benefit-icon">⌖</span><p><b>تفاصيل واضحة</b><small>اعرف كل حاجة قبل الطلب</small></p></div>
        <div><span className="benefit-icon">♧</span><p><b>متجرك في مكان واحد</b><small>كل عالم الجيمينج هنا</small></p></div>
      </section>

      <section className="catalog" id="games">
        <div className="section-heading"><div><span className="eyebrow">EXPLORE THE STORE / 01</span><h2>اختار <em>عالمك</em></h2><p>كل لعبة ليها عالم.. ابدأ من هنا.</p></div><div className="catalog-count"><b>06</b><span>أقسام المتجر</span></div></div>
        <div className="catalog-tools"><div className="tabs">{categories.map(c => <button key={c} className={active === c ? "selected" : ""} onClick={() => setActive(c)}>{c}</button>)}</div><label className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="بتدور على إيه؟" /></label></div>
        <div className="game-grid">{visible.map((g, i) => <article className="game-tile" key={g.id}>
          <button className="tile-art" onClick={() => setSelected(g)} aria-label={"تفاصيل " + g.ar}><div className={"art-backdrop " + g.tone} /><span className="tile-index">0{i + 1} / NOVA</span><strong>{g.symbol}</strong><span className="art-caption">{g.name}</span><span className="tile-arrow">↗</span></button>
          <div className="tile-info"><div><span className="tile-tag">{g.tag}</span><h3>{g.ar}</h3><p>{g.subtitle}</p></div><button className="tile-cta" onClick={() => setSelected(g)}>استكشف <span>←</span></button></div>
        </article>)}</div>
        {visible.length === 0 && <div className="empty-state">مفيش نتائج مطابقة.. جرّب كلمة تانية.</div>}
      </section>

      <section className="feature-banner" id="deals"><div className="feature-copy"><span className="eyebrow">THE NOVA EXPERIENCE / 02</span><h2>مش مجرد شحن...<br /><em>دي بداية المستوى الجديد.</em></h2><p>اختار لعبتك، شوف الباقات المتاحة، وراجع تفاصيل طلبك بكل وضوح.</p><a href="#games" className="btn-primary">تصفح الألعاب <span>←</span></a></div><div className="feature-stamp"><span>N</span><small>LEVEL UP<br />YOUR GAME</small></div><div className="feature-code">NOVA / DIGITAL / 2026</div></section>

      <section className="how"><div className="section-heading"><div><span className="eyebrow">HOW IT WORKS / 03</span><h2>تجربة تسوق <em>من غير تعقيد</em></h2><p>كل خطوة واضحة علشان تختار وأنت مطمّن.</p></div></div><div className="how-grid"><div><b>01</b><span>01 / CHOOSE</span><h3>اختار لعبتك</h3><p>ادخل القسم المناسب وحدد المنتج أو باقة الشحن.</p></div><div><b>02</b><span>02 / DETAILS</span><h3>راجع التفاصيل</h3><p>شوف وصف المنتج والمتطلبات قبل إضافته للسلة.</p></div><div><b>03</b><span>03 / CHECKOUT</span><h3>راجع سلتك</h3><p>راجع اختياراتك واستعد لإتمام الطلب عند تفعيل الشراء.</p></div></div></section>

      <footer id="footer"><div className="footer-main"><a className="logo" href="#"><span className="logo-mark">N</span><span className="logo-type">NOVA<span>STORE</span><small>GAMING & DIGITAL</small></span></a><p>عالم الألعاب والشحن الرقمي.. بتجربة مختلفة.</p><div className="footer-links"><a href="#games">الألعاب</a><a href="#deals">العروض</a><a href="#why">عن المتجر</a></div></div><div className="footer-bottom"><span>© 2026 NOVASTORE. ALL RIGHTS RESERVED.</span><span>BUILT FOR GAMERS <b>✦</b></span></div></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>سلة التسوق <small>({cart.length})</small></h2></div><button onClick={() => setCartOpen(false)}>✕</button></div>{cartItems.length ? <>{cartItems.map((g, i) => g && <div className="cart-row" key={i}><span>{g.symbol}</span><div><b>{g.ar}</b><small>اختيار تجريبي — الباقات غير مفعلة</small></div><button onClick={() => setCart(old => old.filter((_, n) => n !== i))}>حذف</button></div>)}<div className="cart-note">دي سلة معاينة للتصميم. إتمام الطلب والدفع هيتفعلوا في مرحلة لاحقة.</div></> : <div className="cart-empty"><span>◈</span><h3>سلتك لسه فاضية</h3><p>ابدأ باختيار لعبة أو قسم من المتجر.</p><button className="btn-primary" onClick={() => setCartOpen(false)}>تصفح المتجر</button></div>}</aside></div>}

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="product-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}>✕</button><div className={"modal-art " + selected.tone}><strong>{selected.symbol}</strong><span>{selected.name}</span></div><div className="modal-copy"><span className="eyebrow">NOVA STORE / PRODUCT</span><h2>{selected.ar}</h2><p>{selected.subtitle}. استكشف القسم وتعرّف على الخيارات المتاحة.</p><div className="modal-info"><span>نوع القسم</span><b>{selected.kind}</b></div><div className="modal-info"><span>حالة الشراء</span><b>معاينة — غير مفعّل</b></div><button className="btn-primary" onClick={() => { add(selected.id); setSelected(null); setCartOpen(true); }}>أضف للسلة <span>＋</span></button></div></section></div>}
    </main>
  );
}
