"use strict";
const content=window.NOTEBOOK_CONTENT, byId=new Map(content.plan.map(r=>[r[0],r])), notes=new Map(content.notes.map(r=>[r[0],r]));
const pages=content.chapters.flatMap(c=>c[3].map(id=>({chapter:c,row:byId.get(id),note:notes.get(id),slide:content.visuals.find(s=>s.objectives.includes(id))})));
// Canonical Unicode equivalence across EN/MY indexes and typed queries; no destructive transliteration.
const searchText=value=>value.normalize("NFC").toLocaleLowerCase().normalize("NFC");
const key="itil5-notebook-v1"; const validId=id=>pages.some(p=>p.row[0]===id);
let saved={},storageAvailable=true;try{saved=JSON.parse(localStorage.getItem(key)||"{}")||{};if(!saved.id){const previous=JSON.parse(localStorage.getItem("svc-learning-public-v1")||"{}");if(validId(previous?.bookObjectiveId))saved.id=previous.bookObjectiveId}}catch{storageAvailable=false}
let state={id:validId(saved.id)?saved.id:pages[0].row[0],lang:saved.lang==="mm"?"mm":"en",theme:saved.theme==="night"?"night":"parchment"};
// Exam focus is an original supplementary self-check; it never changes notebook place or Learning Lab assessment state.
const examKey="itil5-notebook-exam-focus-v1";
// Factual February 2026 syllabus weighting, mapped in public ITIL-learn/syllabus.js.
// The June 2026 book is a separate concept review: these marks are study priorities, not a score.
const examAreas=[[4,"Value system and principles","တန်ဖိုးစနစ်နှင့် လမ်းညွှန်မူများ",16],[1,"Core terms and relationships","အခြေခံဝေါဟာရနှင့် ဝန်ဆောင်မှုဆက်ဆံရေး",12],[2,"Four dimensions","ITIL ရှုထောင့်လေးမျိုး",4],[3,"Product/service lifecycle","ထုတ်ကုန်နှင့် ဝန်ဆောင်မှုသက်တမ်း",4],[5,"Value stream management","တန်ဖိုးစီးဆင်းမှု စီမံခြင်း",2],[6,"AI and governance","AI နှင့် AI ကြီးကြပ်မှု",1],[7,"Complementary frameworks","အပြန်အလှန်အားဖြည့် အခြားမူဘောင်များ",1]];
const mindMapReady=!!window.NOTEBOOK_MIND_MAP?.ready(pages,examAreas);
const examSources=[window.NOTEBOOK_EXAM_CATEGORY4,window.NOTEBOOK_EXAM_OTHER];
const examRecords=examSources.every(Array.isArray)?examSources.flat():[];
const examRows=new Map(examRecords.filter(r=>Array.isArray(r)&&r.length===10&&validId(r[0])&&r[1]===byId.get(r[0])[2]&&r.slice(2).every(x=>typeof x==="string"&&x.trim())).map(r=>[r[0],r]));
const examReady=examRecords.length===pages.length&&examRows.size===pages.length&&pages.every(p=>examRows.has(p.row[0]));
let examRatings=Object.create(null),examFilter="all",examStorage=true;
try{const raw=JSON.parse(localStorage.getItem(examKey)||"{}");for(const id of Object.keys(raw||{}))if(validId(id)&&["review","confident"].includes(raw[id]))examRatings[id]=raw[id]}catch{examStorage=false}
// Recall scheduling is separate from self-ratings and timed assessment history.
// A confident retrieval schedules 1, 3, 7, then 14 days; early repeats never extend the due time.
const recallKey="itil5-notebook-recall-v1",recallDay=86400000,recallIntervals=[1,3,7,14];
let recallSchedule=Object.create(null);
function validRecallRecord(r,now=Date.now()){
 return !!r&&recallIntervals.includes(r.days)&&Number.isSafeInteger(r.ratedAt)&&r.ratedAt>0&&r.ratedAt<=now&&r.dueAt===r.ratedAt+r.days*recallDay&&Number.isSafeInteger(r.dueAt);
}
try{
 const raw=JSON.parse(localStorage.getItem(recallKey)||"{}");
 for(const id of Object.keys(raw||{}))if(validId(id)&&examRatings[id]==="confident"&&validRecallRecord(raw[id]))recallSchedule[id]=raw[id];
}catch{examStorage=false}
function recallDue(id,now=Date.now()){
 if(!examRatings[id])return false;
 const r=recallSchedule[id];
 return examRatings[id]==="review"||!validRecallRecord(r,now)||r.dueAt<=now;
}
function rateExam(id,rating){
 if(!examReady||!examRows.has(id)||!["review","confident"].includes(rating))return;
 const now=Date.now(),previous=recallSchedule[id],wasConfident=examRatings[id]==="confident";
 if(rating==="review")delete recallSchedule[id];
 else if(!wasConfident||!validRecallRecord(previous,now)){
  recallSchedule[id]={days:1,ratedAt:now,dueAt:now+recallDay};
 }else if(previous.dueAt<=now){
  const days=recallIntervals[Math.min(recallIntervals.indexOf(previous.days)+1,recallIntervals.length-1)];
  recallSchedule[id]={days,ratedAt:now,dueAt:now+days*recallDay};
 }
 examRatings[id]=rating;
 try{localStorage.setItem(examKey,JSON.stringify(examRatings));localStorage.setItem(recallKey,JSON.stringify(recallSchedule))}catch{examStorage=false}
}
let opened=false;
let toolbarTimer=0;
// Reference navigation preserves Contents while a reference is open, without storing new learner data.
let referenceOrigin=null;
const $=s=>document.querySelector(s),book=$("#book"),toc=$("#toc"),tools=$("#tools");
const t=(en,mm)=>state.lang==="mm"?mm:en;
const topbar=$(".deskbar"),revealTools=$("#reveal-tools");
function hideTopBar(){
  if(toc.open||$("#timed-practice")?.open||topbar.contains(document.activeElement)&&document.activeElement.matches(":focus-visible"))return;
  topbar.dataset.hidden="true";topbar.inert=true;
  revealTools.hidden=false;revealTools.setAttribute("aria-expanded","false");
}
function showTopBar(){
  clearTimeout(toolbarTimer);
  topbar.dataset.hidden="false";topbar.inert=false;
  revealTools.hidden=true;revealTools.setAttribute("aria-expanded","true");
  revealTools.setAttribute("aria-label",t("Show reading controls","ဖတ်ရှုရန် ထိန်းချုပ်မှုများ ပြရန်"));
  if(!toc.open&&!$("#timed-practice")?.open)toolbarTimer=setTimeout(hideTopBar,4200);
}
revealTools.addEventListener("click",e=>{
  const keyboard=e.detail===0;showTopBar();
  if(!keyboard){book.focus({preventScroll:true});return}
  const focusControl=()=>{if(topbar.dataset.hidden==="false"&&!toc.open&&!$("#timed-practice")?.open&&[null,document.body,document.documentElement,revealTools].includes(document.activeElement))tools.querySelector("button")?.focus({preventScroll:true})};
  // The reveal handle becomes hidden and may release keyboard focus. Wait for the bar to paint if needed.
  focusControl();if(!topbar.contains(document.activeElement))requestAnimationFrame(focusControl);
});
topbar.addEventListener("focusin",showTopBar);
topbar.addEventListener("focusout",()=>queueMicrotask(()=>{if(topbar.dataset.hidden!=="true"&&!topbar.contains(document.activeElement))showTopBar()}));
topbar.addEventListener("pointerenter",()=>{if(topbar.dataset.hidden!=="true")showTopBar()});
topbar.addEventListener("pointerleave",()=>{if(topbar.dataset.hidden!=="true")showTopBar()});
toc.addEventListener("close",()=>{if(toc.open)return;referenceOrigin=null;delete toc.dataset.view;showTopBar()});
toc.addEventListener("cancel",e=>{if(referenceOrigin){e.preventDefault();closeReference()}});
$("#timed-practice")?.addEventListener("close",showTopBar);
book.addEventListener("click",e=>{if(!e.target.closest("button,a,summary,details,input,select,textarea")&&!window.getSelection()?.toString())showTopBar()});
function node(tag,cls,value){const x=document.createElement(tag);if(cls)x.className=cls;if(value!==undefined)x.textContent=value;return x}
function put(parent,...children){parent.append(...children);return parent}
function button(label,fn,cls=""){const b=node("button",cls,label);b.type="button";b.onclick=fn;return b}
const paths={back:"m15 4-8 8 8 8",next:"m9 4 8 8-8 8",toc:"M5 4v16M5 6h5M5 12h5M5 18h5M10 4h10v4H10zM10 10h10v4H10zM10 16h10v4H10z",close:"m5 5 14 14M19 5 5 19",book:"M3 4h7l2 2 2-2h7v16h-7l-2 2-2-2H3zM12 6v16",cover:"M5 3h14v18H5zM8 3v18",fullscreen:"M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6",check:"m4 12 5 5L20 6",mind:"M10 10h4v4h-4zM10 12H5V5h4m5 7h5V5h-4m-3 9v5M3 3h4v4H3zM17 3h4v4h-4zM10 19h4v3h-4z",glossary:"M4 4h7l1 2 1-2h7v16h-7l-1-2-1 2H4zM12 6v12M6.5 8.5H9.5M6.5 12H9.5M14.5 8.5h3M14.5 12h3",timer:"M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 3v5l3 2M9 2h6M12 2v3",worksheet:"M4 3h12l4 4v14H4zM16 3v5h4M7 10h6M7 14h7M7 18h5m3 0 5-5",contrast:"M4 5h7v14H4zM13 5h7v14h-7zM6 9h3M6 13h3M15 9h3M15 13h3",steps:"M4 19h5v-5h5V9h6M16 5h4v4m0-4-5 5"};
function control(name,label,fn){const b=button("",fn,"icon-control");b.title=label;b.setAttribute("aria-label",label);const s=document.createElementNS("http://www.w3.org/2000/svg","svg"),p=document.createElementNS(s.namespaceURI,"path");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("aria-hidden","true");p.setAttribute("d",paths[name]);p.setAttribute("fill","none");p.setAttribute("stroke","currentColor");p.setAttribute("stroke-width","1.8");p.setAttribute("stroke-linecap","round");p.setAttribute("stroke-linejoin","round");s.append(p);b.append(s);return b}
function referencePageHeader(cls,back,title,close){
 const heading=put(node("div","reference-page-heading"),node("small","reference-page-kicker",t("REFERENCE PAGE","ကိုးကားလေ့လာရန် စာမျက်နှာ")),title);
 return put(node("div","toc-head "+cls+" reference-page-head"),back,heading,close);
}
function referencePageButton(icon,label,cls,activate){
 const b=control(icon,label,activate);b.classList.add("reference-index-link",cls);b.append(node("span","reference-index-label",label));b.setAttribute("aria-haspopup","dialog");return b;
}
function beginReference(trigger=null){
 if(referenceOrigin)return;
 if(toc.open&&toc.dataset.view==="contents"){
  const list=toc.querySelector(".toc-list");
  referenceOrigin={kind:"contents",children:[...toc.childNodes],scroll:list?.scrollTop||0,focus:trigger&&toc.contains(trigger)?trigger:document.activeElement};
 }else{
  referenceOrigin={kind:"reader",focus:trigger?.isConnected?trigger:book.contains(document.activeElement)?document.activeElement:null};
 }
}
function referenceBackLabel(){return referenceOrigin?.kind==="contents"?t("Back to contents","မာတိကာသို့ ပြန်ရန်"):t("Back to reading","ဖတ်လက်စ စာမျက်နှာသို့ ပြန်ရန်")}
function closeReference(){
 const origin=referenceOrigin;referenceOrigin=null;toc.close();showTopBar();
 const target=origin?.kind==="reader"?(origin.focus?.isConnected?origin.focus:book):tools.querySelector("button");
 if(target?.isConnected)target.focus({preventScroll:true});
}
function returnReference(){
 const origin=referenceOrigin;
 if(origin?.kind!=="contents"){closeReference();return}
 referenceOrigin=null;toc.dataset.view="contents";toc.replaceChildren(...origin.children);
 const list=toc.querySelector(".toc-list");
 if(origin.ratingChanged&&list){
  const branches=new Map([...list.querySelectorAll(".chapter")].map(c=>[c.querySelector(".chapter-number")?.textContent,c.open])),about=list.querySelector(".toc-about")?.open;
  toc.querySelector(".toc-search")?.dispatchEvent(new Event("input"));
  const dueOption=toc.querySelector(".exam-filter option[value=due]");if(dueOption){const count=pages.filter(p=>recallDue(p.row[0])).length;dueOption.textContent=t("Recall due ("+count+")","ပြန်မှတ်ရန် ("+count+")")}
  for(const c of list.querySelectorAll(".chapter")){const key=c.querySelector(".chapter-number")?.textContent;if(branches.has(key))c.open=branches.get(key)}
  if(about)list.querySelector(".toc-about").open=true;
 }
 if(origin.focus?.isConnected)origin.focus.focus({preventScroll:true});else toc.querySelector("#toc-title")?.focus({preventScroll:true});
 if(list)list.scrollTop=origin.scroll;
}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{storageAvailable=false}document.documentElement.dataset.theme=state.theme;document.documentElement.lang=t("en","my")}
function index(){return Math.max(0,pages.findIndex(p=>p.row[0]===state.id))}
function openPage(i,animate=false){if(!Number.isInteger(i)||i<0||i>=pages.length)return;const old=index();state.id=pages[i].row[0];opened=true;save();render(animate&&i!==old?(i>old?"forward":"backward"):"");book.focus({preventScroll:true});$("#announcement").textContent=t("Page ","စာမျက်နှာ ")+(i+1)+" / "+pages.length}
function renderTools(){
  tools.replaceChildren();
  const tree=control("toc",t("Table of contents","မာတိကာ"),showToc);
  tree.setAttribute("aria-haspopup","dialog");
  const lang=button("",e=>{const keyboard=e.detail===0;state.lang=t("mm","en");save();render();if(keyboard)tools.querySelector(".language")?.focus({preventScroll:true});},"language");
  lang.replaceChildren(node("span",state.lang==="en"?"selected":"","ENG"),node("span","slash","/"),node("span",state.lang==="mm"?"selected":"","MY"));
  lang.setAttribute("aria-label",t("English selected. Switch to Myanmar","မြန်မာ ရွေးထားသည်။ English သို့ ပြောင်းရန်"));
  tools.append(tree,lang);
}
function themeTags(){
  const rail=node("div","theme-tags");rail.setAttribute("role","group");rail.setAttribute("aria-label",t("Paper themes","စာရွက်အရောင်"));
  for(const [id,label] of [["parchment","Parchment"],["night","NightInk"]]){
    const b=button("",()=>{state.theme=id;save();rail.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.theme===id)));},"paper-tag");
    b.dataset.theme=id;b.title=label;b.setAttribute("aria-label",label);b.setAttribute("aria-pressed",String(state.theme===id));const swatch=node("span","theme-swatch");swatch.setAttribute("aria-hidden","true");b.append(swatch,node("span","tag-label",label));rail.append(b);
  }
  return rail;
}
function cover(){
 const current=index(),p=pages[current],returning=current>0;
 const c=put(node("article","physical-cover"),node("div","cover-ornament","◇"),node("p","edition","FOUNDATION · STUDY EDITION"),node("h1","","ITIL 5"),node("h2","",t("The Study Notebook","လေ့လာရေး မှတ်စုစာအုပ်")),node("div","cover-rule"),node("p","",t("95 objectives · 10 chapters · 36 concept diagrams","သင်ရိုးအချက် ၉၅ · အခန်း ၁၀ · ပုံပြချက် ၃၆")),node("p","cover-sub",t("Independent bilingual learning companion","လွတ်လပ်သော နှစ်ဘာသာ လေ့လာရေးစာအုပ်")));
 c.dataset.resumeObjective=p.row[0];
 if(returning)c.append(put(node("section","cover-position"),node("small","",t("Saved reading place","ဖတ်လက်စ နေရာ")),node("strong","",p.row[0]+" · "+t(p.row[3],p.row[4])),node("span","cover-folio",t("Page ","စာမျက်နှာ ")+(current+1)+" / "+pages.length)));
 const actions=put(node("div","cover-actions"),button(returning?t("Resume reading","ဖတ်လက်စ ဆက်ဖတ်ရန်"):t("Start reading","စတင်ဖတ်ရန်"),()=>openPage(current),"cover-open"));
 if(returning)actions.append(button(t("Start from first page","ပထမစာမျက်နှာမှ စဖတ်ရန်"),()=>openPage(0),"cover-start"));
 actions.append(button(t("Table of contents","မာတိကာ"),showToc,"cover-toc"));c.append(actions);book.append(c)
}
function nav(i,cls){const prev=control("back",t("Previous page","ယခင်စာမျက်နှာ"),()=>openPage(i-1,true)),next=control("next",t("Next page","နောက်စာမျက်နှာ"),()=>openPage(i+1,true));prev.disabled=i===0;next.disabled=i===pages.length-1;const n=put(node("nav",cls),prev,node("span","folio",String(i+1).padStart(2,"0")+" / "+pages.length),next);n.setAttribute("aria-label",t("Page navigation","စာမျက်နှာပြောင်းရန်"));return n}
function examFocus(id){
 if(!examReady)return null;
 const r=examRows.get(id);
 const block=put(node("details","exam-focus"),node("summary","",t("Exam focus","စာမေးပွဲ ဦးစားပေး")+" · BL"+r[1]));
 block.dataset.examObjective=id;
 const lens=node("div","exam-lens");const area=examAreas.find(a=>a[0]===byId.get(id)[1]);lens.append(node("small","exam-area-note",t("Syllabus area ","သင်ရိုးအပိုင်း ")+area[0]+" · "+area[3]+"/40 "+t("marks in February syllabus weighting","မှတ် (ဖေဖော်ဝါရီ သင်ရိုးအလေးချိန်)")));
 const entry=(label,value,cls)=>put(node("section","exam-entry "+cls),node("h3","",label),node("p","",value));
 lens.append(entry(t("Memory cue","မှတ်ဉာဏ်ကူ"),t(r[2],r[3]),"exam-cue"),entry(t("Exam trap","စာမေးပွဲတွင် သတိထားရန်"),t(r[4],r[5]),"exam-trap"),entry(t("Try this original check","ကိုယ်ပိုင် စမ်းသပ်မေးခွန်း"),t(r[6],r[7]),"exam-check"));
 const buttons=node("div","exam-ratings");buttons.setAttribute("role","group");buttons.setAttribute("aria-label",t("Self-rate this objective","သင်ရိုးအချက်ကို မိမိကိုယ်တိုင် အကဲဖြတ်ရန်"));
 const status=node("p","exam-rating-status");status.setAttribute("role","status");
 const dueStatus=node("small","exam-recall-status");dueStatus.setAttribute("aria-live","polite");
 function update(){
  for(const b of buttons.querySelectorAll("button"))b.setAttribute("aria-pressed",String(examRatings[id]===b.dataset.rating));
  status.textContent=(examRatings[id]==="review"?t("Marked for review","ပြန်လေ့လာရန် မှတ်ထားသည်"):examRatings[id]==="confident"?t("Self-rated confident","နားလည်မှုရှိကြောင်း မိမိကိုယ်တိုင် မှတ်ထားသည်"):t("Not yet rated","အကဲမဖြတ်ရသေးပါ"))+(examStorage?"":t(" · Not saved on this device"," · ဤစက်တွင် မသိမ်းနိုင်ပါ"));
  const scheduled=recallSchedule[id],due=recallDue(id);
  dueStatus.textContent=!examRatings[id]?t("Rate after answering from memory. This schedules a review, not an exam score.","အဖြေမကြည့်ဘဲ ဖြေပြီးမှ အကဲဖြတ်ပါ။ ပြန်လေ့လာချိန်သာ သတ်မှတ်ပြီး စာမေးပွဲအမှတ် မဟုတ်ပါ။"):due?t("Recall due now. Explain again without looking.","အခု ပြန်မှတ်ရမည့်အချိန်ပါ။ အဖြေမကြည့်ဘဲ ထပ်ရှင်းပါ။"):t("Next recall: ","နောက်တစ်ကြိမ် ပြန်မှတ်ရန်: ")+new Date(scheduled.dueAt).toLocaleString(state.lang==="mm"?"my":"en",{dateStyle:"medium",timeStyle:"short"});
  dueStatus.dataset.due=String(due);

 }
 for(const [rating,en,mm] of [["review","Review again","ထပ်လေ့လာရန်"],["confident","Confident","နားလည်ပြီ"]]){const b=button(t(en,mm),()=>{rateExam(id,rating);update()},"exam-rating");b.dataset.rating=rating;buttons.append(b)}
 const rationale=put(node("details","exam-rationale"),node("summary","",t("Reveal rationale","အဖြေအကြောင်းပြချက် ကြည့်ရန်")),node("p","exam-rationale-text",t(r[8],r[9])),node("small","exam-note",t("Original study check, not official or an exam score. Rate yourself after explaining the answer. Study all areas; repeat missed checks before timed practice.","ကိုယ်ပိုင် စစ်ဆေးချက်သာ ဖြစ်ပြီး တရားဝင်မေးခွန်း/စာမေးပွဲအမှတ် မဟုတ်ပါ။ အဖြေရှင်းပြီးမှ ကိုယ်တိုင်အကဲဖြတ်ပါ။ အပိုင်းအားလုံးလေ့လာ၊ မှားတာပြန်လုပ်ပြီးမှ အချိန်နဲ့ စမ်းဖြေပါ။")),buttons,status,dueStatus);
 update();lens.append(rationale);block.append(lens);return block;
}
// Original public recap and scenario notes. Module recap adds no assessment or storage state.
const recapData=window.NOTEBOOK_MODULE_RECAPS;
const recapReady=!!recapData&&["recaps","enrichment","lifecycle","practice","activities"].every(k=>Array.isArray(recapData[k]))&&recapData.recaps.length===content.chapters.length;
const recapRows=new Map(recapReady?recapData.recaps.filter(r=>Array.isArray(r)&&r.length===9&&Array.isArray(r[4])).map(r=>[r[0],r]):[]);
function recapObjectiveLinks(ids){
 const links=node("div","module-recap-links");links.setAttribute("aria-label",t("Related objectives","ဆက်စပ်သင်ရိုးအချက်များ"));
 for(const id of [...new Set(ids)]){const row=byId.get(id);if(!row)continue;const b=button(id,()=>openPage(pages.findIndex(p=>p.row[0]===id)),"recap-objective-link");b.setAttribute("aria-label",id+" · "+t(row[3],row[4]));links.append(b)}
 return links;
}
function recapAnswer(question,answer){return put(node("section","module-recap-check"),node("h3","",t("Reflect and check","ပြန်လည်စဉ်းစားပြီး စစ်ဆေးရန်")),node("p","",question),put(node("details","module-recap-answer"),node("summary","",t("Reveal suggested answer","နမူနာအဖြေ ကြည့်ရန်")),node("p","",answer)))}
// Case practice is deliberately transient and independent of formal exam scoring.
const casebook=Array.isArray(window.NOTEBOOK_CASEBOOK)?window.NOTEBOOK_CASEBOOK:[];
const validPair=p=>Array.isArray(p)&&p.length===2&&p.every(x=>typeof x==="string"&&x.trim());
const nextSteps=window.NOTEBOOK_NEXT_STEPS;
const nextStepsReady=!!nextSteps&&[nextSteps.title,nextSteps.scope,nextSteps.terms?.title,nextSteps.terms?.exercise].every(validPair)&&Array.isArray(nextSteps.terms.items)&&nextSteps.terms.items.length===2&&nextSteps.terms.items.every(validPair)&&Array.isArray(nextSteps.sections)&&nextSteps.sections.length===4&&new Set(nextSteps.sections.map(s=>s?.id)).size===4&&nextSteps.sections.every(s=>s&&typeof s.id==="string"&&s.id.trim()&&[s.title,s.intro].every(validPair)&&Array.isArray(s.points)&&s.points.length&&s.points.every(validPair));
const caseRows=new Map(casebook.filter(c=>{
 const chapter=content.chapters.find(r=>r[0]===c?.module);
 return !!chapter&&validPair(c.title)&&validPair(c.scenario)&&Array.isArray(c.walkthrough)&&c.walkthrough.length>0&&c.walkthrough.every(validPair)&&Array.isArray(c.questions)&&c.questions.length>0&&c.questions.every(q=>Array.isArray(q)&&q.length===4&&chapter[3].includes(q[0])&&validPair(q[1])&&Number.isInteger(q[2])&&q[2]>=0&&q[2]<4&&Array.isArray(q[3])&&q[3].length===4&&q[3].every(a=>Array.isArray(a)&&a.length===4&&a.every(v=>typeof v==="string"&&v.trim())));
}).map(c=>[c.module,c]));
// The forty independent practice questions follow verified February category weights.
// They are module study questions, not an official mock or timed readiness measure.
const casebookReady=casebook.length===10&&caseRows.size===10&&[...caseRows.values()].reduce((n,c)=>n+c.questions.length,0)===40&&examAreas.every(([area,,,marks])=>[...caseRows.values()].flatMap(c=>c.questions).filter(q=>byId.get(q[0])?.[1]===area).length===marks);
// Module overview diagrams are original public study illustrations. Existing objective visuals remain unchanged.
const moduleVisuals=Array.isArray(window.NOTEBOOK_MODULE_VISUALS)?window.NOTEBOOK_MODULE_VISUALS:[];
const overviewRows=new Map(moduleVisuals.filter(s=>{
 const chapter=content.chapters.find(c=>c[0]===s?.module);
 return !!chapter&&typeof s.id==="string"&&[s.title,s.explain,s.note,s.example,s.question,s.answer].every(validPair)&&["flow","map","grid","compare"].includes(s.layout)&&Array.isArray(s.nodes)&&s.nodes.length>0&&s.nodes.every(n=>Array.isArray(n)&&n.length===3&&n.every(v=>typeof v==="string"&&v.trim()))&&Array.isArray(s.objectives)&&s.objectives.length>0&&s.objectives.every(id=>chapter[3].includes(id));
}).map(s=>[s.module,s]));
function modulePresentation(num){
 const overview=overviewRows.get(num);if(!overview)return null;
 const deck=[overview,...content.visuals.filter(s=>s.module===num)];
 let current=0;
 const panel=put(node("section","module-presentation"),node("h2","presentation-heading",t("Module visual presentation","Module ပုံဖြင့် သင်ယူခြင်း")));
 panel.dataset.presentationModule=String(num);panel.dataset.presentationSize=String(deck.length);
 const prev=control("back",t("Previous presentation slide","ယခင် ပုံပြချက်"),()=>select(current-1));
 const next=control("next",t("Next presentation slide","နောက် ပုံပြချက်"),()=>select(current+1));
 const progress=node("span","presentation-progress");
 const nav=put(node("div","presentation-nav"),prev,progress,next);nav.setAttribute("role","group");nav.setAttribute("aria-label",t("Module presentation controls","Module ပုံပြချက် ထိန်းချုပ်ရန်"));
 const host=node("div","presentation-slide");
 const live=node("div","sr");live.setAttribute("aria-live","polite");
 function select(i){
  if(i<0||i>=deck.length)return;current=i;const slide=deck[i];
  panel.dataset.slideId=slide.id;panel.dataset.slideIndex=String(i);
  progress.textContent=(i+1)+" / "+deck.length;prev.disabled=i===0;next.disabled=i===deck.length-1;
  const heading=put(node("div","presentation-slide-heading"),node("p","presentation-badge",i===0?t("MODULE OVERVIEW","MODULE အနှစ်ချုပ်"):t("DETAILED CONCEPT","ဆက်စပ် အယူအဆ")),node("h3","",t(...slide.title)));
  host.replaceChildren(heading,visualDiagram(slide),node("p","presentation-explain",t(...slide.explain)),put(node("details","presentation-example"),node("summary","",t("Workplace example & recall","လုပ်ငန်းခွင် ဥပမာနှင့် ပြန်မှတ်ရန်")),node("p","",t(...slide.example)),recapAnswer(t(...slide.question),t(...slide.answer))));
  live.textContent=t("Slide ","ပုံပြချက် ")+(i+1)+"/"+deck.length+" · "+t(...slide.title);
 }
 panel.append(nav,host,live);select(0);return panel;
}
// Anonymized composite cases inspired by enterprise IT operations. No personal records or claimed outcomes.
const experienceData=Array.isArray(window.NOTEBOOK_EXPERIENCE_CASES)?window.NOTEBOOK_EXPERIENCE_CASES:[];
const experienceRows=new Map(experienceData.filter(c=>{
 const chapter=content.chapters.find(r=>r[0]===c?.module);
 return !!chapter&&[c.title,c.context,c.reflection,c.answer].every(validPair)&&[c.actions,c.evidence].every(rows=>Array.isArray(rows)&&rows.length>0&&rows.every(validPair))&&Array.isArray(c.links)&&c.links.length>0&&c.links.every(validId);
}).map(c=>[c.module,c]));
function experienceTeaser(num){
 const c=experienceRows.get(num);if(!c)return null;
 return put(node("section","experience-teaser"),node("span","experience-kicker",t("FROM IT OPERATIONS PRACTICE","IT လုပ်ငန်းဆောင်ရွက်မှုမှ သင်ခန်းစာ")),node("strong","",t(...c.title)),button(t("Open workplace reflection","လုပ်ငန်းခွင် ပြန်လည်သုံးသပ်ချက် ဖွင့်ရန်"),()=>openExperienceCase(num),"experience-open"));
}
function experienceCase(num){
 const c=experienceRows.get(num);if(!c)return null;
 const box=put(node("details","module-experience"),node("summary","",t("From IT operations practice","IT လုပ်ငန်းဆောင်ရွက်မှုမှ သင်ခန်းစာ")+" · "+t(...c.title)));
 box.dataset.experienceModule=String(num);
 box.append(node("small","experience-disclaimer",t("Anonymized composite teaching scenario inspired by enterprise IT practice; not a record of an actual employer, event or measured outcome.","လုပ်ငန်းသုံး IT လက်တွေ့အတွေ့အကြုံများကို ပေါင်းစပ်၍ အမည်မဖော်ဘဲ ဖန်တီးထားသော သင်ယူမှုနမူနာ ဖြစ်ပါတယ်။ တကယ့် အလုပ်ရှင်၊ ဖြစ်ရပ် သို့မဟုတ် တိုင်းတာထားသည့် ရလဒ်မှတ်တမ်း မဟုတ်ပါ။")),node("p","experience-context",t(...c.context)));
 const section=(cls,label,rows)=>{const list=node("ul","");for(const pair of rows)list.append(node("li","",t(...pair)));return put(node("section",cls),node("h3","",label),list)};
 box.append(section("experience-actions",t("How to apply it","လက်တွေ့ အသုံးချပုံ"),c.actions),section("experience-evidence",t("Evidence to check","စစ်ဆေးရန် အထောက်အထား"),c.evidence),put(node("section","experience-reflection"),node("h3","",t("Reflect before revealing","အဖြေမကြည့်မီ ပြန်သုံးသပ်ပါ")),node("p","",t(...c.reflection)),put(node("details","experience-answer"),node("summary","",t("Reveal suggested reasoning","နမူနာ စဉ်းစားချက် ကြည့်ရန်")),node("p","",t(...c.answer)))),node("h3","",t("Related objectives","ဆက်စပ် သင်ရိုးအချက်များ")),recapObjectiveLinks(c.links));
 return box;
}
function openExperienceCase(num){
 if(!experienceRows.has(num))return;openModuleRecap(num);
 const experience=book.querySelector(".module-experience");if(!experience)return;experience.open=true;
 const summary=experience.querySelector("summary");summary.focus({preventScroll:true});requestAnimationFrame(()=>summary.scrollIntoView({block:"start",inline:"nearest",behavior:"auto"}));
}
function moduleKLPs(num){
 const recap=recapRows.get(num);if(!recap)return null;
 const section=put(node("section","module-klps"),node("h2","",t("Key learning points (KLPs)","အဓိက သင်ယူရမည့်အချက်များ (KLPs)")));
 section.dataset.klpModule=String(num);const list=node("ul","");for(const pair of recap[4])list.append(node("li","",t(...pair)));section.append(list);return section;
}
/* Choice order is a separate local preference, not learner history or a score. */
const practiceOrderKey="itil5-notebook-choice-order-v1";
const practiceSeeds=Object.create(null);
try{const stored=JSON.parse(localStorage.getItem(practiceOrderKey)||"{}");for(const c of content.chapters){const x=stored?.[c[0]];if(Number.isInteger(x)&&x>=0&&x<=0xffffffff)practiceSeeds[c[0]]=x}}catch{}
function freshPracticeSeed(){try{return crypto.getRandomValues(new Uint32Array(1))[0]}catch{return Math.floor(Math.random()*0x100000000)>>>0}}
function savePracticeOrder(){try{localStorage.setItem(practiceOrderKey,JSON.stringify(practiceSeeds))}catch{}}
function getPracticeSeed(num){if(!Object.prototype.hasOwnProperty.call(practiceSeeds,num)){practiceSeeds[num]=freshPracticeSeed();savePracticeOrder()}return practiceSeeds[num]}
function practicePermutation(seed,num,ordinal,id,size){
 let x=(seed^Math.imul(num+1,0x9e3779b1)^Math.imul(ordinal+1,0x85ebca6b))>>>0;
 for(const ch of id)x=Math.imul(x^ch.charCodeAt(0),0x01000193)>>>0;
 const order=Array.from({length:size},(_,j)=>j);
 for(let i=size-1;i>0;i--){x=(x+0x6d2b79f5)>>>0;let z=x;z=Math.imul(z^(z>>>15),z|1);z^=z+Math.imul(z^(z>>>7),z|61);const j=((z^(z>>>14))>>>0)%(i+1);[order[i],order[j]]=[order[j],order[i]]}
 return order;
}
function renewPracticeOrder(num,c){
 const old=getPracticeSeed(num);let seed=freshPracticeSeed();
 // Guarantee the new order differs from the old across at least one question, even on a one-question module.
 while(c.questions.every((q,i)=>practicePermutation(seed,num,i,q[0],q[3].length).join(",")===practicePermutation(old,num,i,q[0],q[3].length).join(",")))seed=(seed+1)>>>0;
 practiceSeeds[num]=seed;savePracticeOrder();
}
function casePractice(num){
 const c=casebookReady?caseRows.get(num):null;if(!c)return null;
 const block=put(node("details","module-casebook"),node("summary","",t("Apply what you learned","သင်ယူထားသည်ကို လက်တွေ့အသုံးချပါ")+" ("+c.questions.length+")"));
 block.append(node("h3","",t(...c.title)),node("p","case-scenario",t(...c.scenario)),node("p","case-disclaimer",t("Original practice only, not official PeopleCert questions or an exam score.","ကိုယ်ပိုင် လေ့ကျင့်မှုသာ ဖြစ်ပြီး PeopleCert တရားဝင် မေးခွန်း သို့မဟုတ် စာမေးပွဲအမှတ် မဟုတ်ပါ။")));
 const seed=getPracticeSeed(num);
 const shuffle=button(t("New choice order","အဖြေ ရွေးချယ်မှု အစီအစဉ်အသစ်"),()=>{renewPracticeOrder(num,c);const replacement=casePractice(num);replacement.open=true;block.replaceWith(replacement);replacement.querySelector(".case-shuffle")?.focus({preventScroll:true})},"case-shuffle");
 block.append(put(node("div","case-order-tools"),node("small","",t("Choices are shuffled and kept in this browser. A new order clears only this open practice's selections.","အဖြေရွေးချယ်မှု အစီအစဉ်ကို ရောစပ်၍ ဤဘရောက်ဇာတွင် ထိန်းထားပါသည်။ အစီအစဉ်အသစ်သည် ယခုဖွင့်ထားသော လေ့ကျင့်မှုအဖြေရွေးချယ်မှုကိုသာ ရှင်းပါသည်။")),shuffle));
 const walkthrough=put(node("details","case-walkthrough"),node("summary","",t("Worked reasoning","လက်တွေ့ စဉ်းစားပုံ ကြည့်ရန်")));for(const step of c.walkthrough)walkthrough.append(node("p","",t(...step)));block.append(walkthrough);
 for(const [i,q] of c.questions.entries())block.append(questionCard(q,num,i,seed,t("Question ","မေးခွန်း ")+(i+1)));
 return block;
}

function questionCard(q,num,i,seed,heading,onChecked=null,tr=t){
  const [id,stem,correct,choices]=q;
  const order=practicePermutation(seed,num,i,id,choices.length),letter=sourceIndex=>String.fromCharCode(65+order.indexOf(sourceIndex));
  const item=put(node("section","case-question"),node("h4","",heading+" · "+id+" · BL"+byId.get(id)[2]),node("p","case-stem",tr(...stem)));
  item.dataset.caseObjective=id;
  const options=node("div","case-options");options.setAttribute("role","group");options.setAttribute("aria-label",tr("Choose one answer","အဖြေတစ်ခု ရွေးပါ"));
  let selected=-1;const answer=node("div","case-feedback");answer.setAttribute("role","status");answer.hidden=true;
  const check=button(tr("Check answer","အဖြေစစ်ပါ"),()=>{
   if(selected<0)return;answer.replaceChildren(node("strong","",selected===correct?tr("Correct","မှန်ပါတယ်"):tr("Review this answer","အဖြေကို ပြန်ကြည့်ပါ")),node("p","",tr("Your choice: ","သင်ရွေးချယ်မှု: ")+letter(selected)+" · "+tr(choices[selected][2],choices[selected][3])));
   if(selected!==correct)answer.append(node("p","",tr("Best answer: ","အကောင်းဆုံးအဖြေ: ")+letter(correct)+" · "+tr(choices[correct][0],choices[correct][1])+" — "+tr(choices[correct][2],choices[correct][3])));
   const reasoning=put(node("details","case-all-reasoning"),node("summary","",tr("Why each choice fits or does not","အဖြေတစ်ခုစီ ဘာကြောင့် ကိုက်/မကိုက် ရှင်းလင်းချက်")));
   order.forEach(j=>{const a=choices[j],reason=put(node("section","case-choice-reason"),node("strong","",letter(j)+". "+tr(a[0],a[1])+(j===correct?tr(" · Best answer"," · အကောင်းဆုံးအဖြေ"):"")),node("p","",tr(a[2],a[3])));reason.dataset.choice=String(j);reasoning.append(reason)});
   answer.append(reasoning);answer.hidden=false;if(typeof onChecked==="function")onChecked(selected===correct);
  },"case-check");check.disabled=true;
  order.forEach(j=>{const a=choices[j];const b=button(letter(j)+". "+tr(a[0],a[1]),()=>{selected=j;for(const option of options.querySelectorAll("button"))option.setAttribute("aria-pressed",String(Number(option.dataset.choice)===j));check.disabled=false;answer.hidden=true;answer.replaceChildren()},"case-choice");b.dataset.choice=String(j);b.dataset.choiceId=num+":"+i+":"+id+":"+j;b.dataset.choiceLetter=letter(j);b.setAttribute("aria-pressed","false");options.append(b)});
  item.append(options,check,answer);return item;
}
const objectiveQuestionSource=Array.isArray(window.NOTEBOOK_OBJECTIVE_QUESTIONS)?window.NOTEBOOK_OBJECTIVE_QUESTIONS:[];
const validLearningQuestion=q=>Array.isArray(q)&&q.length===4&&validId(q[0])&&validPair(q[1])&&Number.isInteger(q[2])&&q[2]>=0&&q[2]<4&&Array.isArray(q[3])&&q[3].length===4&&q[3].every(a=>Array.isArray(a)&&a.length===4&&a.every(v=>typeof v==="string"&&v.trim()))&&new Set(q[3].map(a=>a[0])).size===4;
const originalLearningQuestions=casebookReady?[...caseRows.values()].flatMap(c=>c.questions.map((q,i)=>({q,module:c.module,ordinal:i}))):[];
const extraLearningQuestions=objectiveQuestionSource.filter(validLearningQuestion).map(q=>{const i=pages.findIndex(p=>p.row[0]===q[0]);return {q,module:pages[i].chapter[0],ordinal:40+i}});
const objectiveQuestionRows=new Map([...originalLearningQuestions,...extraLearningQuestions].map(entry=>[entry.q[0],entry]));
const objectiveQuestionsReady=originalLearningQuestions.length===40&&originalLearningQuestions.every(e=>validLearningQuestion(e.q))&&objectiveQuestionSource.length===55&&extraLearningQuestions.length===55&&objectiveQuestionRows.size===pages.length&&pages.length===95&&pages.every(p=>objectiveQuestionRows.has(p.row[0]));
function objectivePractice(id){
 if(!objectiveQuestionsReady)return null;
 const {q,module,ordinal}=objectiveQuestionRows.get(id);
 const block=put(node("details","objective-practice"),node("summary","",t("Practice this objective","ဤသင်ရိုးအချက်ကို လေ့ကျင့်ရန်")));
 block.dataset.practiceObjective=id;
 block.append(node("p","case-disclaimer",t("Original independent learning check. Not an official or timed exam question; no score or progress is recorded. The module casebook remains a separate 40-question practice set.","ကိုယ်ပိုင် သီးခြား လေ့ကျင့်စစ်ဆေးချက် ဖြစ်ပါတယ်။ တရားဝင် သို့မဟုတ် အချိန်သတ်မှတ်ထားသည့် စာမေးပွဲမေးခွန်း မဟုတ်ပါ။ အမှတ်နှင့် တိုးတက်မှု မှတ်တမ်းမသိမ်းပါ။ Module Casebook မှာ သီးခြား လေ့ကျင့်ခန်း မေးခွန်း ၄၀ ဆက်ရှိပါတယ်။")));
 // Reuse the original source index and per-module shuffle seed, including identical order for reused casebook items.
 block.append(questionCard(q,module,ordinal,getPracticeSeed(module),t("Learning check","လေ့ကျင့်စစ်ဆေးချက်")));
 return block;
}

// Post-submission review only: reuse the same independent objective check without recording a score.
function timedReviewLearning(id,lang){
 if(!objectiveQuestionsReady||!objectiveQuestionRows.has(id)||!notes.has(id))return null;
 const tr=(en,mm)=>lang==="mm"?mm:en,{q,module,ordinal}=objectiveQuestionRows.get(id),note=notes.get(id);
 const body=node("div","timed-learning-body");body.lang=lang==="mm"?"my":"en";
 body.append(node("p","case-disclaimer",tr("This is the existing untimed objective check, not a new mock question. Checking it records no exam score or readiness progress.","ဤလေ့ကျင့်ခန်းသည် ရှိပြီးသား အချိန်မသတ်မှတ်သော Objective Check ဖြစ်ပြီး Mock မေးခွန်းအသစ် မဟုတ်ပါ။ ဖြေဆိုမှုကို စာမေးပွဲအမှတ် သို့မဟုတ် Readiness တိုးတက်မှုအဖြစ် မသိမ်းပါ။")));
 body.append(put(node("details","timed-learning-note"),node("summary","",tr("Review the concept note","အယူအဆ မှတ်စု ပြန်လေ့လာရန်")),node("p","",tr(note[1],note[2]))));
 body.append(questionCard(q,module,ordinal,freshPracticeSeed(),tr("Learning check","လေ့ကျင့်စစ်ဆေးချက်"),null,tr));
 return body;
}

const practiceAtlas=window.NOTEBOOK_PRACTICE_ATLAS;
const atlasFields=[
 ["purpose","Purpose","ရည်ရွယ်ချက်"],
 ["contribution","Lifecycle contribution (illustrative)","ဘဝစက်ဝန်းတွင် ပါဝင်ပုံ (နမူနာ)"],
 ["example","Workplace example","လုပ်ငန်းခွင် ဥပမာ"],
 ["metric","Example measure","တိုင်းတာမှု နမူနာ"],
 ["distinction","Do not confuse with","မရောထွေးသင့်သော အယူအဆ"]
];
const atlasReady=recapReady&&Array.isArray(practiceAtlas)&&practiceAtlas.length===34&&new Set(practiceAtlas.map(x=>x?.name)).size===34&&recapData.practice.every((row,i)=>row[2].every(name=>practiceAtlas.some(x=>x?.name===name&&x.group===(i===0?"general":"product")&&atlasFields.every(([key])=>Array.isArray(x[key])&&x[key].length===2&&x[key].every(y=>typeof y==="string"&&y.trim())))));
function practiceRoster(){
 const roster=put(node("details","module-practice-roster"),node("summary","",t(atlasReady?"Practice atlas · 34 practices":"Practice reference · 34 practices",atlasReady?"Practice လေ့လာရေး မှတ်စု · ၃၄ ခု":"Practice ရည်ညွှန်းချက် · ၃၄ ခု")));
 if(!atlasReady){
  for(const [en,mm,names] of recapData.practice){const list=node("ul","");for(const name of names)list.append(node("li","",name));const part=put(node("section","practice-roster-part"),node("h3","",t(en,mm)+" · "+names.length),list);part.dataset.practiceCount=String(names.length);roster.append(part)}
  return roster;
 }
 roster.append(node("p","atlas-intro",t("Original independent study cards. Contributions and measures are examples, not prescribed assignments or official practice-guide wording. Expand any practice to explore its purpose and distinction.","ကိုယ်ပိုင် လေ့လာရေးမှတ်စုများ ဖြစ်ပါတယ်။ ဘဝစက်ဝန်းတွင် ပါဝင်ပုံနှင့် တိုင်းတာမှုတို့သည် နမူနာသာဖြစ်ပြီး သတ်မှတ်ချက် သို့မဟုတ် တရားဝင် Practice Guide စာသားများ မဟုတ်ပါ။ Practice တစ်ခုချင်း ဖွင့်၍ ရည်ရွယ်ချက်နှင့် ကွာခြားချက်ကို လေ့လာပါ။")));
 const search=node("input","atlas-search");search.type="search";search.placeholder=t("Find a practice or concept","Practice သို့မဟုတ် အယူအဆ ရှာရန်");search.setAttribute("aria-label",search.placeholder);
 const status=node("p","atlas-status");status.setAttribute("role","status");
 const groups=node("div","atlas-groups"),cards=[];
 for(const [en,mm,names] of recapData.practice){
  const list=node("ul","atlas-list"),part=put(node("section","practice-roster-part"),node("h3","",t(en,mm)+" · "+names.length),list);part.dataset.practiceCount=String(names.length);
  const entries=[];
  for(const name of names){
   const record=practiceAtlas.find(x=>x.name===name),card=put(node("details","atlas-card"),node("summary","",name)),li=put(node("li","atlas-entry"),card);
   card.dataset.practice=name;card.dataset.practiceGroup=record.group;
   const body=node("dl","atlas-fields");
   for(const [key,enLabel,mmLabel] of atlasFields)body.append(node("dt","",t(enLabel,mmLabel)),node("dd","",t(...record[key])));
   card.append(body);list.append(li);
   const haystack=searchText([name,...atlasFields.flatMap(([key])=>record[key])].join(" "));
   entries.push({li,haystack});
  }
  cards.push({part,entries});groups.append(part);
 }
 function filter(){const q=searchText(search.value.trim());let count=0;for(const {part,entries} of cards){let n=0;for(const {li,haystack} of entries){li.hidden=!!q&&!haystack.includes(q);if(!li.hidden)n++}part.hidden=n===0;count+=n}status.textContent=t(count+" of 34 practices", "Practice ၃၄ ခုအနက် "+count+" ခု")+(count===0?t(" · No matches"," · မတွေ့ပါ"):"");}
 search.addEventListener("input",filter);roster.append(search,status,groups,put(node("section","atlas-objectives"),node("h3","",t("Related syllabus objectives · practice concepts","ဆက်စပ် သင်ရိုးအချက်များ · Practice အယူအဆ")),recapObjectiveLinks(["4.5.1","4.5.2","4.5.3","4.5.4","4.5.5","4.5.6"])));filter();return roster;
}
function openPracticeAtlas(){openModuleRecap(6);const panel=book.querySelector(".module-practice-roster");if(!panel)return;panel.open=true;const summary=panel.querySelector("summary");summary.focus({preventScroll:true});requestAnimationFrame(()=>summary.scrollIntoView({block:"start",inline:"nearest",behavior:"auto"}))}

const appliedExercises=Array.isArray(window.NOTEBOOK_APPLIED_EXERCISES)?window.NOTEBOOK_APPLIED_EXERCISES:[];
const appliedSource=window.NOTEBOOK_APPLIED_SOURCE;
const appliedExpected=12;
const appliedReady=appliedExercises.length===appliedExpected&&new Set(appliedExercises.map(x=>x?.id)).size===appliedExpected&&appliedExercises.every(x=>x&&typeof x.id==="string"&&x.id.trim()&&[x.title,x.scenario,x.task,x.takeaway].every(validPair)&&Array.isArray(x.objectives)&&x.objectives.length&&x.objectives.every(validId)&&new Set(x.objectives).size===x.objectives.length&&Array.isArray(x.reasoning)&&x.reasoning.length&&x.reasoning.every(validPair)&&typeof x.sourceTopic==="string"&&x.sourceTopic.trim())&&typeof appliedSource?.title==="string"&&appliedSource.title.trim()&&typeof appliedSource.url==="string"&&/^https:\/\/(?:www\.)?udemy\.com\/course\/[^?#\s]+\/?(?:[?#].*)?$/.test(appliedSource.url);

const lifecycleContextRows=Array.isArray(window.NOTEBOOK_LIFECYCLE_CONTEXT)?window.NOTEBOOK_LIFECYCLE_CONTEXT:[];
const contextActivityNames=["Discover","Design","Acquire","Build","Transition","Operate","Deliver","Support"];
const lifecycleContextReady=lifecycleContextRows.length===8&&lifecycleContextRows.every((r,i)=>Array.isArray(r)&&r.length===6&&r[0]===contextActivityNames[i]&&r[1]==="3.2."+(i+1)&&validId(r[1])&&r.slice(2).every(validPair));
function lifecycleContextMatrix(inDrawer=false){
 if(!lifecycleContextReady)return null;
 const panel=put(node("details","lifecycle-context"),node("summary","",t("Illustrative lifecycle context matrix · 8 activities","Lifecycle လက်တွေ့ နမူနာဇယား · Activity ၈ ခု")));
 panel.append(node("p","context-intro",t("Original study examples only. Triggers, participants, outputs and measures depend on the organization and situation. Activities can overlap or recur; this is not an official sequence, fixed responsibility table or prescribed metric set.","ကိုယ်ပိုင် လေ့လာရေး နမူနာများသာ ဖြစ်သည်။ Trigger၊ ပါဝင်သူ၊ Output နှင့် တိုင်းတာချက်တို့က အဖွဲ့အစည်းနှင့် အခြေအနေအလိုက် ကွဲပြားနိုင်သည်။ Activity များ ထပ်လုပ်နိုင်၊ တစ်ပြိုင်နက် လုပ်နိုင်သည်။ တရားဝင်အစဉ်၊ တာဝန်ပုံသေဇယား သို့မဟုတ် သတ်မှတ် Metric မဟုတ်ပါ။")));
 const table=node("div","context-matrix");
 for(const row of lifecycleContextRows){
  const [activity,id,...pairs]=row,links=recapObjectiveLinks([id]);
  if(inDrawer)for(const b of links.querySelectorAll("button"))b.onclick=()=>{toc.close();openPage(pages.findIndex(p=>p.row[0]===id))};
  const item=put(node("section","context-row"),put(node("div","context-row-head"),node("h3","",activity),links));item.dataset.contextObjective=id;
  const cells=node("dl","context-cells");for(const [i,[en,mm]] of [["Illustrative trigger","စတင်ဖြစ်ပေါ်နိုင်သည့် အကြောင်း"],["Typical participants","ပါဝင်နိုင်သည့်သူများ"],["Example output","Output နမူနာ"],["Example measure","တိုင်းတာချက် နမူနာ"]].entries()){cells.append(put(node("div","context-cell"),node("dt","",t(en,mm)),node("dd","",t(...pairs[i]))))}
  item.append(cells);table.append(item);
 }panel.append(table);return panel;
}

function appliedAttribution(){
 const text=nextStepsReady?t(...nextSteps.terms.exercise):t("Original fictional examples for independent learning; not scored, not official exam items.","သီးခြား လေ့လာရန် ဖန်တီးထားသော ဖြစ်ရပ်နမူနာများသာ ဖြစ်ပါတယ်။ အမှတ်မပေးပါ၊ တရားဝင်စာမေးပွဲမေးခွန်းများ မဟုတ်ပါ။");
 return put(node("section","applied-source"),node("h3","",t("About these exercises","ဤလေ့ကျင့်ခန်းများအကြောင်း")),node("p","",text));
}
function exercisesForModule(num){
 const chapter=content.chapters.find(c=>c[0]===num);return chapter?appliedExercises.filter(r=>r.objectives.some(id=>chapter[3].includes(id))):[];
}
function showAppliedExercises(num=null,trigger=null){
 if(!appliedReady)return;
 const records=num===null?appliedExercises:exercisesForModule(num);
 if(!records.length)return;
 beginReference(trigger);toc.dataset.view="applied";toc.replaceChildren();
 const title=node("h2","",t("Applied exercises","လက်တွေ့ အသုံးချမှု"));title.id="toc-title";title.tabIndex=-1;
 const back=control("back",referenceBackLabel(),returnReference);
 const close=control("close",t("Close applied exercises","လက်တွေ့လေ့ကျင့်ခန်း ပိတ်ရန်"),closeReference);
 const head=referencePageHeader("applied-head",back,title,close),list=node("div","toc-list applied-list");
 list.append(node("p","applied-intro",t("Read the scenario. Explain your decision before revealing the suggested reasoning. These examples are not scored.","Scenario ဖတ်ပါ။ နမူနာအဖြေ မကြည့်မီ ကိုယ့်ဆုံးဖြတ်ချက်ကို ရှင်းပြပါ။ နမူနာများကို အမှတ်မပေးပါ။")));
 if(num!==null)list.append(button(t("View all "+appliedExpected+" exercises","လေ့ကျင့်ခန်း "+appliedExpected+" ခုလုံး ကြည့်ရန်"),()=>showAppliedExercises(null),"applied-all"));
 if(records.some(r=>r.id==="S01")){const matrix=lifecycleContextMatrix(true);if(matrix)list.append(matrix)}
 for(const r of records){
  const panel=put(node("details","applied-exercise"),node("summary","",t(...r.title)));panel.dataset.exerciseId=r.id;
  panel.append(node("small","applied-topic",t("Learning topic: ","လေ့လာရမည့် အကြောင်းအရာ: ")+r.sourceTopic),node("h3","",t("Scenario","အခြေအနေ နမူနာ")),node("p","applied-scenario",t(...r.scenario)),node("h3","",t("Your task","သင်စဉ်းစားရမည့် အချက်")),node("p","applied-task",t(...r.task)));
  const reveal=put(node("details","applied-reveal"),node("summary","",t("Reveal suggested reasoning","နမူနာ စဉ်းစားပုံ ကြည့်ရန်")));
  const steps=node("ol","applied-reasoning");for(const pair of r.reasoning)steps.append(node("li","",t(...pair)));
  reveal.append(steps,node("h3","",t("Takeaway","အဓိက မှတ်သားရန်")),node("p","applied-takeaway",t(...r.takeaway)));panel.append(reveal,node("h3","",t("Related syllabus objectives","ဆက်စပ် သင်ရိုးအချက်များ")));
  const links=recapObjectiveLinks(r.objectives);for(const b of links.querySelectorAll("button")){const id=b.textContent;b.onclick=()=>{toc.close();openPage(pages.findIndex(p=>p.row[0]===id))}}panel.append(links);list.append(panel);
 }
 list.append(appliedAttribution());toc.append(head,list);
 if(!toc.open)toc.showModal();clearTimeout(toolbarTimer);title.focus({preventScroll:true});
}

function sourceGuide(disclaimer){
 const terms=nextStepsReady?nextSteps.terms:null;
 const panel=put(node("details","toc-about"),node("summary","",terms?t(...terms.title):t("About","အကြောင်း")));
 if(terms){for(const pair of terms.items)panel.append(node("p","terms-item",t(...pair)));if(!storageAvailable)panel.append(node("p","",t("Reading position cannot be saved.","ဖတ်လက်စနေရာ မသိမ်းနိုင်ပါ။")))}
 else panel.append(node("p","",disclaimer));
 // Detailed provenance remains in the data and repository documentation, not the reader disclosure.
 const source=window.NOTEBOOK_SOURCE_GUIDE?.sources?.[0];
 if(source?.[1]&&source[1].startsWith("https://www.peoplecert.org/")){const official=node("a","source-link",t("Official study information","တရားဝင် သင်ယူမှု အချက်အလက်"));official.href=source[1];panel.append(official)}
 return panel;
}
function showNextSteps(trigger=null){
 if(!nextStepsReady)return;
 beginReference(trigger);toc.dataset.view="next-steps";toc.replaceChildren();
 const title=node("h2","",t(...nextSteps.title));title.id="toc-title";title.tabIndex=-1;
 const back=control("back",referenceBackLabel(),returnReference);
 const close=control("close",t("Close next steps","ဆက်လက်တိုးတက်ရေး ပိတ်ရန်"),closeReference);
 const head=referencePageHeader("next-steps-head",back,title,close),list=node("div","toc-list next-steps-list");
 list.append(node("p","next-steps-scope",t(...nextSteps.scope)));
 for(const section of nextSteps.sections){
  const points=node("ul","next-steps-points");for(const pair of section.points)points.append(node("li","",t(...pair)));
  const card=put(node("section","next-steps-card"),node("h3","",t(...section.title)),node("p","",t(...section.intro)),points);card.dataset.section=section.id;list.append(card);
 }
 toc.append(head,list);if(!toc.open)toc.showModal();clearTimeout(toolbarTimer);title.focus({preventScroll:true});
}

// Guided study is a small, resumable daily queue, never a mock exam.
const dailyKey="itil5-notebook-daily-study-v1",dailyLimit=5;
const dailyReasons=new Set(["recall","wrong","skipped","uncertain","unrated"]);
let dailyMemory=null,dailyStorage=true;
function localStudyDay(now=new Date()){
 return [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
}
function validDaily(session,day){
 return session?.day===day&&Array.isArray(session.entries)&&session.entries.length>0&&session.entries.length<=dailyLimit&&new Set(session.entries.map(e=>e?.id)).size===session.entries.length&&session.entries.every(e=>examRows.has(e?.id)&&dailyReasons.has(e.reason))&&Number.isInteger(session.position)&&session.position>=0&&session.position<=session.entries.length;
}
function makeDaily(day){
 const recent=window.NOTEBOOK_TIMED?.recentGaps?.(),weights=new Map(examAreas.map(a=>[a[0],a[3]]));
 const weight=id=>weights.get(byId.get(id)[1])||0;
 const due=pages.filter(p=>recallDue(p.row[0])).map(p=>({id:p.row[0],reason:"recall"})).sort((a,b)=>Number(examRatings[b.id]==="review")-Number(examRatings[a.id]==="review")||weight(b.id)-weight(a.id));
 // A later confident recall postpones a gap until its scheduled review, not proof of mastery.
 const gaps=(recent?.gaps||[]).filter(e=>examRows.has(e.id)&&dailyReasons.has(e.reason)&&!(examRatings[e.id]==="confident"&&validRecallRecord(recallSchedule[e.id])&&recallSchedule[e.id].ratedAt>=recent.finishedAt&&!recallDue(e.id))).sort((a,b)=>Number(a.reason==="uncertain")-Number(b.reason==="uncertain")||weight(b.id)-weight(a.id));
 const unrated=pages.filter(p=>!examRatings[p.row[0]]).map(p=>({id:p.row[0],reason:"unrated"}));
 const entries=[],seen=new Set();
 function add(pool,limit){let n=0;for(const e of pool){if(entries.length>=dailyLimit||n>=limit)break;if(seen.has(e.id))continue;seen.add(e.id);entries.push({id:e.id,reason:e.reason});n++}}
 add(due,2);add(gaps,2);add(unrated,1);add(due,dailyLimit);add(gaps,dailyLimit);add(unrated,dailyLimit);
 return {day,entries,position:0};
}
function dailySession(){
 const day=localStudyDay();
 try{const saved=JSON.parse(localStorage.getItem(dailyKey)||"null");if(validDaily(saved,day)){dailyMemory=saved;return saved}}catch{dailyStorage=false}
 if(validDaily(dailyMemory,day))return dailyMemory;
 dailyMemory=makeDaily(day);return dailyMemory;
}
function saveDaily(session){
 dailyMemory=session;try{localStorage.setItem(dailyKey,JSON.stringify(session));dailyStorage=true}catch{dailyStorage=false}
}
function dailyReason(reason){
 return {recall:t("Recall due","ပြန်မှတ်ရမည့်အချက်"),wrong:t("Incorrect in completed practice","နောက်ဆုံးဖြေပြီးသော Practice တွင် မှားခဲ့သည်"),skipped:t("Skipped in completed practice","နောက်ဆုံးဖြေပြီးသော Practice တွင် ချန်ခဲ့သည်"),uncertain:t("Correct but flagged in completed practice","နောက်ဆုံး Practice တွင် မှန်သော်လည်း မသေချာဟု Flag ထားသည်"),unrated:t("Not yet self-rated","ကိုယ်တိုင် အကဲမဖြတ်ရသေး")} [reason];
}
function showReadiness(trigger=null){
 if(!window.NOTEBOOK_READINESS)return;
 beginReference(trigger);toc.dataset.view="readiness";toc.replaceChildren();
 const title=node("h2","",t("Exam readiness","စာမေးပွဲ အဆင်သင့်ဖြစ်မှု"));title.id="toc-title";title.tabIndex=-1;
 const head=referencePageHeader("readiness-head",control("back",referenceBackLabel(),returnReference),title,control("close",t("Close exam readiness","စာမေးပွဲ အဆင်သင့်ဖြစ်မှု ပိတ်ရန်"),closeReference));
 const content=window.NOTEBOOK_READINESS.build({lang:state.lang,studyGuide:readinessGuide,renderDrill:(id,onChecked)=>{if(!objectiveQuestionsReady||!objectiveQuestionRows.has(id))return null;const {q,module,ordinal}=objectiveQuestionRows.get(id);return questionCard(q,module,ordinal,getPracticeSeed(module),t("Learning check","လေ့ကျင့်စစ်ဆေးချက်"),onChecked)},openObjective:id=>{const i=pages.findIndex(p=>p.row[0]===id);if(i>=0){toc.close();openPage(i)}},openTimed:()=>{toc.close();clearTimeout(toolbarTimer);window.NOTEBOOK_TIMED.open(id=>{const i=pages.findIndex(p=>p.row[0]===id);if(i>=0)openPage(i)},timedReviewLearning)}});
 toc.append(head,content);if(!toc.open)toc.showModal();clearTimeout(toolbarTimer);title.focus({preventScroll:true});
}
function showDailyStudy(trigger=null){
 if(!examReady)return;
 const session=dailySession();
 beginReference(trigger);toc.dataset.view="daily-study";toc.replaceChildren();
 const title=node("h2","",t("Guided daily study","နေ့စဉ် လေ့လာမှု လမ်းညွှန်"));title.id="toc-title";title.tabIndex=-1;
 const head=referencePageHeader("daily-head",control("back",referenceBackLabel(),returnReference),title,control("close",t("Close daily study","နေ့စဉ်လေ့လာမှု ပိတ်ရန်"),closeReference));
 const list=node("div","toc-list daily-list");
 function renderDaily(focus=false){
  list.replaceChildren();
  const count=session.entries.length,position=session.position;
  const status=node("p","daily-progress",position+" / "+count+" "+t("reviewed today","ယနေ့ ပြန်လေ့လာပြီး"));status.setAttribute("role","status");
  const guide=put(node("section","daily-plan"),node("h3","",t("Today's study plan","ယနေ့ လေ့လာမည့် အစီအစဉ်")),status,node("p","daily-note",t("Up to five distinct objectives: due recall, gaps from the latest completed practice when the plan starts, and unrated topics. Practice gaps are not proof of current weakness; unrated means no self-rating, not unseen.","သင်ရိုးအချက် ငါးခုအထိ ရွေးထားသည်။ ပြန်မှတ်ရမည့်အချက်၊ နောက်ဆုံးဖြေပြီးသော Practice မှ ကွာဟချက်နှင့် အကဲမဖြတ်ရသေးသော အချက်များ ပါဝင်သည်။ Practice အမှားသည် လက်ရှိအားနည်းချက်ဖြစ်ကြောင်း အတည်မပြုပါ။ အကဲမဖြတ်ရသေးခြင်းသည် မလေ့လာဖူးဟု မဆိုလိုပါ။")));
  const queue=node("ol","daily-queue");
  for(const [i,e] of session.entries.entries()){
   const row=byId.get(e.id),item=put(node("li","daily-item"),node("strong","",row[0]+" · "+t(row[3],row[4])),node("small","",dailyReason(e.reason)),node("span","daily-item-state",i<position?t("Reviewed","ပြန်လေ့လာပြီး"):i===position?t("Current","ယခုလေ့လာရန်"):t("Queued","ဆက်လေ့လာရန်")));
   item.dataset.objective=e.id;item.dataset.reason=e.reason;if(i===position)item.setAttribute("aria-current","step");queue.append(item);
  }
  guide.append(queue);
  if(!dailyStorage||!examStorage)guide.append(node("p","daily-note",t("Local storage is unavailable; progress may not survive closing this page.","ဤစက်တွင် မှတ်တမ်းမသိမ်းနိုင်သောကြောင့် စာမျက်နှာပိတ်ပြီးနောက် တိုးတက်မှု မကျန်နိုင်ပါ။")));
  list.append(guide);
  const card=node("section","daily-card");
  if(position>=count){
   const done=node("h3","daily-card-title",count?t("Today's plan complete","ယနေ့အစီအစဉ် ပြီးစီးပြီ"):t("No items due in this plan","ယခုအစီအစဉ်တွင် ပြန်လေ့လာရန် အချက်မရှိပါ"));done.tabIndex=-1;
   card.append(done,node("p","",count?t("The five-item limit keeps the session manageable. Review-again ratings remain due; a self-rating is not evidence of an exam pass.","အချိန်တိုအတွင်း လေ့လာနိုင်ရန် ငါးခုအထိသာ ထားပါသည်။ ထပ်လေ့လာရန် သတ်မှတ်သောအချက်များ ဆက်လက်ပြန်မှတ်ရပါမည်။ မိမိအကဲဖြတ်မှုသည် စာမေးပွဲအောင်မြင်ကြောင်း သက်သေမဟုတ်ပါ။"):t("Use the Contents to study any objective or take a timed practice when ready. No readiness score is inferred.","မာတိကာမှ သင်ရိုးအချက်များကို ပြန်လေ့လာနိုင်ပြီး အသင့်ဖြစ်လျှင် အချိန်သတ်မှတ်၍ စမ်းဖြေနိုင်ပါသည်။ Readiness အမှတ် မခန့်မှန်းထားပါ။")));
   card.append(button(t("Back to contents","မာတိကာသို့ ပြန်ရန်"),returnReference,"daily-return"));list.append(card);if(focus)done.focus({preventScroll:true});return;
  }
  const entry=session.entries[position],row=byId.get(entry.id),note=notes.get(entry.id),r=examRows.get(entry.id);
  card.dataset.objective=entry.id;
  const heading=node("h3","daily-card-title",row[0]+" · "+t(row[3],row[4]));heading.tabIndex=-1;
  const instructions=node("p","daily-method",entry.reason==="unrated"?t("Study the idea, close the note, then explain from memory.","အယူအဆကို ဖတ်ပြီး မှတ်စုကို ပိတ်ပါ။ အဖြေမကြည့်ဘဲ ပြန်ရှင်းပါ။"):t("Explain the answer from memory before opening the note or answer.","မှတ်စု သို့မဟုတ် အဖြေမကြည့်မီ မိမိမှတ်ဉာဏ်ဖြင့် ရှင်းပြပါ။"));
  const study=put(node("details","daily-note-disclosure"),node("summary","",t("Study note","လေ့လာရန် မှတ်စု")),node("p","",t(note[1],note[2])));
  const check=put(node("section","daily-check"),node("h4","",t("Recall check","ပြန်မှတ်စမ်းသပ်ချက်")+" · BL"+r[1]),node("p","daily-prompt",t(r[6],r[7])));
  const answer=put(node("details","daily-answer"),node("summary","",t("Reveal answer","အဖြေကို ကြည့်ရန်")),node("p","daily-rationale",t(r[8],r[9])),node("p","daily-trap",t(r[4],r[5])),node("p","daily-note",t("Choose an honest self-rating; the review date updates, not your exam score.","ကိုယ်တိုင် ရိုးသားစွာ အကဲဖြတ်ပါ။ ပြန်လေ့လာရမည့်နေ့ကိုသာ ပြောင်းပြီး စာမေးပွဲအမှတ် မပြောင်းပါ။")));
  const actions=node("div","daily-ratings");
  for(const [value,en,mm] of [["review","Review again","ထပ်လေ့လာရန်"],["confident","Confident","နားလည်ပြီ"]]){
   const b=button(t(en,mm),()=>{
    if(!answer.open||session.position!==position)return;
    // A second open tab may have advanced today's plan; do not overwrite it.
    try{const persisted=JSON.parse(localStorage.getItem(dailyKey)||"null");if(validDaily(persisted,session.day)&&(persisted.position!==position||JSON.stringify(persisted.entries)!==JSON.stringify(session.entries))){Object.assign(session,persisted);renderDaily(true);return}}catch{}
    rateExam(entry.id,value);if(referenceOrigin)referenceOrigin.ratingChanged=true;session.position++;saveDaily(session);renderDaily(true);
   },"exam-rating daily-rate");b.dataset.rating=value;actions.append(b);
  }
  answer.append(actions);
  const full=button(t("Open full lesson","သင်ခန်းစာ အပြည့်အစုံ"),()=>{toc.close();openPage(pages.findIndex(p=>p.row[0]===entry.id))},"daily-full-lesson");
  card.append(heading,instructions,study,check,answer,full);list.append(card);
  if(focus){list.scrollTop=0;heading.focus({preventScroll:true});heading.scrollIntoView({block:"nearest",inline:"nearest"})}
 }
 toc.append(head,list);renderDaily();if(!toc.open)toc.showModal();clearTimeout(toolbarTimer);title.focus({preventScroll:true});
}

function moduleRecap(num){
 const r=recapRows.get(num);if(!r)return null;
 const block=put(node("details","module-recap"),node("summary","",t("Module recap","သင်ခန်းစာ အနှစ်ချုပ်")+" · M"+num));
 block.dataset.recapModule=String(num);block.open=true;
 const inner=put(node("div","module-recap-body"),node("h2","",t(r[1],r[2])),node("h3","",t("Key learning points","အဓိက သင်ယူရမည့် အချက်များ")));
 const points=node("ul","module-recap-points");for(const pair of r[4])points.append(node("li","",t(...pair)));inner.append(points,recapAnswer(t(r[5],r[6]),t(r[7],r[8])));const workplace=experienceCase(num);if(workplace)inner.append(workplace);if(appliedReady&&exercisesForModule(num).length){inner.append(button(t("Applied exercises","လက်တွေ့ အသုံးချမှု")+" · "+exercisesForModule(num).length,e=>showAppliedExercises(num,e.currentTarget),"module-applied-access"))}
 for(const e of recapData.enrichment.filter(x=>x[0]===num)){inner.append(put(node("details","module-recap-case"),node("summary","",t(e[1],e[2])),node("p","",t(e[4],e[5])),recapObjectiveLinks(e[3])))}
 if(num===6){
  const life=put(node("section","module-lifecycle"),node("h3","",t("Lifecycle study · 6.1–6.10","ဘဝစက်ဝန်း လေ့လာရန် · 6.1–6.10")));
  for(const e of recapData.lifecycle){const detail=put(node("details","module-lifecycle-part"),node("summary","",e[0]+" · "+t(e[1],e[2])),node("p","",t(e[4],e[5])),recapAnswer(t(e[6],e[7]),t(e[8],e[9])),recapObjectiveLinks(e[3]));detail.dataset.lifecycle=e[0];life.append(detail)}inner.append(life);
  const matrix=lifecycleContextMatrix();if(matrix)inner.append(matrix);inner.append(practiceRoster());
 }
 const activity=num===1?recapData.activities[0]:num===8?recapData.activities[1]:null;
 if(activity){const example=put(node("details","module-activity-example"),node("summary","",t("Reveal worked example","လက်တွေ့ နမူနာ ကြည့်ရန်")));for(const row of activity[5])example.append(put(node("section","module-activity-step"),node("h3","",t(row[0],row[1])),node("p","",t(row[2],row[3]))));inner.append(put(node("details","module-learning-activity"),node("summary","",t("Activity","လေ့ကျင့်ခန်း")+" · "+t(activity[0],activity[1])),node("p","",t(activity[3],activity[4])),example,recapObjectiveLinks(activity[2])))}
 if(examReady){
  const cues=put(node("details","module-all-cues"),node("summary","",t("All objective memory cues","သင်ရိုးအချက်အားလုံး မှတ်ဉာဏ်ကူ")+" ("+r[3].length+")"));
  for(const id of r[3]){const row=byId.get(id),exam=examRows.get(id);if(!row||!exam)continue;const entry=put(node("section","module-objective-cue"),put(node("div","module-cue-head"),recapObjectiveLinks([id]),node("h3","",t(row[3],row[4]))),node("p","",t(exam[2],exam[3])));entry.dataset.cueObjective=id;cues.append(entry)}inner.append(cues);
 }
 const presentation=modulePresentation(num);if(presentation)inner.append(put(node("details","module-presentation-foldout"),node("summary","",t("Visual presentation","ပုံဖြင့် သင်ယူခြင်း")),presentation));
 const practice=casePractice(num);if(practice)inner.append(practice);
 inner.append(node("p","module-recap-note",t("Original independent study recap; use the objective notes and checks as well. Not an official slide or exam paper.","ကိုယ်ပိုင် လေ့လာရေး အနှစ်ချုပ်သာ ဖြစ်ပါတယ်။ သင်ရိုးအချက် မှတ်စုနှင့် စစ်ဆေးချက်များကိုလည်း လေ့လာပါ။ တရားဝင် slide သို့မဟုတ် စာမေးပွဲစာရွက် မဟုတ်ပါ။")),recapObjectiveLinks(r[3]));block.append(inner);return block;
}
function openModuleRecap(num){
 const chapter=content.chapters.find(c=>c[0]===num);if(!chapter||!recapRows.has(num))return;
 const id=chapter[3][chapter[3].length-1];const i=pages.findIndex(p=>p.row[0]===id);if(i<0)return;
 if(toc.open)toc.close();openPage(i);
 const recap=book.querySelector(".module-recap");if(!recap)return;recap.open=true;
 const summary=recap.querySelector("summary");summary.focus({preventScroll:true});requestAnimationFrame(()=>summary.scrollIntoView({block:"start",inline:"nearest",behavior:"auto"}));
}

// Independently authored extra practice for precisely the objectives not represented in A–C.
// Separate from the 95 objective checks; never rated, timed, or recorded.
const gapPracticeRows=[
 [
  "1.3.1",
  [
   "Which statement describes value co-creation?",
   "Value Co-creation ကို ဘယ်ဖော်ပြချက်က ရှင်းပြသလဲ။"
  ],
  0,
  [
   [
    "Relevant stakeholders contribute to desirable outcomes together",
    "သက်ဆိုင်သူများက လိုချင်သောရလဒ် ရရှိရန် အတူပါဝင်ခြင်း",
    "Value is realized with stakeholder contributions.",
    "Stakeholder များ ပါဝင်မှ အကျိုးတန်ဖိုး ပူးတွဲရရှိပါတယ်။"
   ],
   [
    "A provider finishes all planned outputs",
    "Provider က စီစဉ်ထားသော Output အားလုံး ပြီးစီးခြင်း",
    "Outputs alone do not establish perceived value.",
    "Output ပြီးရုံနဲ့ ခံယူရရှိသော Value ကို မသက်သေပြပါ။"
   ],
   [
    "A supplier reduces its internal cost",
    "Supplier က အတွင်းပိုင်းစရိတ် လျှော့ခြင်း",
    "A local saving may not benefit other stakeholders.",
    "Supplier စရိတ်သက်သာရုံနဲ့ အခြား Stakeholder အကျိုးရမည်ဟု မဆိုနိုင်ပါ။"
   ],
   [
    "A consumer accepts the delivery date",
    "Consumer က ပေးအပ်မည့်ရက် သဘောတူခြင်း",
    "Agreement alone does not demonstrate outcomes.",
    "ရက်သဘောတူရုံနဲ့ Outcome ရရှိကြောင်း မပြပါ။"
   ]
  ]
 ],
 [
  "1.4.1",
  [
   "Which role is responsible for creating and continually improving digital products and related offerings?",
   "Digital Product နှင့် ဆက်စပ် Offering များ ဖန်တီးပြီး ဆက်လက်တိုးတက်စေရန် ဘယ် Role က တာဝန်ယူသလဲ။"
  ],
  1,
  [
   [
    "Service consumer",
    "Service Consumer",
    "A consumer obtains and uses a service.",
    "Consumer က Service ရယူအသုံးပြုပါတယ်။"
   ],
   [
    "Digital product vendor",
    "Digital Product Vendor",
    "This role evolves the product and its related offerings.",
    "ဒီ Role က Product နဲ့ ဆက်စပ် Offering ကို ဆက်လက်တိုးတက်စေပါတယ်။"
   ],
   [
    "User",
    "User",
    "A user uses a service.",
    "User က Service ကို အသုံးပြုပါတယ်။"
   ],
   [
    "Sponsor",
    "Sponsor",
    "A sponsor authorizes spending for consumption.",
    "Sponsor က Service ရယူအသုံးပြုရေး အသုံးစရိတ်ကို ခွင့်ပြုပါတယ်။"
   ]
  ]
 ],
 [
  "1.4.2",
  [
   "Which relationship depth emphasizes standardized offerings and efficient routine transactions?",
   "စံသတ်မှတ်ထားသော Offering နှင့် ထိရောက်သော ပုံမှန် Transaction များကို အဓိကထားသည့် Relationship Depth က ဘာလဲ။"
  ],
  2,
  [
   [
    "Cooperative",
    "Cooperative",
    "Cooperative relationships coordinate negotiated needs and improvement.",
    "Cooperative မှာ ညှိနှိုင်းလိုအပ်ချက်နဲ့ တိုးတက်မှု ပါပါတယ်။"
   ],
   [
    "Collaborative",
    "Collaborative",
    "Collaborative relationships involve joint strategic decisions.",
    "Collaborative မှာ မဟာဗျူဟာ ဆုံးဖြတ်ချက်များ ပူးတွဲချမှတ်ပါတယ်။"
   ],
   [
    "Basic",
    "Basic",
    "Basic relationships fit standardized offers.",
    "Basic Relationship က စံသတ်မှတ် Offering နဲ့ ကိုက်ညီပါတယ်။"
   ],
   [
    "Enabling",
    "Enabling",
    "Enabling describes a stream role, not relationship depth.",
    "Enabling က Stream အမျိုးအစားဖြစ်ပြီး Relationship Depth မဟုတ်ပါ။"
   ]
  ]
 ],
 [
  "1.4.3",
  [
   "Which is a touchpoint in a service journey?",
   "Service Journey ထဲက Touchpoint ဥပမာ က ဘာလဲ။"
  ],
  3,
  [
   [
    "A provider privately forecasts staffing",
    "Provider က အတွင်းပိုင်း ဝန်ထမ်းလိုအပ်ချက် ခန့်မှန်းခြင်း",
    "This can support the journey but no interaction is shown.",
    "Journey ကို ကူညီနိုင်ပေမယ့် နှစ်ဖက်ဆက်သွယ်မှု မပါပါ။"
   ],
   [
    "A vendor compiles internal source code",
    "Vendor က အတွင်းပိုင်း Source Code Compile လုပ်ခြင်း",
    "Internal build work alone is not a touchpoint.",
    "အတွင်းပိုင်း Build အလုပ်တစ်ခုတည်းက Touchpoint မဟုတ်ပါ။"
   ],
   [
    "A consumer independently plans next year's budget",
    "Consumer က နောက်နှစ် Budget ကို သီးခြားစီစဉ်ခြင်း",
    "No provider-consumer interaction is shown.",
    "Provider နဲ့ Consumer ဆက်သွယ်မှု မပြထားပါ။"
   ],
   [
    "A consumer exchanges feedback with the provider",
    "Consumer နှင့် Provider တို့ Feedback ဖလှယ်ခြင်း",
    "A touchpoint is an interaction between the parties.",
    "Touchpoint က နှစ်ဖက် အပြန်အလှန်ဆက်သွယ်သည့် နေရာ သို့မဟုတ် အချိန်ပါ။"
   ]
  ]
 ],
 [
  "1.4.5",
  [
   "Which item is an example of a service level?",
   "ဘယ်အရာက Service Level ဥပမာလဲ။"
  ],
  0,
  [
   [
    "99.5% availability during agreed hours",
    "သဘောတူထားသောအချိန်အတွင်း Availability 99.5%",
    "A quantified availability level expresses an expected quality dimension.",
    "ကိန်းဂဏန်း Availability က မျှော်လင့်ထားသော Quality ကို ဖော်ပြပါတယ်။"
   ],
   [
    "The provider's list of products",
    "Provider ရဲ့ Product စာရင်း",
    "A catalogue is not a quality measure.",
    "Catalogue က Quality တိုင်းတာချက် မဟုတ်ပါ။"
   ],
   [
    "The service's business purpose",
    "Service ရဲ့ လုပ်ငန်းရည်ရွယ်ချက်",
    "Purpose guides measures but is not itself a level.",
    "Purpose က တိုင်းတာချက်ကို လမ်းညွှန်သော်လည်း Level ကိုယ်တိုင် မဟုတ်ပါ။"
   ],
   [
    "The name of the support team",
    "Support Team အမည်",
    "A team label does not express service quality.",
    "Team အမည်က Service Quality ကို မတိုင်းတာပါ။"
   ]
  ]
 ],
 [
  "1.4.7",
  [
   "Who coordinates the agreed service resources, delivery and support for a consumer?",
   "Consumer အတွက် သဘောတူထားသော Service Resource၊ Delivery နှင့် Support ကို ဘယ်သူ ညှိနှိုင်းသလဲ။"
  ],
  1,
  [
   [
    "Sponsor of consumption",
    "Service ရယူမှု Sponsor",
    "Sponsor authorizes consumption spending.",
    "Sponsor က Service ရယူအသုံးစရိတ် ခွင့်ပြုပါတယ်။"
   ],
   [
    "Service provider",
    "Service Provider",
    "Provider coordinates the agreed service.",
    "Provider က သဘောတူထားသော Service ကို ညှိနှိုင်းပေးပါတယ်။"
   ],
   [
    "Service user",
    "Service User",
    "A user consumes the service.",
    "User က Service ကို အသုံးပြုပါတယ်။"
   ],
   [
    "Digital product vendor, solely because it supplies software",
    "Software ပေးရုံနဲ့ Digital Product Vendor",
    "A vendor role alone does not establish provider responsibility.",
    "Vendor Role သာဖြစ်ခြင်းက Provider တာဝန် ရှိကြောင်း မပြပါ။"
   ]
  ]
 ],
 [
  "3.1.1",
  [
   "Which group contains only named ITIL lifecycle activities?",
   "ဘယ်အစုမှာ ITIL Lifecycle Activity အမည်များသာ ပါသလဲ။"
  ],
  2,
  [
   [
    "Design, Test, Operate",
    "Design၊ Test၊ Operate",
    "Testing is work, not a separate named activity.",
    "Testing က အလုပ်ဖြစ်ပြီး သီးခြား Activity အမည် မဟုတ်ပါ။"
   ],
   [
    "Build, Govern, Support",
    "Build၊ Govern၊ Support",
    "Governance is a Value System component.",
    "Governance က Value System အစိတ်အပိုင်းပါ။"
   ],
   [
    "Discover, Transition, Deliver",
    "Discover၊ Transition၊ Deliver",
    "All three are among the eight activities.",
    "သုံးခုလုံး Activity ရှစ်မျိုးထဲ ပါပါတယ်။"
   ],
   [
    "Acquire, Improve, Deliver",
    "Acquire၊ Improve၊ Deliver",
    "Continual improvement spans work; Improve is not one of the eight names.",
    "Continual Improvement က အလုပ်များတစ်လျှောက်ရှိပြီး Improve သည် ရှစ်မျိုးထဲက အမည် မဟုတ်ပါ။"
   ]
  ]
 ],
 [
  "3.2.3",
  [
   "Which task directly belongs to the purpose of Acquire?",
   "ဘယ်အလုပ်က Acquire ရဲ့ ရည်ရွယ်ချက်နဲ့ တိုက်ရိုက်သက်ဆိုင်သလဲ။"
  ],
  3,
  [
   [
    "Create and integrate product components",
    "Product Component ဖန်တီး ပေါင်းစပ်ခြင်း",
    "That is Build work.",
    "ဒါက Build အလုပ်ပါ။"
   ],
   [
    "Maintain live service reliability",
    "Live Service Reliability ထိန်းသိမ်းခြင်း",
    "That is Operate work.",
    "ဒါက Operate အလုပ်ပါ။"
   ],
   [
    "Restore an interrupted service",
    "ပြတ်တောက်သော Service ပြန်ရစေခြင်း",
    "That is Support work.",
    "ဒါက Support အလုပ်ပါ။"
   ],
   [
    "Allocate suitable internal or external resources",
    "သင့်တော်သော အတွင်း/ပြင်ပ Resource များ ခွဲဝေခြင်း",
    "Acquire secures and allocates needed resources.",
    "Acquire က လိုအပ်တဲ့ Resource ရယူ ခွဲဝေပေးပါတယ်။"
   ]
  ]
 ],
 [
  "3.2.6",
  [
   "Which work is most characteristic of Operate?",
   "ဘယ်အလုပ်က Operate နဲ့ အကိုက်ညီဆုံးလဲ။"
  ],
  0,
  [
   [
    "Routine backup verification and live performance monitoring",
    "ပုံမှန် Backup စစ်ဆေးခြင်းနဲ့ Live Performance စောင့်ကြည့်ခြင်း",
    "These maintain live capability.",
    "ဒီအလုပ်တွေက Live Capability ကို ထိန်းသိမ်းပါတယ်။"
   ],
   [
    "Compare candidate product designs",
    "Product Design ရွေးချယ်စရာများ နှိုင်းယှဉ်ခြင်း",
    "Design explores suitable solutions.",
    "Design က သင့်တော်တဲ့ Solution ရှာဖွေပါတယ်။"
   ],
   [
    "Obtain additional licenses from a supplier",
    "Supplier ထံ License ထပ်မံရယူခြင်း",
    "Acquire obtains resources.",
    "Acquire က Resource ရယူပါတယ်။"
   ],
   [
    "Assess rollout readiness for a new service",
    "Service အသစ် Rollout Readiness စစ်ခြင်း",
    "Transition prepares introduction.",
    "Transition က စတင်အသုံးချရန် ပြင်ဆင်ပါတယ်။"
   ]
  ]
 ],
 [
  "3.2.8",
  [
   "Which outcome is most directly associated with Support?",
   "ဘယ်ရလဒ်က Support နဲ့ တိုက်ရိုက်သက်ဆိုင်ဆုံးလဲ။"
  ],
  1,
  [
   [
    "New service request fulfilled as agreed",
    "Service Request အသစ် သဘောတူချက်အတိုင်း ဖြည့်ဆည်းခြင်း",
    "Routine requests primarily belong to Deliver.",
    "ပုံမှန် Request က အဓိက Deliver နဲ့ ဆိုင်ပါတယ်။"
   ],
   [
    "Normal service delivery restored after interruption",
    "ပြတ်တောက်ပြီးနောက် ပုံမှန် Service Delivery ပြန်ရခြင်း",
    "Support resolves disruptions and restores service.",
    "Support က ပြတ်တောက်မှု ဖြေရှင်းပြီး Service ပြန်ရစေပါတယ်။"
   ],
   [
    "New supplier contract agreed",
    "Supplier Contract အသစ် သဘောတူခြင်း",
    "Acquisition and supplier arrangements concern resources.",
    "Supplier သဘောတူချက်နဲ့ ရယူမှုက Resource အတွက်ပါ။"
   ],
   [
    "Product prototype approved for further work",
    "Product Prototype ကို ဆက်လုပ်ရန် အတည်ပြုခြင်း",
    "Design evaluates proposed solutions.",
    "Design က အဆိုပြု Solution ကို စစ်ပါတယ်။"
   ]
  ]
 ],
 [
  "4.4.1",
  [
   "What is the relationship between a value chain and a value stream?",
   "Value Chain နဲ့ Value Stream ဆက်စပ်ပုံက ဘာလဲ။"
  ],
  2,
  [
   [
    "The chain is one stream for every consumer",
    "Chain က Consumer အားလုံးအတွက် Stream တစ်ခုတည်း",
    "Different streams may combine activities differently.",
    "Stream များက Activity ကို မတူညီစွာ ပေါင်းစပ်နိုင်ပါတယ်။"
   ],
   [
    "A stream defines the five Value System components",
    "Stream က Value System အစိတ်အပိုင်းငါးခု သတ်မှတ်ခြင်း",
    "The Value System is broader than one stream.",
    "Value System က Stream တစ်ခုထက် ကျယ်ပါတယ်။"
   ],
   [
    "A stream selects connected chain activities for a particular outcome",
    "Stream က သီးခြား Outcome အတွက် Chain Activity တွေကို ဆက်စပ်ရွေးချယ်ခြင်း",
    "A stream is a particular route through reusable activity categories.",
    "Stream က ပြန်သုံးနိုင်သော Activity အမျိုးအစားတွေထဲမှ သီးခြားလမ်းကြောင်းပါ။"
   ],
   [
    "A chain is a list of supplier contracts",
    "Chain က Supplier Contract စာရင်း",
    "Contracts can support work but do not define a value chain.",
    "Contract က အလုပ်ကို ပံ့ပိုးနိုင်သော်လည်း Value Chain မဟုတ်ပါ။"
   ]
  ]
 ],
 [
  "5.1.1",
  [
   "Which definition distinguishes a core value stream?",
   "Core Value Stream ကို ဘယ်ဖော်ပြချက်က ခွဲခြားသလဲ။"
  ],
  3,
  [
   [
    "A flow providing shared capability to another stream",
    "အခြား Stream အတွက် Shared Capability ပံ့ပိုးသော Flow",
    "This describes an enabling stream.",
    "ဒါက Enabling Stream ဖော်ပြချက်ပါ။"
   ],
   [
    "A list of independent management practices",
    "သီးခြား Management Practice စာရင်း",
    "A stream is end-to-end work, not a practice list.",
    "Stream က အစအဆုံး Flow ဖြစ်ပြီး Practice စာရင်း မဟုတ်ပါ။"
   ],
   [
    "A single task that reaches its local target",
    "ကိုယ်ပိုင် Target ပြည့်မီသော Task တစ်ခု",
    "A local task alone does not establish an end-to-end stream.",
    "Task တစ်ခုတည်းက အစအဆုံး Stream မဟုတ်ပါ။"
   ],
   [
    "A flow directly enabling intended consumer value",
    "ရည်ရွယ်ထားသော Consumer Value ကို တိုက်ရိုက်ပံ့ပိုးသော Flow",
    "Core streams directly serve the intended consumer outcome.",
    "Core Stream က ရည်ရွယ် Consumer Outcome ကို တိုက်ရိုက်ပံ့ပိုးပါတယ်။"
   ]
  ]
 ],
 [
  "5.1.2",
  [
   "Which statement describes value stream management rather than mapping alone?",
   "Mapping သာမက Value Stream Management ကို ဘယ်ဖော်ပြချက်က ရှင်းပြသလဲ။"
  ],
  0,
  [
   [
    "Coordinate and continually improve the flow using outcome evidence",
    "Outcome Evidence သုံးပြီး Flow ကို ညှိနှိုင်း ဆက်လက်တိုးတက်စေခြင်း",
    "Management acts on evidence over time.",
    "Management က အထောက်အထားအရ ဆက်လက်ဆောင်ရွက်ပါတယ်။"
   ],
   [
    "Draw current steps and waiting times",
    "လက်ရှိအဆင့်များနှင့် စောင့်ချိန်များကို ပုံဆွဲခြင်း",
    "Mapping represents the flow and delays.",
    "Mapping က Flow နဲ့ ကြန့်ကြာမှုကို ဖော်ပြပါတယ်။"
   ],
   [
    "Record the handoffs in a flow diagram",
    "Flow Diagram ထဲမှာ Handoff များ မှတ်တမ်းတင်ခြင်း",
    "This is mapping evidence.",
    "ဒါက Mapping အထောက်အထားပါ။"
   ],
   [
    "Document where rework occurs",
    "ပြန်လုပ်ရသောနေရာ မှတ်တမ်းတင်ခြင်း",
    "Documentation informs management but alone is mapping.",
    "မှတ်တမ်းက Management ကို ကူညီပေမယ့် တစ်ခုတည်းဆို Mapping ပါ။"
   ]
  ]
 ],
 [
  "5.1.3",
  [
   "Which description identifies a confused context?",
   "Confused Context ကို ဘယ်ဖော်ပြချက်က ခွဲခြားသလဲ။"
  ],
  1,
  [
   [
    "Cause and effect are understood and repeatable",
    "အကြောင်းအကျိုး နားလည်ပြီး ထပ်လုပ်နိုင်ခြင်း",
    "This fits ordered work.",
    "ဒါက Ordered Work နဲ့ ကိုက်ညီပါတယ်။"
   ],
   [
    "The nature of the situation is unclear, so it needs clarification",
    "အခြေအနေ သဘောသဘာဝ မရှင်းလင်းသေး၍ ရှင်းလင်းရန်လိုခြင်း",
    "Clarify what situation exists before choosing a response.",
    "တုံ့ပြန်မှုမရွေးမီ ဘယ်လိုအခြေအနေလဲ ရှင်းလင်းပါ။"
   ],
   [
    "Patterns emerge through controlled experiments",
    "ထိန်းချုပ်စမ်းသပ်မှုမှ Pattern များ ပေါ်လာခြင်း",
    "This fits complex work.",
    "ဒါက Complex Work နဲ့ ကိုက်ညီပါတယ်။"
   ],
   [
    "Immediate stabilization is needed because events are uncontrolled",
    "အခြေအနေ မထိန်းနိုင်၍ ချက်ချင်း တည်ငြိမ်အောင်လုပ်ရန်လိုခြင်း",
    "This fits chaotic work.",
    "ဒါက Chaotic Work နဲ့ ကိုက်ညီပါတယ်။"
   ]
  ]
 ],
 [
  "6.1.2",
  [
   "A library is reviewing feedback to identify unmet accessibility needs during Discover. Which use of AI best supports that work responsibly?",
   "စာကြည့်တိုက်က Discover မှာ မပြည့်မီသေးသော Accessibility လိုအပ်ချက်တွေ ရှာဖို့ Feedback ပြန်စစ်နေပါတယ်။ AI ကို ဘယ်လို တာဝန်ယူစွာ သုံးသင့်သလဲ။"
  ],
  2,
  [
   [
    "Generate deployment scripts from the first complaint",
    "ပထမ Complaint မှ Deployment Script ဖန်တီးခြင်း",
    "Deployment work does not establish the needs.",
    "Deployment အလုပ်က လိုအပ်ချက်တွေကို မဖော်ထုတ်ပါ။"
   ],
   [
    "Approve every new feature requested by the AI",
    "AI တောင်းဆိုသော Feature အသစ်အားလုံး အတည်ပြုခြင်း",
    "AI suggestions are not approval evidence.",
    "AI အကြံပြုချက်က အတည်ပြုအထောက်အထား မဟုတ်ပါ။"
   ],
   [
    "Group approved feedback and highlight possible needs for staff to validate",
    "ခွင့်ပြု Feedback များ စုစည်းပြီး ဖြစ်နိုင်သော လိုအပ်ချက်တွေကို ဝန်ထမ်းများ စစ်ဆေးနိုင်ရန် ဖော်ထုတ်ခြင်း",
    "This supports discovery and leaves judgment with responsible people.",
    "Discover ကို ကူညီပြီး တာဝန်ခံသူများက ဆုံးဖြတ်ပါတယ်။"
   ],
   [
    "Use AI to close support tickets without reviewing feedback",
    "Feedback မစစ်ဘဲ AI ဖြင့် Support Ticket ပိတ်ခြင်း",
    "Closing tickets does not identify unmet needs.",
    "Ticket ပိတ်ခြင်းက မပြည့်မီသေးတဲ့ လိုအပ်ချက်ကို မရှာပေးပါ။"
   ]
  ]
 ],
 [
  "6.1.3",
  [
   "During Design, two interface prototypes have different accessibility results. Which AI capability best helps compare their tradeoffs for human decision?",
   "Design မှာ Interface Prototype နှစ်ခုရဲ့ Accessibility ရလဒ် မတူပါ။ လူက ဆုံးဖြတ်ရန် အားသာချက်/အားနည်းချက် နှိုင်းယှဉ်ရာ ဘယ် AI Capability က အကောင်းဆုံး ကူညီသလဲ။"
  ],
  3,
  [
   [
    "Curation: collect the two reports without comparing them",
    "Curation: Report နှစ်ခုကို မနှိုင်းဘဲ စုစည်းခြင်း",
    "Collection supplies inputs but not comparison.",
    "စုစည်းခြင်းက Input ရပေမယ့် နှိုင်းယှဉ်သုံးသပ်မှု မဟုတ်ပါ။"
   ],
   [
    "Communication: send the reports to the team",
    "Communication: Report များ Team ထံ ပို့ခြင်း",
    "Exchange informs others but does not perform analysis.",
    "ဖလှယ်မှုက အချက်အလက်ပေးသော်လည်း သုံးသပ်မှု မလုပ်ပါ။"
   ],
   [
    "Coordination: schedule the next design meeting",
    "Coordination: နောက် Design Meeting စီစဉ်ခြင်း",
    "Scheduling organizes work rather than comparing evidence.",
    "အချိန်စီစဉ်ခြင်းက အလုပ်ညှိနှိုင်းတာဖြစ်ပြီး Evidence မနှိုင်းပါ။"
   ],
   [
    "Cognition: analyze the verified results and compare options",
    "Cognition: စစ်ဆေးထားသော ရလဒ်နဲ့ ရွေးချယ်စရာများ သုံးသပ်နှိုင်းယှဉ်ခြင်း",
    "Reasoning about evidence and tradeoffs supports Design decisions; humans validate conclusions.",
    "အထောက်အထားနဲ့ အားသာ/အားနည်းချက် သုံးသပ်မှုက Design ဆုံးဖြတ်ရေးကို ကူညီပြီး လူက ရလဒ်စစ်ပါတယ်။"
   ]
  ]
 ],
 [
  "7.1.2",
  [
   "A city portal team releases improvements frequently. Residents still abandon applications because the form is confusing. Which response best combines DevOps and ITIL?",
   "မြို့နယ် Portal Team က မကြာခဏ Release လုပ်ပေမယ့် Form ရှုပ်လို့ နေထိုင်သူများ Application ဆက်မလုပ်တော့ပါ။ DevOps နဲ့ ITIL ပေါင်းစပ်တုံ့ပြန်မှု ဘယ်ဟာ အကောင်းဆုံးလဲ။"
  ],
  0,
  [
   [
    "Use shared development/operations feedback to test form changes and measure successful applications",
    "Development/Operations Feedback အတူသုံးကာ Form ပြင်ဆင်ချက် စမ်းသပ်ပြီး အောင်မြင်သော Application များ တိုင်းတာခြင်း",
    "Shared feedback and iterative delivery serve measurable consumer outcomes.",
    "ပူးတွဲ Feedback နဲ့ အဆင့်လိုက် Delivery က တိုင်းတာနိုင်သော Consumer Outcome ကို ပံ့ပိုးပါတယ်။"
   ],
   [
    "Increase release frequency and measure deployments only",
    "Release ကြိမ်နှုန်း တိုးပြီး Deployment သာ တိုင်းတာခြင်း",
    "Output volume does not establish improved usability or outcomes.",
    "Output များရုံနဲ့ အသုံးပြုရလွယ်ကူမှု သို့မဟုတ် Outcome တိုးတက်ကြောင်း မသက်သေပြပါ။"
   ],
   [
    "Transfer all consumer feedback to the service desk and exclude developers",
    "Consumer Feedback အားလုံး Service Desk ထံလွှဲပြီး Developer မပါစေခြင်း",
    "Separated feedback weakens shared learning.",
    "Feedback ခွဲထားရင် ပူးတွဲသင်ယူမှု အားနည်းပါတယ်။"
   ],
   [
    "Stop monitoring outcomes after each release",
    "Release တစ်ခုပြီးတိုင်း Outcome စောင့်ကြည့်မှု ရပ်ခြင်း",
    "Value and improvement continue across the lifecycle.",
    "Lifecycle တစ်လျှောက် Value နဲ့ Improvement ဆက်ရှိပါတယ်။"
   ]
  ]
 ]
];
function gapPracticePanel(){
 const listed=new Set(gapPracticeRows.map(q=>q[0])),timed=new Set(["A","B","C"].flatMap(f=>window.NOTEBOOK_TIMED_FORMS?.[f]||[]).map(q=>q.objective));
 const missing=[...byId.keys()].filter(id=>!timed.has(id));
 if(missing.length!==17||listed.size!==17||!missing.every(id=>listed.has(id)))return null;
 const p=put(node("details","gap-practice"),node("summary","",t("17 objectives not covered in Forms A–C","Form A–C တွင် မပါသော သင်ရိုးအချက် ၁၇ ခု")));
 p.append(node("p","",t("Additional original untimed practice, separate from the 95 objective checks. No score, rating, exposure or readiness evidence is recorded.","ရှိပြီးသား Objective Check ၉၅ ခုနဲ့ သီးခြား ကိုယ်ပိုင် အချိန်မသတ်မှတ် လေ့ကျင့်ခန်းများပါ။ အမှတ်၊ Rating၊ Exposure သို့မဟုတ် Readiness အထောက်အထား မသိမ်းပါ။")));
 for(const [i,q] of gapPracticeRows.entries()){
  const page=pages.find(x=>x.row[0]===q[0]);if(!page)continue;
  const d=put(node("details","gap-practice-item"),node("summary","",q[0]+" · "+t(page.row[3],page.row[4])));
  d.dataset.gapObjective=q[0];
  d.append(questionCard(q,page.chapter[0],900+i,43,t("Additional learning check","ထပ်ဆောင်း လေ့ကျင့်စစ်ဆေးချက်")));p.append(d);
 }
 return p;
}


const activitySuccessRows=[["Discover","Strategic fit, evidence of market relevance, stakeholder satisfaction, and commercial performance where applicable.","မဟာဗျူဟာနှင့် ကိုက်ညီမှု၊ ဈေးကွက်လိုအပ်ချက်ကို ဖြည့်ဆည်းနိုင်မှု၊ သက်ဆိုင်သူများ၏ ကျေနပ်မှုနှင့် သက်ဆိုင်ပါက စီးပွားရေးရလဒ်ကို တိုင်းပါ။"],["Design","Suitability of the design approach, satisfaction with design capability, innovation outcomes, utility/warranty requirements met, and spending efficiency.","Design ချဉ်းကပ်ပုံ သင့်တော်မှု၊ Design စွမ်းဆောင်ရည်အပေါ် ကျေနပ်မှု၊ ဆန်းသစ်တီထွင်မှုရလဒ်၊ Utility/Warranty လိုအပ်ချက်များ ပြည့်မီမှုနှင့် အသုံးစရိတ်ထိရောက်မှုကို တိုင်းပါ။"],["Acquire","Acquisition cost efficiency, supplier performance, resource availability, and procurement/governance compliance.","အရင်းအမြစ်ရယူရာတွင် ကုန်ကျစရိတ်ထိရောက်မှု၊ Supplier စွမ်းဆောင်ရည်၊ လိုအပ်သည့်အရင်းအမြစ် ရရှိနိုင်မှု၊ ဝယ်ယူမှုစည်းမျဉ်းနှင့် Governance သတ်မှတ်ချက် လိုက်နာမှုကို တိုင်းပါ။"],["Build","Verified output quality, build cycle time, fit to specifications and roadmap, and stakeholder satisfaction.","တည်ဆောက်ပြီးရလဒ်၏ စစ်ဆေးအတည်ပြုထားသော အရည်အသွေး၊ Build ကြာချိန်၊ Specification/Roadmap နှင့် ကိုက်ညီမှု၊ သက်ဆိုင်သူများ၏ ကျေနပ်မှုကို တိုင်းပါ။"],["Transition","Smooth rollout, user readiness, release disruption, fit to expectations, and failure or rollback rate.","Rollout ချောမွေ့မှု၊ အသုံးပြုသူအသင့်ဖြစ်မှု၊ Release ကြောင့် ဝန်ဆောင်မှုထိခိုက်မှု၊ သက်ဆိုင်သူမျှော်လင့်ချက်နှင့် ကိုက်ညီမှု၊ မအောင်မြင်မှု သို့မဟုတ် Rollback ဖြစ်နှုန်းကို တိုင်းပါ။"],["Operate","Monitoring coverage and effectiveness, reliability/security, incident frequency and impact, roadmap adherence, stakeholder satisfaction.","Monitoring လွှမ်းခြုံမှုနှင့် အသုံးဝင်ထိရောက်မှု၊ ယုံကြည်စိတ်ချရမှုနှင့် လုံခြုံမှု၊ Incident ဖြစ်နှုန်းနှင့် ထိခိုက်မှု၊ Roadmap နှင့် ကိုက်ညီမှု၊ သက်ဆိုင်သူကျေနပ်မှုကို တိုင်းပါ။"],["Deliver","Efficient onboarding/offboarding, timely and accurate service actions, SLA attainment, customer satisfaction.","ဝန်ဆောင်မှု စတင်အသုံးပြုခြင်းနှင့် ရပ်ဆိုင်းခြင်းလုပ်ငန်း ထိရောက်မှု၊ Service Action များ အချိန်မီ မှန်ကန်စွာပြီးမြောက်မှု၊ SLA ပစ်မှတ် ပြည့်မီမှု၊ Customer ကျေနပ်မှုကို တိုင်းပါ။"],["Support","Restoration speed, incident/disaster impact, support-event SLA attainment, customer/user satisfaction, strategy/policy alignment.","ဝန်ဆောင်မှုပြန်ရရှိမြန်ဆန်မှု၊ Incident/Disaster ထိခိုက်မှု၊ Support လုပ်ငန်းအတွက် SLA ပြည့်မီမှု၊ Customer/User ကျေနပ်မှုနှင့် မဟာဗျူဟာ၊ မူဝါဒများနှင့် ကိုက်ညီမှုကို တိုင်းပါ။"]];
function activitySuccessPanel(){
 const d=put(node("details","activity-success-metrics"),node("summary","",t("Eight activity success measures","Activity ရှစ်မျိုး၏ အောင်မြင်မှု တိုင်းတာချက်များ")));
 d.append(node("p","",t("These potential measures are contextual, not mandatory assignments. Reliability, satisfaction and SLA may appear in different activities; select indicators by intended outcome. The employee-access examples illustrate this distinction.","ဤတိုင်းတာချက်များသည် အခြေအနေအရ ရွေးချယ်သုံးနိုင်သော ဥပမာများပါ။ Reliability၊ ကျေနပ်မှု၊ SLA စသည်တို့ကို Activity အမျိုးမျိုးတွင် သုံးနိုင်ပါတယ်။ ရည်ရွယ်ရလဒ်ကို အကောင်းဆုံးဖော်ပြသော Indicator ရွေးပါ။ ဝန်ထမ်း Access Service ဥပမာက ဒီကွာခြားချက်ကို ရှင်းပြပါတယ်။")));
 for(const [name,en,mm] of activitySuccessRows){const row=put(node("section","activity-success-row"),node("h4","",name),node("p","",t(en,mm)));row.dataset.activity=name;d.append(row)}return d;
}
function definitionRecallPanel(){
 const d=put(node("details","definition-recall"),node("summary","",t("52 BL1 objectives · definition recall","BL1 သင်ရိုးအချက် ၅၂ ခု · အဓိပ္ပါယ် ပြန်မှတ်ရန်")));
 d.append(node("p","",t("Recall the exact concept, then open the objective to explain it without notes. Apply it in untimed learning checks. Validate with genuinely fresh timed practice: 38/40 is your personal 95% goal; 40/40 is a stretch, not a guarantee.","အယူအဆ အတိအကျကို ပြန်မှတ်ပြီး သင်ရိုးအချက်ဖွင့်ကာ မှတ်စုမကြည့်ဘဲ ရှင်းပြပါ။ Untimed Check နှင့် လက်တွေ့အသုံးချပါ။ မတွေ့ဖူးသေးသော Timed Practice နှင့် စစ်ပါ။ ၃၈/၄၀ က ကိုယ်ပိုင် ၉၅% ရည်မှန်းချက်၊ ၄၀/၄၀ က ပိုမြင့်သော ရည်မှန်းချက်ဖြစ်ပြီး အာမခံချက် မဟုတ်ပါ။")));
 for(const page of pages.filter(p=>p.row[2]===1)){const r=page.row,b=button(r[0]+" · "+t(r[3],r[4]),()=>{toc.close();openPage(pages.indexOf(page))},"readiness-link");b.dataset.recallObjective=r[0];d.append(b)}
 return d;
}


const examFormatRows=[
 {
  "style": "standard",
  "objective": "1.1.2",
  "stem": [
   "A local theatre uses a shared ticketing platform to offer several booking services. What is the platform best described as?",
   "ပြဇာတ်ရုံက Booking Service များစွာအတွက် Ticketing Platform တစ်ခုကို အသုံးပြုသည်။ Platform ကို ဘယ်လိုဖော်ပြသင့်သလဲ။"
  ],
  "correct": 0,
  "choices": [
   [
    "A product supplying capabilities for services",
    "Service များအတွက် စွမ်းဆောင်နိုင်မှု ပေးသော Product",
    "A product combines resources to offer value; several services may use it.",
    "Product က တန်ဖိုးပေးနိုင်မည့် Resource များ ပေါင်းစပ်ထားပြီး Service များစွာ သုံးနိုင်ပါတယ်။"
   ],
   [
    "The consumer's achieved outcome",
    "Consumer ရရှိသည့် Outcome",
    "An outcome is a resulting change, not the platform.",
    "Outcome က ဖြစ်လာတဲ့ ပြောင်းလဲမှုဖြစ်ပြီး Platform မဟုတ်ပါ။"
   ],
   [
    "The service relationship itself",
    "Service Relationship ကိုယ်တိုင်",
    "A relationship involves interactions and responsibilities.",
    "Relationship မှာ ဆက်သွယ်မှုနဲ့ တာဝန်များ ပါပါတယ်။"
   ],
   [
    "A service level describing availability",
    "Availability ဖော်ပြသော Service Level",
    "A service level describes quality with measures.",
    "Service Level က Quality ကို တိုင်းတာချက်နဲ့ ဖော်ပြပါတယ်။"
   ]
  ]
 },
 {
  "style": "standard",
  "objective": "1.3.2",
  "stem": [
   "A courier company identifies the possibility that a future network outage would prevent deliveries. What concept is the outage possibility?",
   "Courier Company က အနာဂတ်မှာ Network ပြတ်တောက်ပြီး ပစ္စည်းမပို့နိုင်တော့မည့် အခြေအနေ ဖြစ်နိုင်ကြောင်း တွေ့ရှိသည်။ ထိုဖြစ်နိုင်သည့် ပြတ်တောက်မှုက ဘယ်အယူအဆလဲ။"
  ],
  "correct": 1,
  "choices": [
   [
    "An incident",
    "Incident",
    "An incident involves actual service interruption or reduced quality.",
    "Incident က Service အမှန်တကယ် ပြတ်တောက်ခြင်း သို့မဟုတ် Quality ကျဆင်းခြင်းပါ။"
   ],
   [
    "A risk",
    "Risk",
    "A possible event that could obstruct an objective is a risk.",
    "ရည်မှန်းချက် ဟန့်တားနိုင်တဲ့ ဖြစ်ရပ်တစ်ခု ဖြစ်လာနိုင်ခြင်းက Risk ပါ။"
   ],
   [
    "A monetary cost",
    "ငွေကြေး Cost",
    "Cost concerns spending, not the potential outage itself.",
    "Cost က ငွေကြေးအသုံးစရိတ်ဖြစ်ပြီး ဖြစ်လာနိုင်တဲ့ Outage ကိုယ်တိုင် မဟုတ်ပါ။"
   ],
   [
    "An output",
    "Output",
    "An output results from an activity, not a possible harmful event.",
    "Output က Activity မှ ထွက်လာသောအရာဖြစ်ပြီး ထိခိုက်မှု ဖြစ်လာနိုင်ခြင်း မဟုတ်ပါ။"
   ]
  ]
 },
 {
  "style": "standard",
  "objective": "4.4.4",
  "stem": [
   "A team installs a new reporting feature in production but keeps it hidden until staff training finishes. Which statement is most accurate?",
   "Team က Reporting Feature အသစ်ကို Production ထဲတင်ပြီး Staff Training ပြီးသည်အထိ User မသုံးနိုင်အောင် ထားသည်။ ဘယ်ဖော်ပြချက်က အတိကျဆုံးလဲ။"
  ],
  "correct": 2,
  "choices": [
   [
    "It is released but not deployed",
    "Release လုပ်ပြီး Deploy မလုပ်ရသေး",
    "Production installation is deployment, but the users cannot access it yet.",
    "Production ထဲ တင်တာက Deployment ပါ။ User မသုံးနိုင်သေးပါ။"
   ],
   [
    "Completing deployment proves the feature is successful",
    "Deploy ပြီးတာနဲ့ Feature အောင်မြင်ကြောင်း သက်သေပြပြီး",
    "Deployment does not establish usability or achieved value.",
    "Deployment ပြီးရုံနဲ့ အသုံးဝင်မှုနဲ့ Value ကို မသက်သေပြပါ။"
   ],
   [
    "It is deployed; release to the intended users is pending",
    "Deploy လုပ်ပြီး ရည်ရွယ်သော User များအတွက် Release မလုပ်ရသေး",
    "Deployment places components in an environment; release makes them available for use.",
    "Deployment က Component ကို Environment ထဲ တင်ပြီး Release က User သုံးနိုင်အောင် လုပ်ပေးပါတယ်။"
   ],
   [
    "It is only a prototype until users access it",
    "User မသုံးမီ Prototype သာဖြစ်သည်",
    "A production component can be deployed but unavailable to users.",
    "Production Component က Deploy လုပ်ပြီး User မသုံးနိုင်သေးတာ ဖြစ်နိုင်ပါတယ်။"
   ]
  ]
 },
 {
  "style": "standard",
  "objective": "4.2.8",
  "stem": [
   "A library wants to automate a loan-extension process. Staff discover that borrowers enter the same details three times. What should the team do first?",
   "စာကြည့်တိုက်က ငှားရက်တိုးခြင်းကို Automate လုပ်လိုသည်။ Borrower များက တူညီသော အချက်အလက်ကို သုံးကြိမ်ဖြည့်ရသည်။ Team က အရင် ဘာလုပ်သင့်သလဲ။"
  ],
  "correct": 3,
  "choices": [
   [
    "Automate all three entries separately",
    "Data Entry သုံးခုလုံး သီးခြား Automate လုပ်ရန်",
    "Automation could preserve duplication.",
    "Automation က ထပ်နေတဲ့ အလုပ်ကို ဆက်ထားနိုင်ပါတယ်။"
   ],
   [
    "Replace the process entirely without examining it",
    "Process ကို မစစ်ဘဲ အားလုံး အစားထိုးရန်",
    "Assess existing useful work and constraints first.",
    "လက်ရှိ အသုံးဝင်တဲ့အလုပ်နဲ့ ကန့်သတ်ချက်တွေကို အရင်စစ်ပါ။"
   ],
   [
    "Skip validation to reduce steps",
    "အဆင့်လျှော့ရန် Validation မလုပ်တော့ရန်",
    "Essential controls must remain.",
    "လိုအပ်တဲ့ Control တွေ ဆက်ထားရပါတယ်။"
   ],
   [
    "Remove duplication, retain controls, then automate suitable steps",
    "ထပ်နေမှု ဖယ်ရှား၊ Control ထိန်းပြီး သင့်တော်သည့်အဆင့်များ Automate လုပ်ရန်",
    "Optimize the flow before automating suitable work.",
    "သင့်တော်တဲ့ အလုပ်ကို Automate မလုပ်မီ Flow ကို အရင်ကောင်းအောင် ပြင်ပါ။"
   ]
  ]
 },
 {
  "style": "missing-word",
  "objective": "4.3.2",
  "stem": [
   "Complete the statement: When a governing body reviews actual performance against agreed direction, it primarily [?].",
   "ဝါကျဖြည့်ပါ။ Governing Body က သတ်မှတ်ဦးတည်ချက်နဲ့ လက်တွေ့ Performance ကို ယှဉ်စစ်ရာတွင် အဓိက [?] လုပ်သည်။"
  ],
  "correct": 0,
  "choices": [
   [
    "monitors",
    "Monitor",
    "Monitor checks performance and compliance against direction.",
    "Monitor က ဦးတည်ချက်နဲ့ Performance၊ Compliance ကို ယှဉ်စစ်ပါတယ်။"
   ],
   [
    "directs",
    "Direct",
    "Direct sets or changes policies and priorities.",
    "Direct က Policy နဲ့ ဦးစားပေးချက် ချမှတ်ပြင်ဆင်ပါတယ်။"
   ],
   [
    "evaluates options",
    "ရွေးချယ်စရာများ Evaluate",
    "Evaluate weighs conditions and choices.",
    "Evaluate က အခြေအနေနဲ့ ရွေးချယ်စရာများ ချိန်ဆပါတယ်။"
   ],
   [
    "manages daily work",
    "နေ့စဉ်အလုပ် စီမံ",
    "Implementation is management, not the oversight activity.",
    "လက်တွေ့ဆောင်ရွက်မှုက Management ဖြစ်ပြီး ကြီးကြပ်မှု Activity မဟုတ်ပါ။"
   ]
  ]
 },
 {
  "style": "missing-word",
  "objective": "4.5.6",
  "stem": [
   "Complete the statement: A necessary precondition for achieving an intended result is a [?].",
   "ဝါကျဖြည့်ပါ။ ရည်ရွယ်ရလဒ် ရရှိရန် မရှိမဖြစ်လိုအပ်သည့် အခြေအနေသည် [?] ဖြစ်သည်။"
  ],
  "correct": 1,
  "choices": [
   [
    "Metric",
    "Metric",
    "A metric is a monitored measurement or calculation.",
    "Metric က စောင့်ကြည့်သည့် တိုင်းတာချက် သို့မဟုတ် တွက်ချက်ချက်ပါ။"
   ],
   [
    "Critical success factor",
    "Critical Success Factor",
    "A critical success factor is necessary for achieving the intended result.",
    "CSF က ရည်ရွယ်ရလဒ်ရဖို့ မရှိမဖြစ်လိုအပ်သော အခြေအနေပါ။"
   ],
   [
    "Target",
    "Target",
    "A target sets a desired measured value.",
    "Target က လိုချင်တဲ့ တိုင်းတာချက်တန်ဖိုး သတ်မှတ်ပါတယ်။"
   ],
   [
    "Procedure",
    "Procedure",
    "A procedure describes how work is carried out.",
    "Procedure က အလုပ်ဆောင်ရွက်ပုံကို ဖော်ပြပါတယ်။"
   ]
  ]
 },
 {
  "style": "missing-word",
  "objective": "5.1.1",
  "stem": [
   "Complete the statement: A stream providing internal capabilities that support another stream is an [?] value stream.",
   "ဝါကျဖြည့်ပါ။ အခြား Stream ကို ပံ့ပိုးနိုင်ရန် အတွင်းပိုင်း Capability ပေးသည့် Stream သည် [?] Value Stream ဖြစ်သည်။"
  ],
  "correct": 2,
  "choices": [
   [
    "Core",
    "Core",
    "Core streams directly contribute to intended consumer value.",
    "Core Stream က Consumer အတွက် ရည်ရွယ် Value ကို တိုက်ရိုက်ပံ့ပိုးပါတယ်။"
   ],
   [
    "External",
    "External",
    "Sourcing does not determine the core/enabling role.",
    "Sourcing က Core/Enabling Role ကို မဆုံးဖြတ်ပါ။"
   ],
   [
    "Enabling",
    "Enabling",
    "Enabling streams provide capabilities or services used by other streams.",
    "Enabling Stream က အခြား Stream များ သုံးသော Capability သို့မဟုတ် Service ကို ပေးပါတယ်။"
   ],
   [
    "Collaborative",
    "Collaborative",
    "Collaborative describes relationship depth, not a stream type.",
    "Collaborative က Relationship Depth ဖြစ်ပြီး Stream အမျိုးအစား မဟုတ်ပါ။"
   ]
  ]
 },
 {
  "style": "missing-word",
  "objective": "6.2.2",
  "stem": [
   "Complete the statement: In the AI capability model, [?] primarily selects and organizes relevant existing information.",
   "ဝါကျဖြည့်ပါ။ AI Capability Model တွင် ရှိပြီးသား သက်ဆိုင်ရာ အချက်အလက်ကို ရွေးစုခြင်းက [?] ၏ အဓိကလုပ်ဆောင်မှု ဖြစ်သည်။"
  ],
  "correct": 3,
  "choices": [
   [
    "Creation",
    "Creation",
    "Creation generates new material.",
    "Creation က အကြောင်းအရာအသစ် ဖန်တီးပါတယ်။"
   ],
   [
    "Clarification",
    "Clarification",
    "Clarification makes meaning understandable.",
    "Clarification က နားလည်လွယ်အောင် ရှင်းပြပါတယ်။"
   ],
   [
    "Cognition",
    "Cognition",
    "Cognition analyzes or reasons about information.",
    "Cognition က အချက်အလက် သုံးသပ်ဆင်ခြင်ပါတယ်။"
   ],
   [
    "Curation",
    "Curation",
    "Curation selects and organizes existing information.",
    "Curation က ရှိပြီးသား အချက်အလက်ကို ရွေးချယ်စုစည်းပါတယ်။"
   ]
  ]
 },
 {
  "style": "list",
  "objective": "1.4.10",
  "stem": [
   "Which TWO statements about relationship depth are correct? Select ONE combination.\n1. Basic relationships may fit standardized services.\n2. Cooperative relationships require joint strategic ownership.\n3. Collaborative relationships can involve joint innovation.\n4. The deepest relationship always delivers the most value.",
   "Relationship Depth နှင့်ပတ်သက်၍ မှန်သောအချက် နှစ်ခုကို ရွေးပါ။ ပေါင်းစပ်အဖြေ တစ်ခုတည်း ရွေးပါ။\n1. Basic Relationship က စံသတ်မှတ် Service နဲ့ ကိုက်ညီနိုင်သည်။\n2. Cooperative Relationship မှာ မဟာဗျူဟာ ပူးတွဲပိုင်ဆိုင်မှု မဖြစ်မနေလိုသည်။\n3. Collaborative Relationship မှာ ပူးတွဲ Innovation ပါနိုင်သည်။\n4. အနက်ရှိုင်းဆုံး Relationship က အမြဲ Value အများဆုံး ပေးသည်။"
  ],
  "correct": 0,
  "choices": [
   [
    "1 and 3",
    "1 နှင့် 3",
    "Both fit their relationship depths; context determines suitability.",
    "နှစ်ခုလုံး မှန်ပါတယ်။ အခြေအနေအရ သင့်တော်မှု ရွေးချယ်ရပါတယ်။"
   ],
   [
    "1 and 2",
    "1 နှင့် 2",
    "1 is correct; cooperation does not require joint strategic ownership.",
    "1 မှန်ပါတယ်။ Cooperative မှာ ပူးတွဲမဟာဗျူဟာပိုင်ဆိုင်မှု မဖြစ်မနေမလိုပါ။"
   ],
   [
    "2 and 4",
    "2 နှင့် 4",
    "Neither is correct; deeper is not always better and cooperation does not require joint strategic ownership.",
    "နှစ်ခုလုံး မှားပါတယ်။ ပိုနက်ရှိုင်းတာ အမြဲပိုကောင်းတာ မဟုတ်ပါ။ Cooperative မှာလည်း ပူးတွဲမဟာဗျူဟာပိုင်ဆိုင်မှု မဖြစ်မနေ မလိုပါ။"
   ],
   [
    "3 and 4",
    "3 နှင့် 4",
    "3 is correct; 4 imposes an unjustified universal ranking.",
    "3 မှန်ပါတယ်။ 4 က Relationship ကို အကန့်အသတ်မရှိ အဆင့်သတ်မှတ်ထားပါတယ်။"
   ]
  ]
 },
 {
  "style": "list",
  "objective": "3.1.1",
  "stem": [
   "Which TWO names belong to the ITIL lifecycle activity set? Select ONE combination.\n1. Authorize\n2. Acquire\n3. Test\n4. Deliver",
   "ITIL Lifecycle Activity အမည်ထဲ ပါသည့် နှစ်ခု ရွေးပါ။ ပေါင်းစပ်အဖြေတစ်ခု ရွေးပါ။\n1. Authorize\n2. Acquire\n3. Test\n4. Deliver"
  ],
  "correct": 1,
  "choices": [
   [
    "1 and 2",
    "1 နှင့် 2",
    "Acquire is named; Authorize is not one of the eight labels.",
    "Acquire ပါပါတယ်။ Authorize က Activity အမည် ရှစ်ခုထဲ မပါပါ။"
   ],
   [
    "2 and 4",
    "2 နှင့် 4",
    "Acquire and Deliver are both lifecycle activities.",
    "Acquire နဲ့ Deliver နှစ်ခုလုံး Lifecycle Activity ပါ။"
   ],
   [
    "1 and 3",
    "1 နှင့် 3",
    "Authorization and testing are work, not separate named activities.",
    "Authorization နဲ့ Testing က အလုပ်တွေဖြစ်ပြီး သီးခြား Activity အမည် မဟုတ်ပါ။"
   ],
   [
    "3 and 4",
    "3 နှင့် 4",
    "Deliver is named; testing is work within activities.",
    "Deliver ပါပါတယ်။ Testing က Activity အတွင်း ဆောင်ရွက်နိုင်သော အလုပ်ပါ။"
   ]
  ]
 },
 {
  "style": "list",
  "objective": "4.4.5",
  "stem": [
   "Which TWO statements about continuous integration and deployment are correct? Select ONE combination.\n1. Continuous integration combines and verifies changes frequently.\n2. Continuous delivery requires every qualifying change to deploy automatically.\n3. Continuous deployment automatically deploys eligible verified changes.\n4. A production deployment always makes features immediately available to users.",
   "CI နှင့် Deployment ဆိုင်ရာ မှန်သောအချက် နှစ်ခု ရွေးပါ။ ပေါင်းစပ်အဖြေတစ်ခု ရွေးပါ။\n1. CI က Change တွေ မကြာခဏ ပေါင်းစပ်စစ်ဆေးသည်။\n2. Continuous Delivery မှာ စံပြည့် Change တိုင်း အလိုအလျောက် Deploy လုပ်ရသည်။\n3. Continuous Deployment က စံပြည့်ပြီး စစ်ဆေးထားသော Change တွေကို အလိုအလျောက် Deploy လုပ်သည်။\n4. Production Deployment လုပ်တိုင်း User များ Feature ကို ချက်ချင်းသုံးနိုင်သည်။"
  ],
  "correct": 2,
  "choices": [
   [
    "1 and 2",
    "1 နှင့် 2",
    "1 is correct; 2 confuses delivery readiness with automatic deployment.",
    "1 မှန်ပါတယ်။ 2 က Delivery အသင့်ဖြစ်မှုနဲ့ အလိုအလျောက် Deployment ရောထားပါတယ်။"
   ],
   [
    "2 and 4",
    "2 နှင့် 4",
    "Delivery retains a deployment decision; deployment alone does not imply release.",
    "Delivery မှာ Deploy ဆုံးဖြတ်ချက် ရှိသေးပြီး Deploy လုပ်ရုံနဲ့ Release မဖြစ်ပါ။"
   ],
   [
    "1 and 3",
    "1 နှင့် 3",
    "Both statements correctly describe their respective techniques.",
    "နှစ်ခုလုံး သက်ဆိုင်ရာ နည်းလမ်းကို မှန်စွာဖော်ပြပါတယ်။"
   ],
   [
    "3 and 4",
    "3 နှင့် 4",
    "3 is correct; 4 ignores the separate release decision.",
    "3 မှန်ပါတယ်။ 4 က သီးခြား Release ဆုံးဖြတ်ချက်ကို မစဉ်းစားပါ။"
   ]
  ]
 },
 {
  "style": "list",
  "objective": "4.6.1",
  "stem": [
   "Which TWO statements reflect the continual improvement model? Select ONE combination.\n1. Completing an improvement ends the need for feedback.\n2. Understand the present position to establish a baseline.\n3. Target measures can be omitted if the team is confident.\n4. Keep improvements relevant as conditions change.",
   "Continual Improvement Model နှင့် ကိုက်ညီသောအချက်နှစ်ခု ရွေးပါ။ ပေါင်းစပ်အဖြေတစ်ခု ရွေးပါ။\n1. Improvement ပြီးလျှင် Feedback မလိုတော့ပါ။\n2. လက်ရှိ အခြေအနေကို နားလည်ပြီး Baseline သတ်မှတ်ပါ။\n3. Team ယုံကြည်မှုရှိလျှင် Target တိုင်းတာချက် ချန်လှပ်နိုင်သည်။\n4. အခြေအနေပြောင်းလဲလာသည့်အခါ Improvement ကို ဆက်လက်ကိုက်ညီအောင် ထိန်းပါ။"
  ],
  "correct": 3,
  "choices": [
   [
    "1 and 2",
    "1 နှင့် 2",
    "2 is correct; 1 ends learning too soon.",
    "2 မှန်ပါတယ်။ 1 က သင်ယူမှု စောစောရပ်ပစ်တာ မှားပါတယ်။"
   ],
   [
    "1 and 3",
    "1 နှင့် 3",
    "Feedback and evidence remain essential to sustain improvement.",
    "Improvement ဆက်ထိန်းရန် Feedback နဲ့ Evidence လိုအပ်ဆဲပါ။"
   ],
   [
    "3 and 4",
    "3 နှင့် 4",
    "4 is correct; confidence does not replace evidence against a target.",
    "4 မှန်ပါတယ်။ ယုံကြည်မှုက Target နဲ့ ယှဉ်သော Evidence ကို အစားမထိုးပါ။"
   ],
   [
    "2 and 4",
    "2 နှင့် 4",
    "A baseline supports assessment; ongoing relevance sustains improvement.",
    "Baseline က အကဲဖြတ်မှုကို ပံ့ပိုးပြီး ကိုက်ညီမှုဆက်ထိန်းခြင်းက Improvement ဆက်ဖြစ်စေပါတယ်။"
   ]
  ]
 },
 {
  "style": "negative",
  "objective": "4.2.7",
  "stem": [
   "Which action should NOT be taken when applying Keep it simple and practical to an access request workflow?",
   "Access Request Workflow မှာ Keep it simple and practical အသုံးချရာတွင် ဘယ်အလုပ်ကို မလုပ်သင့်သလဲ။"
  ],
  "correct": 0,
  "choices": [
   [
    "Remove a required audit control simply to reduce steps",
    "အဆင့်လျှော့ရန် လိုအပ်သော Audit Control ဖယ်ရှား",
    "Simplicity removes unnecessary work, not necessary controls.",
    "Simplicity က မလိုအပ်တဲ့ အလုပ်ကို ဖယ်တာဖြစ်ပြီး လိုအပ်တဲ့ Control မဖယ်ပါ။"
   ],
   [
    "Eliminate duplicated data entry",
    "ထပ်နေသော Data Entry ဖယ်ရှား",
    "Removing redundancy supports simplicity.",
    "ထပ်နေမှု ဖယ်ရှားခြင်းက Simplicity ကို ပံ့ပိုးပါတယ်။"
   ],
   [
    "Check whether an approval adds value or manages risk",
    "Approval က Value ပေးသလား Risk ထိန်းသလား စစ်",
    "Examining purpose supports sensible simplification.",
    "အဆင့်ရည်ရွယ်ချက် စစ်ခြင်းက သင့်တော်စွာ ရိုးရှင်းစေပါတယ်။"
   ],
   [
    "Use a clear form requesting only necessary information",
    "လိုအပ်သော အချက်အလက်သာ တောင်းသော Form သုံး",
    "A focused form reduces needless effort.",
    "လိုအပ်တာသာပါတဲ့ Form က မလိုအပ်တဲ့ အလုပ်ကို လျှော့ပေးပါတယ်။"
   ]
  ]
 },
 {
  "style": "negative",
  "objective": "6.2.1",
  "stem": [
   "Which action should NOT be permitted in responsible governance of an AI assistant handling service requests?",
   "Service Request ကို ကူညီဆောင်ရွက်သည့် AI Assistant ကို တာဝန်ယူကြီးကြပ်ရာတွင် ဘယ်အလုပ်ကို ခွင့်မပြုသင့်သလဲ။"
  ],
  "correct": 1,
  "choices": [
   [
    "Define authorized action boundaries",
    "ခွင့်ပြုထားသော လုပ်ဆောင်မှုနယ်ပယ် သတ်မှတ်ရန်",
    "Boundaries support accountability and control.",
    "နယ်ပယ်သတ်မှတ်ခြင်းက တာဝန်ခံမှုနဲ့ Control ကို ပံ့ပိုးပါတယ်။"
   ],
   [
    "Allow unverified high-impact actions without accountable authorization",
    "တာဝန်ခံ ခွင့်ပြုချက်မရှိဘဲ မစစ်ဆေးထားသော ထိခိုက်မှုကြီး အလုပ်များ လုပ်ခွင့်ပြုရန်",
    "Unverified high-impact actions undermine responsible governance.",
    "မစစ်ဆေးထားသော ထိခိုက်မှုကြီး အလုပ်ခွင့်ပြုခြင်းက Governance ကို အားနည်းစေပါတယ်။"
   ],
   [
    "Monitor results and investigate unexpected outcomes",
    "ရလဒ် စောင့်ကြည့်ပြီး မမျှော်လင့် Outcome စုံစမ်းရန်",
    "Monitoring supports oversight and improvement.",
    "Monitoring က ကြီးကြပ်မှုနဲ့ တိုးတက်ရေးကို ပံ့ပိုးပါတယ်။"
   ],
   [
    "Protect information and document important decisions",
    "အချက်အလက် ကာကွယ်ပြီး အရေးကြီး ဆုံးဖြတ်ချက် မှတ်တမ်းတင်ရန်",
    "Protection and decision records support accountable use.",
    "အချက်အလက် ကာကွယ်မှုနဲ့ ဆုံးဖြတ်ချက်မှတ်တမ်းက တာဝန်ယူအသုံးပြုမှုကို ပံ့ပိုးပါတယ်။"
   ]
  ]
 }
];
function examFormatPanel(){
 const p=put(node("details","format-trainer"),node("summary","",t("Exam format trainer · 14 original questions","စာမေးပွဲ မေးခွန်းပုံစံ လေ့ကျင့်ရန် · ကိုယ်ပိုင် ၁၄ ခု")));
 p.append(node("p","",t("Practice the four question formats: Standard, Missing word, List and Negative. For List, choose ONE combination of two true statements. Negative questions are rare; read the qualifier carefully. No timed score or readiness evidence is recorded. No format proportions are claimed.","Standard၊ Missing word၊ List နှင့် Negative မေးခွန်းပုံစံများ လေ့ကျင့်ပါ။ List မှာ မှန်တဲ့အချက်နှစ်ခု ပါသော ပေါင်းစပ်အဖြေတစ်ခုသာ ရွေးပါ။ Negative မေးခွန်း ရှားပြီး မလုပ်သင့်/မမှန်ကို သေချာဖတ်ပါ။ Timed Score သို့မဟုတ် Readiness မှတ်တမ်း မသိမ်းပါ။ စာမေးပွဲတွင် ပါဝင်နှုန်းကို မခန့်မှန်းပါ။")));
 const styles={"standard":["Standard","Standard"],"missing-word":["Missing word","Missing word"],"list":["List · one combination","List · ပေါင်းစပ်အဖြေတစ်ခု"],"negative":["Negative","Negative"]};
 for(const [i,r] of examFormatRows.entries()){
  const page=pages.find(x=>x.row[0]===r.objective);if(!page)continue;
  const card=questionCard([r.objective,r.stem,r.correct,r.choices],page.chapter[0],950+i,44,t(...styles[r.style]));card.dataset.formatStyle=r.style;p.append(card)
 }return p;
}

function readinessGuide(){
 const panel=put(node("details","readiness-guide"),node("summary","",t("40/40 study readiness","၄၀/၄၀ ရည်မှန်းချက်အတွက် ပြင်ဆင်မှု")));
 panel.append(node("p","",t("95/95 mapped objectives means coverage, not proven mastery. Study with 95 objective checks in total (40 module casebook questions + 55 supplemental checks), plus four separate 40-question timed practice forms. These are original learning and practice materials, not official exams.","သင်ရိုးအချက် ၉၅/၉၅ ချိတ်ဆက်ထားခြင်းသည် အကြောင်းအရာ လွှမ်းခြုံမှုဖြစ်ပြီး ကျွမ်းကျင်မှုကို သက်သေမပြပါ။ Module Casebook မေးခွန်း ၄၀ နှင့် ထပ်ဆောင်း Objective Check ၅၅ ခု ပေါင်း၍ လေ့လာရေးစစ်ဆေးချက် စုစုပေါင်း ၉၅ ခု ရှိပါတယ်။ ထို့အပြင် မေးခွန်း ၄၀ စီပါသော အချိန်သတ်မှတ် လေ့ကျင့်ခန်း လေးစောင် သီးခြားရှိပါတယ်။ ၎င်းတို့သည် ကိုယ်ပိုင်သင်ယူရေး လေ့ကျင့်ခန်းများသာဖြစ်ပြီး တရားဝင်စာမေးပွဲ မဟုတ်ပါ။")));
 const steps=node("ol","readiness-steps");
 for(const [en,mm] of [["Study all seven syllabus areas and explain every objective without notes. Review missed or guessed answers by category.","သင်ရိုးအပိုင်း ခုနစ်ခုလုံး လေ့လာပြီး မှတ်စုမကြည့်ဘဲ သင်ရိုးအချက်တိုင်း ရှင်းပြပါ။ မှားသော သို့မဟုတ် ခန့်မှန်းသောအဖြေများကို အပိုင်းလိုက် ပြန်လေ့လာပါ။"],["Try 40 questions in 60 minutes without notes. Official pass mark: 26/40. Your stretch goal: 40/40 with no uncertain/flagged answers on a genuinely unseen attempt.","မှတ်စုမကြည့်ဘဲ မေးခွန်း ၄၀ ကို မိနစ် ၆၀ အတွင်း ဖြေပါ။ တရားဝင် အောင်မှတ် ၂၆/၄၀ ဖြစ်ပါတယ်။ ကိုယ်ပိုင် ရည်မှန်းချက်မှာ မတွေ့ဖူးသော မေးခွန်းများကို မသေချာ/မှတ်သားထားသော အဖြေမရှိဘဲ ၄၀/၄၀ ဖြေရန် ဖြစ်ပါတယ်။"],["Use genuinely fresh questions for repeat attempts. A small study pool cannot guarantee disjoint fresh mocks; a repeated score does not prove readiness.","ထပ်မံ စမ်းဖြေရာတွင် တကယ်မတွေ့ဖူးသေးသော မေးခွန်းများ သုံးပါ။ မေးခွန်းရေ အကန့်အသတ်ရှိသော စုစည်းမှုဖြင့် လုံးဝမထပ်သော mock များကို အာမမခံနိုင်ပါ။ ထပ်ဖြေသော အမှတ်က အဆင်သင့်ဖြစ်ကြောင်း မသက်သေပြပါ။"]])steps.append(node("li","",t(en,mm)));
 const a=button(t("Open Notebook timed practice","Notebook အချိန်သတ်မှတ် လေ့ကျင့်မှု ဖွင့်ရန်"),()=>{toc.close();clearTimeout(toolbarTimer);window.NOTEBOOK_TIMED.open(id=>{const i=pages.findIndex(p=>p.row[0]===id);if(i>=0)openPage(i)},timedReviewLearning)},"readiness-link readiness-guide-timed");
 panel.append(steps,node("p","readiness-plan-note",t("Use Timed practice → Next study session for up to five priority concepts. After submitting, review the exact missed concept in each question or use Targeted objective drills below. These study activities do not alter the timed score.","Timed practice → Next study session တွင် ဦးစားပေး အယူအဆ ငါးခုအထိ လေ့လာပါ။ ဖြေဆိုပြီးလျှင် မေးခွန်းတစ်ခုစီရှိ မှားယွင်းခဲ့သော အယူအဆကို ပြန်လေ့လာပါ၊ သို့မဟုတ် အောက်ရှိ Targeted objective drills ကို အသုံးပြုပါ။ ဤလေ့လာမှုများက Timed Score ကို မပြောင်းလဲပါ။")),a,node("small","readiness-note",t("Independent practice. No guaranteed score or certification result.","ကိုယ်ပိုင် လေ့ကျင့်မှုသာ ဖြစ်ပါတယ်။ အမှတ် သို့မဟုတ် အောင်လက်မှတ်ရလဒ် အာမမခံပါ။")));panel.append(definitionRecallPanel(),examFormatPanel());const gap=gapPracticePanel();if(gap)panel.append(gap);return panel;
}

 // Optional original supplementary explanation; no change to numbered objectives or recall state.
const deepSource=Array.isArray(window.NOTEBOOK_DEEP_LESSONS)?window.NOTEBOOK_DEEP_LESSONS:[];
const deepLessons=new Map(deepSource.filter(r=>Array.isArray(r)&&r.length===7&&validId(r[0])&&r.slice(1).every(x=>typeof x==="string"&&x.trim())).map(r=>[r[0],r]));
function deepLesson(id){
 const r=deepLessons.get(id);if(!r)return null;
 const panel=put(node("details","deep-lesson"),node("summary","",t("Understand and apply","နားလည်ပြီး လက်တွေ့အသုံးချရန်")));panel.dataset.deepObjective=id;
 const body=node("div","deep-lesson-body");
 for(const [key,enLabel,mmLabel,a,b] of [["explanation","Concept in context","အယူအဆကို ပိုနားလည်ရန်",1,2],["example","Workplace example","လုပ်ငန်းခွင် နမူနာ",3,4],["misconception","Common misunderstanding","မကြာခဏ နားလည်မှုလွဲတတ်သည့် အချက်",5,6]]){
  const section=put(node("section","deep-"+key),node("h2","deep-heading",t(enLabel,mmLabel)),node("p","",t(r[a],r[b])));body.append(section);
 }
 if(id==="4.4.11")body.append(activitySuccessPanel());
 body.append(node("small","deep-note",t("Original learning explanation and illustrative example, not official course wording or an exam question.","ကိုယ်ပိုင် လေ့လာရေးရှင်းလင်းချက်နှင့် သရုပ်ပြနမူနာ ဖြစ်ပါတယ်။ တရားဝင်သင်တန်း စာသား သို့မဟုတ် စာမေးပွဲမေးခွန်း မဟုတ်ပါ။")));
 panel.append(body);return panel;
}


const clinicRows=Array.isArray(window.NOTEBOOK_PRECISION_CLINIC)?window.NOTEBOOK_PRECISION_CLINIC:[];
const clinicReady=clinicRows.length===16&&new Set(clinicRows.map(x=>x?.id)).size===clinicRows.length&&clinicRows.every(x=>x&&typeof x.id==="string"&&x.id.trim()&&["core","enrichment"].includes(x.scope)&&[x.title,x.prompt,x.answer].every(validPair)&&Array.isArray(x.objectives)&&x.objectives.length&&new Set(x.objectives).size===x.objectives.length&&x.objectives.every(validId)&&Array.isArray(x.contrast)&&x.contrast.length&&x.contrast.every(validPair));
function clinicEntry(row,inDrawer=false){
 const card=put(node("details","clinic-entry"),node("summary","",t(...row.title)));card.dataset.clinicId=row.id;card.dataset.scope=row.scope;
 card.append(node("span","clinic-scope",row.scope==="core"?t("Core syllabus distinction","အဓိက သင်ရိုး ကွာခြားချက်"):t("Contextual enrichment · not additional exam scope","ဆက်စပ် ထပ်ဆောင်းလေ့လာမှု · စာမေးပွဲသင်ရိုး အသစ် မဟုတ်ပါ")),node("h3","",t("Understand the distinction","ကွာခြားချက် နားလည်ရန်")));
 const list=node("ul","clinic-contrast");for(const pair of row.contrast)list.append(node("li","",t(...pair)));
 card.append(list,node("h3","",t("Recall before looking","မကြည့်ဘဲ ပြန်မှတ်ရန်")),node("p","clinic-prompt",t(...row.prompt)),put(node("details","clinic-reveal"),node("summary","",t("Reveal suggested answer","နမူနာအဖြေ ကြည့်ရန်")),node("p","clinic-answer",t(...row.answer))));
 const links=recapObjectiveLinks(row.objectives);if(inDrawer)for(const b of links.querySelectorAll("button")){const id=b.textContent;b.onclick=()=>{toc.close();openPage(pages.findIndex(p=>p.row[0]===id))}}
 card.append(node("h3","",t("Related objectives","ဆက်စပ် သင်ရိုးအချက်များ")),links);return card;
}
function clinicForObjective(id){
 if(!clinicReady)return null;const matches=clinicRows.filter(r=>r.objectives.includes(id));if(!matches.length)return null;
 const panel=put(node("details","precision-clinic"),node("summary","",t("Precision clinic","ကွာခြားချက် လေ့လာရန်")+" · "+matches.length));panel.dataset.clinicObjective=id;
 panel.append(node("p","clinic-intro",t("Original distinction and recall notes. Core items clarify verified syllabus concepts; enrichment is contextual, not additional exam objectives.","ကိုယ်ပိုင် ကွာခြားချက်နှင့် ပြန်မှတ်ရန် မှတ်စုများဖြစ်သည်။ Core အချက်များက စစ်ဆေးထားသော သင်ရိုးကို ပိုရှင်းစေပြီး Enrichment သည် ဆက်စပ်အသုံးချမှုသာ၊ စာမေးပွဲသင်ရိုးအသစ် မဟုတ်ပါ။")));
 for(const row of matches)panel.append(clinicEntry(row));return panel;
}
// Original unscored concept checks; no timed bank or personal results are accessed.
const wordingDrills=[
 [
  [
   "An office installs a scheduling screen, but staff still call to book.",
   "ရုံးတွင် Scheduling Screen ထည့်ပြီးသော်လည်း ဝန်ထမ်းများက ဖုန်းဖြင့် ဆက်လက်စာရင်းသွင်းနေကြသည်။"
  ],
  [
   "still call to book",
   "ဖုန်းဖြင့် ဆက်လက်စာရင်းသွင်းနေကြသည်"
  ],
  [
   [
    "Output delivered; intended outcome not achieved",
    "Output ပေးပြီးသော်လည်း ရည်ရွယ် Outcome မရသေး"
   ],
   [
    "Outcome achieved because the screen exists",
    "Screen ရှိသောကြောင့် Outcome ရပြီး"
   ]
  ],
  0,
  [
   "The screen is the output. Outcome requires changed booking behavior; installation alone does not establish that change.",
   "Screen က Output ဖြစ်သည်။ Outcome ရရန် စာရင်းသွင်းပုံ ပြောင်းလဲရမည်။ တပ်ဆင်ပေးပြီးရုံနှင့် Outcome ရကြောင်း မဆိုနိုင်ပါ။"
  ],
  "1.3.4"
 ],
 [
  [
   "A booking kiosk provides every required function but is unavailable at busy times.",
   "Booking Kiosk တွင် လိုအပ်သော Function အားလုံးရှိသော်လည်း လူများချိန်တွင် သုံး၍မရပါ။"
  ],
  [
   "unavailable at busy times",
   "လူများချိန်တွင် သုံး၍မရပါ"
  ],
  [
   [
    "Utility",
    "Utility"
   ],
   [
    "Warranty",
    "Warranty"
   ]
  ],
  1,
  [
   "Utility is the needed function, which exists here. Warranty concerns dependable availability, which is missing.",
   "Utility က လိုအပ်သည့် Function ဖြစ်ပြီး ရှိပြီးသားဖြစ်သည်။ မပြည့်မီသည့်အချက်မှာ Warranty ဆိုင်ရာ ယုံကြည်စိတ်ချစွာ ရရှိနိုင်မှုဖြစ်သည်။"
  ],
  "1.4.11"
 ],
 [
  [
   "A council compares alternatives and their risks before deciding a policy.",
   "ကောင်စီက Policy မဆုံးဖြတ်မီ ရွေးချယ်စရာများနှင့် Risk များကို နှိုင်းယှဉ်သည်။"
  ],
  [
   "compares alternatives and their risks",
   "ရွေးချယ်စရာများနှင့် Risk များကို နှိုင်းယှဉ်"
  ],
  [
   [
    "Evaluate",
    "Evaluate"
   ],
   [
    "Direct",
    "Direct"
   ]
  ],
  0,
  [
   "Evaluate compares risks and alternatives. Direct sets policy; that decision has not happened yet.",
   "Evaluate က Risk နှင့် ရွေးချယ်စရာများကို နှိုင်းယှဉ်သည်။ Direct က Policy ချမှတ်ခြင်းဖြစ်ပြီး ယခု မချမှတ်ရသေးပါ။"
  ],
  "4.3.2"
 ],
 [
  [
   "A verified version waits for an authorized production decision.",
   "စစ်ဆေးပြီး Version က Production သို့ တင်ရန် ခွင့်ပြုချက်ကို စောင့်နေသည်။"
  ],
  [
   "waits for an authorized production decision",
   "တင်ရန် ခွင့်ပြုချက်ကို စောင့်နေသည်"
  ],
  [
   [
    "Continuous deployment",
    "Continuous Deployment"
   ],
   [
    "Continuous delivery",
    "Continuous Delivery"
   ]
  ],
  1,
  [
   "Delivery maintains readiness for an authorized deployment decision. Continuous deployment automatically deploys qualifying changes to production.",
   "Continuous Delivery က ခွင့်ပြုချက်ဖြင့် Production တင်ရန် အသင့်ပြင်ထားသည်။ Continuous Deployment က သတ်မှတ်ချက်ပြည့်မီသော Change ကို အလိုအလျောက် Production သို့ တင်သည်။"
  ],
  "4.4.5"
 ],
 [
  [
   "A library reviews traces and logs to infer why its live catalogue is slow.",
   "စာကြည့်တိုက်က Live Catalogue နှေးရသည့် အကြောင်းရင်းကို ကောက်ချက်ချရန် Trace နှင့် Log များကို ဆန်းစစ်သည်။"
  ],
  [
   "infer why",
   "အကြောင်းရင်းကို ကောက်ချက်ချ"
  ],
  [
   [
    "Observability",
    "Observability"
   ],
   [
    "Reliability",
    "Reliability"
   ]
  ],
  0,
  [
   "Observability helps infer internal behavior from signals. Reliability describes dependable service behavior over time.",
   "Observability က Signal များမှ System အတွင်းပိုင်း လုပ်ဆောင်ပုံကို ကောက်ချက်ချနိုင်စေသည်။ Reliability က အချိန်ကာလတစ်ခုအတွင်း ယုံကြည်စိတ်ချရသော Service လုပ်ဆောင်မှုကို ဆိုလိုသည်။"
  ],
  "4.4.6"
 ],
 [
  [
   "A team traces the specific steps and handoffs needed to issue staff badges.",
   "Team တစ်ခုက ဝန်ထမ်း Badge ထုတ်ပေးရန် လိုအပ်သော သီးခြားအဆင့်များနှင့် Handoff များကို လေ့လာသည်။"
  ],
  [
   "specific steps and handoffs",
   "သီးခြားအဆင့်များနှင့် Handoff များ"
  ],
  [
   [
    "Value chain",
    "Value Chain"
   ],
   [
    "Value stream",
    "Value Stream"
   ]
  ],
  1,
  [
   "A value stream is a particular flow through work. The value chain is the set of reusable connected activities, not this specific flow.",
   "Value Stream က အလုပ်စီးဆင်းသော သီးခြားလမ်းကြောင်းဖြစ်သည်။ Value Chain က ပြန်အသုံးချနိုင်သည့် Activity အစုဖြစ်ပြီး ယခု Flow တစ်ခုကိုသာ မဆိုလိုပါ။"
  ],
  "5.1.1"
 ],
 [
  [
   "A training provider lends a portable projector for a month and retains ownership.",
   "သင်တန်းပံ့ပိုးသူက Projector ကို တစ်လငှားပေးပြီး ပိုင်ဆိုင်မှုကို ဆက်လက်ထိန်းထားသည်။"
  ],
  [
   "retains ownership",
   "ပိုင်ဆိုင်မှုကို ဆက်လက်ထိန်းထား"
  ],
  [
   [
    "Transfer of goods (ownership passes)",
    "Goods ပိုင်ဆိုင်မှုလွှဲပြောင်းခြင်း"
   ],
   [
    "Access to resources",
    "Resource အသုံးပြုခွင့်"
   ]
  ],
  1,
  [
   "The consumer receives authorized use, not ownership. Goods are tangible resources available for ownership transfer; the projector is provided as access here.",
   "Consumer က ပိုင်ဆိုင်မှုမရဘဲ သုံးခွင့်ရပါတယ်။ Goods က ပိုင်ဆိုင်မှုလွှဲပေးနိုင်တဲ့ ရုပ်ဝတ္ထုပစ္စည်းဖြစ်ပြီး ဒီ Projector ကိုတော့ Access အဖြစ် ပေးထားပါတယ်။"
  ],
  "1.2.2"
 ],
 [
  [
   "A clinic and its software provider coordinate service improvements, but the provider sets the product roadmap independently.",
   "ဆေးခန်းနှင့် Software Provider တို့က ဝန်ဆောင်မှုတိုးတက်ရေးကို ညှိနှိုင်းပြီး Product Roadmap ကို Provider က သီးခြားသတ်မှတ်သည်။"
  ],
  [
   "sets the product roadmap independently",
   "Product Roadmap ကို Provider က သီးခြားသတ်မှတ်"
  ],
  [
   [
    "Cooperative relationship",
    "Cooperative Relationship"
   ],
   [
    "Collaborative relationship",
    "Collaborative Relationship"
   ]
  ],
  0,
  [
   "Cooperation can include coordinated improvement. Collaboration at this depth would involve joint strategic decisions about the product.",
   "Cooperative Relationship တွင် တိုးတက်ရေး ပူးပေါင်းညှိနှိုင်းနိုင်သည်။ Collaborative Relationship မှာ Product မဟာဗျူဟာကိုပါ ပူးတွဲဆုံးဖြတ်သည်။"
  ],
  "1.4.10"
 ],
 [
  [
   "A device register is accurate, but the approval request waits between procurement and IT with no defined handoff process.",
   "Device Register မှန်ကန်နေသော်လည်း သတ်မှတ်ထားသော Handoff Process မရှိသဖြင့် Procurement နှင့် IT ကြား Approval Request စောင့်ဆိုင်းနေရသည်။"
  ],
  [
   "no defined handoff process",
   "သတ်မှတ်ထားသော Handoff Process မရှိ"
  ],
  [
   [
    "Information and technology",
    "Information and Technology"
   ],
   [
    "Value streams and processes",
    "Value Streams and Processes"
   ]
  ],
  1,
  [
   "The information is accurate. The stated weakness is how work moves between teams, not the data or tool.",
   "အချက်အလက် မှန်နေပြီးဖြစ်သည်။ ပြဿနာက Team ကြား အလုပ်လွှဲပြောင်းပုံဖြစ်ပြီး Data သို့မဟုတ် Tool မဟုတ်ပါ။"
  ],
  "2.1.2"
 ],
 [
  [
   "A new law mandates stronger safeguards for student records.",
   "ကျောင်းသားမှတ်တမ်းများကို ပိုခိုင်မာစွာ ကာကွယ်ရန် ဥပဒေအသစ်က သတ်မှတ်လိုက်သည်။"
  ],
  [
   "new law mandates",
   "ဥပဒေအသစ်က သတ်မှတ်"
  ],
  [
   [
    "Legal influence",
    "Legal သက်ရောက်မှု"
   ],
   [
    "Technological influence",
    "Technological သက်ရောက်မှု"
   ]
  ],
  0,
  [
   "A legal obligation is the external driver. Technology may implement the response, but it is not the origin of the change.",
   "ဥပဒေဆိုင်ရာ သတ်မှတ်ချက်က ပြင်ပမှ ပြောင်းလဲစေသောအချက်ဖြစ်သည်။ နည်းပညာက ဖြေရှင်းရာတွင် ပါဝင်နိုင်သော်လည်း ပြောင်းလဲရသည့် မူလအကြောင်းရင်း မဟုတ်ပါ။"
  ],
  "2.2.1"
 ],
 [
  [
   "A replacement service has passed testing; the team now checks recovery arrangements and prepares to introduce it safely into the live environment.",
   "အစားထိုး Service က စမ်းသပ်မှုအောင်မြင်ပြီးနောက် Team က Recovery အစီအစဉ် စစ်ကာ လက်တွေ့လည်ပတ်မည့် ပတ်ဝန်းကျင်သို့ ဘေးကင်းစွာ ထည့်သွင်းရန် ပြင်ဆင်သည်။"
  ],
  [
   "introduce it safely into the live environment",
   "လက်တွေ့လည်ပတ်မည့် ပတ်ဝန်းကျင်သို့ ဘေးကင်းစွာ ထည့်သွင်း"
  ],
  [
   [
    "Build",
    "Build"
   ],
   [
    "Transition",
    "Transition"
   ]
  ],
  1,
  [
   "Build creates and integrates capabilities. Transition prepares and introduces verified changes safely into use.",
   "Build က စွမ်းဆောင်နိုင်ရည်များကို တည်ဆောက်ပေါင်းစပ်သည်။ Transition က စစ်ဆေးပြီး Change ကို ဘေးကင်းစွာ အသုံးပြုနိုင်ရန် ပြင်ဆင်ထည့်သွင်းသည်။"
  ],
  "3.2.5"
 ],
 [
  [
   "An employee requests a pre-approved new mailbox and the service is functioning normally.",
   "ဝန်ထမ်းက ကြိုတင်ခွင့်ပြုထားသော Mailbox အသစ် တောင်းဆိုပြီး Service က ပုံမှန်လည်ပတ်နေသည်။"
  ],
  [
   "pre-approved new mailbox",
   "ကြိုတင်ခွင့်ပြုထားသော Mailbox အသစ်"
  ],
  [
   [
    "Deliver",
    "Deliver"
   ],
   [
    "Support",
    "Support"
   ]
  ],
  0,
  [
   "Deliver fulfills routine agreed requests. Support primarily addresses disruption and restoration rather than standard fulfillment.",
   "Deliver က သဘောတူထားသော ပုံမှန် Request များကို ဖြည့်ဆည်းသည်။ Support က ပုံမှန်တောင်းဆိုချက်ထက် ပြတ်တောက်မှုနှင့် ပြန်ရရှိစေရေးကို အဓိကထားသည်။"
  ],
  "3.2.7"
 ],
 [
  [
   "A storage alert reports rising temperature, but users experience no interruption or reduction in service quality.",
   "Storage Alert က အပူချိန်တက်လာကြောင်း ဖော်ပြသော်လည်း User များတွင် Service ပြတ်တောက်ခြင်း သို့မဟုတ် အရည်အသွေးကျဆင်းခြင်း မရှိပါ။"
  ],
  [
   "no interruption or reduction in service quality",
   "Service ပြတ်တောက်ခြင်း သို့မဟုတ် အရည်အသွေးကျဆင်းခြင်း မရှိ"
  ],
  [
   [
    "Incident",
    "Incident"
   ],
   [
    "Event",
    "Event"
   ]
  ],
  1,
  [
   "A notable signal is an event; an incident requires actual unplanned service interruption or quality reduction.",
   "သတိပြုရမည့် Signal က Event ဖြစ်သည်။ Incident ဖြစ်ရန် မစီစဉ်ထားသော Service ပြတ်တောက်မှု သို့မဟုတ် အရည်အသွေးကျဆင်းမှု လက်တွေ့ဖြစ်ပေါ်ရမည်။"
  ],
  "4.4.3"
 ],
 [
  [
   "Engineers have analyzed the cause of repeated sign-in failures but have not resolved the problem.",
   "Engineer များက မကြာခဏ Sign-in ပျက်ကွက်ရသည့် အကြောင်းရင်းကို ဆန်းစစ်ပြီးသော်လည်း Problem ကို မဖြေရှင်းရသေးပါ။"
  ],
  [
   "analyzed the cause",
   "အကြောင်းရင်းကို ဆန်းစစ်ပြီး"
  ],
  [
   [
    "Known error",
    "Known Error"
   ],
   [
    "Incident",
    "Incident"
   ]
  ],
  0,
  [
   "An analyzed unresolved problem is a known error. Individual sign-in failures are incidents, not the analyzed cause.",
   "ဆန်းစစ်ပြီး မဖြေရှင်းရသေးသော Problem က Known Error ဖြစ်သည်။ Sign-in ပျက်ကွက်မှု တစ်ကြိမ်ချင်းက Incident ဖြစ်ပြီး ဆန်းစစ်ပြီးသော အကြောင်းရင်း မဟုတ်ပါ။"
  ],
  "4.4.10"
 ],
 [
  [
   "A school evaluates its recent work investigating needs and strategic direction for a new portal. Its measure is the proportion of roadmap priorities reflecting needs confirmed with teachers.",
   "ကျောင်းက Portal အသစ်အတွက် လိုအပ်ချက်နဲ့ မဟာဗျူဟာဦးတည်ချက် စုံစမ်းသုံးသပ်ထားမှုကို အကဲဖြတ်ပါတယ်။ ဆရာများနှင့် အတည်ပြုထားသော လိုအပ်ချက်ကို Roadmap ဦးစားပေးချက်များ မည်မျှထင်ဟပ်ကြောင်း တိုင်းတာသည်။"
  ],
  [
   "needs confirmed with teachers",
   "ဆရာများနှင့် အတည်ပြုထားသော လိုအပ်ချက်"
  ],
  [
   [
    "Design effectiveness",
    "Design ထိရောက်မှု"
   ],
   [
    "Discover effectiveness",
    "Discover ထိရောက်မှု"
   ]
  ],
  1,
  [
   "This is a measure of Discover effectiveness, not an activity itself. Design evidence would assess whether a proposed capability meets needs; activities can recur in context.",
   "ဒါက Discover ထိရောက်မှုကို တိုင်းတာတဲ့ Metric ပါ။ Activity ကိုယ်တိုင် မဟုတ်ပါ။ Design အထောက်အထားက အဆိုပြုစွမ်းရည် လိုအပ်ချက်ကိုက်ညီမှုကို စစ်ပြီး Activity များကို အခြေအနေလိုအပ်သလို ပြန်ဆောင်ရွက်နိုင်ပါတယ်။"
  ],
  "4.4.11"
 ],
 [
  [
   "A team has measured today’s wait time and agreed a measurable improvement target, but has not planned the actions or resources.",
   "Team က လက်ရှိစောင့်ဆိုင်းချိန်ကို တိုင်းတာပြီး တိုင်းတာနိုင်သော Improvement Target သဘောတူထားသော်လည်း လုပ်ဆောင်ချက်နှင့် Resource များ မစီစဉ်ရသေးပါ။"
  ],
  [
   "has not planned the actions or resources",
   "လုပ်ဆောင်ချက်နှင့် Resource များ မစီစဉ်ရသေး"
  ],
  [
   [
    "Plan how to reach the target",
    "Target ရောက်ရန် စီစဉ်ပါ"
   ],
   [
    "Check whether the target has already been reached",
    "Target ရောက်မရောက် စစ်ပါ"
   ]
  ],
  0,
  [
   "The baseline and target are established. Plan and act before evaluating whether the change achieved the target.",
   "လက်ရှိအခြေအနေနှင့် Target သတ်မှတ်ပြီးသား ဖြစ်သည်။ ပြောင်းလဲမှုက Target ရရှိမရရှိ အကဲမဖြတ်မီ အစီအစဉ်ချပြီး လုပ်ဆောင်ရမည်။"
  ],
  "4.6.2"
 ],
 [
  [
   "An approved AI assistant selects relevant policy documents and organizes them by topic without generating new guidance.",
   "ခွင့်ပြုထားသော AI Assistant က သက်ဆိုင်ရာ Policy စာရွက်စာတမ်းများကို ရွေးချယ်ပြီး လမ်းညွှန်အသစ် မဖန်တီးဘဲ အကြောင်းအရာအလိုက် စုစည်းပေးသည်။"
  ],
  [
   "selects relevant policy documents and organizes them",
   "သက်ဆိုင်ရာ Policy စာရွက်စာတမ်းများကို ရွေးချယ်"
  ],
  [
   [
    "Creation",
    "Creation"
   ],
   [
    "Curation",
    "Curation"
   ]
  ],
  1,
  [
   "Curation selects and organizes existing information; Creation generates new material. Neither is an AI maturity stage.",
   "Curation က ရှိပြီးသားအချက်အလက်ကို ရွေးချယ်စုစည်းပြီး Creation က Content အသစ်ဖန်တီးသည်။ နှစ်ခုစလုံး AI Maturity အဆင့်များ မဟုတ်ပါ။"
  ],
  "6.2.2"
 ],
 [
  [
   "A project has delivered a new network within its approved scope. The service must remain useful, supported and improved after project closure.",
   "Project က ခွင့်ပြုထားသော Scope အတွင်း Network အသစ် ပေးအပ်ပြီးဖြစ်သည်။ Project ပိတ်ပြီးနောက် Service ကို ဆက်လက် အသုံးဝင်စေ၊ ပံ့ပိုးထိန်းသိမ်းပြီး တိုးတက်စေရမည်။"
  ],
  [
   "after project closure",
   "Project ပိတ်ပြီးနောက်"
  ],
  [
   [
    "ITIL ongoing lifecycle management",
    "ITIL ဆက်လက် Lifecycle စီမံမှု"
   ],
   [
    "PRINCE2 project control alone",
    "PRINCE2 Project Control တစ်ခုတည်း"
   ]
  ],
  0,
  [
   "PRINCE2 controls temporary project delivery. ITIL continues service management and value after closure; they complement one another.",
   "PRINCE2 က ယာယီ Project ပေးအပ်မှုကို ထိန်းချုပ်သည်။ ITIL က Project ပိတ်ပြီးနောက် Service Management နှင့် Value ကို ဆက်လက်ပံ့ပိုးသည်။ နှစ်ခု အပြန်အလှန်အားဖြည့်သည်။"
  ],
  "7.2.2"
 ]
];
function wordingDrillPanel(){
 const panel=put(node("details","clinic-wording"),node("summary","",t("Decisive wording · 18 mini-drills","အရေးကြီးစကားလုံး · လေ့ကျင့်ခန်း ၁၈ ခု")));
 panel.append(node("p","clinic-intro",t("Choose a distinction first. The key wording and explanation appear after your choice. Independent learning only; no timed hint, score, or progress is recorded.","ကွာခြားချက်ကို အရင်ရွေးပါ။ ရွေးပြီးမှ အရေးကြီးစကားလုံးနှင့် ရှင်းလင်းချက် ပေါ်လာသည်။ သီးခြားလေ့လာမှုသာဖြစ်ပြီး Timed Practice အရိပ်အမြွက်၊ အမှတ်နှင့် တိုးတက်မှု မသိမ်းပါ။")));
 const filter=node("select","exam-filter wording-area-filter");filter.setAttribute("aria-label",t("Filter wording by exam area","စာမေးပွဲအပိုင်းအလိုက် ရွေးရန်"));for(const [id,en,mm] of [["all","All 7 syllabus areas","သင်ရိုးအပိုင်း ၇ ခုလုံး"],...examAreas]){const option=node("option","",t(en,mm));option.value=String(id);filter.append(option)}panel.append(filter);
 for(const [i,row] of wordingDrills.entries()){
  const [stem,phrase,options,correct,why,objective]=row;
  const card=node("section","clinic-wording-card");card.dataset.wordingId=String(i+1);card.dataset.wordingObjective=objective;card.dataset.wordingArea=String(byId.get(objective)[1]);
  const question=node("p","clinic-wording-question",t(...stem));const group=node("div","clinic-wording-options");
  const result=node("p","clinic-wording-result");result.setAttribute("aria-live","polite");
  const reset=button(t("Retry","ထပ်ဖြေ"),()=>{question.textContent=t(...stem);result.textContent="";reset.hidden=true;for(const choice of group.children){choice.disabled=false;choice.removeAttribute("data-result")}group.firstElementChild.focus()},"clinic-wording-reset");reset.hidden=true;
  options.forEach((option,j)=>{const choice=button(t(...option),()=>{for(const c of group.children)c.disabled=true;choice.dataset.result=j===correct?"correct":"incorrect";const full=t(...stem),key=t(...phrase),at=full.indexOf(key);if(at>=0)question.replaceChildren(document.createTextNode(full.slice(0,at)),node("mark","clinic-wording-key",key),document.createTextNode(full.slice(at+key.length)));result.textContent=(j===correct?t("Correct. ","မှန်ပါတယ်။ "):t("Review: ","ပြန်လေ့လာရန်။ "))+t(...options[correct])+" · "+t(...why);reset.hidden=false;reset.focus()},"clinic-wording-choice");group.append(choice)});
  card.append(question,group,result,reset);panel.append(card);
 }
 filter.addEventListener("change",()=>{for(const card of panel.querySelectorAll(".clinic-wording-card"))card.hidden=filter.value!=="all"&&card.dataset.wordingArea!==filter.value});
 return panel;
}
function showPrecisionClinic(trigger=null){
 if(!clinicReady)return;
 beginReference(trigger);toc.dataset.view="clinic";toc.replaceChildren();
 const title=node("h2","",t("Precision clinic","ကွာခြားချက် လေ့လာရန်"));title.id="toc-title";title.tabIndex=-1;
 const back=control("back",referenceBackLabel(),returnReference);
 const close=control("close",t("Close clinic","လေ့လာမှု ပိတ်ရန်"),closeReference);
 const head=referencePageHeader("clinic-head",back,title,close),list=node("div","toc-list clinic-list");
 const filter=node("select","exam-filter clinic-filter");filter.setAttribute("aria-label",t("Precision clinic scope","လေ့လာမှုအမျိုးအစား"));
 for(const [id,en,mm] of [["all","All distinctions","ကွာခြားချက် အားလုံး"],["core","Core syllabus","အဓိက သင်ရိုး"],["enrichment","Contextual enrichment","ဆက်စပ် ထပ်ဆောင်းမှု"]]){const op=node("option","",t(en,mm));op.value=id;filter.append(op)}
 list.append(node("p","clinic-intro",t("Original supplementary study distinctions reflecting the fully reviewed instructional resources. Core notes clarify verified objectives; enrichment is context only. Explain before revealing. No score or progress is recorded.","လေ့လာပြီးသော သင်ကြားရေးရင်းမြစ်များကို အခြေခံ၍ ကိုယ်ပိုင် ကွာခြားချက်မှတ်စုများ ဖန်တီးထားသည်။ Core က သင်ရိုးအချက် ရှင်းလင်းပြီး Enrichment က Context အတွက်သာ ဖြစ်သည်။ အဖြေမကြည့်မီ ရှင်းပြပါ။ အမှတ်နှင့် တိုးတက်မှု မှတ်တမ်း မသိမ်းပါ။")));
 const wording=wordingDrillPanel();list.append(wording);
 const cards=clinicRows.map(row=>({row,card:clinicEntry(row,true)}));cards.forEach(x=>list.append(x.card));
 filter.addEventListener("change",()=>{wording.hidden=filter.value==="enrichment";for(const {row,card} of cards)card.hidden=filter.value!=="all"&&filter.value!==row.scope;list.scrollTop=0});
 toc.append(head,filter,list);if(!toc.open)toc.showModal();clearTimeout(toolbarTimer);title.focus({preventScroll:true});
}

function reader(direction){const i=index(),p=pages[i],r=p.row,n=p.note,s=p.slide;const running=put(node("div","running"),node("span","",t("CHAPTER ","အခန်း ")+String(p.chapter[0]).padStart(2,"0")+" · "+t(p.chapter[1],p.chapter[2])),node("span","",r[0]+" · BL"+r[2]));const recapAccess=recapRows.has(p.chapter[0])?button(t("Key learning points & module recap","KLPs နှင့် Module အနှစ်ချုပ်"),()=>openModuleRecap(p.chapter[0]),"module-recap-access"):null;const mapAccess=mindMapReady?mindMapButton():null;const glossaryAccess=glossaryReady?glossaryReaderButton(r[0]):null;const referenceActions=mapAccess||glossaryAccess?put(node("div","reading-reference-actions"),...(glossaryAccess?[glossaryAccess]:[]),...(mapAccess?[mapAccess]:[])):null;const readingLinks=recapAccess||referenceActions?put(node("div","reading-links"),...(recapAccess?[recapAccess]:[]),...(referenceActions?[referenceActions]:[])):null;const firstKLP=r[0]===p.chapter[3][0]?moduleKLPs(p.chapter[0]):null;const firstPresentation=r[0]===p.chapter[3][0]?modulePresentation(p.chapter[0]):null;const workplaceTeaser=r[0]===p.chapter[3][0]?experienceTeaser(p.chapter[0]):null;const deep=deepLesson(r[0]);const precision=clinicForObjective(r[0]);const lab=window.NOTEBOOK_VALUE_STREAM_LAB?.render(r[0],state.lang);const left=put(node("section","leaf lesson"),running,...(readingLinks?[readingLinks]:[]),node("h1","",t(r[3],r[4])),...(firstKLP?[firstKLP]:[]),...(firstKLP&&p.chapter[0]===6?[button(t("Explore 34 practices","Practice ၃၄ ခု လေ့လာရန်"),openPracticeAtlas,"module-recap-access atlas-access")]:[]),...(firstPresentation?[firstPresentation]:[]),...(workplaceTeaser?[workplaceTeaser]:[]),node("p","kicker",t("KEY IDEA","အဓိကအယူအဆ")),node("p","explanation",t(n[1],n[2])),...(deep?[deep]:[]),...(precision?[precision]:[]),...(lab?[lab]:[]),node("div","leaf-footer",t("Study notes","လေ့လာမှု မှတ်စု")+" · "+(i+1)));
const right=put(node("section","leaf recall"),node("p","kicker",t("ACTIVE RECALL","မကြည့်ဘဲ ပြန်မှတ်ရန်")),node("h2","",t(n[3],n[4])),node("p","hint",t("Explain without looking, then check the suggested answer.","မကြည့်ဘဲ ပြန်ရှင်းပြီးမှ နမူနာအဖြေကို စစ်ပါ။")),put(node("details","answer"),node("summary","",t("Reveal answer","အဖြေ ကြည့်ရန်")),node("p","",t(n[5],n[6]))));
if(s){const fig=put(node("details","diagram"),node("summary","",t("Visual memory aid","ပုံဖြင့် မှတ်ဉာဏ်ကူ")+" · "+t(...s.title)),visualDiagram(s),node("h3","",t("Workplace example","လုပ်ငန်းခွင် ဥပမာ")),node("p","",t(...s.example)));right.append(fig)}const focus=examFocus(r[0]);if(focus)right.append(focus);const objectiveCheck=objectivePractice(r[0]);if(objectiveCheck)right.append(objectiveCheck);if(r[0]===p.chapter[3][p.chapter[3].length-1]){const recap=moduleRecap(p.chapter[0]);if(recap)right.append(recap)}right.append(put(node("div","leaf-footer reader-footer"),nav(i,"page-nav")));
const spread=put(node("article","spread"+(direction?" turn-"+direction:"")),left,right);spread.dataset.objective=r[0];spread.setAttribute("aria-label",t("Open notebook","ဖွင့်ထားသော မှတ်စုစာအုပ်"));book.append(spread);
let touch=null;spread.addEventListener("pointerdown",e=>{if(e.pointerType!=="touch"||!e.isPrimary||e.target.closest("button,a,summary,details,input,select,textarea"))return;touch={id:e.pointerId,x:e.clientX,y:e.clientY}});spread.addEventListener("pointercancel",()=>touch=null);spread.addEventListener("pointerup",e=>{if(!touch||touch.id!==e.pointerId)return;const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;if(Math.abs(dx)>72&&Math.abs(dx)>1.7*Math.abs(dy)&&!window.getSelection()?.toString())openPage(i+(dx<0?1:-1),true)})}

const glossaryRecords=window.NOTEBOOK_GLOSSARY;
const glossaryReady=Array.isArray(glossaryRecords)&&glossaryRecords.length===108&&new Set(glossaryRecords.map(x=>x?.id)).size===108&&glossaryRecords.every(x=>typeof x?.id==="string"&&typeof x.term==="string"&&x.term.trim()&&["core","enrichment"].includes(x.scope)&&Array.isArray(x.objectives)&&x.objectives.length&&x.objectives.every(validId)&&["definition","distinction"].every(k=>Array.isArray(x[k])&&x[k].length===2&&x[k].every(y=>typeof y==="string"&&y.trim())))&&glossaryRecords.filter(x=>x.scope==="core").length===102&&new Set(glossaryRecords.filter(x=>x.scope==="core").flatMap(x=>x.objectives)).size===content.plan.length;
function glossaryReaderButton(id){
 const b=control("glossary",t("Glossary for this objective","ယခု သင်ရိုးအချက်၏ ဝေါဟာရများ"),e=>showGlossary(id,e.currentTarget));
 b.classList.add("glossary-reader");b.setAttribute("aria-haspopup","dialog");return b;
}
function showGlossary(objectiveId=null,trigger=null){
 if(!glossaryReady)return;
 beginReference(trigger);toc.dataset.view="glossary";toc.replaceChildren();
 const linkedId=validId(objectiveId)?objectiveId:null;
 let objectiveFilter=linkedId;
 const back=control("back",referenceBackLabel(),returnReference);
 const title=node("h2","",t("Glossary","ဝေါဟာရ လေ့လာရန်"));title.id="toc-title";title.tabIndex=-1;
 const close=control("close",t("Close glossary","ဝေါဟာရစာရင်း ပိတ်ရန်"),closeReference);
 const head=referencePageHeader("glossary-head",back,title,close);
 const search=node("input","toc-search glossary-search");search.type="search";search.placeholder=t("Search English or Myanmar","English သို့မဟုတ် မြန်မာဖြင့် ရှာပါ");search.setAttribute("aria-label",search.placeholder);
 const lang=node("div","glossary-language");lang.setAttribute("role","group");lang.setAttribute("aria-label",t("Explanation language","ရှင်းလင်းချက် ဘာသာစကား"));
 let localLang=state.lang==="mm"?1:0;
 const label=(en,mm)=>localLang?mm:en;
 const filter=node("select","exam-filter glossary-filter");filter.setAttribute("aria-label",t("Glossary scope","ဝေါဟာရ အမျိုးအစား"));
 for(const [id,en,mm] of [["all","All terms","ဝေါဟာရ အားလုံး"],["core","Core syllabus","စာမေးပွဲသင်ရိုး အဓိက"],["enrichment","Further learning","ထပ်ဆောင်း လေ့လာရန်"]]){const op=node("option","",t(en,mm));op.value=id;filter.append(op)}
 const status=node("p","glossary-status");status.setAttribute("role","status");
 const context=linkedId?node("div","glossary-context"):null;
 const contextButton=linkedId?button("",
  ()=>{objectiveFilter=objectiveFilter?null:linkedId;search.value="";filter.value="all";updateFilter();list.scrollTop=0},"glossary-context-toggle"):null;
 if(context)context.append(status,contextButton);
 const list=node("div","toc-list glossary-list");
 const atlasLink=button(t("34 management practices · open atlas","Management Practice ၃၄ ခု · လေ့လာရန်"),()=>openPracticeAtlas(),"glossary-atlas");
 atlasLink.disabled=!atlasReady;
 const sorted=[...glossaryRecords].sort((a,b)=>a.term.localeCompare(b.term,"en"));
 const cards=sorted.map(record=>{
  const scope=node("span","glossary-scope"),term=node("span","glossary-term",record.term);term.lang="en";
  const summary=put(node("summary",""),term,scope),card=put(node("details","glossary-card"),summary);card.dataset.glossaryId=record.id;card.dataset.scope=record.scope;
  const defTitle=node("dt",""),def=node("dd","glossary-definition"),distTitle=node("dt",""),dist=node("dd","glossary-distinction");
  const objectiveTitle=node("h3","glossary-related");
  const links=recapObjectiveLinks(record.objectives);
  for(const b of links.querySelectorAll("button")){const id=b.textContent;if(id===state.id)b.setAttribute("aria-current","page");b.onclick=()=>{toc.close();openPage(pages.findIndex(p=>p.row[0]===id))}}
  card.append(put(node("dl","glossary-fields"),defTitle,def,distTitle,dist),objectiveTitle,links);
  const haystack=searchText([record.term,record.id,...record.definition,...record.distinction,...record.objectives].join(" "));
  function translate(){scope.textContent=record.scope==="core"?label("Core","အဓိက"):label("Further learning","ထပ်ဆောင်း");defTitle.textContent=label("Meaning","အဓိပ္ပါယ်");def.textContent=record.definition[localLang];distTitle.textContent=label("Distinguish","ကွာခြားချက်");dist.textContent=record.distinction[localLang];objectiveTitle.textContent=label("Related syllabus objectives","ဆက်စပ် သင်ရိုးအချက်များ");def.lang=dist.lang=localLang?"my":"en";}
  translate();list.append(card);
  return {card,record,haystack,translate};
 });
 function updateFilter(){
  const q=searchText(search.value.trim());let n=0,total=0;
  for(const {card,record,haystack} of cards){const linked=!objectiveFilter||record.objectives.includes(objectiveFilter);if(linked)total++;card.hidden=!linked||(filter.value!=="all"&&record.scope!==filter.value)||(!!q&&!haystack.includes(q));if(!card.hidden)n++}
  status.textContent=(objectiveFilter?label("Objective ","သင်ရိုးအချက် ")+objectiveFilter+" · ":"")+label(n+" of "+total+" terms","ဝေါဟာရ "+total+" ခုအနက် "+n+" ခု")+(n===0?label(" · No matches"," · မတွေ့ပါ"):"");
  if(context){context.dataset.objectiveFilter=objectiveFilter||"all";contextButton.textContent=objectiveFilter?label("Show all 108","အားလုံး ၁၀၈ ခု ပြရန်"):label("Only "+linkedId,linkedId+" သာ ပြရန်");contextButton.setAttribute("aria-label",objectiveFilter?label("Clear objective filter; show all glossary terms","သင်ရိုးအချက် စစ်ထုတ်မှု ပယ်ပြီး ဝေါဟာရအားလုံး ပြရန်"):label("Filter glossary to objective "+linkedId,"သင်ရိုးအချက် "+linkedId+" နှင့် ဆက်စပ်သော ဝေါဟာရများသာ ပြရန်"))}
 }
 for(const [i,caption,aria] of [[0,"ENG","English explanation"],[1,"MY","မြန်မာ ရှင်းလင်းချက်"]]){const b=button(caption,()=>{localLang=i;lang.querySelectorAll("button").forEach((x,j)=>x.setAttribute("aria-pressed",String(j===i)));cards.forEach(c=>c.translate());updateFilter()},"glossary-lang");b.setAttribute("aria-label",aria);b.setAttribute("aria-pressed",String(localLang===i));lang.append(b)}
 search.addEventListener("input",updateFilter);filter.addEventListener("change",updateFilter);
 list.prepend(atlasLink);
 toc.append(head,search,put(node("div","glossary-controls"),filter,lang),context||status,list);
 updateFilter();if(linkedId){const first=cards.find(x=>!x.card.hidden);if(first)first.card.open=true}
 if(!toc.open)toc.showModal();clearTimeout(toolbarTimer);title.focus({preventScroll:true});
}

function mindMapButton(){
  const b=control("mind",t("Open concept map","ဆက်စပ်အယူအဆ ပုံကြည့်ရန်"),e=>showMindMap(e.currentTarget));b.setAttribute("aria-haspopup","dialog");b.classList.add("mind-map-reader");return b;
}
function showMindMap(trigger=null){
  if(!mindMapReady)return;
  const workspace=window.NOTEBOOK_MIND_MAP.render({pages,areas:examAreas,lang:state.lang,currentId:state.id,openObjective:id=>{const i=pages.findIndex(p=>p.row[0]===id);if(i>=0){toc.close();openPage(i)}}});
  if(!workspace)return;
  beginReference(trigger);toc.dataset.view="mind-map";toc.replaceChildren();
  const back=control("back",referenceBackLabel(),returnReference);
  back.classList.add("mind-map-back");
  const title=node("h2","",t("Concept map","ဆက်စပ်အယူအဆ ပုံဖော်ပြချက်"));title.id="toc-title";title.tabIndex=-1;
  const close=control("close",t("Close concept map","ဆက်စပ်အယူအဆပုံ ပိတ်ရန်"),closeReference);close.classList.add("mind-map-close");
  toc.append(referencePageHeader("mind-map-head",back,title,close),workspace);
  if(!toc.open)toc.showModal();clearTimeout(toolbarTimer);title.focus({preventScroll:true});
}
function fillToc(){
  toc.dataset.view="contents";toc.replaceChildren();
  const close=control("close",t("Close contents","မာတိကာ ပိတ်ရန်"),()=>toc.close());
  const title=node("h2","",t("Contents","မာတိကာ"));
  title.id="toc-title";title.tabIndex=-1;
  const head=put(node("div","toc-head"),title,themeTags(),close);
  const search=node("input","toc-search");
  search.type="search";search.placeholder=t("Find a topic or ID","ခေါင်းစဉ်၊ အမှတ် ရှာရန်");search.setAttribute("aria-label",search.placeholder);
  const list=node("div","toc-list");
  let referenceIndex=null;
  const disclaimer=t("Independent study companion. Not affiliated with PeopleCert. Objective mapping is not exam mastery.","ကိုယ်ပိုင် လေ့လာရေးအထောက်အကူ ဖြစ်ပါတယ်။ PeopleCert နှင့် မသက်ဆိုင်ပါ။ သင်ရိုးအချက် ချိတ်ဆက်ထားမှုက စာမေးပွဲ အဆင်သင့်ဖြစ်ကြောင်း မဆိုလိုပါ။")+(storageAvailable?"":t(" Reading position cannot be saved."," ဖတ်လက်စနေရာ မသိမ်းနိုင်ပါ။"));
  const fill=()=>{
    list.replaceChildren();
    const q=searchText(search.value.trim()),exact=validId(q);
    for(const c of content.chapters){
      const matches=pages.map((p,i)=>({p,i})).filter(({p})=>p.chapter[0]===c[0]&&(!examReady||examFilter==="all"||examFilter==="review"&&examRatings[p.row[0]]==="review"||examFilter==="due"&&recallDue(p.row[0])||examFilter==="unrated"&&!examRatings[p.row[0]]||examFilter==="confident"&&examRatings[p.row[0]]==="confident"||examFilter.startsWith("area-")&&p.row[1]===Number(examFilter.slice(5)))&&(!q||(exact?p.row[0]===q:[p.row[0],p.row[3],p.row[4],c[1],c[2]].some(x=>searchText(x).includes(q)))));
      if(!matches.length)continue;
      const summary=put(node("summary","chapter-summary"),node("span","chapter-number",String(c[0]).padStart(2,"0")),node("span","chapter-title",t(c[1],c[2])),node("span","chapter-count",String(matches.length)));
      const d=put(node("details","chapter"),summary);
      d.open=!!q||examFilter!=="all"||c[0]===pages[index()].chapter[0];
      // Toggle one normal browsing branch at a time. Search and exam filters show all relevant branches.
      summary.addEventListener("click",()=>{if(!q&&examFilter==="all"&&!d.open)for(const sibling of list.querySelectorAll(".chapter[open]"))if(sibling!==d)sibling.open=false;});
      for(const {p,i} of matches){
        const b=button("",()=>{toc.close();openPage(i)},"toc-page");
        const copy=put(node("span","toc-copy"),node("span","toc-id",p.row[0]),node("span","toc-title",t(p.row[3],p.row[4])));
        b.append(node("span","toc-index",String(i+1)),copy);
        if(i===index())b.setAttribute("aria-current","page");
        if(examReady&&examRatings[p.row[0]])b.append(node("small","toc-rating",examRatings[p.row[0]]==="review"?t("Review","ပြန်လေ့လာ"):t("Confident","နားလည်ပြီ")));
        d.append(b);
      }
      if(!q&&examFilter==="all"&&recapRows.has(c[0])){const recap=button("",()=>openModuleRecap(c[0]),"toc-recap");recap.dataset.recapModule=String(c[0]);recap.setAttribute("aria-label",t("Module recap","သင်ခန်းစာ အနှစ်ချုပ်")+" · M"+c[0]+" · "+t(c[1],c[2]));recap.append(node("span","toc-recap-icon",""),node("span","",t("Module recap","သင်ခန်းစာ အနှစ်ချုပ်")));d.insertBefore(recap,d.children[1]||null)}
      list.append(d);
    }
    if(!list.children.length)list.append(node("p","toc-empty",examFilter==="due"&&!q?t("No rated objectives are due. Choose Unrated to learn new topics.","ပြန်မှတ်ရမည့် အကဲဖြတ်ပြီးသားအချက် မရှိသေးပါ။ သင်ရိုးအသစ် လေ့လာရန် အကဲမဖြတ်ရသေးသည်ကို ရွေးပါ။"):t("No matching pages","ကိုက်ညီသော စာမျက်နှာ မတွေ့ပါ။")));
    list.prepend(sourceGuide(disclaimer));
    if(referenceIndex)list.append(referenceIndex);
    list.scrollTop=0;
  };
  search.oninput=fill;
  const references=node("div","toc-references");
  if(window.NOTEBOOK_READINESS&&window.NOTEBOOK_TIMED?.ready)references.append(referencePageButton("check",t("Exam readiness","စာမေးပွဲ အဆင်သင့်ဖြစ်မှု"),"readiness-access",e=>showReadiness(e.currentTarget)));
  if(examReady)references.append(referencePageButton("check",t("Guided daily study","နေ့စဉ် လေ့လာရန်"),"daily-access",e=>showDailyStudy(e.currentTarget)));
  if(glossaryReady)references.append(referencePageButton("glossary",t("Glossary · 108 terms","ဝေါဟာရ · ၁၀၈ ခု"),"glossary-access",e=>showGlossary(null,e.currentTarget)));
  if(window.NOTEBOOK_TIMED?.ready)references.append(referencePageButton("timer",t("Timed practice","အချိန်သတ်မှတ် လေ့ကျင့်ရန်"),"timed-access",()=>{toc.close();clearTimeout(toolbarTimer);window.NOTEBOOK_TIMED.open(id=>{const i=pages.findIndex(p=>p.row[0]===id);if(i>=0)openPage(i)},timedReviewLearning)}));
  if(appliedReady)references.append(referencePageButton("worksheet",t("Applied exercises","လက်တွေ့ အသုံးချမှု"),"applied-access",e=>showAppliedExercises(null,e.currentTarget)));
  if(clinicReady)references.append(referencePageButton("contrast",t("Precision clinic","ကွာခြားချက်"),"clinic-access",e=>showPrecisionClinic(e.currentTarget)));
  if(mindMapReady)references.append(referencePageButton("mind",t("Concept map","ဆက်စပ်အယူအဆ ပုံဖော်ပြချက်"),"mind-map-access",e=>showMindMap(e.currentTarget)));
  if(nextStepsReady)references.append(referencePageButton("steps",t(...nextSteps.title),"next-steps-access",e=>showNextSteps(e.currentTarget)));
  if(references.children.length){
    const heading=node("h3","reference-index-heading",t("Reference pages","ကိုးကားလေ့လာရန် စာမျက်နှာများ"));heading.id="reference-index-title";heading.tabIndex=-1;
    referenceIndex=put(node("nav","toc-reference-index"),heading,references);referenceIndex.setAttribute("aria-labelledby",heading.id);referenceIndex.id="reference-index";
    const jump=control("book",t("Jump to reference pages","ကိုးကားလေ့လာရန် စာမျက်နှာများသို့ သွားရန်"),()=>{heading.focus({preventScroll:true});heading.scrollIntoView({block:"start",inline:"nearest",behavior:"auto"})});
    jump.classList.add("reference-index-jump");jump.setAttribute("aria-controls","reference-index");
    toc.append(head,put(node("div","toc-search-row"),search,jump));
  }else toc.append(head,search);
  if(examReady){
    const filter=node("select","exam-filter");filter.setAttribute("aria-label",t("Filter by exam area or self-rating","သင်ရိုးအပိုင်း သို့မဟုတ် အကဲဖြတ်မှုအလိုက် စစ်ရန်"));
    for(const [id,en,mm] of [["all","All topics","သင်ရိုးအချက် အားလုံး"],["due","Recall due ("+pages.filter(p=>recallDue(p.row[0])).length+")","ပြန်မှတ်ရန် ("+pages.filter(p=>recallDue(p.row[0])).length+")"],["review","Review again","ပြန်လေ့လာရန်"],["unrated","Unrated","အကဲမဖြတ်ရသေး"],["confident","Confident","နားလည်ပြီ"]]){
      const option=node("option","",t(en,mm));option.value=id;filter.append(option);
    }
    const weights=node("optgroup");weights.label=t("Exam priority · 40/40 personal goal","စာမေးပွဲ ဦးစားပေး · ၄၀/၄၀ ကိုယ်ပိုင်ပန်းတိုင်");
    for(const [area,en,mm,marks] of examAreas){const option=node("option","",area+" · "+t(en,mm)+" ("+marks+"/40)");option.value="area-"+area;weights.append(option)}
    filter.append(weights);filter.value=examFilter;filter.onchange=()=>{examFilter=filter.value;fill()};toc.append(filter);
  }
  toc.append(list);
  const extras=node("div","toc-extras");
  const coverButton=control("cover",t("Notebook home (book cover)","မှတ်စုစာအုပ် ပင်မစာမျက်နှာ"),()=>{toc.close();opened=false;render();book.focus()});
  coverButton.classList.add("drawer-action");extras.append(coverButton);
  if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){
    const fullscreen=control("fullscreen",document.fullscreenElement?t("Exit full screen","မျက်နှာပြင်အပြည့်မှ ထွက်ရန်"):t("Full screen","မျက်နှာပြင်အပြည့်"),async()=>{toc.close();try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}});
    fullscreen.classList.add("drawer-action");extras.append(fullscreen);
  }
  const sources=button(t("About","အကြောင်း"),()=>{const panel=list.querySelector(".toc-about");if(!panel)return;panel.open=true;const summary=panel.querySelector("summary");summary.focus({preventScroll:true});summary.scrollIntoView({block:"start",inline:"nearest",behavior:"auto"})},"source-access");extras.append(sources);
  extras.append(node("small","release-label","Notebook v46 · Notebook home"));
  toc.append(extras);fill();
}
function showToc(){
  referenceOrigin=null;fillToc();toc.showModal();clearTimeout(toolbarTimer);
  const title=$("#toc-title");title.focus({preventScroll:true});
  const list=toc.querySelector(".toc-list"),current=list.querySelector("[aria-current=page]");
  if(current){const a=list.getBoundingClientRect(),b=current.getBoundingClientRect();if(b.bottom>a.bottom||b.top<a.top)list.scrollTop+=b.top-a.top-12;}
}
function render(direction=""){document.documentElement.dataset.theme=state.theme;document.documentElement.lang=t("en","my");document.body.dataset.view=opened?"reader":"cover";renderTools();book.replaceChildren();opened?reader(direction):cover();$("#foot").hidden=true;showTopBar()}
document.addEventListener("keydown",e=>{if(!opened||toc.open||$("#timed-practice")?.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||e.target.closest("input,select,textarea,button,a,summary,[contenteditable]"))return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();openPage(index()+(e.key==="ArrowLeft"?-1:1),true)}});
save();render();
if("serviceWorker" in navigator){
  // Versioned entry and assets are already current even during worker replacement.
  // Registering prompts the browser's normal update check without interrupting reading.
  navigator.serviceWorker.register("sw.js",{scope:"./",updateViaCache:"none"}).catch(()=>{});
}
