"use strict";
/* Three study modes; one browser-local learning record. */
const STARTER_FOCUS=["value-system-components","principles-recall","governance-activities","value-chain","practice-groups","improvement-model","product","goods","four-aspects","relationship-types","roles","sla"];
function topicRows(){const q=filter.toLowerCase().trim();return rows.filter(r=>(!group||r.group===group)&&(!q||[r.en,r.mm,r.ex,r.exmm].some(s=>s.toLowerCase().includes(q))))}
function moduleLessonIds(cat){return [...new Set(window.SYLLABUS_PLAN.filter(x=>x[1]===cat).flatMap(x=>x[5]))]}
function examMappedId(id){return rows.some(r=>r.id===id)&&window.QUESTION_META[id]?.cat>0}
function recordReviewEvidence(ledger,id,reason,source,time,flagged=false){
 if(!examMappedId(id))return;
 if(reason==="correct"){delete ledger[id];return}
 ledger[id]={reason,source,time,flagged:!!flagged};
}
function applyTimedEvidence(ledger,result){result.ids.forEach((id,i)=>{const r=rows.find(x=>x.id===id),sel=result.answers[i],flag=result.flags.includes(id);if(!r)return;const reason=sel===null?"unanswered":sel!==r.correct?"incorrect":flag?"flagged":"correct";recordReviewEvidence(ledger,id,reason,"timed",result.time,flag)})}
function applyShortEvidence(ledger,session){
 // Older sessions retained missed IDs only. Never infer correct attempts from a total score.
 if(Array.isArray(session.attempted))for(const id of session.attempted)recordReviewEvidence(ledger,id,session.missed.includes(id)?"incorrect":"correct","short",session.time);
 else for(const id of session.missed||[])recordReviewEvidence(ledger,id,"incorrect","short",session.time);
}
function cleanReviewGaps(raw,examHistory,history){
 const ledger=Object.create(null);
 if(raw&&typeof raw==="object"&&!Array.isArray(raw)){
 for(const [id,e] of Object.entries(raw)){if(examMappedId(id)&&e&&["incorrect","unanswered","flagged"].includes(e.reason)&&["timed","short"].includes(e.source)&&Number.isFinite(e.time)&&e.time>=0&&e.time<=8640000000000000)ledger[id]={reason:e.reason,source:e.source,time:e.time,flagged:e.flagged===true||e.reason==="flagged"}}
 return ledger
 }
 // Migrate only the previously visible recent review sources. Later confirmed attempts
 // (where IDs are actually recorded) can resolve earlier gaps. Do not change past scores.
 const events=[];if(examHistory.length)events.push({type:"timed",result:examHistory.at(-1)});if(history.length)events.push({type:"short",result:history.at(-1)});
 events.sort((a,b)=>a.result.time-b.result.time).forEach(e=>e.type==="timed"?applyTimedEvidence(ledger,e.result):applyShortEvidence(ledger,e.result));
 return ledger
}
function weakestIds(){return Object.keys(state.reviewGaps||{}).filter(examMappedId).sort((a,b)=>state.reviewGaps[b].time-state.reviewGaps[a].time||a.localeCompare(b))}
function gapReason(g){
 const reason=g.reason==="unanswered"?t("Unanswered","မဖြေခဲ့"):g.reason==="flagged"?t("Flagged / uncertain","မသေချာကြောင်း မှတ်ခဲ့"):t("Incorrect answer","အဖြေမှား");
 return reason+(g.flagged&&g.reason!=="flagged"?t(" + flagged"," + မသေချာ"):"")
}
function gapSource(g){return (g.source==="timed"?t("Timed practice","အချိန်နှင့် လေ့ကျင့်မှု"):t("Short practice","မေးခွန်းတို လေ့ကျင့်မှု"))+" · "+new Date(g.time).toLocaleDateString()}
function gapCountLabel(n){return n?n+" "+t(n===1?"concept to review":"concepts to review","အယူအဆ ပြန်လေ့လာရန်"):t("No open review gaps","ပြန်လေ့လာရမည့် အယူအဆ မကျန်ပါ")}
function reviewGapPanel(weak){
 const panel=put(node("article","card gap-panel"),put(node("div","gap-heading"),put(node("div","gap-head-copy"),node("div","eyebrow",t("YOUR REVIEW QUEUE","ပြန်လေ့လာရန် စာရင်း")),node("h2","",gapCountLabel(weak.length))),node("span","gap-counter",String(weak.length))),node("p","muted",t("These are syllabus-linked concepts from incorrect, unanswered or flagged practice questions. A correct, unflagged answer in a later completed practice removes that item. Reading alone does not clear it. Repeated answers do not prove exam readiness.","မှား၊ မဖြေခဲ့ သို့ မသေချာကြောင်းမှတ်ထားသော syllabus ဆက်စပ် concept များပါ။ နောက်ပြီးမြောက်သည့် လေ့ကျင့်မှု၌ မှန်ကန်၍ မသေချာမှတ်ထားခြင်းမရှိပါက စာရင်းမှ ဖယ်ပေးသည်။ ဖတ်ရုံဖြင့် မဖယ်ပါ။ ထပ်ဖြေမှတ်မိခြင်းက exam readiness အတည်ပြုချက်မဟုတ်ပါ။")));
 if(weak.length){panel.append(put(node("div","actions"),actionButton("retry",t("Drill weak concepts","ပြန်စစ်ရန် မေးခွန်းတွေ ထပ်ဖြေမယ်"),()=>focusedPractice("weak"),"primary"),node("small","muted",t("Up to 10 open items per drill. Untested items stay in your review queue.","တစ်ကြိမ်လျှင် ၁၀ ခုအထိ။ မဖြေရသေးတာ စာရင်းထဲမှာ ကျန်ပါမယ်။"))));const list=node("div","gap-list");for(const id of weak){const r=rows.find(x=>x.id===id),g=state.reviewGaps[id];list.append(put(node("div","gap-row"),put(node("div","gap-info"),node("strong","",loc(r)),node("span","gap-reason",gapReason(g)),node("small","",gapSource(g)+" · "+moduleName(window.QUESTION_META[id].cat))),actionButton("learn",t("Review concept","ပြန်လေ့လာ"),()=>openLesson(id),"ghost")))}panel.append(list)}
 else panel.append(node("p","gap-empty",t("No unresolved syllabus-linked practice items recorded. Study all seven modules, then complete new practice to assess readiness.","ပြန်စစ်ရန် syllabus ဆက်စပ် practice item မရှိပါ။ Module ၇ ခု လေ့လာပြီး practice အသစ်နဲ့ ပြန်စစ်ပါ။")));
 return panel;
}
function focusLessonIds(){return [...new Set([...weakestIds(),...STARTER_FOCUS])].filter(id=>rows.some(r=>r.id===id))}
function chooseLearningMode(mode){if(state.exam){go("exam");return}state.learningMode=mode;save();if(mode==="module")selectModule(state.moduleSelected||1);else if(mode==="exam")go("examfocus");else {group="";filter="";go("topics")}}
function resumeLearning(){if(state.learningMode)chooseLearningMode(state.learningMode);else go("learn")}
function modeGrid(){const list=node("div","learning-mode-grid"),reviewed=window.SYLLABUS_PLAN.filter(x=>state.syllabusRecall[x[0]]).length,weak=weakestIds().length;
for(const [mode,title,mm,desc,descmm,progressText,ic] of [
["module","Learn with Module","အခန်းအလိုက် လေ့လာ","Follow the seven syllabus modules in order: study, recall, checkpoint and review.","သင်ရိုးအခန်း ၇ ခုကို အစဉ်လိုက် နားလည်အောင်လေ့လာ၊ မကြည့်ဘဲ ပြန်ရှင်း၊ မေးခွန်းဖြေပြီး မှားတာ ပြန်စစ်ပါ။",reviewed+"/95 "+t("objectives reviewed","သင်ရိုးအချက် ပြန်လည်စစ်ဆေးပြီး"),"learn"],
["topic","Learn with Topic","အယူအဆတစ်ခုချင်း လေ့လာ","Search any of the 98 concept lessons, compare related terms and revisit topics freely.","အယူအဆ ၉၈ ခုထဲက လိုချင်တာ ရှာဖွေ၊ ဝေါဟာရတွေ နှိုင်းယှဉ်ပြီး ပြန်လေ့လာပါ။",state.read.length+"/98 "+t("concepts read","concept ဖတ်ပြီး"),"review"],
["exam","Learn with Exam Focus","စာမေးပွဲ ဦးစားပေးအချက်များ လေ့လာ","Prioritize high-weight syllabus areas, then review concepts missed or flagged in practice.","စာမေးပွဲမှာ အမှတ်များတဲ့ သင်ရိုးအပိုင်းကို ဦးစားပေးပြီး မှားခဲ့တာ၊ မသေချာတာတွေ ပြန်လေ့လာပါ။",(state.examHistory.length||state.history.length?gapCountLabel(weak):t("No practice completed yet","မဖြေဖူးသေးပါ"))+" · "+t("Modules 1 + 4: 28/40 marks","Module 1 + 4: 28/40 အမှတ်"),"quiz"]]){
 const tile=put(node("article","card mode-tile "+mode),put(node("div","mode-symbol"),icon(ic)),node("h2","",t(title,mm)),node("p","muted",t(desc,descmm)),node("div","mode-stat",progressText),actionButton("next",t(title,mm),()=>chooseLearningMode(mode),mode==="module"?"primary":"ghost"));if(state.learningMode===mode)tile.classList.add("mode-current");list.append(tile)}return list}
function learnHub(){section(t("Choose your learning mode","သင်ယူမှုပုံစံ ရွေးပါ"),t("Module, topic, or exam focus. Switch whenever you need, without losing your study progress.","Module၊ topic သို့ exam focus ရွေးပါ။ တိုးတက်မှုမပျက်ဘဲ လိုတဲ့အချိန် ပြောင်းနိုင်ပါတယ်။"));main.append(notebookEntry(),modeGrid(),visualEntry(),recapEntry(),coveragePanel(),put(node("article","card next-card"),put(node("div","next-icon"),icon("review")),put(node("div","next-copy"),node("h2","",t("Memory lab","မှတ်ဉာဏ် လေ့ကျင့်ခန်း")),node("p","muted",t("12 recall sets and 98 term explanations.","Memory set ၁၂ ခုနှင့် ဝေါဟာရ ၉၈ ခု။"))),actionButton("review",t("Open memory lab","မှတ်ဉာဏ်ကူ ဖွင့်"),()=>go("memory"),"ghost")))}
function focusedPractice(kind){if(state.exam){go("exam");return}if(quiz&&!quiz.finished&&!confirm(t("Replace your unfinished short practice?","မပြီးသေးတဲ့ short practice ကို အစားထိုးမလား။")))return;let pool;if(kind==="weak"){pool=rows.filter(r=>weakestIds().includes(r.id))}else{pool=[...coverageOrder(rows.filter(r=>window.QUESTION_META[r.id]?.cat===4)).slice(0,6),...coverageOrder(rows.filter(r=>window.QUESTION_META[r.id]?.cat===1)).slice(0,4)]}if(!pool.length){go("examfocus");return}quiz=null;stashQuiz();go("quiz");startQuiz(Math.min(10,pool.length),pool)}
function examFocusPage(){
 const weak=weakestIds(),focus=focusLessonIds(),next=weak[0]||focus.find(id=>!state.read.includes(id))||focus[0];const recent=state.examHistory.at(-1);
 section(t("Learn with Exam Focus","Exam Focus အလိုက် လေ့လာ"),t("Study high-yield concepts and close gaps before attempting the timed 40-question practice. Your 40/40 target is a personal goal, not a guarantee.","အမှတ်များတဲ့ concept များလေ့လာ၊ အားနည်းချက်ဖြည့်ပြီးမှ timed 40-question practice ဖြေပါ။ ၄၀/၄၀ သည် ကိုယ့်ပန်းတိုင်သာဖြစ်ပြီး အာမခံချက်မဟုတ်ပါ။"));
 main.append(put(node("article","card exam-banner"),node("div","eyebrow",t("STUDY PRIORITY","လေ့လာမှု ဦးစားပေး")),node("h2","",t("Focus on the 28/40 mark areas","28/40 အမှတ်ရှိတဲ့အပိုင်းများ ဦးစားပေး")),node("p","",t("Module 4: Value System (16 marks). Module 1: Core terms and relationships (12 marks). Cover all seven modules before your exam.","Module 4: Value System (၁၆ အမှတ်)။ Module 1: Core terms and relationships (၁၂ အမှတ်)။ စာမေးပွဲမတိုင်မီ module ၇ ခုလုံး လေ့လာပါ။")),put(node("div","actions"),labeledAction("learn",t("Study Module 4","Module 4 လေ့လာ"),()=>selectModule(4),"primary"),labeledAction("learn",t("Study Module 1","Module 1 လေ့လာ"),()=>selectModule(1),"ghost"),labeledAction("quiz",t("Priority practice · 10","ဦးစားပေး မေးခွန်း ၁၀ ခု"),()=>focusedPractice("priority"),"ghost"))));
 const last=recent?recent.score+"/40":t("Not taken","မဖြေရသေး");
 main.append(put(node("div","metrics"),metric(last,t("Latest timed practice","နောက်ဆုံး timed practice"),"quiz"),metric(weak.length,t("Concepts to review","ပြန်လေ့လာရန်"),"review"),metric("40/40",t("Stretch target","ကိုယ်ပိုင် ပန်းတိုင်"),"progress")));
 main.append(put(node("article","card next-card"),put(node("div","next-icon purple"),icon("learn")),put(node("div","next-copy"),node("div","eyebrow",t(weak.length?"REVIEW YOUR GAPS":"HIGH-WEIGHT STARTER FOCUS",weak.length?"အားနည်းချက် ပြန်လေ့လာ":"အမှတ်များ Concept စတင်")),node("h2","",loc(rows.find(r=>r.id===next))),node("p","muted",t("Study the concept, then use recall without looking.","Concept ဖတ်ပြီး မကြည့်ဘဲ ပြန်မှတ်ပါ။"))),actionButton("play",t("Start focused lesson","ဦးစားပေးအယူအဆကို စတင်လေ့လာမယ်"),()=>openLesson(next),"primary")));
 main.append(reviewGapPanel(weak));
 const list=node("div","stack");for(const id of focus.filter(id=>!weak.includes(id))){const r=rows.find(x=>x.id===id),meta=window.QUESTION_META[id];list.append(put(node("article","card lesson-row"),put(node("div","lesson-number "+(state.read.includes(id)?"done":"")),state.read.includes(id)?icon("check"):node("span","",weak.includes(id)?"!":"•")),put(node("div","lesson-copy"),node("div","eyebrow",weak.includes(id)?t("Review gap","ပြန်လေ့လာရန်"):moduleName(meta?.cat||0)),node("h2","",loc(r)),node("p","muted",t(r.ex,r.exmm))),actionButton("next",t("Study concept","Concept လေ့လာ"),()=>openLesson(id),"ghost")))}main.append(titleRow(t("High-weight concept reading","အမှတ်များ Concept ဖတ်ရှုမှု")),list,examIntro());
}
