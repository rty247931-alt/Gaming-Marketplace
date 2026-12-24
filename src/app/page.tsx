"use client";

import { useEffect, useMemo, useState } from "react";

type Product = {
  id: string;
  game: string;
  title: string;
  amount: string;
  note: string;
  art: string;
  label: string;
};

const products: Product[] = [
  { id: "pubg-60", game: "ببجي موبايل", title: "باقة الشدات", amount: "60 شدة", note: "للحسابات المسجلة داخل اللعبة", art: "pubg", label: "الأكثر طلباً" },
  { id: "pubg-325", game: "ببجي موبايل", title: "باقة الشدات", amount: "325 شدة", note: "باقة متوسطة", art: "pubg", label: "قريباً" },
  { id: "freefire-100", game: "فري فاير", title: "باقة الجواهر", amount: "100 جوهرة", note: "اشحن رصيدك داخل اللعبة", art: "fire", label: "قريباً" },
  { id: "freefire-310", game: "فري فاير", title: "باقة الجواهر", amount: "310 جوهرة", note: "باقة للاعبين النشيطين", art: "fire", label: "قريباً" },
  { id: "efootball-coin", game: "إي فوتبول", title: "باقة العملات", amount: "نقاط داخل اللعبة", note: "تفاصيل الباقات ستضاف لاحقاً", art: "football", label: "قريباً" },
  { id: "cod-points", game: "كول أوف ديوتي", title: "باقة النقاط", amount: "نقاط داخل اللعبة", note: "تفاصيل الباقات ستضاف لاحقاً", art: "cod", label: "قريباً" },
];

const filters = ["الكل", "ببجي موبايل", "فري فاير", "إي فوتبول", "كول أوف ديوتي"];

export default function HomePage() {
  const [filter, setFilter] = useState("الكل");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [team, setTeam] = useState<{id:string;name:string;title:string;avatarUrl?:string;role:string}[]>([]);
  const [catalog, setCatalog] = useState<Product[]>(products);
  const [banners, setBanners] = useState<any[]>([]);
  const [contests, setContests] = useState<any[]>([]);
  useEffect(() => { fetch("/api/staff").then(r=>r.json()).then(d=>setTeam(d.staff||[])).catch(()=>{}); fetch("/api/contests").then(r=>r.json()).then(d=>setContests(d.contests||[])).catch(()=>{}); fetch("/api/banners").then(r=>r.json()).then(d=>setBanners(d.banners||[])).catch(()=>{}); fetch("/api/products").then(r=>r.json()).then(d=>{if(d.products?.length)setCatalog(d.products.map((p:any)=>({id:p.id,game:"منتجات المتجر",title:p.name,amount:p.price+" جنيه",note:p.description||"منتج من NovaStore",art:"pubg",label:p.discountPercent>0?"خصم "+p.discountPercent+"%":"جديد"})))}).catch(()=>{}); }, []);

  const shown = useMemo(
    () => catalog.filter((p) => (filter === "الكل" || p.game === filter) && (p.game + p.title + p.amount).includes(search.trim())),
    [catalog, filter, search]
  );
  const cartProducts = cart.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => Boolean(p));

  function addToCart(product: Product) {
    setCart((items) => [...items, product.id]);
    setSelected(null);
    setCartOpen(true);
  }

  return (
    <main className="store" dir="rtl">
      <div className="topline">
        <span className="status-dot" />
        <span>أهلاً بك في نوفا ستور</span>
        <b>وجهتك لشحن الألعاب والمنتجات الرقمية</b>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#" aria-label="نوفا ستور">
          <span className="wordmark-main">NOVA<span>STORE</span></span>
          <small>متجر الألعاب والمنتجات الرقمية</small>
        </a>
        <nav className="main-nav" aria-label="القائمة الرئيسية">
          <a href="#products">الألعاب والشحن</a>
          <a href="#advantages">مميزاتنا</a>
          <a href="#steps">طريقة الطلب</a>
          <a href="#footer">تواصل معنا</a>
        </nav>
        <div className="header-tools">
          <button className="cart-button" onClick={() => setCartOpen(true)}>
            <span>سلة المشتريات</span><b>{cart.length}</b>
          </button>
        </div>
      </header>

      {banners.length>0 && <section className="promo-ticker" aria-label="العروض الترويجية"><div className="promo-ticker-track">{[...banners,...banners].map((b:any,i)=><a key={b.id+"-"+i} href={b.linkUrl||"#products"}><span>✦</span><b>{b.title}</b>{b.subtitle&&<small>{b.subtitle}</small>}</a>)}</div></section>}

      <section className="hero">
        <div className="hero-copy">
          <span className="section-kicker"><i /> أهلاً بك في عالم نوفا</span>
          <div className="hero-brand-lockup"><span className="brand-crown">♛</span><div className="brand-name">NOVA<span>STORE</span></div><small>GAMING &amp; DIGITAL STORE</small></div>
          <h1>كل اللي بتحبه في عالم الألعاب<br /><em>في مكان واحد!</em></h1>
          <p>شحن ألعابك، حسابات الألعاب، وإكسسوارات الجيمينج — كل احتياجاتك في مكان واحد.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#products">تصفح المنتجات <span>←</span></a>
            <a className="button-secondary" href="#steps">اعرف طريقة الطلب</a>
          </div>
          <div className="hero-points">
            <span><b>01</b> ألعاب متنوعة</span>
            <span><b>02</b> تفاصيل واضحة</span>
            <span><b>03</b> تجربة بسيطة</span>
          </div>
        </div>

        <div className="hero-art" aria-label="تصميم تجريدي لعالم الألعاب">
          <div className="art-ring ring-one" />
          <div className="art-ring ring-two" />
          <div className="art-panel panel-back"><span>PLAY</span><b>YOUR<br />WORLD</b></div>
          <div className="art-panel panel-front">
            <span className="panel-label">NOVA / DIGITAL STORE</span>
            <div className="controller">
              <i className="crosshair" /><i className="stick stick-one" /><i className="stick stick-two" />
              <i className="button-dot dot-one" /><i className="button-dot dot-two" /><i className="button-dot dot-three" /><i className="button-dot dot-four" />
            </div>
            <strong>LEVEL UP</strong>
            <small>اختار لعبتك الجاية</small>
          </div>
          <div className="art-orbit orbit-top">N</div>
          <div className="art-orbit orbit-bottom">+ XP</div>
          <div className="hero-glow" />
        </div>
        <div className="hero-edge">NOVA STORE · GAMING & DIGITAL</div>
      </section>

      <section className="quick-benefits" id="advantages">
        <div><span className="benefit-symbol">01</span><p><b>اختيارات متنوعة</b><small>أشهر ألعابك في مكان واحد</small></p></div>
        <div><span className="benefit-symbol">02</span><p><b>معلومات واضحة</b><small>تفاصيل كل باقة قبل الطلب</small></p></div>
        <div><span className="benefit-symbol">03</span><p><b>تصميم سهل</b><small>تصفح مريح من الموبايل</small></p></div>
        <div><span className="benefit-symbol">04</span><p><b>متجر واحد</b><small>كل اختياراتك في مكان واحد</small></p></div>
      </section>

      <section className="products-section" id="products">
        <div className="section-title">
          <div><span className="section-kicker">تسوق حسب لعبتك</span><h2>اختار <em>باقتك</em></h2><p>استعرض الأقسام والباقات المتاحة في المعاينة.</p></div>
          <span className="product-total">06 <small>منتجات المعاينة</small></span>
        </div>
        <div className="product-controls">
          <div className="filter-list">
            {filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
          <label className="search-field"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ابحث عن لعبة أو باقة" /></label>
        </div>
        <div className="products-grid">
          {shown.map((product, index) => (
            <article className="product-card" key={product.id}>
              <button className={"product-art " + product.art} onClick={() => setSelected(product)} aria-label={"عرض " + product.title + " - " + product.game}>
                <span className="art-label">{product.label}</span>
                <div className="art-emblem"><span>{product.art === "pubg" ? "PUBG" : product.art === "fire" ? "FREE FIRE" : product.art === "football" ? "eFOOTBALL" : "CALL OF DUTY"}</span></div>
                <span className="art-bottom">NOVA DIGITAL</span>
              </button>
              <div className="product-details">
                <div className="product-game">{product.game}</div>
                <h3>{product.title}</h3>
                <div className="product-amount">{product.amount}</div>
                <p>{product.note}</p>
                <div className="product-buy">
                  <strong>السعر قريباً</strong>
                  <button onClick={() => setSelected(product)}>تفاصيل الباقة <span>←</span></button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {shown.length === 0 && <div className="no-results">مش لاقيين نتيجة مطابقة. جرّب اسم لعبة تاني.</div>}
        <p className="preview-disclaimer">المنتجات والأسعار المعروضة هنا للمعاينة. سيتم اعتماد التفاصيل قبل فتح الطلبات الفعلية.</p>
      </section>

      <section className="products-section" id="contests">
        <div className="section-title"><div><span className="section-kicker">فرصتك تكسب</span><h2>قسم <em>المسابقات</em></h2><p>مسابقات وجوائز بشروط واضحة يحددها فريق المتجر.</p></div><a className="button-secondary" href="/contests">عرض كل المسابقات ←</a></div>
        <div className="products-grid">{contests.length ? contests.slice(0,3).map((item:any)=><article className="product-card" key={item.id}><div className="product-art football"><span className="art-label">مسابقة نشطة</span><div className="art-emblem"><span>الجائزة</span></div></div><div className="product-details"><div className="product-game">قسم المسابقات</div><h3>{item.title}</h3><p>{item.description}</p><div className="product-buy"><strong>{item.prizeDescription}</strong><a href="/contests">التفاصيل ←</a></div></div></article>) : <article className="empty-section-card"><div className="empty-icon">✦</div><h3>المسابقات الجديدة قريباً</h3><p>أول ما يعلن فريق نوفا عن مسابقة، هتظهر تفاصيلها وشروطها هنا.</p></article>}</div>
      </section>

      <section className="products-section" id="team">
        <div className="section-title"><div><span className="section-kicker">فريق NovaStore</span><h2>تحدث مع <em>فريقنا</em></h2><p>اختار الشخص المناسب وافتح محادثة خاصة. تقدر تكلم أكتر من شخص في محادثات منفصلة.</p></div><a className="button-secondary" href="/messages">كل المحادثات ←</a></div>
        <div className="products-grid">{team.length ? team.map(person=><article className="product-card team-card" key={person.id}><div className="team-avatar">{person.avatarUrl?<img src={person.avatarUrl} alt="" />:person.name.slice(0,1)}</div><div className="product-details"><div className="product-game">{person.role==="ADMIN"?"إدارة المتجر":"فريق العمل"}</div><h3>{person.name}</h3><p>{person.title||"فريق خدمة العملاء"}</p><a className="button-primary" href="/messages">ابدأ محادثة ←</a></div></article>) : <article className="empty-section-card"><div className="empty-icon">◎</div><h3>فريق خدمة العملاء</h3><p>قريباً هتقدر تختار موظف أو مدير وتتواصل معاه في محادثة خاصة.</p></article>}</div>
      </section>

      <section className="promo-section">
        <div className="promo-copy"><span className="section-kicker">تجربة نوفا ستور</span><h2>اللعبة اللي بتحبها،<br /><em>وباقتك في خطوات.</em></h2><p>بنجهز تجربة تسوق منظمة تساعدك توصل للباقة اللي بتدور عليها من غير لف كتير.</p><a href="#products" className="button-primary">شوف الباقات <span>←</span></a></div>
        <div className="promo-visual"><div className="promo-disc"><span>NOVA</span><b>GAME<br />ON</b><small>YOUR NEXT MOVE</small></div><div className="promo-line line-a" /><div className="promo-line line-b" /><div className="promo-chip">NV / 026</div></div>
      </section>

      <section className="steps-section" id="steps">
        <div className="section-title"><div><span className="section-kicker">بكل بساطة</span><h2>طريقة الطلب <em>سهلة</em></h2><p>ثلاث خطوات واضحة من أول اختيارك لحد مراجعة طلبك.</p></div></div>
        <div className="steps-grid">
          <div><span>الخطوة الأولى</span><b>01</b><h3>اختار اللعبة</h3><p>حدد اللعبة اللي عايز تشحنها من الأقسام المتاحة.</p></div>
          <div><span>الخطوة الثانية</span><b>02</b><h3>اختار الباقة</h3><p>راجع الكمية وتفاصيل الباقة قبل إضافتها للسلة.</p></div>
          <div><span>الخطوة الثالثة</span><b>03</b><h3>راجع اختياراتك</h3><p>السلة حالياً للمعاينة، وسيتم تفعيل الطلب لاحقاً.</p></div>
        </div>
      </section>

      <footer className="site-footer" id="footer">
        <div className="footer-top">
          <a className="wordmark" href="#"><span className="wordmark-main">NOVA<span>STORE</span></span><small>متجر الألعاب والمنتجات الرقمية</small></a>
          <p>كل اللي يخص عالم الألعاب في مكان واحد.</p>
          <div className="footer-nav"><a href="#products">الألعاب والشحن</a><a href="/contests">المسابقات</a><a href="/messages">المحادثات</a><a href="/admin">الإدارة</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 نوفا ستور — جميع الحقوق محفوظة</span><span>مصمم للاعبين <b>✦</b></span></div>
      </footer>

      {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(event) => event.stopPropagation()}>
        <div className="drawer-heading"><div><span className="section-kicker">اختياراتك</span><h2>سلة المشتريات <small>({cart.length})</small></h2></div><button onClick={() => setCartOpen(false)} aria-label="إغلاق">×</button></div>
        {cartProducts.length ? <>{cartProducts.map((product, index) => <div className="cart-item" key={index}><div className={"cart-thumb " + product.art}>{product.art === "pubg" ? "PUBG" : product.art === "fire" ? "FF" : product.art === "football" ? "eF" : "COD"}</div><div><b>{product.game}</b><span>{product.amount}</span><small>السعر غير محدد في نسخة المعاينة</small></div><button onClick={() => setCart((items) => items.filter((_, itemIndex) => itemIndex !== index))}>حذف</button></div>)}<div className="cart-message">السلة للمعاينة فقط. لن يتم تنفيذ دفع أو إرسال طلب حقيقي في هذه المرحلة.</div></> : <div className="empty-cart"><span>◈</span><h3>السلة فارغة حالياً</h3><p>اختار باقة من المنتجات علشان تظهر هنا.</p><button className="button-primary" onClick={() => setCartOpen(false)}>تصفح الباقات</button></div>}
      </aside></div>}

      {selected && <div className="overlay modal-overlay" onClick={() => setSelected(null)}><section className="product-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-x" onClick={() => setSelected(null)} aria-label="إغلاق">×</button>
        <div className={"modal-art " + selected.art}><span>{selected.art === "pubg" ? "PUBG MOBILE" : selected.art === "fire" ? "FREE FIRE" : selected.art === "football" ? "eFOOTBALL" : "CALL OF DUTY"}</span></div>
        <div className="modal-details"><span className="section-kicker">تفاصيل الباقة</span><h2>{selected.game}</h2><h3>{selected.title}</h3><strong>{selected.amount}</strong><p>{selected.note}</p><div className="modal-price"><span>السعر</span><b>سيتم تحديده لاحقاً</b></div><button className="button-primary full-button" onClick={() => addToCart(selected)}>أضف للسلة للمعاينة <span>＋</span></button><small className="modal-note">لا يوجد دفع أو شراء فعلي في هذه النسخة.</small></div>
      </section></div>}
    </main>
  );
}
