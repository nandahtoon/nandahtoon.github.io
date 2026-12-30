"use strict";
const content=window.NOTEBOOK_CONTENT, byId=new Map(content.plan.map(r=>[r[0],r])), notes=new Map(content.notes.map(r=>[r[0],r]));
const pages=content.chapters.flatMap(c=>c[3].map(id=>({chapter:c,row:byId.get(id),note:notes.get(id),slide:content.visuals.find(s=>s.objectives.includes(id))})));
const key="itil5-notebook-v1"; const validId=id=>pages.some(p=>p.row[0]===id);
let saved={},storageAvailable=true;try{saved=JSON.parse(localStorage.getItem(key)||"{}")||{};if(!saved.id){const previous=JSON.parse(localStorage.getItem("svc-learning-public-v1")||"{}");if(validId(previous?.bookObjectiveId))saved.id=previous.bookObjectiveId}}catch{storageAvailable=false}
let state={id:validId(saved.id)?saved.id:pages[0].row[0],lang:saved.lang==="mm"?"mm":"en",theme:saved.theme==="night"?"night":"parchment"};
let opened=true;
let toolbarTimer=0;
const $=s=>document.querySelector(s),book=$("#book"),toc=$("#toc"),tools=$("#tools");
const t=(en,mm)=>state.lang==="mm"?mm:en;
const topbar=$(".deskbar"),revealTools=$("#reveal-tools");
function hideTopBar(){
  if(toc.open||topbar.contains(document.activeElement)&&document.activeElement.matches(":focus-visible"))return;
  topbar.dataset.hidden="true";topbar.inert=true;
  revealTools.hidden=false;revealTools.setAttribute("aria-expanded","false");
}
function showTopBar(){
  clearTimeout(toolbarTimer);
  topbar.dataset.hidden="false";topbar.inert=false;
  revealTools.hidden=true;revealTools.setAttribute("aria-expanded","true");
  revealTools.setAttribute("aria-label",t("Show reading controls","ဖတ်ရှုရန် ထိန်းချုပ်မှုများ ပြရန်"));
  if(!toc.open)toolbarTimer=setTimeout(hideTopBar,4200);
}
revealTools.addEventListener("click",e=>{showTopBar();if(e.detail===0)tools.querySelector("button")?.focus();else book.focus({preventScroll:true})});
topbar.addEventListener("focusin",showTopBar);
topbar.addEventListener("focusout",()=>queueMicrotask(()=>{if(topbar.dataset.hidden!=="true"&&!topbar.contains(document.activeElement))showTopBar()}));
topbar.addEventListener("pointerenter",()=>{if(topbar.dataset.hidden!=="true")showTopBar()});
topbar.addEventListener("pointerleave",()=>{if(topbar.dataset.hidden!=="true")showTopBar()});
toc.addEventListener("close",showTopBar);
book.addEventListener("click",e=>{if(!e.target.closest("button,a,summary,details,input,select,textarea")&&!window.getSelection()?.toString())showTopBar()});
function node(tag,cls,value){const x=document.createElement(tag);if(cls)x.className=cls;if(value!==undefined)x.textContent=value;return x}
function put(parent,...children){parent.append(...children);return parent}
function button(label,fn,cls=""){const b=node("button",cls,label);b.type="button";b.onclick=fn;return b}
const paths={back:"m15 4-8 8 8 8",next:"m9 4 8 8-8 8",toc:"M5 4v16M5 6h5M5 12h5M5 18h5M10 4h10v4H10zM10 10h10v4H10zM10 16h10v4H10z",close:"m5 5 14 14M19 5 5 19",book:"M3 4h7l2 2 2-2h7v16h-7l-2 2-2-2H3zM12 6v16",cover:"M5 3h14v18H5zM8 3v18",check:"m4 12 5 5L20 6"};
function control(name,label,fn){const b=button("",fn,"icon-control");b.title=label;b.setAttribute("aria-label",label);const s=document.createElementNS("http://www.w3.org/2000/svg","svg"),p=document.createElementNS(s.namespaceURI,"path");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("aria-hidden","true");p.setAttribute("d",paths[name]);p.setAttribute("fill","none");p.setAttribute("stroke","currentColor");p.setAttribute("stroke-width","1.8");p.setAttribute("stroke-linecap","round");p.setAttribute("stroke-linejoin","round");s.append(p);b.append(s);return b}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{storageAvailable=false}document.documentElement.dataset.theme=state.theme;document.documentElement.lang=t("en","my")}
function index(){return Math.max(0,pages.findIndex(p=>p.row[0]===state.id))}
function openPage(i,animate=false){if(!Number.isInteger(i)||i<0||i>=pages.length)return;const old=index();state.id=pages[i].row[0];opened=true;save();render(animate&&i!==old?(i>old?"forward":"backward"):"");book.focus({preventScroll:true});$("#announcement").textContent=t("Page ","စာမျက်နှာ ")+(i+1)+" / "+pages.length}
function renderTools(){
  tools.replaceChildren();
  const tree=control("toc",t("Table of contents","မာတိကာ"),showToc);
  tree.setAttribute("aria-haspopup","dialog");
  const lang=button("",()=>{state.lang=t("mm","en");save();render();},"language");
  lang.replaceChildren(node("span",state.lang==="en"?"selected":"","ENG"),node("span","slash","/"),node("span",state.lang==="mm"?"selected":"","MY"));
  lang.setAttribute("aria-label",t("English selected. Switch to Myanmar","မြန်မာ ရွေးထားသည်။ English သို့ ပြောင်းရန်"));
  tools.append(tree,lang);
}
function themeTags(){
  const rail=node("div","theme-tags");rail.setAttribute("role","group");rail.setAttribute("aria-label",t("Paper themes","စာရွက်အရောင်"));
  for(const [id,label] of [["parchment","Parchment"],["night","NightInk"]]){
    const b=button("",()=>{state.theme=id;save();rail.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.theme===id)));},"paper-tag");
    b.dataset.theme=id;b.title=label;b.setAttribute("aria-label",label);b.setAttribute("aria-pressed",String(state.theme===id));b.append(node("span","tag-label",label));rail.append(b);
  }
  return rail;
}
function cover(){const c=put(node("article","physical-cover"),node("div","cover-ornament","◇"),node("p","edition","FOUNDATION · STUDY EDITION"),node("h1","","ITIL 5"),node("h2","",t("The Study Notebook","လေ့လာရေး မှတ်စုစာအုပ်")),node("div","cover-rule"),node("p","",t("95 objectives · 10 chapters · 36 concept diagrams","သင်ရိုးအချက် ၉၅ · အခန်း ၁၀ · ပုံပြချက် ၃၆")),node("p","cover-sub",t("Independent bilingual learning companion","လွတ်လပ်သော နှစ်ဘာသာ လေ့လာရေးစာအုပ်")),button(t("Open notebook","စာအုပ် ဖွင့်ရန်"),()=>openPage(index()),"cover-open"),button(t("Table of contents","မာတိကာ"),showToc,"cover-toc"),node("small","",t("Reading place: page ","ဖတ်လက်စ စာမျက်နှာ ")+(index()+1)));book.append(c)}
function nav(i,cls){const prev=control("back",t("Previous page","ယခင်စာမျက်နှာ"),()=>openPage(i-1,true)),next=control("next",t("Next page","နောက်စာမျက်နှာ"),()=>openPage(i+1,true));prev.disabled=i===0;next.disabled=i===pages.length-1;const n=put(node("nav",cls),prev,node("span","folio",String(i+1).padStart(2,"0")+" / "+pages.length),next);n.setAttribute("aria-label",t("Page navigation","စာမျက်နှာပြောင်းရန်"));return n}
function reader(direction){const i=index(),p=pages[i],r=p.row,n=p.note,s=p.slide;const running=put(node("div","running"),node("span","",t("CHAPTER ","အခန်း ")+String(p.chapter[0]).padStart(2,"0")+" · "+t(p.chapter[1],p.chapter[2])),node("span","",r[0]+" · BL"+r[2]));const alt=node("p","",t(n[2],n[1]));alt.lang=t("my","en");const left=put(node("section","leaf lesson"),running,node("h1","",t(r[3],r[4])),node("p","kicker",t("KEY IDEA","အဓိကအယူအဆ")),node("p","explanation",t(n[1],n[2])),put(node("details","translation"),node("summary","",t("Read in Myanmar","English ဖြင့် ဖတ်ရန်")),alt),node("div","leaf-footer",t("Study notes","လေ့လာမှု မှတ်စု")+" · "+(i+1)));
const right=put(node("section","leaf recall"),node("p","kicker",t("ACTIVE RECALL","မကြည့်ဘဲ ပြန်မှတ်ရန်")),node("h2","",t(n[3],n[4])),node("p","hint",t("Explain without looking, then check the suggested answer.","မကြည့်ဘဲ ပြန်ရှင်းပြီးမှ နမူနာအဖြေကို စစ်ပါ။")),put(node("details","answer"),node("summary","",t("Reveal answer","အဖြေ ကြည့်ရန်")),node("p","",t(n[5],n[6]))));
if(s){const fig=put(node("details","diagram"),node("summary","",t("Visual memory aid","ပုံဖြင့် မှတ်ဉာဏ်ကူ")+" · "+t(...s.title)),visualDiagram(s),node("h3","",t("Workplace example","လုပ်ငန်းခွင် ဥပမာ")),node("p","",t(...s.example)));right.append(fig)}right.append(put(node("div","leaf-footer reader-footer"),nav(i,"page-nav")));
const spread=put(node("article","spread"+(direction?" turn-"+direction:"")),left,right);spread.dataset.objective=r[0];spread.setAttribute("aria-label",t("Open notebook","ဖွင့်ထားသော မှတ်စုစာအုပ်"));book.append(spread);
let touch=null;spread.addEventListener("pointerdown",e=>{if(e.pointerType!=="touch"||!e.isPrimary||e.target.closest("button,a,summary,details,input,select,textarea"))return;touch={id:e.pointerId,x:e.clientX,y:e.clientY}});spread.addEventListener("pointercancel",()=>touch=null);spread.addEventListener("pointerup",e=>{if(!touch||touch.id!==e.pointerId)return;const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;if(Math.abs(dx)>72&&Math.abs(dx)>1.7*Math.abs(dy)&&!window.getSelection()?.toString())openPage(i+(dx<0?1:-1),true)})}
function fillToc(){toc.replaceChildren();const close=control("close",t("Close contents","မာတိကာ ပိတ်ရန်"),()=>toc.close());const title=node("h2","",t("Contents","မာတိကာ"));title.id="toc-title";const search=node("input","toc-search");search.type="search";search.placeholder=t("Search titles or objective IDs","ခေါင်းစဉ် သို့ သင်ရိုးအမှတ် ရှာရန်");search.setAttribute("aria-label",search.placeholder);const list=node("div","toc-list");const fill=()=>{list.replaceChildren();const q=search.value.trim().toLocaleLowerCase(),exact=validId(q);for(const c of content.chapters){const matches=pages.map((p,i)=>({p,i})).filter(({p})=>p.chapter[0]===c[0]&&(!q||(exact?p.row[0]===q:[p.row[0],p.row[3],p.row[4],c[1],c[2]].some(x=>x.toLocaleLowerCase().includes(q)))));if(!matches.length)continue;const d=put(node("details","chapter"),node("summary","",String(c[0]).padStart(2,"0")+ " · "+t(c[1],c[2])+" ("+matches.length+")"));d.open=!!q||c[0]===pages[index()].chapter[0];for(const {p,i} of matches){const b=button("",()=>{toc.close();openPage(i)},"toc-page");b.append(node("span","",""+(i+1)),node("span","",p.row[0]+" · "+t(p.row[3],p.row[4])));if(i===index())b.setAttribute("aria-current","page");d.append(b)}list.append(d)}if(!list.children.length)list.append(node("p","",t("No matching pages","ကိုက်ညီသော စာမျက်နှာ မတွေ့ပါ")))};search.oninput=fill;toc.append(put(node("div","toc-head"),title,close),search,themeTags(),list);const extras=node("div","toc-extras");extras.append(button(t("Book cover","စာအုပ်မျက်နှာဖုံး"),()=>{toc.close();opened=false;render();book.focus()},"drawer-action"));if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){extras.append(button(document.fullscreenElement?t("Exit full screen","မျက်နှာပြင်အပြည့်မှ ထွက်ရန်"):t("Full screen","မျက်နှာပြင်အပြည့်"),async()=>{toc.close();try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}},"drawer-action"))}extras.append(node("small","",t("Independent study companion · Not affiliated with PeopleCert · Objective mapping is not exam mastery","ကိုယ်ပိုင် လေ့လာရေးအထောက်အကူ · PeopleCert နှင့် မသက်ဆိုင်ပါ · သင်ရိုးချိတ်ဆက်မှုသည် စာမေးပွဲကျွမ်းကျင်မှု မဟုတ်ပါ")+(storageAvailable?"":t(" · Reading position cannot be saved"," · ဖတ်လက်စနေရာ မသိမ်းနိုင်ပါ"))));extras.append(node("small","release-label","Notebook v4 · Clean reader"));toc.append(extras);fill()}
function showToc(){fillToc();toc.showModal();clearTimeout(toolbarTimer)}
function render(direction=""){document.documentElement.dataset.theme=state.theme;document.documentElement.lang=t("en","my");document.body.dataset.view=opened?"reader":"cover";renderTools();book.replaceChildren();opened?reader(direction):cover();$("#foot").hidden=true;showTopBar()}
document.addEventListener("keydown",e=>{if(!opened||toc.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||e.target.closest("input,select,textarea,button,a,summary,[contenteditable]"))return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();openPage(index()+(e.key==="ArrowLeft"?-1:1),true)}});
save();render();
if("serviceWorker" in navigator){
  // Versioned entry and assets are already current even during worker replacement.
  // Registering prompts the browser's normal update check without interrupting reading.
  navigator.serviceWorker.register("sw.js",{scope:"./",updateViaCache:"none"}).catch(()=>{});
}
