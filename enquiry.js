/* Himalayan Trek Planner — free trek plan enquiry (WhatsApp primary, email fallback) */
(function(){
"use strict";
var WA="918219412043", EMAIL="himalayantrekplanner@gmail.com";
/* Google Analytics 4 — Measurement ID G-CCNG3RRVK8 (direct gtag; GTM container alone sent no data) */
window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments);}
if(!window.__htpGoogleTag){
 window.__htpGoogleTag="G-CCNG3RRVK8";
 var gs=document.createElement("script");gs.async=true;
 gs.src="https://www.googletagmanager.com/gtag/js?id=G-CCNG3RRVK8";
 (document.head||document.documentElement).appendChild(gs);
 gtag('js',new Date());
 gtag('config','G-CCNG3RRVK8');
}
function track(name,params){
 try{
  var ev={event:name};if(params)for(var k in params)ev[k]=params[k];
  window.dataLayer.push(ev);
  gtag('event',name,params||{});
 }catch(e){}
}
var hi=/\/hi\//.test(location.pathname)||document.documentElement.lang==="hi";
var T=hi?{
 btn:"मेरा फ्री ट्रेक प्लान बनाएं →",short:"फ्री ट्रेक प्लान →",
 sub:"लोकल एक्सपर्ट से बात करें — हम आपको भरोसेमंद लोकल ऑपरेटर व गाइड से जोड़ेंगे। पूछने के लिए कोई एडवांस नहीं।",
 title:"मेरा फ्री ट्रेक प्लान बनाएं",name:"आपका नाम *",phone:"WhatsApp नंबर *",trek:"ट्रेक / जगह *",
 dates:"तारीख / महीना",group:"ग्रुप साइज़ (लोग)",city:"शुरुआती शहर",budget:"बजट / स्टाइल (DIY या गाइडेड)",
 msg:"मैसेज (वैकल्पिक)",send:"WhatsApp पर भेजें →",email:"ईमेल से भेजें",copy:"एनक्वायरी कॉपी करें",copied:"कॉपी हो गया ✓",
 note:"भेजने पर आपका WhatsApp (या ईमेल ऐप) खुलेगा — मैसेज वहीं से जाएगा।",
 priv:"आपकी जानकारी सिर्फ आपका ट्रेक प्लान करने और लोकल ऑपरेटर से जोड़ने के लिए इस्तेमाल होगी।",
 errName:"कृपया अपना नाम लिखें।",errPhone:"सही 10-अंकों का WhatsApp नंबर लिखें।",errTrek:"कृपया ट्रेक / जगह लिखें।",
 hello:"नमस्ते! मुझे फ्री ट्रेक प्लान चाहिए।",close:"बंद करें"
}:{
 btn:"Get My Free Trek Plan →",short:"Free Trek Plan →",
 sub:"Talk to a local expert — we connect you with trusted local operators & guides. No advance needed to enquire.",
 title:"Get My Free Trek Plan",name:"Your name *",phone:"WhatsApp number *",trek:"Trek / place *",
 dates:"Dates / month",group:"Group size (people)",city:"Starting city",budget:"Budget / style (DIY or guided)",
 msg:"Message (optional)",send:"Send on WhatsApp →",email:"Send by email",copy:"Copy enquiry",copied:"Copied ✓",
 note:"Sending opens your WhatsApp (or email app) — the message goes from there.",
 priv:"Your details are used only to plan your trek and connect you with a local operator.",
 errName:"Please enter your name.",errPhone:"Please enter a valid 10-digit WhatsApp number.",errTrek:"Please enter the trek / place.",
 hello:"Hi! I want a free trek plan.",close:"Close"
};
var css=[
".htp-enq-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:linear-gradient(145deg,#e07b2a,#c85f14);color:#fff!important;border:none;border-radius:999px;padding:13px 22px;font:inherit;font-weight:800;font-size:1rem;min-height:50px;cursor:pointer;text-decoration:none;box-shadow:0 8px 20px rgba(200,95,20,.35)}",
".htp-enq-btn:active{transform:scale(.98)}",
".htp-enq-block{margin:18px 0;padding:18px;border:1px solid #e8d9bd;border-radius:16px;background:linear-gradient(150deg,#fff7e8,#fdf1dc);text-align:center}",
".htp-enq-block p{margin:10px auto 0;max-width:52ch;font-size:.92rem;color:#5b5342}",
".htp-enq-hero{margin-top:2px}",
".htp-enq-calc{width:100%;margin:14px 0 4px}",
".htp-enq-calc-sub{font-size:.85rem;color:#6b6350;margin:8px 0 0;text-align:center}",
".htp-enq-side{width:100%;margin:0 0 14px;padding:12px 14px;font-size:.95rem}",
".htp-enq-bar{position:fixed;left:0;right:0;bottom:0;z-index:60;display:none;align-items:center;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,253,246,.97);border-top:1px solid #e3dcc8;box-shadow:0 -8px 24px rgba(20,52,47,.16)}",
".htp-enq-bar .htp-enq-btn{flex:1;padding:12px 14px}",
".htp-enq-x{flex:none;width:40px;height:40px;border:1px solid #ddd3ba;background:#fff;border-radius:12px;font-size:1.05rem;cursor:pointer;color:#6b6350}",
"@media(max-width:899px){.htp-enq-bar{display:flex}body.htp-enq-pad{padding-bottom:84px}}",
".mobile-bar .htp-enq-btn{flex:1.2;padding:10px 8px;font-size:.9rem;min-height:46px}",
".htp-enq-overlay{position:fixed;inset:0;z-index:200;background:rgba(10,30,27,.55);display:none;align-items:flex-end;justify-content:center}",
".htp-enq-overlay.open{display:flex}",
".htp-enq-sheet{background:#fffdf6;width:100%;max-width:560px;max-height:92dvh;overflow-y:auto;border-radius:22px 22px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom));box-sizing:border-box}",
"@media(min-width:640px){.htp-enq-overlay{align-items:center;padding:18px}.htp-enq-sheet{border-radius:22px}}",
".htp-enq-sheet h2{margin:0 40px 4px 0;font-size:1.35rem;color:#14342f}",
".htp-enq-sheet .sub{margin:0 0 16px;font-size:.92rem;color:#5b5342}",
".htp-enq-close{float:right;width:42px;height:42px;border:1px solid #ddd3ba;background:#fff;border-radius:12px;font-size:1.1rem;cursor:pointer}",
".htp-enq-grid{display:grid;gap:12px}",
"@media(min-width:520px){.htp-enq-grid{grid-template-columns:1fr 1fr}.htp-enq-grid .full{grid-column:1/-1}}",
".htp-enq-grid label{display:block;font-size:.88rem;font-weight:700;color:#14342f;margin-bottom:5px}",
".htp-enq-grid input,.htp-enq-grid textarea{width:100%;box-sizing:border-box;padding:12px;border:1px solid #cfc6ab;border-radius:12px;font:inherit;font-size:1rem;background:#fff;min-height:48px}",
".htp-enq-err{display:none;color:#b3261e;font-weight:700;font-size:.92rem;margin:12px 0 0}",
".htp-enq-send{width:100%;margin-top:16px;background:linear-gradient(145deg,#25a35a,#128c4a);box-shadow:0 8px 20px rgba(18,140,74,.35)}",
".htp-enq-alt{display:flex;gap:10px;margin-top:10px}",
".htp-enq-alt button{flex:1;padding:12px 8px;border:1px solid #cfc6ab;background:#fff;border-radius:999px;font:inherit;font-weight:700;cursor:pointer;min-height:48px;color:#14342f}",
".htp-enq-note{font-size:.85rem;color:#6b6350;margin:14px 0 0}",
".htp-enq-priv{font-size:.82rem;color:#6b6350;margin:6px 0 0}"
].join("\n");
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
function pageTrek(){
 var h1=document.querySelector("h1");
 if(!h1||document.getElementById("totalAmt"))return "";
 return h1.textContent.replace(/\s+/g," ").trim()
  .replace(/\s*(Trek Cost|Cost|Budget|Guide|ट्रेक खर्च|खर्च|बजट|गाइड).*$/i,"").trim();
}
function calcContext(){
 var c={};
 var ps=document.getElementById("planSearch");
 if(ps&&ps.value.trim())c.trek=ps.value.trim();
 var hub=document.getElementById("hub"),road=document.getElementById("roadHub");
 var sel=(hub&&hub.value)?hub:((road&&road.value)?road:null);
 if(sel&&sel.selectedOptions&&sel.selectedOptions[0])c.city=sel.selectedOptions[0].textContent.trim();
 var g=document.getElementById("trekGroup"),r=document.getElementById("riders");
 if(g&&g.value&&c.trek)c.group=g.value; else if(r&&r.value&&c.trek)c.group=r.value;
 var sty=document.getElementById("trekStyle"),stay=document.getElementById("stayStyle");
 var s=(sty&&sty.value)?sty:((stay&&stay.value)?stay:null);
 if(s&&s.selectedOptions&&s.selectedOptions[0])c.budget=s.selectedOptions[0].textContent.trim();
 var tot=document.getElementById("totalAmt"),per=document.getElementById("perPersonAmt");
 if(tot&&tot.textContent.trim()&&tot.textContent.trim()!=="—"&&c.trek){
   c.estimate=tot.textContent.trim()+(per&&per.textContent.trim()?" ("+per.textContent.trim()+")":"");
   c.budget=(c.budget?c.budget+" · ":"")+(hi?"कैलकुलेटर अनुमान: ":"Calculator estimate: ")+c.estimate;
 }
 var sd=document.getElementById("startDate");
 if(sd&&sd.value)c.dates=sd.value;
 return c;
}
var overlay,fields={},errBox,lastFocus=null;
function buildForm(){
 overlay=el("div","htp-enq-overlay");overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");overlay.setAttribute("aria-label",T.title);
 var sheet=el("div","htp-enq-sheet");
 var close=el("button","htp-enq-close","✕");close.type="button";close.setAttribute("aria-label",T.close);
 close.onclick=hide;sheet.appendChild(close);
 sheet.appendChild(el("h2",null,T.title));
 sheet.appendChild(el("p","sub",T.sub));
 var grid=el("div","htp-enq-grid");
 [["name",T.name,"text","name"],["phone",T.phone,"tel","tel"],["trek",T.trek,"text",""],
  ["dates",T.dates,"text",""],["group",T.group,"number",""],["city",T.city,"text",""],
  ["budget",T.budget,"text",""]].forEach(function(f){
   var w=el("div",f[0]==="trek"||f[0]==="budget"?"full":null);
   var lab=el("label",null,f[1]);lab.htmlFor="htpEnq_"+f[0];w.appendChild(lab);
   var inp=document.createElement("input");inp.id="htpEnq_"+f[0];inp.type=f[2];
   if(f[3])inp.autocomplete=f[3];
   if(f[0]==="phone"){inp.inputMode="tel";inp.placeholder="+91 …"}
   if(f[0]==="group"){inp.min="1";inp.inputMode="numeric"}
   w.appendChild(inp);grid.appendChild(w);fields[f[0]]=inp;
 });
 var w=el("div","full");var lab=el("label",null,T.msg);lab.htmlFor="htpEnq_msg";w.appendChild(lab);
 var ta=document.createElement("textarea");ta.id="htpEnq_msg";ta.rows=3;w.appendChild(ta);grid.appendChild(w);fields.msg=ta;
 sheet.appendChild(grid);
 errBox=el("p","htp-enq-err");errBox.setAttribute("role","alert");sheet.appendChild(errBox);
 var send=el("button","htp-enq-btn htp-enq-send",T.send);send.type="button";send.onclick=function(){submit("wa")};sheet.appendChild(send);
 var alt=el("div","htp-enq-alt");
 var em=el("button",null,T.email);em.type="button";em.onclick=function(){submit("email")};
 var cp=el("button",null,T.copy);cp.type="button";cp.onclick=function(){submit("copy",cp)};
 alt.appendChild(em);alt.appendChild(cp);sheet.appendChild(alt);
 sheet.appendChild(el("p","htp-enq-note",T.note));
 sheet.appendChild(el("p","htp-enq-priv","🔒 "+T.priv));
 overlay.appendChild(sheet);
 overlay.addEventListener("click",function(e){if(e.target===overlay)hide()});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&overlay.classList.contains("open"))hide()});
 document.body.appendChild(overlay);
}
function validate(){
 var name=fields.name.value.trim(),phone=fields.phone.value.replace(/[^\d+]/g,""),trek=fields.trek.value.trim();
 var digits=phone.replace(/\D/g,"");if(digits.length===12&&digits.indexOf("91")===0)digits=digits.slice(2);
 var err=!name?T.errName:(!/^[6-9]\d{9}$/.test(digits)?T.errPhone:(!trek?T.errTrek:""));
 errBox.textContent=err;errBox.style.display=err?"block":"none";
 if(err){(!name?fields.name:(!/^[6-9]\d{9}$/.test(digits)?fields.phone:fields.trek)).focus();return null}
 return{name:name,phone:"+91 "+digits,trek:trek};
}
function message(v){
 var L=[T.hello,"",
  (hi?"नाम: ":"Name: ")+v.name,
  "WhatsApp: "+v.phone,
  (hi?"ट्रेक: ":"Trek: ")+v.trek];
 if(fields.dates.value.trim())L.push((hi?"तारीख/महीना: ":"Dates/month: ")+fields.dates.value.trim());
 if(fields.group.value.trim())L.push((hi?"ग्रुप: ":"Group: ")+fields.group.value.trim()+(hi?" लोग":" people"));
 if(fields.city.value.trim())L.push((hi?"शुरुआती शहर: ":"Starting city: ")+fields.city.value.trim());
 if(fields.budget.value.trim())L.push((hi?"बजट/स्टाइल: ":"Budget/style: ")+fields.budget.value.trim());
 if(fields.msg.value.trim())L.push((hi?"मैसेज: ":"Message: ")+fields.msg.value.trim());
 L.push("",(hi?"पेज: ":"Page: ")+location.href);
 return L.join("\n");
}
function submit(kind,btn){
 var v=validate();if(!v)return;
 var m=message(v);
 track("generate_lead",{method:kind,trek:v.trek,page_path:location.pathname});
 if(kind==="wa")window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(m),"_blank","noopener");
 else if(kind==="email")location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent((hi?"फ्री ट्रेक प्लान एनक्वायरी — ":"Free trek plan enquiry — ")+v.trek)+"&body="+encodeURIComponent(m);
 else if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(m).then(function(){btn.textContent=T.copied;setTimeout(function(){btn.textContent=T.copy},2500)});
 }
}
function show(ctx){
 if(!overlay)buildForm();
 ctx=ctx||{};
 var c=calcContext();
 var pre={trek:ctx.trek||c.trek||pageTrek(),dates:c.dates||"",group:c.group||"",
          city:c.city||"",budget:c.budget||""};
 ["trek","dates","group","city","budget"].forEach(function(k){if(pre[k])fields[k].value=pre[k]});
 errBox.style.display="none";
 lastFocus=document.activeElement;
 overlay.classList.add("open");document.body.style.overflow="hidden";
 (fields.name.value?fields.phone:fields.name).focus();
}
function hide(){overlay.classList.remove("open");document.body.style.overflow="";if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function btn(cls,label){var b=el("button","htp-enq-btn "+(cls||""),label||T.btn);b.type="button";b.onclick=function(){track("enquiry_click",{enquiry_location:cls||"sticky_or_block",page_path:location.pathname});show()};return b}
function block(){
 var d=el("div","htp-enq-block");d.appendChild(btn());d.appendChild(el("p",null,T.sub));return d;
}
function init(){
 /* hero (homepage) */
 var heroNav=document.querySelector(".hero-nav");
 if(heroNav)heroNav.appendChild(btn("htp-enq-hero"));
 /* calculator result */
 var totalBox=document.querySelector(".total-box");
 if(totalBox){
   var wrap=el("div");wrap.appendChild(btn("htp-enq-calc"));
   wrap.appendChild(el("p","htp-enq-calc-sub",T.sub));
   totalBox.parentNode.insertBefore(wrap,totalBox.nextSibling);
 }
 /* guide middle: after first (cost) table */
 var table=document.querySelector("main table, table");
 if(table&&!totalBox){
   var anchor=table.closest&&table.closest(".table-wrap,.tbl-wrap")?table.closest(".table-wrap,.tbl-wrap"):table;
   anchor.parentNode.insertBefore(block(),anchor.nextSibling);
 }
 /* end of page: before footer */
 var footer=document.querySelector("footer");
 if(footer)footer.parentNode.insertBefore(block(),footer);
 /* sidebar */
 var sideFoot=document.querySelector(".htp-sidebar-foot");
 if(sideFoot)sideFoot.insertBefore(btn("htp-enq-side"),sideFoot.firstChild);
 /* emergency contacts link in sidebar + footer (site-wide) */
 var emHref="emergency-contacts.html", emLabel=hi?"\u0906\u092a\u093e\u0924\u0915\u093e\u0932\u0940\u0928 \u0938\u0902\u092a\u0930\u094d\u0915":"Emergency contacts";
 if(!document.querySelector('a[href$="'+emHref+'"]')){
   if(sideFoot){var emSide=el("a","htp-enq-emergency","\u26a0 "+emLabel);emSide.href=emHref;emSide.style.cssText="display:block;margin:0 0 12px;font-weight:800;color:#b3261e";sideFoot.insertBefore(emSide,sideFoot.firstChild);}
   if(footer){var emP=el("p");var emA=el("a",null,"\u26a0 "+emLabel+" \u2014 112");emA.href=emHref;emP.appendChild(emA);footer.appendChild(emP);}
 }
 /* analytics privacy line in footer */
 if(footer&&!footer.querySelector(".htp-privacy-note")){
  var pv=el("p","htp-privacy-note",hi?"हम विज़िटर गिनने और गाइड बेहतर बनाने के लिए Google Analytics (कुकीज़) इस्तेमाल करते हैं। एनक्वायरी की जानकारी सिर्फ हमारे WhatsApp/ईमेल पर जाती है।":"We use Google Analytics (cookies) to count visitors and improve our guides. Enquiry details go only to our WhatsApp/email.");
  pv.style.cssText="font-size:.8rem;opacity:.75;margin-top:8px";
  footer.appendChild(pv);
 }
 /* sticky mobile bar */
 var mobileBar=document.querySelector(".mobile-bar");
 if(mobileBar){
   mobileBar.appendChild(btn("",T.short));
 }else if(!sessionStorage.getItem("htpEnqDismissed")){
   var bar=el("div","htp-enq-bar");bar.appendChild(btn());
   var x=el("button","htp-enq-x","✕");x.type="button";x.setAttribute("aria-label",T.close);
   x.onclick=function(){bar.remove();document.body.classList.remove("htp-enq-pad");try{sessionStorage.setItem("htpEnqDismissed","1")}catch(e){}};
   bar.appendChild(x);document.body.appendChild(bar);document.body.classList.add("htp-enq-pad");
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
