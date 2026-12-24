"use client";

import { useMemo, useState } from "react";

const items = [
 {id:1,name:"PUBG Mobile",type:"شحن ألعاب",detail:"UC · باقات شحن متنوعة",tag:"الأكثر طلباً",icon:"🎯"},
 {id:2,name:"Free Fire",type:"شحن ألعاب",detail:"Diamonds · شحن عبر Player ID",tag:"شحن سريع",icon:"🔥"},
 {id:3,name:"eFootball",type:"شحن ألعاب",detail:"Coins · باقات مختلفة",tag:"جديد",icon:"⚽"},
 {id:4,name:"Call of Duty Mobile",type:"شحن ألعاب",detail:"CP · شحن حسب المنطقة",tag:"متاح قريباً",icon:"🎮"},
 {id:5,name:"حسابات الألعاب",type:"حسابات",detail:"قائمة حسابات بمواصفات واضحة",tag:"تصفح",icon:"🕹️"},
 {id:6,name:"إكسسوارات Gaming",type:"إكسسوارات",detail:"سماعات وماوس وكيبورد",tag:"قريباً",icon:"🎧"},
];
const filters=["الكل","شحن ألعاب","حسابات","إكسسوارات"];
export default function HomePage(){
 const [filter,setFilter]=useState("الكل");
 const [cart,setCart]=useState<number[]>([]);
 const [search,setSearch]=useState("");
 const shown=useMemo(()=>items.filter(x=>(filter==="الكل"||x.type===filter)&&x.name.toLowerCase().includes(search.toLowerCase())),[filter,search]);
 return <main className="shell" dir="rtl">
  <nav className="nav"><a className="brand" href="#"><span>Nova</span>Store<small>GAMING & DIGITAL STORE</small></a><div className="navlinks"><a href="#categories">الأقسام</a><a href="#how">كيف نشتري؟</a><a href="#footer">تواصل معنا</a></div><button className="cart" onClick={()=>alert("السلة التجريبية: "+cart.length+" عناصر. إتمام الطلب سيتم تفعيله بعد ربط قاعدة البيانات والدفع.")}>السلة <b>{cart.length}</b></button></nav>
  <section className="hero"><div className="orb orb1"/><div className="orb orb2"/><div className="hero-copy"><div className="eyebrow">✦ عالمك الرقمي يبدأ من هنا</div><h1>اللعب أقوى<br/><em>مع NovaStore</em></h1><p>وجهتك لشحن الألعاب واكتشاف منتجات الجيمينج في تجربة واحدة.</p><a className="primary" href="#categories">اكتشف الأقسام <span>←</span></a></div><div className="hero-art"><div className="ring">N</div><div className="float f1">🎮</div><div className="float f2">⚡</div><div className="float f3">✦</div></div><div className="hero-foot"><span>01 / GAMING STORE</span><span>PLAY · SHOP · LEVEL UP</span></div></section>
  <section id="categories" className="section"><div className="section-head"><div><div className="eyebrow">اختار عالمك</div><h2>اكتشف <em>الأقسام</em></h2></div><span className="muted">كل احتياجات الجيمرز في مكان واحد</span></div><div className="toolbar"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث عن لعبة أو قسم..."/><div className="filters">{filters.map(f=><button key={f} className={filter===f?"active":""} onClick={()=>setFilter(f)}>{f}</button>)}</div></div><div className="cards">{shown.map(x=><article className="game-card" key={x.id}><div className="card-top"><span>{x.icon}</span><small>{x.tag}</small></div><h3>{x.name}</h3><p>{x.detail}</p><button onClick={()=>setCart(c=>[...c,x.id])}>أضف للسلة <b>＋</b></button></article>)}</div>{shown.length===0&&<p className="muted">لا توجد نتائج مطابقة.</p>}</section>
  <section id="how" className="steps"><div><div className="eyebrow">تجربة واضحة</div><h2>تسوق <em>بسهولة</em></h2></div><div className="step"><b>01</b><strong>اختار القسم</strong><p>حدد اللعبة أو المنتج الذي تبحث عنه.</p></div><div className="step"><b>02</b><strong>راجع التفاصيل</strong><p>تأكد من الباقة والمنطقة وبيانات اللاعب.</p></div><div className="step"><b>03</b><strong>أكمل طلبك</strong><p>تابع حالة طلبك من حسابك بعد تفعيل الطلبات.</p></div></section>
  <footer id="footer"><a className="brand" href="#"><span>Nova</span>Store<small>GAMING & DIGITAL STORE</small></a><p>© {new Date().getFullYear()} NovaStore. جميع الحقوق محفوظة.</p><small>نسخة تطوير أولية — الأسعار والشراء الفعلي غير مفعّلين بعد.</small></footer>
 </main>
}
