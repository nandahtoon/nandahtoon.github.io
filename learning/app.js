"use strict";
const rows=window.LESSONS.map(([id,group,en,mm,ex,exmm,q,qmm,options,correct])=>({id,group,en,mm,ex,exmm,q,qmm,options,correct}));
const key="svc-learning-public-v1";
const blank=()=>({language:"en",cards:{},read:[],history:[],goal:5});
let persist=true, state=blank();
function clean(raw){
  const s=blank();if(!raw||typeof raw!=="object")return s;
  s.language=raw.language==="mm"?"mm":"en";
  s.read=Array.isArray(raw.read)?[...new Set(raw.read.filter(id=>rows.some(r=>r.id===id)))]:[];
  for(const r of rows){const c=raw.cards?.[r.id];if(c&&Number.isInteger(c.level)&&c.level>=0&&c.level<=4&&Number.isFinite(c.due))s.cards[r.id]={level:c.level,due:c.due,lastCorrectDay:typeof c.lastCorrectDay==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(c.lastCorrectDay)?c.lastCorrectDay:""};}
  s.history=Array.isArray(raw.history)?raw.history.filter(h=>h&&Number.isInteger(h.score)&&Number.isInteger(h.total)&&h.total>0&&h.total<=rows.length&&h.score>=0&&h.score<=h.total&&Number.isFinite(h.time)).slice(-50):[];
  s.goal=[3,5,10].includes(raw.goal)?raw.goal:5;return s;
}
try{state=clean(JSON.parse(localStorage.getItem(key)||"null"))}catch{persist=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{persist=false}}
const t=(a,b)=>state.language==="mm"?b:a;
const order=["home","learn","review","quiz","progress"];
const labels=[["Today","ယနေ့"],["Learn","လေ့လာ"],["Flashcards","ကတ်များ"],["Practice","လေ့ကျင့်"],["Progress","တိုးတက်မှု"]];
const groups={"Foundations":"အခြေခံ","Working smarter":"အလုပ်တိုးတက်ရေး","Systems and delivery":"စနစ်နှင့်ပေးအပ်မှု","Practical operations":"လက်တွေ့ IT လုပ်ငန်း"};
let view="home",filter="",group="",activeLesson=null,cardQueue=[],cardPos=0,revealed=false,quiz=null;
const $=s=>document.querySelector(s);const main=$("#main");
function node(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n}
function put(parent,...items){parent.append(...items);return parent}
function button(label,fn,cls=""){const b=node("button",cls,label);b.type="button";b.onclick=fn;return b}
function section(title,desc){put(main,node("h1","",title),node("p","muted",desc))}
function metric(value,label){return put(node("div","metric"),node("strong","num",value),node("div","label",label))}
function bar(n,total){const b=put(node("div","progress"),node("span"));b.setAttribute("role","progressbar");b.setAttribute("aria-label",t("Study progress","လေ့လာမှု တိုးတက်မှု"));b.setAttribute("aria-valuemin","0");b.setAttribute("aria-valuemax",String(total));b.setAttribute("aria-valuenow",String(n));b.firstChild.style.width=(total?Math.min(100,n/total*100):0)+"%";return b}
function due(){return rows.filter(r=>!state.cards[r.id]||state.cards[r.id].due<=Date.now())}
function loc(r){return t(r.en,r.mm)}
function groupName(g){return t(g,groups[g])}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function rollup(){return Object.values(state.cards).filter(x=>x.level>=3).length}
function heading(){document.documentElement.lang=state.language==="mm"?"my":"en";$("#language").textContent=t("မြန်မာ","English");document.querySelectorAll("nav button").forEach((b,i)=>{b.textContent=t(...labels[i]);if(b.dataset.view===view)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")})}
function go(v){view=v;activeLesson=null;if(v!=="review"){cardQueue=[];cardPos=0;revealed=false}render();window.scrollTo(0,0);main.focus({preventScroll:true})}
function render(){heading();main.replaceChildren();if(view==="home")home();else if(view==="learn")learn();else if(view==="review")review();else if(view==="quiz")practice();else progress();if(!persist)put(main,node("p","feedback bad",t("Browser storage unavailable. Progress will not survive closing this page.","Browser မှတ်ဉာဏ် မရနိုင်ပါ။ စာမျက်နှာပိတ်လျှင် တိုးတက်မှု မသိမ်းနိုင်ပါ။")))}
function home(){
 const pending=due();const hero=node("section","hero");
 put(hero,node("div","eyebrow",t("Your daily study room","နေ့စဉ် လေ့လာခန်း")),node("h1","",t("Small sessions. Strong foundations.","နေ့တိုင်း နည်းနည်းနဲ့ အခြေခံခိုင်မာပါစေ။")),node("p","",t("Understand a concept, recall it without looking, then solve a realistic IT scenario. Ten minutes is enough to start.","အယူအဆကို နားလည်၊ မကြည့်ဘဲ ပြန်မှတ်မိအောင်လုပ်၊ ပြီးရင် လက်တွေ့ IT အခြေအနေ ဖြေကြည့်ပါ။ ၁၀ မိနစ်နဲ့ စနိုင်ပါတယ်။")),put(node("div","actions"),button(t("Start today's cards","ယနေ့ ကတ်များ စမယ်"),()=>{go("review");startReview(false)},"primary"),button(t("Take 10-question practice","မေးခွန်း ၁၀ ခု လေ့ကျင့်"),()=>{go("quiz");if(!quiz||quiz.finished)startQuiz(10)})));
 const stats=put(node("div","metrics"),metric(state.read.length+"/"+rows.length,t("Lessons read","ဖတ်ပြီး")),metric(pending.length,t("Due to study","လေ့လာရန်")),metric(rollup(),t("Repeated well","မှတ်မိမှုကောင်း")));
 put(main,hero,stats,node("h2","",t("Choose your next step","နောက်တစ်ဆင့် ရွေးပါ")));
 const grid=node("div","grid");
 for(const [title,mm,desc,descmm,v] of [["Learn by topic","အကြောင်းအရာလိုက်","Short explanations with workplace examples.","လုပ်ငန်းခွင် ဥပမာများနဲ့ ရှင်းပြထားသည်။","learn"],["Review weaker topics","အားနည်းချက် ပြန်ကြည့်","Reveal each answer only after trying to remember.","ကိုယ်တိုင် စဉ်းစားပြီးမှ အဖြေကြည့်ပါ။","review"],["Practice scenarios","လက်တွေ့ မေးခွန်းများ","Original four-option questions, with feedback after answering.","ကိုယ်ပိုင် မေးခွန်းများ၊ ဖြေပြီး ရှင်းလင်းချက်ရမယ်။","quiz"],["Check your progress","တိုးတက်မှု စစ်ပါ","Track your own study sessions on this device.","ဒီစက်ပေါ်မှာ သင်ယူမှုကို မှတ်တမ်းတင်ပါ။","progress"]]){
  put(grid,put(node("article","card"),node("h2","",t(title,mm)),node("p","muted",t(desc,descmm)),button(t("Open","ဖွင့်မယ်"),()=>go(v),"ghost")));
 }put(main,grid);
}
function learn(){
 if(activeLesson){const r=rows.find(x=>x.id===activeLesson);const index=rows.indexOf(r);section(loc(r),groupName(r.group));const c=put(node("article","card"),node("div","chip",t("Key idea","အဓိကအချက်")),node("h2","",r.en),node("p","",t(r.ex,r.exmm)));if(state.language==="mm")put(c,node("details","",undefined));if(state.language==="mm"){const det=c.lastChild;put(det,node("summary","","English explanation"),node("p","",r.ex))}put(c,node("h3","",t("Think about this","စဉ်းစားကြည့်ပါ")),node("p","",t(r.q,r.qmm)),put(node("div","actions"),button(state.read.includes(r.id)?t("Read ✓","ဖတ်ပြီး ✓"):t("Mark as read","ဖတ်ပြီး မှတ်မယ်"),()=>{if(!state.read.includes(r.id))state.read.push(r.id);save();render()},"primary"),button(t("Back to topics","အကြောင်းအရာများ"),()=>{activeLesson=null;render()}),button(t("Next lesson","နောက် သင်ခန်းစာ"),()=>{activeLesson=rows[(index+1)%rows.length].id;render();window.scrollTo(0,0)})));put(main,c);return;}
 section(t("Learn by topic","အကြောင်းအရာအလိုက် လေ့လာ"),t("20 original bite-size lessons. Search English or Myanmar, or filter by topic.","သင်ခန်းစာတို ၂၀။ English သို့ မြန်မာလို ရှာပါ။"));
 const list=node("div","stack");const input=node("input");input.type="search";input.placeholder=t("Search concepts…","အကြောင်းအရာ ရှာပါ…");input.setAttribute("aria-label",t("Search concepts","အကြောင်းအရာ ရှာပါ"));input.value=filter;
 const select=node("select");select.setAttribute("aria-label",t("Filter topics","အုပ်စုရွေး"));const all=node("option","",t("All topics","အားလုံး"));all.value="";select.append(all);for(const g of Object.keys(groups)){const op=node("option","",groupName(g));op.value=g;select.append(op)}select.value=group;
 function fill(){list.replaceChildren();const f=filter.toLowerCase().trim();const result=rows.filter(r=>(!group||r.group===group)&&(!f||[r.en,r.mm,r.ex,r.exmm].some(s=>s.toLowerCase().includes(f))));for(const r of result){put(list,put(node("article","card"),node("div","eyebrow",groupName(r.group)),node("h2","",loc(r)+(state.read.includes(r.id)?" ✓":"")),node("p","muted",t(r.ex,r.exmm)),button(t("Study concept","လေ့လာမယ်"),()=>{activeLesson=r.id;render();window.scrollTo(0,0)},"ghost")))}if(!result.length)put(list,node("p","muted",t("No matching topics.","ကိုက်ညီတာ မတွေ့ပါ။")))}
 input.oninput=()=>{filter=input.value;fill()};select.onchange=()=>{group=select.value;fill()};put(main,put(node("div","filters"),input,select),list);fill();
}
function startReview(all){cardQueue=(all?shuffle(rows):due().slice().sort((a,b)=>(state.cards[a.id]?.level||0)-(state.cards[b.id]?.level||0))).slice(0,state.goal);cardPos=0;revealed=false;render()}
function review(){
 section(t("Recall cards","ပြန်မှတ်မိရန် ကတ်များ"),t("Try explaining aloud before revealing the answer. Be honest when rating.","အဖြေမကြည့်ခင် အသံထွက် ရှင်းပြကြည့်ပါ။ ကိုယ်တိုင် မှန်ကန်စွာ အဆင့်သတ်မှတ်ပါ။"));
 if(!cardQueue.length||cardPos>=cardQueue.length){put(main,put(node("article","card"),node("h2","",cardQueue.length?t("Session complete","ဒီအပိုင်း ပြီးပါပြီ"):t("Ready to recall?","အသင့်ဖြစ်ပြီလား။")),node("p","",t(due().length+" cards due · daily target "+state.goal,"ပြန်လေ့လာရန် ကတ် "+due().length+" ခု · နေ့စဉ် "+state.goal+" ခု")),put(node("div","actions"),button(t("Review due cards","လိုအပ်တာ ပြန်လေ့လာ"),()=>{if(due().length)startReview(false);else alert(t("No cards due right now. Try any cards or come back tomorrow.","အခု လေ့လာရန် ကတ်မရှိပါ။ ကတ်အားလုံးမှ စမ်းပါ၊ သို့မဟုတ် မနက်ဖြန် ပြန်လာပါ။"))},"primary"),button(t("Review any cards","ကတ်အားလုံးမှ ပြန်လေ့လာ"),()=>startReview(true)))));return}
 const r=cardQueue[cardPos];const c=put(node("article","card"),node("div","eyebrow",(cardPos+1)+" / "+cardQueue.length+" · "+groupName(r.group)),bar(cardPos,cardQueue.length),node("h2","",loc(r)),node("p","muted",t("What does this mean in a real IT service?","လက်တွေ့ IT service မှာ ဒီအယူအဆက ဘာကိုဆိုလိုလဲ။")));
 if(!revealed)put(c,button(t("Reveal answer","အဖြေပြပါ"),()=>{revealed=true;render();main.focus({preventScroll:true})},"primary"));
 else{put(c,node("div","feedback",t(r.ex,r.exmm)),node("p","muted",t("How well did you remember?","ဘယ်လောက် မှတ်မိသလဲ။")),put(node("div","actions"),button(t("Again","ပြန်လေ့လာ"),()=>rate(r,0)),button(t("Partial","တစ်စိတ်တစ်ပိုင်း"),()=>rate(r,1)),button(t("Correct","မှန်တယ်"),()=>rate(r,2),"primary")))}
 put(main,c);
}
function rate(r,v){const old=state.cards[r.id]||{level:0,lastCorrectDay:""};const prev=old.level;const day=new Date().toISOString().slice(0,10);const level=v===0?0:v===1?Math.max(0,prev-1):old.lastCorrectDay===day?Math.max(1,prev):Math.min(4,prev+1);const days=v===0?0:v===1?0:[0,1,3,7,14][level];state.cards[r.id]={level,due:Date.now()+days*86400000,lastCorrectDay:v===2?day:""};save();cardPos++;revealed=false;render();main.focus({preventScroll:true})}
function startQuiz(n){if(quiz&&!quiz.finished)return;quiz={items:shuffle(rows).slice(0,n).map(r=>({r,opts:shuffle(r.options.map((text,index)=>({text,index})))})),pos:0,answers:[],finished:false};render()}
function practice(){
 section(t("Scenario practice","လက်တွေ့ မေးခွန်းများ"),t("Original learning checks, not official exam questions or a predictive mock exam. Options stay in English for terminology practice.","ကိုယ်ပိုင် လေ့ကျင့်မေးခွန်းများသာ ဖြစ်ပြီး official mock exam မဟုတ်ပါ။ ဝေါဟာရလေ့ကျင့်ရန် ရွေးချယ်စရာများကို English ဖြင့်ထားထားသည်။"));
 if(!quiz){put(main,put(node("article","card"),node("h2","",t("Choose a practice length","မေးခွန်းအရေအတွက် ရွေးပါ")),put(node("div","actions"),button(t("10 questions","၁၀ ခု"),()=>startQuiz(10),"primary"),button(t("All 20 questions","၂၀ ခု အားလုံး"),()=>startQuiz(20)))));return}
 if(quiz.finished){const correct=quiz.answers.filter(a=>a.correct).length;const missed=quiz.answers.filter(a=>!a.correct);const box=put(node("article","card"),node("div","eyebrow",t("Practice complete","လေ့ကျင့်မှု ပြီးပါပြီ")),node("h2","",correct+" / "+quiz.items.length),bar(correct,quiz.items.length),node("p","muted",t("This is a learning score, not an official exam result.","ဒီအမှတ်က လေ့ကျင့်မှုအမှတ်သာ ဖြစ်ပါတယ်။")),button(t("Start another session","ထပ်လေ့ကျင့်မယ်"),()=>{quiz=null;render()},"primary"));put(main,box);if(missed.length){put(main,node("h2","",t("Revisit missed concepts","မှားတဲ့ အယူအဆများ")));for(const a of missed){put(main,put(node("article","card"),node("h3","",loc(a.r)),node("p","",t(a.r.ex,a.r.exmm)),node("small","",t("Best answer: ","အကောင်းဆုံးအဖြေ: ")+a.r.options[a.r.correct])))}}return}
 const item=quiz.items[quiz.pos],r=item.r,answered=quiz.answers[quiz.pos];const c=put(node("article","card"),node("div","eyebrow",(quiz.pos+1)+" / "+quiz.items.length),bar(quiz.pos,quiz.items.length),node("h2","",t(r.q,r.qmm)));
 const choices=node("div","choices");for(const [i,o] of item.opts.entries()){const b=button(String.fromCharCode(65+i)+". "+o.text,()=>{if(quiz.answers[quiz.pos])return;quiz.answers.push({r,selected:o.index,correct:o.index===r.correct});render();main.focus({preventScroll:true})},answered?(o.index===r.correct?"correct":o.index===answered.selected?"wrong":""):"");b.disabled=!!answered;choices.append(b)}put(c,choices);
 if(answered){const feedback=put(node("div",answered.correct?"feedback":"feedback bad"),node("strong","",answered.correct?t("Correct","မှန်ပါတယ်"):t("Not quite","မမှန်သေးပါ")),node("p","",t(r.ex,r.exmm)));feedback.setAttribute("role","status");put(c,feedback,button(quiz.pos===quiz.items.length-1?t("See results","ရလဒ်ကြည့်"):t("Next question","နောက်မေးခွန်း"),()=>{if(quiz.pos===quiz.items.length-1){quiz.finished=true;state.history.push({score:quiz.answers.filter(a=>a.correct).length,total:quiz.items.length,time:Date.now()});state.history=state.history.slice(-50);save()}else quiz.pos++;render();main.focus({preventScroll:true})},"primary"))}put(main,c);
}
function progress(){
 section(t("Your learning progress","သင်ယူမှု တိုးတက်မှု"),t("Only this browser stores your results. They are not sent to a server.","ဒီ browser ထဲမှာသာ အမှတ်တွေ သိမ်းတယ်။ Server ကို မပို့ပါ။"));
 put(main,put(node("div","metrics"),metric(state.read.length+"/"+rows.length,t("Read","ဖတ်ပြီး")),metric(rollup(),t("Repeated well","မှတ်မိမှုကောင်း")),metric(state.history.length,t("Practice sessions","လေ့ကျင့်မှု"))));
 const goal=put(node("article","card"),node("h2","",t("Daily card target","နေ့စဉ် ကတ်ပန်းတိုင်")));const g=node("select");g.setAttribute("aria-label",t("Daily card target","နေ့စဉ် ကတ်ပန်းတိုင်"));for(const n of [3,5,10]){const o=node("option","",String(n));o.value=String(n);g.append(o)}g.value=String(state.goal);g.onchange=()=>{state.goal=Number(g.value);save()};put(goal,g);put(main,goal);
 const h=put(node("article","card"),node("h2","",t("Recent practice","လတ်တလော လေ့ကျင့်မှု")));
 if(!state.history.length)put(h,node("p","muted",t("No completed practice sessions yet.","မေးခွန်းလေ့ကျင့်မှု မပြီးသေးပါ။")));else for(const item of state.history.slice(-5).reverse())put(h,node("p","",new Date(item.time).toLocaleDateString()+" · "+item.score+"/"+item.total));
 put(main,h);const data=put(node("article","card"),node("h2","",t("Manage local progress","မှတ်တမ်း စီမံ")),node("p","muted",t("Export a private backup if you want to move to another device. Do not share the file publicly.","အခြားစက်သို့ ပြောင်းလိုပါက ကိုယ်ပိုင် backup ယူထားပါ။ Public မမျှဝေပါနဲ့။")));
 const upload=node("input");upload.type="file";upload.accept=".json,application/json";upload.hidden=true;upload.onchange=async()=>{const f=upload.files[0];if(!f)return;try{if(f.size>100000)throw Error();const p=JSON.parse(await f.text());if(p.format!=="learning-lab-public-v1"||!p.progress||typeof p.progress!=="object")throw Error();if(confirm(t("Replace local progress with this backup?","လက်ရှိ မှတ်တမ်းကို backup နဲ့ အစားထိုးမလား။"))){state=clean(p.progress);save();render()}}catch{alert(t("Invalid backup file.","Backup ဖိုင် မမှန်ပါ။"))}upload.value=""};
 put(data,put(node("div","actions"),button(t("Export backup","Backup ထုတ်"),()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({format:"learning-lab-public-v1",progress:state})],{type:"application/json"}));const a=node("a");a.href=url;a.download="learning-lab-progress.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}),button(t("Import backup","Backup ယူ"),()=>upload.click()),button(t("Reset progress","မှတ်တမ်းဖျက်"),()=>{if(confirm(t("Delete all local learning progress?","ဒီစက်ထဲက လေ့လာမှုမှတ်တမ်း အားလုံးဖျက်မလား။"))){const lang=state.language;state=blank();state.language=lang;quiz=null;save();render()}})),upload);put(main,data);
}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>go(b.dataset.view));$("#language").onclick=()=>{state.language=t("mm","en");save();render()};render();
if("serviceWorker" in navigator && location.protocol!=="file:")navigator.serviceWorker.register("./sw.js").catch(()=>{});
