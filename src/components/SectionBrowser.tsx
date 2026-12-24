"use client";
import {useEffect,useMemo,useState} from "react";
import {useParams} from "next/navigation";

const sectionLabels:Record<string,string>={ACCOUNT:"بيع الحسابات",TOP_UP:"الشحن",ACCESSORIES:"الإكسسوارات"};
type Game={id:string;name:string;imageUrl?:string|null;sections:string[]};
type Product={id:string;name:string;description?:string|null;price:number|string;discountPercent:number;imageUrl?:string|null;videoUrl?:string|null;game?:{name:string}|null;images?:{url:string}[]};
export default function SectionBrowser({gameMode=false}:{gameMode?:boolean}){
 const params=useParams<{section:string;gameId?:string}>();
 const section=String(params.section||"").toUpperCase(),gameId=gameMode?String(params.gameId||""):"";
 const [games,setGames]=useState<Game[]>([]),[products,setProducts]=useState<Product[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState("");
 const valid=!!sectionLabels[section];
 useEffect(()=>{if(!valid){setLoading(false);setError("القسم غير موجود");return;}
  setLoading(true);setError("");
  const gameUrl="/api/games?section="+encodeURIComponent(section);
  const productUrl="/api/products?section="+encodeURIComponent(section)+(gameId?"&gameId="+encodeURIComponent(gameId):"&ungrouped=1");
  Promise.all([fetch(gameUrl).then(r=>r.json()),fetch(productUrl).then(r=>r.json())]).then(([g,p])=>{
   const list:Game[]=g.data||[];setGames(list);setProducts(p.products||[]);
   if(gameId&&!list.some(x=>x.id===gameId))setError("اللعبة غير متاحة داخل هذا القسم");
  }).catch(()=>setError("تعذر تحميل محتوى القسم. حاول مرة أخرى.")).finally(()=>setLoading(false));
 },[section,gameId,valid]);
 const currentGame=games.find(g=>g.id===gameId);
 const heading=gameMode?(currentGame?.name||"منتجات اللعبة"):sectionLabels[section];
 const title=useMemo(()=>gameMode?"منتجات "+heading:"ألعاب "+heading,[gameMode,heading]);
 return <main className="nova" dir="rtl">
  <header className="nova-header"><a className="nova-logo" href="/"><b>NOVA<span>STORE</span></b><small>متجر الألعاب والمنتجات الرقمية</small></a><a className="nova-secondary" href={gameMode?"/section/"+section:"/"}>{gameMode?"العودة للألعاب":"العودة للرئيسية"}</a></header>
  <section className="nova-section" style={{minHeight:"65vh"}}>
   <div className="nova-heading"><div><span className="nova-kicker">NOVA STORE / {sectionLabels[section]||"القسم"}</span><h1>{title}</h1><p>{gameMode?"المنتجات المضافة لهذه اللعبة داخل قسم "+sectionLabels[section]+" فقط.":"اختار اللعبة لعرض المنتجات الخاصة بها داخل هذا القسم."}</p></div></div>
   {loading?<p className="nova-empty">جارٍ تحميل المحتوى...</p>:error?<div className="nova-empty-card"><h3>{error}</h3><a className="nova-primary" href={gameMode?"/section/"+section:"/"}>رجوع</a></div>:gameMode?
    <div className="nova-grid">{products.map(p=>{const price=Number(p.price)||0,discount=Number(p.discountPercent)||0,final=Math.round(price*(1-discount/100)),image=p.imageUrl||p.images?.[0]?.url;return <article className="nova-card" key={p.id}><a className={"nova-art "+(image?"has-cover":"")} href={"/product/"+encodeURIComponent(p.id)} style={image?{backgroundImage:"linear-gradient(180deg,#09061110,#09061188),url("+JSON.stringify(image)+")"}:undefined}>{!image&&<><b>{currentGame?.name||"NOVA"}</b><small>NOVA STORE</small></>}</a><div className="nova-card-body"><small>منتج رقمي</small><h3>{p.name}</h3><p className="nova-product-description">{p.description||"اكتشف تفاصيل المنتج ومميزاته من صفحة التفاصيل."}</p><div className="nova-card-pricing"><div className="nova-price-stack"><div className="nova-price-line"><strong className="nova-final-price">{price?final.toLocaleString("ar-EG")+" جنيه":"السعر يحدد لاحقاً"}</strong>{discount>0&&<del className="nova-old-price">{price.toLocaleString("ar-EG")} جنيه</del>}</div><small className="nova-final-caption">{discount>0?"السعر النهائي بعد الخصم":"السعر النهائي"}</small></div><a href={"/product/"+encodeURIComponent(p.id)}>التفاصيل ←</a></div></div></article>})}{!products.length&&<p className="nova-empty">لا توجد منتجات مضافة لهذه اللعبة في هذا القسم حتى الآن.</p>}</div>
    :<><div className="nova-grid">{games.map(g=><a className="nova-card" key={g.id} href={"/section/"+section+"/"+g.id} style={{textDecoration:"none"}}><div className="nova-art">{g.imageUrl?<img src={g.imageUrl} alt={g.name} style={{width:"100%",height:"100%",objectFit:"contain",padding:20}}/>:<b>{g.name}</b>}<small>NOVA STORE</small></div><div className="nova-card-body"><h3>{g.name}</h3><p>{sectionLabels[section]} — استعرض المنتجات المتاحة للعبة.</p><strong>عرض المنتجات ←</strong></div></a>)}</div>{!games.length&&<p className="nova-empty">لا توجد ألعاب مضافة لهذا القسم حالياً.</p>}{products.length>0&&<><div className="nova-heading" style={{marginTop:35}}><div><span className="nova-kicker">منتجات بدون لعبة محددة</span><h2>منتجات أخرى في القسم</h2><p>المنتجات القديمة التي لم يتم ربطها بلعبة تظل ظاهرة هنا.</p></div></div><div className="nova-grid">{products.map(p=><article className="nova-card" key={p.id}><a className="nova-art" href={"/product/"+encodeURIComponent(p.id)}>{p.imageUrl?<img src={p.imageUrl} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<b>{p.name}</b>}</a><div className="nova-card-body"><h3>{p.name}</h3><p>{p.description||"منتج رقمي"}</p><a href={"/product/"+encodeURIComponent(p.id)}>التفاصيل ←</a></div></article>)}</div></>}</>}
  </section>
  <footer className="nova-footer"><a className="nova-logo" href="/"><b>NOVA<span>STORE</span></b><small>PLAY • COMPETE • LEVEL UP</small></a><small>© 2026 نوفا ستور — جميع الحقوق محفوظة</small></footer>
 </main>;
}
