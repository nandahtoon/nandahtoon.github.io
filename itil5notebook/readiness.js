"use strict";
// Private local import and evidence-only learner dashboard.
(()=>{
 const KEY="itil5-notebook-external-readiness-v1",SCHEMA="itil5-readiness-summary-v1",LIMIT=50;
 const byId=new Map((window.NOTEBOOK_CONTENT?.plan||[]).map(r=>[r[0],r]));
 const weights=[12,4,4,16,2,1,1];
 const names=[["Core terms and relationships","အခြေခံဝေါဟာရနှင့် ဆက်ဆံရေး"],["Four dimensions","ရှုထောင့်လေးမျိုး"],["Product/service lifecycle","ထုတ်ကုန်နှင့် ဝန်ဆောင်မှုသက်တမ်း"],["Value system and principles","တန်ဖိုးစနစ်နှင့် လမ်းညွှန်မူများ"],["Value stream management","တန်ဖိုးစီးဆင်းမှု စီမံခြင်း"],["AI and governance","AI နှင့် ကြီးကြပ်မှု"],["Complementary frameworks","အပြန်အလှန်အားဖြည့် မူဘောင်များ"]];
 const validText=(x,max)=>typeof x==="string"&&x.trim().length>0&&x.length<=max;
 const whole=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
 function validDate(x){if(typeof x!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(x))return false;const d=new Date(x+"T00:00:00Z");return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===x}
 function normalizeAttempt(x){
  const unanswered=x?.unanswered??0;
  if(!x||!validText(x.id,100)||!validText(x.source,140)||!validText(x.label,120)||!validDate(x.date)||!whole(x.total,1,500)||!whole(x.correct,0,x.total)||!whole(x.incorrect,0,x.total)||!whole(x.skipped,0,x.total)||!whole(unanswered,0,x.total)||x.correct+x.incorrect+x.skipped+unanswered!==x.total||!whole(x.minutes,0,1440)||!(x.durationSeconds===undefined||whole(x.durationSeconds,0,86400))||!(x.threshold===null||whole(x.threshold,0,100))||!["previously-opened","unverified"].includes(x.exposure)||!Array.isArray(x.gaps)||x.gaps.length>x.total||new Set(x.gaps.map(g=>g?.id)).size!==x.gaps.length)return null;
  const gaps=[];
  for(const g of x.gaps){
   if(!g||!byId.has(g.id)||!["wrong","skipped","uncertain"].includes(g.reason)||!(g.note===undefined||Array.isArray(g.note)&&g.note.length===2&&g.note.every(n=>validText(n,500))))return null;
   gaps.push({id:g.id,reason:g.reason,...(g.note?{note:[...g.note]}:{})});
  }
  if(gaps.filter(g=>g.reason==="wrong").length>x.incorrect||gaps.filter(g=>g.reason==="skipped").length>x.skipped||gaps.filter(g=>g.reason==="uncertain").length>x.correct)return null;
  return {id:x.id.trim(),source:x.source.trim(),label:x.label.trim(),date:x.date,total:x.total,correct:x.correct,incorrect:x.incorrect,skipped:x.skipped,unanswered,minutes:x.minutes,...(x.durationSeconds!==undefined?{durationSeconds:x.durationSeconds}:{}),threshold:x.threshold,exposure:x.exposure,gaps};
 }
 function normalizeSummary(x){
  if(!x||x.schema!==SCHEMA||!Array.isArray(x.attempts)||!x.attempts.length||x.attempts.length>LIMIT)return null;
  const attempts=x.attempts.map(normalizeAttempt);
  return attempts.every(Boolean)&&new Set(attempts.map(a=>a.id)).size===attempts.length?attempts:null;
 }
 function readExternal(){
  try{const raw=localStorage.getItem(KEY);if(raw===null)return {attempts:[],ok:true};const normalized=normalizeSummary(JSON.parse(raw));return normalized?{attempts:normalized,ok:true}:{attempts:[],ok:false}}catch{return {attempts:[],ok:false}}
 }
 function writeExternal(attempts){
  try{if(attempts.length)localStorage.setItem(KEY,JSON.stringify({schema:SCHEMA,attempts}));else localStorage.removeItem(KEY);return true}catch{return false}
 }
 const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
 const put=(parent,...items)=>{parent.append(...items);return parent};
 const button=(label,fn,cls="")=>{const b=el("button",cls,label);b.type="button";b.addEventListener("click",fn);return b};
 function build({lang,studyGuide,openObjective,openTimed,renderDrill}){
  const mm=lang==="mm",t=(en,my)=>mm?my:en;
  const root=el("div","toc-list readiness-list");
  const msg=(text)=>el("p","readiness-caption",text);
  const date=(n)=>new Date(n).toLocaleDateString(mm?"my":"en",{dateStyle:"medium"});
  const reason=(r)=>r==="wrong"?t("Incorrect","မှား"):r==="skipped"?t("Skipped","ချန်ခဲ့သည်"):t("Correct but flagged","မှန်သော်လည်း မသေချာ");
  function gapList(gaps){
   const list=el("ul","readiness-gaps");
   if(!gaps.length)return msg(t("No mapped review gaps recorded for this attempt.","ဤအကြိမ်အတွက် ချိတ်ဆက်ထားသော ပြန်လေ့လာစရာ မရှိပါ။"));
   const sorted=[...gaps].sort((a,b)=>Number(a.reason==="uncertain")-Number(b.reason==="uncertain")||weights[byId.get(b.id)[1]-1]-weights[byId.get(a.id)[1]-1]||a.id.localeCompare(b.id,undefined,{numeric:true}));
   for(const g of sorted){
    const r=byId.get(g.id);if(!r)continue;
    const item=put(el("li","readiness-gap"),el("small","",reason(g.reason)),button(g.id+" · "+r[mm?4:3],()=>openObjective(g.id),"readiness-link"));
    item.dataset.objective=g.id;item.dataset.reason=g.reason;if(g.note)item.append(el("p","",g.note[mm?1:0]));list.append(item);
   }
   return list;
  }
  function nativeCard(){
   const card=put(el("section","readiness-card readiness-native"),el("h3","",t("Notebook timed practice","Notebook အချိန်သတ်မှတ် စမ်းဖြေမှု")));
   const results=window.NOTEBOOK_TIMED?.readinessEvidence?.()||[],latest=results[0];
   if(!latest){card.append(msg(t("No completed timed attempts yet. Self-ratings and imports are not notebook exam scores.","အချိန်သတ်မှတ်၍ ဖြေဆိုပြီးသော အကြိမ် မရှိသေးပါ။ မိမိအကဲဖြတ်မှုနှင့် Import ရလဒ်များသည် Notebook စာမေးပွဲအမှတ် မဟုတ်ပါ။")),button(t("Start timed practice","အချိန်သတ်မှတ်၍ စမ်းဖြေရန်"),openTimed,"readiness-action"));return card}
   const x=latest.summary.overall;
   card.append(put(el("div","readiness-scoreline"),el("strong","readiness-score",x.correct+"/"+x.total),el("span","",t("Latest completed · Form ","နောက်ဆုံးဖြေပြီး · Form ")+latest.form+" · "+latest.minutes+" min")),msg(x.wrong+" "+t("incorrect","မှား")+" · "+x.skipped+" "+t("skipped","ချန်ခဲ့")+" · "+x.correctFlagged+" "+t("correct but flagged","မှန်သော်လည်း Flag ထား")));
   card.append(msg(latest.previouslyExposed||latest.priorCompleted?t("Previously opened/repeated form; use the score for learning, not fresh readiness evidence.","ယခင် ဖွင့်ဖူး/ထပ်ဖြေထားသော Form ဖြစ်၍ လေ့လာရန်သာ သုံးပါ။"):t("First recorded completion here; unseen or closed-book conditions cannot be verified.","ဤစက်တွင် ပထမဆုံးမှတ်တမ်းတင် ဖြေဆိုမှု။ မတွေ့ဖူးသေးခြင်းနှင့် စာအုပ်မကြည့်ဘဲ ဖြေဆိုခြင်း အတည်မပြုနိုင်ပါ။")));
   if(latest.priorEdition)card.append(msg(t("Earlier wording: score preserved; not current-version readiness evidence.","ယခင် မေးခွန်းစာသားဖြင့် ဖြေဆိုမှု ဖြစ်သည်။ မူလအမှတ်ကို ထိန်းသိမ်းထားပြီး လက်ရှိ Version အတွက် Readiness အထောက်အထား မဟုတ်ပါ။")));
   if(latest.sameBlueprint){
    const list=el("div","readiness-areas");
    for(let i=0;i<7;i++){const a=latest.summary.categories[i],line=put(el("section","readiness-area"),el("strong","",String(i+1)+" · "+names[i][mm?1:0]),el("span","",a.correct+"/"+a.total+" · "+a.flagged+" "+t("flagged","Flag")));
     line.dataset.area=String(i+1);const meter=el("progress","");meter.max=a.total;meter.value=a.correct;meter.setAttribute("aria-label",names[i][mm?1:0]);line.append(meter);list.append(line);}
    card.append(el("h4","",t("Seven syllabus areas · latest attempt","သင်ရိုးအပိုင်း ခုနစ်ခု · နောက်ဆုံးဖြေဆိုမှု")),list,el("h4","",t("Review these objectives","ပြန်လေ့လာရန် သင်ရိုးအချက်များ")),gapList(latest.gaps));
   }else card.append(msg(t("An older form version is retained. Current objective mappings cannot be verified.","အစောပိုင်း Form ရလဒ်ကို ထိန်းထားသည်။ လက်ရှိသင်ရိုးအချက်နှင့် ကိုက်ညီမှု အတည်မပြုနိုင်ပါ။")));
   const history=put(el("details","readiness-history"),el("summary","",t("Completed history","ဖြေဆိုပြီး မှတ်တမ်း")+" · "+results.length));
   for(const r of results){const x=r.summary.overall;history.append(put(el("p","readiness-history-row"),el("strong","","Form "+r.form+" · "+x.correct+"/"+x.total),el("span","",date(r.finishedAt)+(r.priorEdition?t(" · Earlier wording"," · ယခင် မေးခွန်းစာသား"):"")+" · "+(r.previouslyExposed||r.priorCompleted?t("Exposed/repeat","ယခင်ဖွင့်ဖူး/ထပ်ဖြေ"):t("First recorded; unseen unverified","ပထမဆုံးမှတ်တမ်း၊ မတွေ့ဖူးကြောင်း မစစ်နိုင်")))));}
   card.append(history,button(t("Open timed practice","အချိန်သတ်မှတ် စမ်းဖြေမှု ဖွင့်ရန်"),openTimed,"readiness-action"));return card;
  }
  function externalCard(){
   const data=readExternal(),card=put(el("section","readiness-card readiness-external"),el("h3","",t("Private external mock results","ပြင်ပ Mock စာမေးပွဲ ကိုယ်ပိုင်ရလဒ်")),msg(t("Import a concept-level result summary JSON. Stored only in this browser; never combined with notebook scores. Imported results are not independently authenticated by the app.","Concept အလိုက် ရလဒ် JSON ကို Import လုပ်ပါ။ ဤ Browser ထဲသာ သိမ်းပြီး Notebook အမှတ်နှင့် မပေါင်းပါ။ App က Import ရလဒ်အမှန်ကို သီးခြားအတည်မပြုနိုင်ပါ။")));
   const label=el("label","readiness-import-label",t("Choose private summary JSON","ကိုယ်ပိုင် Summary JSON ရွေးရန်")),input=el("input","readiness-import");input.type="file";input.accept=".json,application/json";label.append(input);
   const status=el("p","readiness-import-status");status.setAttribute("role","status");
   input.addEventListener("change",async()=>{
    const file=input.files?.[0];if(!file)return;
    if(file.size>1000000){status.textContent=t("File is too large.","ဖိုင်အရွယ်အစား ကြီးလွန်းသည်။");return}
    try{
     const incoming=normalizeSummary(JSON.parse(await file.text()));if(!incoming)throw Error("format");
     const existing=readExternal();if(!existing.ok)throw Error("storage");
     const by=new Map(existing.attempts.map(a=>[a.id,a]));for(const a of incoming)by.set(a.id,a);
     const merged=[...by.values()];if(merged.length>LIMIT)throw Error("limit");
     if(!writeExternal(merged))throw Error("storage");
     render();root.querySelector(".readiness-import-status").textContent=t("Imported ","Import လုပ်ပြီး ")+incoming.length+" "+t("attempt(s).","ကြိမ်။");
    }catch{status.textContent=t("Not imported. Check the summary format, totals, objective IDs and available browser storage.","Import မလုပ်နိုင်ပါ။ Summary ပုံစံ၊ အမှတ်စုစုပေါင်း၊ Objective ID နှင့် Browser Storage ကို စစ်ပါ။")}
   });
   card.append(label,status);
   if(!data.ok)card.append(msg(t("Local imported data is unreadable. Existing data has not been overwritten.","သိမ်းထားသည့်ရလဒ် မဖတ်နိုင်ပါ။ မူလမှတ်တမ်းကို မဖျက်ထားပါ။")));
   if(!data.attempts.length)card.append(msg(t("No external attempts imported.","Import လုပ်ထားသော ပြင်ပရလဒ် မရှိပါ။")));
   const attempts=[...data.attempts].sort((a,b)=>Number(a.unanswered>0)-Number(b.unanswered>0)||b.date.localeCompare(a.date));
   for(const a of attempts){
    const x=put(el("details","readiness-external-attempt"),el("summary","",a.label+" · "+a.correct+"/"+a.total),el("p","readiness-caption",a.source+" · "+a.date+" · "+(a.durationSeconds!==undefined?a.durationSeconds+" sec":a.minutes+" min")));
    x.dataset.attempt=a.id;if(a===attempts[0])x.open=true;
    if(a.unanswered>0)x.append(msg(t("Partial or blank practice: do not interpret unanswered questions as knowledge gaps or readiness evidence.","တစ်စိတ်တစ်ပိုင်း သို့မဟုတ် မဖြေထားသော Practice ဖြစ်သည်။ မဖြေထားသည့် မေးခွန်းများကို အသိပညာအားနည်းချက် သို့မဟုတ် Readiness သက်သေဟု မယူပါနှင့်။")));
    x.append(el("p","",a.incorrect+" "+t("incorrect","မှား")+" · "+a.skipped+" "+t("skipped","ချန်ခဲ့")+" · "+a.unanswered+" "+t("unanswered","မဖြေဆိုခဲ့")+(a.threshold===null?"":" · "+t("Course threshold: ","သင်တန်းသတ်မှတ် အောင်မှတ်: ")+a.threshold+"%")),msg(a.exposure==="previously-opened"?t("Previously opened: not fresh practice evidence.","ယခင်ဖွင့်ဖူးသောကြောင့် အစမ်းဖြေ အသစ်သက်သေ မဟုတ်ပါ။"):t("Prior exposure and exam conditions are unverified.","ယခင်တွေ့ဖူးမှုနှင့် ဖြေဆိုမှုအခြေအနေကို အတည်မပြုနိုင်ပါ။")),el("h4","",t("Mapped review topics · not official domain scores","ချိတ်ဆက်ထားသော လေ့လာရန်အချက်များ · တရားဝင် Domain အမှတ်မဟုတ်ပါ")),gapList(a.gaps));
    const remove=button(t("Remove imported attempt","Import ရလဒ်ကို ဖယ်ရှားရန်"),()=>{const d=readExternal();if(d.ok&&writeExternal(d.attempts.filter(r=>r.id!==a.id)))render();else status.textContent=t("Could not remove the result.","ရလဒ် ဖယ်ရှား၍ မရပါ။")},"readiness-remove");
    x.append(remove);card.append(x);
   }
   return card;
  }
  // Only this browser's own eligible completed concept evidence feeds this unscored queue.
  function targetedCard(){
   const card=put(el("section","readiness-card readiness-targeted"),el("h3","",t("Targeted objective drills","လိုအပ်ချက်အလိုက် သင်ရိုးလေ့ကျင့်မှု")),msg(t("Practice existing original objective checks (not fresh exam questions). The review queue uses your latest eligible local notebook attempt and latest complete imported attempt. Results here never change timed scores, exposure, self-ratings or imported records.","ရှိပြီးသား ကိုယ်ပိုင်သင်ရိုး လေ့ကျင့်စစ်ဆေးချက်များကို စမ်းဖြေပါ (မတွေ့ဖူးသော စာမေးပွဲမေးခွန်း မဟုတ်ပါ)။ နောက်ဆုံး သင့်တော်သည့် Notebook နှင့် ပြည့်စုံသော Import ရလဒ်မှ အချက်များကို ပြန်လေ့လာပါ။ ဤရလဒ်က Timed အမှတ်၊ ဖြေဖူးမှု၊ မိမိအကဲဖြတ်မှုနှင့် Import မှတ်တမ်း မပြောင်းပါ။")));
   const native=(window.NOTEBOOK_TIMED?.readinessEvidence?.()||[]).find(a=>a.sameBlueprint&&a.summary?.overall?.total>a.summary?.overall?.skipped);
   const raw=readExternal();
   const external=raw.ok?[...raw.attempts].filter(a=>a.unanswered===0&&a.correct+a.incorrect>0).sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id))[0]:null;
   const queue=new Map(),priority={wrong:0,skipped:1,uncertain:2};
   for(const [results,source] of [[native?.gaps||[],"notebook"],[external?.gaps||[],"import"]])for(const g of results){
    if(!byId.has(g.id)||!Object.hasOwn(priority,g.reason))continue;
    const old=queue.get(g.id);
    if(old){old.sources.add(source);if(priority[g.reason]<priority[old.reason])old.reason=g.reason}
    else queue.set(g.id,{id:g.id,reason:g.reason,sources:new Set([source])});
   }
   const entries=[...queue.values()].sort((a,b)=>priority[a.reason]-priority[b.reason]||weights[byId.get(b.id)[1]-1]-weights[byId.get(a.id)[1]-1]||a.id.localeCompare(b.id,undefined,{numeric:true}));
   if(!entries.length){card.append(msg(t("No eligible mapped gaps yet. Blank or partial imports and fully skipped timed attempts do not create a drill queue. Complete an attempt or use the independent objective checks in the notebook.","သင့်တော်သည့် ပြန်လေ့လာစရာ မရှိသေးပါ။ မဖြေထားသော သို့မဟုတ် တစ်စိတ်တစ်ပိုင်း Import နှင့် အကုန်ချန်ထားသော Timed Attempt များမှ Queue မဖန်တီးပါ။ Attempt ပြီးအောင်ဖြေပါ သို့မဟုတ် Notebook မှ သီးခြား Objective လေ့ကျင့်မှုကို သုံးပါ။")));return card}
   if(typeof renderDrill!=="function"){card.append(msg(t("Objective checks are unavailable.","Objective လေ့ကျင့်ချက်များ မရနိုင်ပါ။")));return card}
   const signature=JSON.stringify([native?.form,native?.finishedAt,external?.id,external?.date,entries.map(e=>[e.id,e.reason,[...e.sources]])]),progressKey="itil5-notebook-targeted-drill-v1";
   let progress={};try{const record=JSON.parse(localStorage.getItem(progressKey)||"null");if(record?.signature===signature&&record.progress&&typeof record.progress==="object")for(const e of entries)if(["correct","review"].includes(record.progress[e.id]))progress[e.id]=record.progress[e.id]}catch{}
   let position=entries.findIndex(e=>progress[e.id]!=="correct");if(position<0)position=0;
   const status=el("p","targeted-status");status.setAttribute("role","status");
   const nav=el("div","targeted-nav"),body=el("div","targeted-body");
   const prev=button(t("Previous","အရင်"),()=>{position--;renderItem()},"readiness-action");
   const next=button(t("Next","နောက်တစ်ခု"),()=>{position++;renderItem()},"readiness-action");
   nav.append(prev,next);card.append(status,body,nav);
   function update(){status.textContent=(Object.keys(progress).length)+"/"+entries.length+" "+t("checked in this review queue","ဤ Queue တွင် ဖြေပြီး")+" · "+entries.filter(e=>progress[e.id]==="correct").length+" "+t("last check correct","နောက်ဆုံးစစ်ဆေးမှု မှန်")+" · "+(position+1)+"/"+entries.length}
   function renderItem(){
    const entry=entries[position],r=byId.get(entry.id);
    prev.disabled=position===0;next.disabled=position===entries.length-1;
    body.replaceChildren(el("h4","",entry.id+" · "+r[mm?4:3]),msg(reason(entry.reason)+" · "+[...entry.sources].map(s=>s==="notebook"?t("Notebook attempt","Notebook ဖြေဆိုမှု"):t("Imported summary","Import ရလဒ်")).join(" + ")));
    body.dataset.objective=entry.id;body.dataset.reason=entry.reason;
    const item=renderDrill(entry.id,correct=>{progress[entry.id]=correct?"correct":"review";try{localStorage.setItem(progressKey,JSON.stringify({signature,progress}))}catch{}update()});
    if(item)body.append(item,button(t("Read objective","သင်ရိုးအချက် ဖတ်ရန်"),()=>openObjective(entry.id),"readiness-link"));
    else body.append(msg(t("Objective check unavailable. Open the lesson instead.","Objective လေ့ကျင့်ချက် မရနိုင်ပါ။ သင်ခန်းစာကို ဖွင့်ပါ။")),button(t("Read objective","သင်ရိုးအချက် ဖတ်ရန်"),()=>openObjective(entry.id),"readiness-link"));
    update();
   }
   renderItem();return card;
  }
  function render(){
   root.replaceChildren(put(el("section","readiness-intro"),el("h3","",t("Exam evidence, not a prediction","စာမေးပွဲအထောက်အထားသာ၊ ခန့်မှန်းချက် မဟုတ်ပါ")),msg(t("Official pass reference: 26/40. Personal stretch target: 40/40, no uncertainty flags, on genuinely fresh practice. Neither this dashboard nor an imported score guarantees certification.","တရားဝင် အောင်မှတ် ၂၆/၄၀။ ကိုယ်ပိုင်ရည်မှန်းချက် ၄၀/၄၀၊ မသေချာသည့် Flag မရှိဘဲ အမှန်တကယ် မတွေ့ဖူးသော စမ်းဖြေမှုများတွင် ရရှိရန်ဖြစ်သည်။ Dashboard သို့မဟုတ် Import အမှတ်က အောင်မြင်မှုကို အာမမခံပါ။"))),...(typeof studyGuide==="function"?[studyGuide()]:[]),nativeCard(),targetedCard(),externalCard());
  }
  render();return root;
 }
 window.NOTEBOOK_READINESS={build,normalizeSummary};
})();
