"use client";
import {useCallback,useEffect,useState} from "react";
type Staff={id:string;name:string;title?:string;avatarUrl?:string;role:string};
type Conv={id:string;subject?:string;participants:any[];messages:any[];updatedAt:string};
export default function Messages(){
 const [staff,setStaff]=useState<Staff[]>([]),[convs,setConvs]=useState<Conv[]>([]),[selected,setSelected]=useState(""),[items,setItems]=useState<any[]>([]),[body,setBody]=useState(""),[error,setError]=useState(""),[logged,setLogged]=useState(true),[myId,setMyId]=useState(""),[myName,setMyName]=useState(""),[isStaff,setIsStaff]=useState(false);
 const load=useCallback(async()=>{const me=await fetch("/api/auth/me").then(r=>r.json());if(!me.user){setLogged(false);return;}setLogged(true);setMyId(me.user.id);setMyName(me.user.name);setIsStaff(me.user.role==="ADMIN"||me.user.role==="STAFF");const [s,c]=await Promise.all([fetch("/api/staff").then(r=>r.json()),fetch("/api/conversations").then(r=>r.json())]);setStaff(s.staff||[]);setConvs(c.conversations||[]);},[]);
 const open=useCallback(async(id:string)=>{setSelected(id);const r=await fetch("/api/conversations/"+id+"/messages");const d=await r.json();if(r.ok)setItems(d.messages||[]);else setError(d.error||"تعذر تحميل الرسائل");},[]);
 async function start(s:Staff){setError("");const r=await fetch("/api/conversations",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({staffId:s.id,subject:"محادثة مع "+s.name,message:"مرحباً، أحتاج مساعدة بخصوص المتجر."})});const d=await r.json();if(!r.ok){setError(d.error||"تعذر بدء المحادثة");return;}await load();await open(d.conversation.id);}
 async function send(){if(!body.trim()||!selected)return;const r=await fetch("/api/conversations/"+selected+"/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({body})});const d=await r.json();if(!r.ok){setError(d.error||"تعذر إرسال الرسالة");return;}setBody("");await open(selected);await load();}
 useEffect(()=>{load();},[load]);
 useEffect(()=>{if(!selected)return;const timer=setInterval(()=>{fetch("/api/conversations/"+selected+"/messages").then(r=>r.json()).then(d=>{if(d.messages)setItems(d.messages)}).catch(()=>{});},3500);return()=>clearInterval(timer);},[selected]);
 useEffect(()=>{const timer=setInterval(()=>{fetch("/api/conversations").then(r=>r.json()).then(d=>{if(d.conversations)setConvs(d.conversations)}).catch(()=>{});},7000);return()=>clearInterval(timer);},[]);
 const active=convs.find(c=>c.id===selected);
 return <main dir="rtl" style={{minHeight:"100vh",background:"radial-gradient(circle at 80% 0%,#28113d,#080611 45%)",color:"white",padding:18,fontFamily:"Arial"}}>
 <header style={{maxWidth:1180,margin:"auto",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 4px 22px"}}><a href="/" style={{color:"#e5b5ff",textDecoration:"none"}}>← العودة للمتجر</a><b style={{fontSize:20}}>NOVA<span style={{color:"#d32cff"}}>STORE</span> / {isStaff?"صندوق رسائل العملاء":"محادثاتي"}</b></header>
 <div style={{maxWidth:1180,margin:"auto",display:"grid",gridTemplateColumns:"minmax(260px,340px) 1fr",gap:15}}>
 <aside style={panel}><h2 style={{marginTop:0}}>{isStaff?"رسائل العملاء":"تحدث مع الفريق"}</h2><p style={muted}>{isStaff?"كل محادثة مرتبطة بالعميل الذي بدأها. اختر محادثة للرد مباشرة.":"تواصل بشكل خاص مع المدير أو أحد أفراد فريق الدعم."}</p>
 {!logged&&<a href="/login" style={link}>سجّل الدخول لعرض المحادثات</a>}
 {isStaff?convs.map(c=><button key={c.id} onClick={()=>open(c.id)} style={{...staffButton,borderColor:selected===c.id?"#d32cff":"#54316e"}}><span style={{flex:1,minWidth:0}}><b style={{display:"block"}}>{c.participants?.find((p:any)=>p.user?.id!==myId)?.user?.name||c.subject||"عميل"}</b><small style={{color:"#ad96c0"}}>{c.messages?.[0]?.body||"افتح المحادثة"}</small></span><small>{new Date(c.updatedAt).toLocaleDateString("ar-EG")}</small></button>):<>{staff.filter(s=>s.id!==myId).map(s=><button key={s.id} onClick={()=>start(s)} style={staffButton}><span style={avatar}>{s.avatarUrl?<img src={s.avatarUrl} alt={s.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<b>{(s.name||"ن").slice(0,1)}</b>}</span><span style={{minWidth:0,flex:1}}><b style={{display:"block",fontSize:14}}>{s.name}</b><small style={titlePill}>{s.title||(s.role==="ADMIN"?"مدير المتجر":"فريق خدمة العملاء")}</small></span></button>)}</>}
 <h3>محادثاتي</h3>{convs.map(c=><button key={c.id} onClick={()=>open(c.id)} style={{...staffButton,borderColor:selected===c.id?"#d32cff":"#54316e"}}><span style={{flex:1,textAlign:"right"}}>{c.subject||"محادثة"}</span><small>{c.messages?.[0]?.body||""}</small></button>)}
 </aside>
 <section style={{...panel,minHeight:590,display:"flex",flexDirection:"column"}}>
 <div style={{borderBottom:"1px solid #382449",paddingBottom:12}}><h2 style={{margin:"0 0 5px"}}>{selected?(active?.subject||"محادثة خاصة"):"اختر محادثة"}</h2><small style={{color:"#a98dbb"}}>{selected?"الرسائل خاصة بينك وبين الطرف الآخر وتتحدث تلقائياً.":"ستظهر الرسائل هنا."}</small></div>
 {error&&<p style={{color:"#ff9bb0"}}>{error}</p>}
 <div style={{flex:1,overflowY:"auto",padding:"14px 2px",display:"flex",flexDirection:"column",gap:9}}>
 {items.map(m=><div key={m.id} style={{alignSelf:m.senderId===myId?"flex-start":"flex-end",maxWidth:"82%",background:m.senderId===myId?"linear-gradient(140deg,#4b1b6a,#28123d)":"#1a2630",border:"1px solid #54356b",borderRadius:15,padding:"11px 14px",lineHeight:1.7}}><small style={{display:"block",color:"#e1b6fa",fontWeight:800,marginBottom:3}}>{m.sender?.name||(m.senderId===myId?myName:"فريق NOVA")}</small><div style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{m.body}</div><small style={{display:"block",color:"#a994b8",marginTop:5,fontSize:10}}>{new Date(m.createdAt).toLocaleString("ar-EG")}</small></div>)}
 {!items.length&&selected&&<p style={muted}>ابدأ المحادثة بكتابة رسالتك الأولى.</p>}
 </div>
 {selected&&<div style={{display:"flex",gap:8,borderTop:"1px solid #382449",paddingTop:12}}><input value={body} onChange={e=>setBody(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}}} placeholder="اكتب رسالتك..." style={{...input,flex:1}}/><button onClick={send} style={button}>إرسال</button></div>}
 </section></div>
 <style jsx>{`@media(max-width:720px){div[style*="grid-template-columns: minmax"]{grid-template-columns:1fr!important}}`}</style>
 </main>
}
const panel:any={background:"#130c1e",border:"1px solid #43255c",borderRadius:16,padding:18};
const muted:any={color:"#b49bc7",fontSize:13,lineHeight:1.8};
const link:any={color:"#e4aaff"};
const staffButton:any={display:"flex",alignItems:"center",gap:10,width:"100%",padding:11,margin:"8px 0",background:"#21132f",border:"1px solid #54316e",borderRadius:10,color:"white",textAlign:"right",cursor:"pointer"};
const avatar:any={width:46,height:46,minWidth:46,borderRadius:14,display:"grid",placeItems:"center",overflow:"hidden",background:"#542078"};
const titlePill:any={display:"inline-block",marginTop:5,padding:"4px 9px",borderRadius:20,background:"#3d1c55",border:"1px solid #8753a5",color:"#eacaff",fontSize:10,fontWeight:800};
const input:any={background:"#0b0812",border:"1px solid #56346e",borderRadius:10,padding:13,color:"white"};
const button:any={background:"#c52cff",border:0,borderRadius:10,padding:"10px 20px",color:"white",fontWeight:800};
