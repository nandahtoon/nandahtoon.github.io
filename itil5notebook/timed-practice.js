"use strict";
// The browser stores independent practice attempts, not credentials or official exam records.
(()=>{
 const forms=window.NOTEBOOK_TIMED_FORMS,plan=window.NOTEBOOK_CONTENT?.plan||[],byId=new Map(plan.map(r=>[r[0],r]));
 const weights=[12,4,4,16,2,1,1],areas=["Core terms and relationships","Four dimensions","Product/service lifecycle","Value system and principles","Value stream management","AI and governance","Complementary frameworks"];
 const validForm=(label,rows)=>Array.isArray(rows)&&rows.length===40&&new Set(rows.map(q=>q?.id)).size===40&&new Set(rows.map(q=>q?.objective)).size===40&&new Set(rows.map(q=>q?.stem)).size===40&&rows.every(q=>q&&typeof q.id==="string"&&q.id.startsWith(label+"-")&&byId.has(q.objective)&&q.bl===byId.get(q.objective)[2]&&typeof q.stem==="string"&&q.stem.trim()&&Array.isArray(q.options)&&q.options.length===4&&new Set(q.options).size===4&&q.options.every(x=>typeof x==="string"&&x.trim())&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<4&&Array.isArray(q.rationales)&&q.rationales.length===4&&q.rationales.every(a=>Array.isArray(a)&&a.length===2&&a.every(x=>typeof x==="string"&&x.trim())))&&weights.every((w,i)=>rows.filter(q=>byId.get(q.objective)[1]===i+1).length===w)&&rows.filter(q=>q.bl===1).length===16&&rows.filter(q=>q.bl===2).length===24;
 const formLabels=["A","B","C","D"];
 const ready=!!forms&&formLabels.every(label=>validForm(label,forms[label]))&&forms.D.every(q=>["standard","missing-word","list","negative"].includes(q.style))&&new Set(forms.D.map(q=>q.style)).size===4&&new Set(formLabels.flatMap(label=>forms[label]).map(q=>q.id)).size===160&&new Set(formLabels.flatMap(label=>forms[label]).map(q=>q.stem.trim().toLowerCase())).size===160;
 const key="itil5-notebook-timed-v1",duration=60*60*1000;
 const panel=document.getElementById("timed-practice");
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 const put=(n,...children)=>{n.append(...children);return n};
 const btn=(txt,fn,cls="")=>{const n=el("button",cls,txt);n.type="button";n.addEventListener("click",fn);return n};
 const hash=s=>{let h=2166136261;for(const ch of s)h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h};
 const fingerprint=ready?Object.fromEntries(formLabels.map(label=>[label,hash(JSON.stringify(forms[label]))])):{};
 // V40 used the same objective IDs, correct positions and option order, but six older wordings.
 // Reconstruct only a precisely matching past deck. Never rewrite stored fingerprints or exposure.
 const legacyPatches=window.NOTEBOOK_TIMED_LEGACY_V40||{},legacyHashes={A:2424839374,C:139736626},legacyDecks={};
 if(ready)for(const label of Object.keys(legacyHashes)){
  const deck=forms[label].map(q=>legacyPatches[q.id]||q);
  if(validForm(label,deck)&&hash(JSON.stringify(deck))===legacyHashes[label])legacyDecks[label]=deck;
 }
 const deckFor=s=>!s||!formLabels.includes(s.form)?null:s.fingerprint===fingerprint[s.form]?forms[s.form]:s.fingerprint===legacyHashes[s.form]?legacyDecks[s.form]:null;
 const priorEdition=s=>!!legacyDecks[s?.form]&&s?.fingerprint===legacyHashes[s.form];

 const permute=(values,seed,salt)=>{const items=[...values];let x=(seed^hash(salt))>>>0;for(let i=items.length-1;i>0;i--){x=(x+0x6d2b79f5)>>>0;let z=x;z=Math.imul(z^(z>>>15),z|1);z^=z+Math.imul(z^(z>>>7),z|61);const j=((z^(z>>>14))>>>0)%(i+1);[items[i],items[j]]=[items[j],items[i]]}return items};
 const questions=s=>permute(deckFor(s),s.seed,"question-order");
 const options=(s,q)=>permute([0,1,2,3],s.seed,q.id);
 const validCount=n=>Number.isInteger(n)&&n>=0;
 const historyLimit=12;
 const fresh=()=>({revision:2,counts:Object.fromEntries(formLabels.map(label=>[label,{started:0,completed:0}])),session:null,history:[]});
 const getCounts=raw=>{const counts=fresh().counts;for(const f of formLabels){const x=raw?.counts?.[f];if(validCount(x?.started)&&validCount(x?.completed)&&x.completed<=x.started)counts[f]={started:x.started,completed:x.completed}}return counts};
 const validSession=s=>{
  if(!ready||!s||!formLabels.includes(s.form)||!deckFor(s)||typeof s.token!=="string"||!Number.isInteger(s.seed)||s.seed<0||s.seed>0xffffffff||!Number.isFinite(s.startedAt)||s.deadline!==s.startedAt+duration||!Number.isInteger(s.current)||s.current<0||s.current>=40||!["active","submitted"].includes(s.status)||typeof s.previouslyExposed!=="boolean"||!Number.isInteger(s.priorCompleted)||s.priorCompleted<0)return false;
  const ids=new Set(deckFor(s).map(q=>q.id));
  if(!s.answers||!s.flags||Object.keys(s.answers).some(id=>!ids.has(id)||!Number.isInteger(s.answers[id])||s.answers[id]<0||s.answers[id]>3)||Object.keys(s.flags).some(id=>!ids.has(id)||s.flags[id]!==true))return false;
  return s.status==="active"||(Number.isFinite(s.finishedAt)&&s.finishedAt>=s.startedAt&&["manual","expired"].includes(s.reason));
 };

 // A completed attempt is an immutable snapshot of real source-ID choices and timing.
 // Scores are derived from the recorded answer evidence, never from self-ratings.
 function evidenceFor(s){
  return deckFor(s).map(q=>({id:q.id,objective:q.objective,category:byId.get(q.objective)[1],bl:q.bl,selected:s.answers[q.id]??null,correct:q.correct,flagged:!!s.flags[q.id]}));
 }
 function summarize(items){
  const get=rows=>({total:rows.length,correct:rows.filter(x=>x.selected===x.correct).length,wrong:rows.filter(x=>x.selected!==null&&x.selected!==x.correct).length,skipped:rows.filter(x=>x.selected===null).length,flagged:rows.filter(x=>x.flagged).length,correctFlagged:rows.filter(x=>x.flagged&&x.selected===x.correct).length});
  return {overall:get(items),categories:weights.map((_,i)=>get(items.filter(x=>x.category===i+1))),bloom:[1,2].map(bl=>get(items.filter(x=>x.bl===bl)))};
 }
 function archive(s){
  if(!validSession(s)||s.status!=="submitted"||record.history.some(r=>r.session.token===s.token))return false;
  const evidence=evidenceFor(s),entry={session:JSON.parse(JSON.stringify(s)),evidence,summary:summarize(evidence)};
  record.history=[entry,...record.history].slice(0,historyLimit);return true;
 }
 function validHistory(r){
  const s=r?.session,e=r?.evidence;
  // Older source fingerprints keep their recorded evidence but cannot show current answer explanations.
  if(!s||s.status!=="submitted"||!formLabels.includes(s.form)||typeof s.token!=="string"||!Number.isInteger(s.seed)||s.seed<0||s.seed>0xffffffff||!Number.isFinite(s.startedAt)||s.deadline!==s.startedAt+duration||!Number.isFinite(s.finishedAt)||s.finishedAt<s.startedAt||s.finishedAt>s.deadline||!["manual","expired"].includes(s.reason)||typeof s.previouslyExposed!=="boolean"||!validCount(s.priorCompleted)||!s.answers||!s.flags||!Array.isArray(e)||e.length!==40||new Set(e.map(x=>x?.id)).size!==40||new Set(e.map(x=>x?.objective)).size!==40)return false;
  const ids=new Set(e.map(x=>x.id));
  if(Object.keys(s.answers).some(id=>!ids.has(id))||Object.keys(s.flags).some(id=>!ids.has(id)||s.flags[id]!==true))return false;
  return e.every(x=>x&&typeof x.id==="string"&&x.id.startsWith(s.form+"-")&&typeof x.objective==="string"&&Number.isInteger(x.category)&&x.category>=1&&x.category<=7&&[1,2].includes(x.bl)&&Number.isInteger(x.correct)&&x.correct>=0&&x.correct<4&&(x.selected===null||Number.isInteger(x.selected)&&x.selected>=0&&x.selected<4)&&typeof x.flagged==="boolean"&&x.selected===(s.answers[x.id]??null)&&x.flagged===!!s.flags[x.id])&&weights.every((w,i)=>e.filter(x=>x.category===i+1).length===w)&&e.filter(x=>x.bl===1).length===16&&JSON.stringify(r.summary)===JSON.stringify(summarize(e));
 }
 function getHistory(raw){const output=[],tokens=new Set();for(const r of Array.isArray(raw?.history)?raw.history:[]){if(output.length>=historyLimit)break;if(validHistory(r)&&!tokens.has(r.session.token)){tokens.add(r.session.token);output.push(r)}}return output}

 let record=fresh(),storageOK=true,reviewLang="en",reviewMode="focus",confirmation="",view="auto",error="",selectedHistory=null,reviewObjective=null,reviewLearning=null;
 function read(){try{const raw=JSON.parse(localStorage.getItem(key)||"null");record={revision:2,counts:getCounts(raw),session:validSession(raw?.session)?raw.session:null,history:getHistory(raw)};storageOK=true;if(record.session?.status==="submitted"&&archive(record.session))persist();return true}catch{storageOK=false;error="Local storage is unavailable. Timed attempts require a browser that can persist the deadline and responses.";return false}}
 function persist(){try{localStorage.setItem(key,JSON.stringify(record));storageOK=true;return true}catch{storageOK=false;error="Local storage is unavailable. This attempt cannot be reliably saved or resumed. No official result is recorded.";return false}}
 // Never overwrite newer state: refresh stored session before each action and check its unique token.
 function current(token){if(!read()||!record.session||record.session.token!==token)return null;return record.session}
 function finish(s,reason){if(s.status!=="active")return;s.status="submitted";s.finishedAt=reason==="expired"?s.deadline:Math.max(s.startedAt,Math.min(Date.now(),s.deadline));s.reason=reason;record.counts[s.form].completed++;archive(s);persist();confirmation="";view="auto"}
 function expire(){const s=record.session;if(s?.status==="active"&&Date.now()>=s.deadline){finish(s,"expired");return true}return false}
 function mutate(token,fn,move=false){const s=current(token);if(!s){confirmation="";view="auto";render();return}if(!expire()&&s.status==="active"){fn(s);persist()}render(move)}
 function start(form){if(!ready||!formLabels.includes(form)||!read()||record.session?.status==="active")return;const now=Date.now(),seed=crypto.getRandomValues(new Uint32Array(1))[0],token=now.toString(36)+"-"+seed.toString(36),prior=record.counts[form];const s={form,seed,token,fingerprint:fingerprint[form],startedAt:now,deadline:now+duration,current:0,answers:{},flags:{},status:"active",previouslyExposed:prior.started>0,priorCompleted:prior.completed};record.counts[form].started++;record.session=s;if(!persist()){record.session=null;render();return}view="auto";confirmation="";render(true)}
 function submit(token){const s=current(token);if(!s||s.status!=="active"){render();return}finish(s,Date.now()>=s.deadline?"expired":"manual");render(true)}
 function discard(token){const s=current(token);if(!s||s.status!=="active"){render();return}if(expire()){render();return}record.session=null;persist();confirmation="";view="auto";render(true)}
 function statusText(s){const n=Math.max(0,Math.ceil((s.deadline-Date.now())/1000));return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")}
 function header(title){const h=el("h2","",title);h.id="timed-title";h.tabIndex=-1;return put(el("header","timed-head"),h,btn("Close",()=>panel.close(),"timed-close"))}
 function message(text){return el("p","timed-note",text)}
 function menu(){
  const content=put(el("section","timed-menu"),el("h3","","Four original practice forms"),message("40 English questions · 60 minutes · closed-book practice. Official pass threshold: 26/40. Personal stretch goal: 40/40 with no flagged uncertainty. These are independently authored forms, not official exam papers or a guarantee."));
  content.append(btn("Completed practice history ("+record.history.length+")",()=>{view="history";selectedHistory=null;render(true)},"timed-history-access"));
  if(!record.history.length)content.append(studySession());
  content.append(message("Leave all notes closed. The timer continues when you leave, reload or close this app. It uses this device's wall clock and is not a proctored exam. Exposure is tracked only in this browser."));
  if(record.session?.status==="submitted"){content.append(btn("Open last result",()=>{view="auto";render(true)},"timed-last-result"))}
  for(const form of formLabels){const counts=record.counts[form],card=put(el("section","timed-form"),el("h3","","Form "+form),message(counts.started?"Previously opened here: "+counts.started+" start(s), "+counts.completed+" completed. A repeat score is not fresh readiness evidence.":"Not previously started in this browser. This does not prove that questions are unseen."),btn("Start Form "+form,()=>start(form),"timed-form-start"));card.dataset.form=form;if(!storageOK)card.querySelector("button").disabled=true;content.append(card)}
  return content;
 }
 function confirmationBox(s,kind){
  const box=put(el("section","timed-confirm"),el("h3","",kind==="submit"?"Submit this attempt?":"Discard this attempt?"));
  box.setAttribute("role","alertdialog");box.setAttribute("aria-label",kind==="submit"?"Confirm submission":"Confirm discard");
  box.append(message(kind==="submit"?40-Object.keys(s.answers).length+" unanswered; "+Object.keys(s.flags).length+" flagged. The result will be final.":"This removes the unfinished attempt from this browser. Its exposure count is kept; no score will be recorded."));
  box.append(put(el("div","timed-actions"),btn("Cancel",()=>{confirmation="";render(true)},"timed-cancel"),btn(kind==="submit"?"Submit now":"Discard attempt",()=>kind==="submit"?submit(s.token):discard(s.token),"timed-confirm-action")));
  return box;
 }
 function active(s){
  const deck=questions(s),q=deck[s.current],order=options(s,q),section=el("div","timed-active");
  const timer=el("span","timed-clock",statusText(s));timer.setAttribute("aria-label","Time remaining");timer.setAttribute("role","timer");
  const status=put(el("div","timed-status"),el("strong","","Form "+s.form),el("span","",Object.keys(s.answers).length+"/40 answered"),timer);section.append(status);
  const flow=el("div","timed-scroll");
  if(priorEdition(s))flow.append(message("Continuing your previous version of this form. Your choices and remaining time are unchanged."));
  const question=put(el("section","timed-question"),el("h3","","Question "+(s.current+1)+" of 40"),el("p","timed-stem",q.stem));question.dataset.questionId=q.id;if(q.style)question.dataset.questionStyle=q.style;question.querySelector("h3").tabIndex=-1;
  const group=el("div","timed-options");group.setAttribute("role","group");group.setAttribute("aria-label","Choose one answer");
  for(const [i,j] of order.entries()){const choice=btn(String.fromCharCode(65+i)+". "+q.options[j],()=>mutate(s.token,x=>{x.answers[q.id]=j}),"timed-choice");choice.dataset.choiceId=q.id+":"+j;choice.dataset.choice=String(j);choice.setAttribute("aria-pressed",String(s.answers[q.id]===j));group.append(choice)}
  question.append(group);
  const flag=btn(s.flags[q.id]?"Flagged · remove flag":"Flag as uncertain",()=>mutate(s.token,x=>{if(x.flags[q.id])delete x.flags[q.id];else x.flags[q.id]=true}),"timed-flag");flag.setAttribute("aria-pressed",String(!!s.flags[q.id]));
  const clear=btn("Clear answer",()=>mutate(s.token,x=>delete x.answers[q.id]),"timed-clear");clear.disabled=s.answers[q.id]===undefined;
  question.append(put(el("div","timed-actions"),flag,clear));
  const nav=el("nav","timed-grid");nav.setAttribute("aria-label","Question navigation");
  deck.forEach((item,i)=>{const done=s.answers[item.id]!==undefined,marked=!!s.flags[item.id],b=btn(String(i+1),()=>mutate(s.token,x=>{x.current=i},true),"timed-jump");b.dataset.index=String(i);b.dataset.answered=String(done);b.dataset.flagged=String(marked);b.setAttribute("aria-label","Question "+(i+1)+(done?", answered":", unanswered")+(marked?", flagged":""));if(i===s.current)b.setAttribute("aria-current","step");nav.append(b)});
  flow.append(question,put(el("details","timed-nav"),el("summary","","Question navigator"),message("Filled = answered; dashed = flagged uncertain. Use any number to jump."),nav));
  section.append(flow);
  const previous=btn("Previous",()=>mutate(s.token,x=>{x.current--},true),"timed-previous");previous.disabled=s.current===0;
  const next=btn(s.answers[q.id]===undefined?"Skip / next":"Next",()=>mutate(s.token,x=>{x.current++},true),"timed-next");next.disabled=s.current===39;
  section.append(put(el("footer","timed-footer"),previous,next,btn("Submit",()=>{confirmation="submit";render(true)},"timed-submit"),btn("Discard",()=>{confirmation="discard";render(true)},"timed-discard")));
  if(confirmation){for(const el of section.children)el.inert=true;section.append(confirmationBox(s,confirmation))}
  return section;
 }
 function result(s,archived=null){
  const deck=questions(s),n=deck.filter(q=>s.answers[q.id]===q.correct).length,flags=Object.keys(s.flags).length,unanswered=40-Object.keys(s.answers).length;const evidence=archived?.evidence||evidenceFor(s),summary=archived?.summary||summarize(evidence);
  const flow=put(el("section","timed-results"),el("h3","timed-score",n+"/40"),el("p","timed-threshold",n>=26?"Meets 26/40 practice pass threshold":"Below 26/40 practice pass threshold"),message("Official pass threshold: 26/40 (65%). Personal stretch target: 40/40 with no uncertainty flags. "+(n===40&&flags===0?"Target reached in this attempt; not evidence of guaranteed readiness.":"Target not reached in this attempt.")),message((s.priorCompleted===0?"First completed attempt for this form in this browser.":"Repeat completed attempt for this form.")+" "+(s.previouslyExposed?"This form was previously opened here; do not treat this score as unseen.":"No earlier opening recorded here; unseen status is not verified.")+" No official certification outcome or score prediction."),message((s.reason==="expired"?"Time elapsed · automatically submitted.":"Submitted by learner.")+" Unanswered: "+unanswered+" · flagged: "+flags+"."));
  if(priorEdition(s))flow.append(put(el("p","timed-note timed-prior-edition","Earlier question wording (V40 or before). Original answers and score are preserved. This is not current-version readiness evidence; a new attempt is still previously exposed.")));
  const breakdown=el("div","timed-breakdown");breakdown.setAttribute("aria-label","Category score breakdown");
  areas.forEach((name,i)=>{const qs=deck.filter(q=>byId.get(q.objective)[1]===i+1),score=qs.filter(q=>s.answers[q.id]===q.correct).length;breakdown.append(put(el("div","timed-area"),el("span","",(i+1)+" · "+name),el("strong","",score+"/"+weights[i])))});flow.append(breakdown,masteryDetail(evidence,summary,s));
  const controls=el("div","timed-review-controls");
  const filter=el("select","timed-review-filter");filter.setAttribute("aria-label","Review questions");for(const [value,label] of [["focus","Missed, skipped or flagged"],["all","All questions"]]){const option=el("option","",label);option.value=value;filter.append(option)}filter.value=reviewMode;filter.addEventListener("change",()=>{reviewMode=filter.value;render()});
  const lang=el("div","timed-review-language");lang.setAttribute("role","group");lang.setAttribute("aria-label","Rationale language");
  for(const [id,label] of [["en","ENG"],["mm","MY"]]){const b=btn(label,()=>{reviewLang=id;render()},"timed-review-lang");b.setAttribute("aria-pressed",String(reviewLang===id));lang.append(b)}
  controls.append(filter,lang);flow.append(el("h3","","Review your answers"),controls,message("Questions and choices are always English. Switch explanations after submission."));
  let count=0;
  deck.forEach((q,i)=>{if(reviewMode==="focus"&&s.answers[q.id]===q.correct&&!s.flags[q.id])return;count++;
   const item=put(el("details","timed-review-item"),el("summary","","Question "+(i+1)+" · "+q.objective+" · "+(s.answers[q.id]===undefined?"Skipped":s.answers[q.id]===q.correct?"Correct":"Incorrect")+(s.flags[q.id]?" · Flagged":"")),el("p","timed-stem",q.stem));item.dataset.questionId=q.id;if(q.style)item.dataset.questionStyle=q.style;
   const order=options(s,q);
   order.forEach((src,j)=>{const choice=el("section","timed-review-option");choice.dataset.choice=String(src);const label=String.fromCharCode(65+j)+". "+q.options[src]+(src===q.correct?" · Correct answer":"")+(src===s.answers[q.id]?" · Your choice":"");const explanation=el("p","timed-rationale",q.rationales[src][reviewLang==="mm"?1:0]);explanation.lang=reviewLang==="mm"?"my":"en";choice.append(el("strong","",label),explanation);item.append(choice)});
   if(reviewLearning){
    const mm=reviewLang==="mm",repair=put(el("details","timed-learning"),el("summary","",mm?"ဤအယူအဆကို ပြန်လေ့ကျင့်ရန်":"Practice this concept"));
    repair.dataset.objective=q.objective;repair.lang=mm?"my":"en";
    // The independent check is constructed only after the learner opens it, after submission.
    repair.addEventListener("toggle",()=>{if(repair.open&&!repair.querySelector(".timed-learning-body")){const body=reviewLearning(q.objective,reviewLang);if(body)repair.append(body);else repair.append(message(mm?"လေ့ကျင့်စစ်ဆေးချက် မရနိုင်ပါ။":"Learning check unavailable."))}});
    item.append(repair);
   }
   flow.append(item);
  });if(!count)flow.append(message("No missed, skipped or flagged items. Select All questions to review reasoning."));
  flow.append(put(el("div","timed-actions"),btn("Completed practice history",()=>{view="history";render(true)},"timed-history-access"),btn("Choose another attempt",()=>{view="menu";selectedHistory=null;render(true)},"timed-another")));return flow;
 }

 function priority(items){
  const rank=items.map((x,i)=>({i,x,loss:x.wrong+x.skipped+x.correctFlagged})).sort((a,b)=>b.loss-a.loss||weights[b.i]-weights[a.i]||a.i-b.i);
  return rank.filter(r=>r.loss>0);
 }
 function categoryEvidence(summary){
  const rows=el("div","timed-evidence-areas");
  const order=priority(summary.categories).map(r=>r.i);for(let i=0;i<7;i++)if(!order.includes(i))order.push(i);
  for(const i of order){const x=summary.categories[i],rank=x.wrong+x.skipped+x.correctFlagged;const row=put(el("div","timed-evidence-area"),el("strong","",(i+1)+" · "+areas[i]),el("span","",x.correct+"/"+x.total+" correct · "+x.wrong+" wrong · "+x.skipped+" skipped · "+x.flagged+" flagged"+(rank?" · Review":"")));row.dataset.category=String(i+1);rows.append(row)}
  return rows;
 }

 // Read-only study recommendations. They neither rate objectives nor modify the attempt/history.
 function studySession(evidence=null,summary=null,s=null){
  const mm=reviewLang==="mm",t=(en,my)=>mm?my:en;
  const panel=put(el("details","timed-study-session"),el("summary","",t("Next study session","နောက်တစ်ကြိမ် လေ့လာရန်")));
  const rank=summary?priority(summary.categories):[],order=new Map(rank.map((r,i)=>[r.i+1,i]));
  const gaps=evidence?evidence.filter(r=>(r.selected!==r.correct||r.flagged)&&byId.has(r.objective)).sort((a,b)=>(order.get(a.category)??99)-(order.get(b.category)??99)||(a.selected===a.correct)-(b.selected===b.correct)||a.objective.localeCompare(b.objective)):[];
  const selected=[];const distinct=new Set();
  for(const r of gaps){if(!distinct.has(r.objective)){distinct.add(r.objective);selected.push(r)}if(selected.length===5)break}
  const hasEvidence=selected.length>0;
  panel.dataset.planBasis=hasEvidence?"completed-attempt":"general";
  if(hasEvidence){
   panel.append(message(t("Based only on the selected completed attempt. Up to five missed, skipped, or flagged objectives; fewer are shown when fewer exist. Prioritize area gap count, with category weight breaking ties. This is study guidance, not a prediction.","ရွေးချယ်ထားသော ပြီးစီးခဲ့သည့် Attempt မှ အထောက်အထားသာ အသုံးပြုသည်။ မှား၊ ချန် သို့မဟုတ် Flag ထားသော Objective ငါးခုအထိသာ ပြပြီး နည်းလျှင် ရှိသလောက် ပြသည်။ အပိုင်းအလိုက် ကွာဟချက်များကို ဦးစားပေးပြီး တူညီပါက စာမေးပွဲအလေးချိန် ကြည့်သည်။ လေ့လာရန် လမ်းညွှန်မှုသာ ဖြစ်ပြီး အမှတ်ခန့်မှန်းချက် မဟုတ်ပါ။")));
   if(s?.previouslyExposed)panel.append(message(t("This form was previously opened in this browser; treat these results as repeat/exposed practice, not unseen readiness evidence.","ဤ Form ကို Browser တွင် ယခင် ဖွင့်ထားဖူးသည်။ ရလဒ်ကို မတွေ့ဖူးသေးသော Readiness သက်သေအဖြစ် မယူဘဲ ထပ်လေ့ကျင့်မှုအဖြစ်သာ ယူပါ။")));
  }else{
   panel.append(message(evidence?t("No missed, skipped or flagged objectives in this attempt. The suggestions below are general study choices, not detected weaknesses.","ဤ Attempt တွင် မှား၊ ချန်၊ Flag ထားသော Objective မရှိပါ။ အောက်ပါအချက်များသည် ရှာတွေ့ထားသည့် အားနည်းချက်မဟုတ်ဘဲ ယေဘုယျ လေ့လာရေး အကြံပြုချက် ဖြစ်သည်။"):t("No completed timed-attempt evidence is available. Start with concepts, not practice scores. Category 4 and 1 carry 16 and 12 of 40 marks respectively; study all seven areas.","ပြီးစီးထားသော Timed Attempt အထောက်အထား မရှိသေးပါ။ Practice အမှတ်ဖြင့် မစဘဲ အယူအဆဖြင့် စပါ။ Category 4 နှင့် 1 က အမှတ် ၄၀ ထဲ ၁၆ နှင့် ၁၂ အသီးသီး ပါဝင်သည်။ အပိုင်း ခုနစ်ခုလုံး လေ့လာပါ။")));
   for(const id of ["4.1.1","4.2.2","4.4.11","1.3.3","1.4.11"]){const r=byId.get(id);if(r)selected.push({objective:id,category:r[1],bl:r[2]})}
  }
  const list=el("ol","timed-study-items");
  for(const r of selected){
   const row=byId.get(r.objective);if(!row)continue;
   let reason=t("Suggested core concept","အကြံပြု အဓိကအယူအဆ");
   if(hasEvidence){reason=r.selected===null?t("Skipped","ချန်ထား"):r.selected!==r.correct?t("Incorrect","မှား"):t("Correct but uncertain","မှန်သော်လည်း မသေချာ");if(r.flagged&&r.selected!==r.correct)reason+=" · "+t("Flagged","Flag ထားသည်")}
   const item=put(el("li","timed-study-item"),el("small","timed-study-reason",reason+" · Category "+r.category+" ("+weights[r.category-1]+"/40) · BL"+r.bl));
   item.dataset.objective=r.objective;item.dataset.planEvidence=hasEvidence?(r.selected===null?"skipped":r.selected!==r.correct?"wrong":"correct-flagged"):"suggestion";
   const title=r.objective+" · "+row[mm?4:3];if(reviewObjective){const b=btn(title,()=>{panel.closest("dialog").close();reviewObjective(r.objective)},"timed-study-link");b.dataset.objective=r.objective;item.append(b)}else item.append(el("p","",title));
   item.append(el("p","timed-study-method",r.bl===1?t("Recall the term and distinguish it from a close alternative without notes.","မှတ်စုမကြည့်ဘဲ ဝေါဟာရပြန်ဆိုပြီး နီးစပ်သည့် အခြားအယူအဆနှင့် ကွာခြားချက် ရှင်းပါ။"):t("Explain the concept in a new scenario and why alternatives are weaker.","အခြေအနေ နမူနာအသစ်တွင် အယူအဆကို ရှင်းပြီး အခြားရွေးချယ်စရာများ မကိုက်သည့် အကြောင်း ရှင်းပါ။")));
   list.append(item);
  }
  panel.append(list,message(t("One short session: read the linked note, close it and retrieve the idea, try its independent check, explain why the alternatives are wrong, then revisit after a break or on a later day. Revisit the other syllabus areas too.","လေ့လာချိန်တိုတစ်ကြိမ်တွင် ချိတ်ထားသော မှတ်စုဖတ်၊ ပိတ်ပြီး အယူအဆကို ပြန်မှတ်၊ ကိုယ်ပိုင် Check ဖြေ၊ အခြားအဖြေများ ဘာကြောင့် မှားသည်ကို ရှင်းပြီး နားပြီးနောက် သို့မဟုတ် နောက်ရက်တွင် ပြန်လေ့လာပါ။ အခြားသင်ရိုးအပိုင်းများကိုလည်း ပြန်လေ့လာပါ။")));
  const unused=formLabels.filter(form=>record.counts[form].started===0);
  panel.append(message(unused.length?t("After study, consider Form "+unused.join(" or ")+" (not started in this browser). Unseen status is not verified. Practice closed-book; flag uncertainty.","လေ့လာပြီးနောက် ဤ Browser တွင် မစဖူးသေးသော Form "+unused.join(" သို့မဟုတ် ")+" ကို စဉ်းစားပါ။ မတွေ့ဖူးသေးကြောင်း အတည်မပြုနိုင်ပါ။ မှတ်စုမကြည့်ဘဲ ဖြေပြီး မသေချာလျှင် Flag ထားပါ။"):t("All four forms have been opened here. Seek genuinely new practice where available; repeat forms are for learning, not fresh readiness evidence.","Form လေးခုလုံး ဤ Browser တွင် ဖွင့်ဖူးသည်။ ရနိုင်ပါက တကယ်အသစ်ဖြစ်သော Practice မေးခွန်း ရှာပါ။ ထပ်ဖြေခြင်းသည် သင်ယူမှုအတွက်သာ ဖြစ်ပြီး Readiness သက်သေအသစ် မဟုတ်ပါ။")));
  return panel;
 }

 function masteryDetail(evidence,summary,s){
  const x=summary.overall,elapsed=Math.max(0,Math.round((s.finishedAt-s.startedAt)/1000)),durationText=Math.floor(elapsed/60)+"m "+elapsed%60+"s";
  const box=put(el("section","timed-mastery"),el("h3","","Readiness evidence"),message("This completed attempt only. Local answer evidence is not certification readiness. Flags indicate uncertainty (including guessed answers if you marked them); unflagged guesses cannot be detected."));
  box.append(put(el("div","timed-mastery-counts"),...[
   ["Wrong",x.wrong],["Skipped",x.skipped],["Flagged",x.flagged],["Correct but flagged",x.correctFlagged],["Elapsed",durationText]
  ].map(([label,val])=>put(el("div","timed-mastery-count"),el("strong","",String(val)),el("span","",label)))));
  const bl=el("div","timed-bloom");summary.bloom.forEach((m,i)=>bl.append(put(el("div","timed-bloom-row"),el("strong","","BL"+(i+1)+" · "+m.correct+"/"+m.total),el("span","",m.wrong+" wrong · "+m.skipped+" skipped · "+m.flagged+" flagged"))));box.append(bl);
  const ranking=priority(summary.categories),focus=ranking.length?ranking[0].i+1:null;
  const next=evidence.filter(r=>r.category===focus&&(r.selected!==r.correct||r.flagged)).sort((a,b)=>(a.selected===a.correct)-(b.selected===b.correct)||a.objective.localeCompare(b.objective))[0];
  if(next&&reviewObjective&&byId.has(next.objective)){
   const title=byId.get(next.objective)[3];const action=btn("Review next · "+next.objective+" · "+title,()=>{panel.close();reviewObjective(next.objective)},"timed-review-next");action.dataset.objective=next.objective;box.append(message("Prioritize "+areas[focus-1]+" by missed/skipped or correct-but-flagged count (category weight breaks ties)."),action);
  }else box.append(message("No review-priority gaps in this attempt. Continue genuinely fresh external practice if available; no readiness guarantee."));
  box.append(put(el("details","timed-area-evidence"),el("summary","","Seven-area review priorities"),categoryEvidence(summary)),studySession(evidence,summary,s));
  return box;
 }
 function historyView(){
  const flow=put(el("section","timed-results timed-history"),el("h3","","Completed practice history"),message("Local only: up to "+historyLimit+" most recent completed attempts and form start/completion counts are saved on this device. No data is sent. Discarded unfinished attempts have no score. First completed is not proof of unseen questions; repeat scores are not fresh exam-readiness evidence."));
  const latest=el("div","timed-form-scorecards");
  for(const form of formLabels){
   const entry=record.history.find(r=>r.session.form===form),counts=record.counts[form];
   const card=put(el("section","timed-form-scorecard"),el("h3","","Form "+form),message(counts.started+" starts · "+counts.completed+" completed"));
   if(entry){const x=entry.summary.overall;card.append(el("strong","timed-history-score",x.correct+"/40"),message((entry.session.priorCompleted?"Most recent: repeat completion":"Most recent: first completion")+(entry.session.previouslyExposed?" · previously opened":" · unseen status unknown")+" · "+x.flagged+" flagged"))}
   else card.append(message("No retained completed result."));
   latest.append(card);
  }
  flow.append(latest,message("Official pass threshold: 26/40. Personal goal: 40/40 with no uncertain flags. No combined readiness score is inferred from these forms."));
  if(!record.history.length)flow.append(message("No completed timed attempts yet."));
  for(const r of record.history){
   const s=r.session,x=r.summary.overall,date=new Date(s.finishedAt).toLocaleString(),entry=put(el("section","timed-history-entry"),el("h3","","Form "+s.form+" · "+x.correct+"/40"),message(date+" · "+(s.priorCompleted?"Repeat completion":"First completion")+" · "+(s.previouslyExposed?"Previously opened":"Unseen status unknown")),message(x.wrong+" wrong · "+x.skipped+" skipped · "+x.flagged+" flagged · "+(s.reason==="expired"?"Time expired":"Submitted")));
   if(priorEdition(s))entry.append(message("Earlier question wording · score unchanged"));
   entry.dataset.attempt=s.token;
   entry.append(btn("Review result",()=>{selectedHistory=s.token;view="archived";reviewMode="focus";render(true)},"timed-history-review"));flow.append(entry);
  }
  flow.append(btn("Choose a form",()=>{view="menu";selectedHistory=null;render(true)},"timed-history-back"));return flow;
 }
 function archivedSummary(r){const s=r.session,x=r.summary.overall;return put(el("section","timed-results"),el("h3","timed-score",x.correct+"/40"),message("The source questions for this historical attempt have changed. Showing captured answer evidence and breakdown, not current rationales."),masteryDetail(r.evidence,r.summary,s),btn("Back to history",()=>{view="history";render(true)},"timed-history-back"))}

 function render(focus=false){
  if(!panel.open)return;const savedFocus=document.activeElement,oldScroll=panel.querySelector(".timed-scroll,.timed-results")?.scrollTop||0,openReviews=[...panel.querySelectorAll(".timed-review-item[open]")].map(d=>d.dataset.questionId),navigatorOpen=!!panel.querySelector(".timed-nav[open]"),studyOpen=!!panel.querySelector(".timed-study-session[open]");
  panel.replaceChildren(header("Timed practice"));
  if(error)panel.append(put(el("p","timed-error",error)));
  const s=record.session,archived=record.history.find(r=>r.session.token===selectedHistory);const body=!ready?message("Timed forms are not available yet."):s?.status==="active"?active(s):view==="history"?historyView():view==="archived"&&archived?(validSession(archived.session)?result(archived.session,archived):archivedSummary(archived)):s?.status==="submitted"&&view!=="menu"?result(s):menu();
  panel.append(body);
  for(const d of panel.querySelectorAll(".timed-review-item"))d.open=openReviews.includes(d.dataset.questionId);
  const navigator=panel.querySelector(".timed-nav");if(navigator)navigator.open=navigatorOpen;const study=panel.querySelector(".timed-study-session");if(study)study.open=studyOpen;
  if(focus){const target=panel.querySelector(".timed-confirm-action")||panel.querySelector(".timed-question h3")||panel.querySelector("#timed-title");target?.focus({preventScroll:true})}
  else if(savedFocus?.dataset?.choiceId){[...panel.querySelectorAll(".timed-choice")].find(b=>b.dataset.choiceId===savedFocus.dataset.choiceId)?.focus({preventScroll:true})}else if(savedFocus?.classList?.length){const cls=[...savedFocus.classList].find(x=>["timed-flag","timed-clear","timed-review-filter"].includes(x));if(cls)panel.querySelector("."+cls)?.focus({preventScroll:true});else if(savedFocus.classList.contains("timed-review-lang"))[...panel.querySelectorAll(".timed-review-lang")].find(b=>b.textContent===savedFocus.textContent)?.focus({preventScroll:true})}
  if(!focus&&oldScroll){const scroller=panel.querySelector(".timed-scroll,.timed-results");if(scroller)scroller.scrollTop=oldScroll}
 }
 function tick(){
  if(!read())return;
  if(expire()){render(true);return}
  if(panel.open){const timer=panel.querySelector(".timed-clock");if(timer&&record.session?.status==="active")timer.textContent=statusText(record.session)}
 }
 function open(onReview,onLearning){if(!ready||panel.open)return;reviewObjective=typeof onReview==="function"?onReview:null;reviewLearning=typeof onLearning==="function"?onLearning:null;read();expire();view="auto";selectedHistory=null;confirmation="";reviewLang=document.documentElement.lang==="my"?"mm":"en";reviewMode="focus";panel.showModal();render(true)}
 panel.addEventListener("close",()=>{confirmation="";document.querySelector("#tools button")?.focus({preventScroll:true})});
 window.addEventListener("storage",e=>{if(e.key===key){read();expire();confirmation="";view="auto";render()}});
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)tick()});window.addEventListener("focus",tick);
 read();expire();if(ready)setInterval(tick,1000);
 // Read-only recent completed evidence for the notebook study queue. No answer keys or active attempts are exposed.
 function recentGaps(){
  if(!ready)return null;
  try{
   const raw=JSON.parse(localStorage.getItem(key)||"null"),latest=getHistory(raw).sort((a,b)=>b.session.finishedAt-a.session.finishedAt)[0];
   if(!latest)return null;
   const gaps=latest.evidence.filter(e=>byId.has(e.objective)&&byId.get(e.objective)[1]===e.category&&byId.get(e.objective)[2]===e.bl&&(e.selected!==e.correct||e.flagged)).map(e=>({id:e.objective,reason:e.selected===null?"skipped":e.selected!==e.correct?"wrong":"uncertain"}));
   return {form:latest.session.form,finishedAt:latest.session.finishedAt,previouslyExposed:latest.session.previouslyExposed,gaps};
  }catch{return null}
 }
 // Read-only validated outcomes, not answer keys. Active sessions are excluded.
 function readinessEvidence(){
  if(!ready)return [];
  try{
   const raw=JSON.parse(localStorage.getItem(key)||"null");
   return getHistory(raw).sort((a,b)=>b.session.finishedAt-a.session.finishedAt).map(r=>{
    const s=r.session,sameBlueprint=s.fingerprint===fingerprint[s.form]&&r.evidence.every(e=>byId.has(e.objective)&&byId.get(e.objective)[1]===e.category&&byId.get(e.objective)[2]===e.bl);
    return {form:s.form,finishedAt:s.finishedAt,minutes:Math.round((s.finishedAt-s.startedAt)/60000),previouslyExposed:s.previouslyExposed,priorCompleted:s.priorCompleted,priorEdition:priorEdition(s),sameBlueprint,summary:r.summary,gaps:sameBlueprint?r.evidence.filter(e=>e.selected!==e.correct||e.flagged).map(e=>({id:e.objective,reason:e.selected===null?"skipped":e.selected!==e.correct?"wrong":"uncertain"})):[]};
   });
  }catch{return []}
 }
 window.NOTEBOOK_TIMED={ready,open,recentGaps,readinessEvidence};
})();
