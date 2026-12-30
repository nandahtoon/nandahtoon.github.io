"use strict";
/* Training recap, deeper study and module practice checkpoints. */
function recapObjective(id){
 if(state.exam){go("exam");return}
 const row=window.SYLLABUS_PLAN.find(x=>x[0]===id);if(!row)return;
 selectModule(row[1]);moduleOpen.add(id);render();
 const card=main.querySelector('[data-objective-id="'+id+'"]');card?.scrollIntoView({block:"start"});card?.focus({preventScroll:true});
}
function recapLinks(ids){const list=node("div","recap-links");list.append(node("span","muted",t("Related syllabus objectives","ဆက်စပ်သင်ရိုးအချက်များ")));for(const id of ids){const row=window.SYLLABUS_PLAN.find(r=>r[0]===id);if(!row)continue;const b=button(id,()=>recapObjective(id),"ghost");b.setAttribute("aria-label",id+" "+t(row[3],row[4]));list.append(b)}return list}
function recapEntry(){return put(node("article","card next-card recap-entry"),put(node("div","next-icon"),icon("learn")),put(node("div","next-copy"),node("div","eyebrow",t("REVIEW AFTER LEARNING","သင်ခန်းစာပြီးလျှင် ပြန်လေ့လာရန်")),node("h2","",t("Course recaps & activities","သင်ခန်းစာ အနှစ်ချုပ်နှင့် လေ့ကျင့်ခန်း")),node("p","muted",t("10 training modules, review and practice checkpoints, 2 activities, and all 95 exam objectives.","သင်တန်း Module ၁၀ ခု၊ ပြန်လည်လေ့လာမှုနှင့် စမ်းသပ်မေးခွန်း၊ လက်တွေ့လေ့ကျင့်ခန်း ၂ ခု၊ သင်ရိုးအချက် ၉၅ ခုလုံး ချိတ်ထားပါတယ်။"))),actionButton("learn",t("Open course recaps","အနှစ်ချုပ်များ ဖတ်ရန်"),()=>go("recap"),"ghost"))}
function recapPage(){
 section(t("Course recaps & activities","သင်ခန်းစာ အနှစ်ချုပ်နှင့် လေ့ကျင့်ခန်း"),t("Read a theme after learning it, explain the key ideas without looking, then try the scenario. Training theme numbers differ from the seven weighted exam categories.","သင်ခန်းစာ လေ့လာပြီး အနှစ်ချုပ်ဖတ်ပါ။ အဓိကအချက်တွေကို မကြည့်ဘဲ ရှင်းပြပြီး နမူနာမေးခွန်း ဖြေပါ။ သင်တန်း Module နံပါတ်နဲ့ စာမေးပွဲ သင်ရိုးအုပ်စု ၇ ခု မတူပါ။"));
 main.append(put(node("article","card recap-welcome"),node("h2","",t("Start with your own goal","ကိုယ်ပိုင် လေ့လာမှုပန်းတိုင်နှင့် စပါ")),node("p","",t("What service work do you know? What do you want to learn, and how will you know this course helped you? Revisit your goal as you study.","မိမိသိတဲ့ ဝန်ဆောင်မှုအလုပ်က ဘာလဲ။ ဘာကို လေ့လာချင်လဲ၊ သင်တန်းက အကျိုးရှိသလား ဘယ်လိုသိမလဲ။ လေ့လာရင်း ရည်မှန်းချက်ကို ပြန်သုံးသပ်ပါ။")),actionButton("back",t("Back to learning modes","သင်ယူမှုပုံစံများသို့"),()=>go("learn"),"ghost")));
 const list=node("div","stack");
 for(const [num,en,mm,ids,points,q,qmm,a,amm] of window.TRAINING_RECAPS){
   const d=node("details","card recap-unit");d.dataset.recap=String(num);
   d.append(put(node("summary","recap-summary"),node("span","recap-index",String(num).padStart(2,"0")),node("strong","",t(en,mm)),icon("next")));
   const body=node("div","recap-body"),ul=node("ul","recap-points");for(const point of points)ul.append(node("li","",t(point[0],point[1])));body.append(ul);
   const answer=put(node("details","recap-answer"),node("summary","",t("Reveal suggested answer","နမူနာအဖြေ ကြည့်ရန်")),node("p","",t(a,amm)));
   body.append(actionButton("slides",t("Open visual presentation","ပုံဖြင့် ရှင်းပြချက် ဖွင့်ရန်"),()=>openVisual(num),"ghost"),trainingDeepStudy(num));body.append(put(node("section","recap-selfcheck"),node("h3","",t("Check your recall","မကြည့်ဘဲ ပြန်ဖြေစစ်ပါ")),node("p","",t(q,qmm)),answer),recapLinks(ids));body.append(trainingCheckpointPanel(num));d.append(body);list.append(d)
 }
 main.append(put(node("article","card training-coverage"),node("strong","",t("Training-to-syllabus crosswalk: 95/95 objectives","သင်တန်းနှင့် သင်ရိုးချိတ်ဆက်မှု: ၉၅/၉၅")),node("p","muted",t("All ten training modules link to the corresponding verified exam objectives. Training files were checked against the original syllabus mapping; this is not a new exam blueprint.","သင်တန်း Module ၁၀ ခုလုံးကို အတည်ပြုထားတဲ့ Exam Objective များနှင့် ချိတ်ထားပါတယ်။ သင်တန်းဖိုင်များကို မူရင်းသင်ရိုးချိတ်ဆက်မှုနှင့် တိုက်စစ်ထားတာဖြစ်ပြီး စာမေးပွဲပုံစံအသစ် မဟုတ်ပါ။"))));main.append(list,put(node("div","page-intro"),node("h2","",t("Workshop activities","လုပ်ငန်းခွင် လက်တွေ့လေ့ကျင့်ခန်းများ")),node("p","muted",t("Think through your own example before revealing the worked example. These are original learning exercises, not exam questions.","နမူနာအဖြေ မဖွင့်ခင် မိမိအတွေ့အကြုံနဲ့ အရင်စဉ်းစားပါ။ ကိုယ်ပိုင်လေ့ကျင့်ခန်းတွေဖြစ်ပြီး စာမေးပွဲမေးခွန်း မဟုတ်ပါ။"))));
 for(const [en,mm,ids,p,pmm,steps] of window.LEARNING_ACTIVITIES){const example=node("details","recap-activity-answer");example.append(node("summary","",t("Reveal worked example","လက်တွေ့နမူနာ ကြည့်ရန်")));const ol=node("ol","recap-steps");for(const [label,labelmm,desc,descmm] of steps)ol.append(put(node("li",""),node("strong","",t(label,labelmm)),node("p","",t(desc,descmm))));example.append(ol);main.append(put(node("article","card recap-activity"),node("h3","",t(en,mm)),node("p","",t(p,pmm)),example,recapLinks(ids)))}
 main.append(node("p","muted",t("Independent learner-written explanations informed by the supplied training themes. No official slides or exam questions are reproduced. Mastery remains a separate assessment.","ပေးထားတဲ့ သင်တန်းအချက်အလက်များကို အခြေခံပြီး ကိုယ်ပိုင်စကားဖြင့် ပြန်ရှင်းထားပါတယ်။ Official slide သို့ စာမေးပွဲမေးခွန်းများ မကူးထားပါ။ တကယ်ကျွမ်းကျင်မှုကို သီးခြားစမ်းသပ်ရပါမယ်။")));
}

function trainingDeepStudy(num){
 const wrap=node("section","training-deep");
 if(num!==6){const e=window.TRAINING_ENRICHMENT.find(x=>x[0]===num);if(e)wrap.append(put(node("div","training-detail"),node("h3","",t(e[1],e[2])),node("p","",t(e[4],e[5]))));return wrap}
 wrap.append(node("h3","",t("Module 6 · detailed activity study","Module 6 · Activity အသေးစိတ်လေ့လာရန်")),node("p","muted",t("Ten targeted lessons cover the operating model, practices and all eight lifecycle activities. Read each purpose, output and measure, then check recall.","Operating Model၊ Practices နှင့် Lifecycle Activity ရှစ်ခုအတွက် သင်ခန်းစာ ၁၀ ခုပါ။ ရည်ရွယ်ချက်၊ Output၊ Metric ဖတ်ပြီး မကြည့်ဘဲ ပြန်ဖြေပါ။")));
 for(const [part,en,mm,ids,desc,descmm,q,qmm,a,amm] of window.LIFECYCLE_STUDY){const d=node("details","lifecycle-subunit");d.dataset.part=part;d.append(node("summary","",part+" · "+t(en,mm)),node("p","",t(desc,descmm)),put(node("div","recap-selfcheck"),node("p","",t(q,qmm)),put(node("details","recap-answer"),node("summary","",t("Reveal suggested answer","နမူနာအဖြေ ကြည့်ရန်")),node("p","",t(a,amm)))),recapLinks(ids));wrap.append(d)}
 const roster=put(node("details","practice-reference"),node("summary","",t("34 practices · 12 general + 22 product/service","Practice ၃၄ ခု · General ၁၂ + Product/Service ၂၂")),node("p","muted",t("Learn the group distinction; use the names to recognize practice capabilities. Do not assume each practice maps to only one activity.","အုပ်စုနှစ်ခုကွာခြားချက်ကို မှတ်ပါ။ Practice နာမည်ဖြင့် စွမ်းဆောင်ရည် ခွဲခြားပါ။ Practice တစ်ခုကို Activity တစ်ခုတည်းနှင့် မချိတ်ပါနှင့်။")));
 for(const [en,mm,names] of window.PRACTICE_REFERENCE){const list=node("ul","practice-roster");for(const label of names)list.append(node("li","",label));roster.append(node("h4","",t(en,mm)+" · "+names.length),list)}
 wrap.append(roster);return wrap
}

// Training-module checkpoints are distinct from weighted syllabus-category checkpoints.
function trainingModuleName(num){const m=window.TRAINING_RECAPS.find(r=>r[0]===num);return m?t(m[1],m[2]):""}
function trainingQuestionIds(num){
 const m=window.TRAINING_RECAPS.find(r=>r[0]===num);if(!m)return [];
 const objectives=window.SYLLABUS_PLAN.filter(r=>m[3].includes(r[0])),links=new Set(objectives.flatMap(r=>r[5])),cats=new Set(objectives.map(r=>r[1]));
 return window.LESSONS.filter(r=>links.has(r[0])&&cats.has(window.QUESTION_META[r[0]]?.cat)).map(r=>r[0]);
}
function validTrainingTag(num,ids){if(!Number.isInteger(num)||num<1||num>10||!Array.isArray(ids)||!ids.length)return false;const allowed=new Set(trainingQuestionIds(num));return ids.every(id=>allowed.has(id))}
function openTrainingRecap(num){
 if(state.exam){go("exam");return}go("recap");const el=main.querySelector('[data-recap="'+num+'"]');if(!el)return;el.open=true;el.scrollIntoView({block:"start"});el.querySelector("summary")?.focus({preventScroll:true})
}
function startTrainingCheckpoint(num,retryIds=null){
 if(state.exam){go("exam");return}
 if(quiz&&!quiz.finished&&quiz.trainingModule===num&&!retryIds){go("quiz");return}
 const ids=trainingQuestionIds(num).filter(id=>!retryIds||retryIds.includes(id));if(!ids.length)return;
 if(quiz&&!quiz.finished&&!confirm(t("Replace your unfinished short practice with this training checkpoint?","မပြီးသေးတဲ့ လေ့ကျင့်မှုကို ဒီသင်တန်း Module နဲ့ အစားထိုးမလား။")))return;
 const pool=rows.filter(r=>ids.includes(r.id));quiz=null;stashQuiz();go("quiz");startQuiz(Math.min(10,pool.length),pool,null,num)
}
function trainingCheckpointPanel(num){
 const ids=trainingQuestionIds(num),m=window.TRAINING_RECAPS.find(r=>r[0]===num),attempts=state.history.filter(h=>h.trainingModule===num&&validTrainingTag(num,h.attempted)),latest=attempts.at(-1);
 const seen=new Set(ids.filter(id=>state.answeredIds.includes(id))),reviewed=m[3].filter(id=>state.syllabusRecall[id]).length,remembered=m[3].filter(id=>state.syllabusRecall[id]===2).length,resumable=quiz&&!quiz.finished&&quiz.trainingModule===num;
 const panel=put(node("section","training-checkpoint"),node("h3","",t("Check this training module","ဒီသင်တန်း Module ကို ပြန်စစ်ပါ")),node("p","muted",t("Review first, answer without notes, then correct mistakes. Scores are practice evidence, not proof of mastery.","အရင်လေ့လာ၊ စာမကြည့်ဘဲဖြေပြီး မှားတာ ပြန်ပြင်ပါ။ အမှတ်တွေက လေ့ကျင့်နိုင်မှုအထောက်အထားသာဖြစ်ပြီး ကျွမ်းကျင်မှုအတည်ပြုချက် မဟုတ်ပါ။")));
 panel.append(put(node("div","training-stats"),put(node("div","training-stat"),node("strong","",reviewed+"/"+m[3].length),node("small","",t("Objectives reviewed","ကိုယ်တိုင်ပြန်စစ်ပြီး"))),put(node("div","training-stat"),node("strong","",remembered+"/"+m[3].length),node("small","",t("Self-rated recall","ကိုယ်တိုင်မှတ်မိမှု"))),put(node("div","training-stat"),node("strong","",seen.size+"/"+ids.length),node("small","",t("Distinct questions answered","ဖြေဖူးသော မေးခွန်း")))));
 panel.append(node("p","muted",t("Counts completed practice across the app; new module sessions prioritize unseen questions.","App တစ်ခုလုံးတွင် ပြီးမြောက်ခဲ့သော လေ့ကျင့်မှုများကို တွက်ပါသည်။ Module အသစ်စမ်းဖြေသောအခါ မဖြေဖူးသော မေးခွန်းများ ဦးစားပေးပါမည်။")));
 panel.append(node("p","training-latest",latest?t("Latest practice: ","နောက်ဆုံးလေ့ကျင့်မှု: ")+latest.score+"/"+latest.total:t("No training checkpoint completed yet.","ဒီသင်တန်း Module မေးခွန်း မဖြေရသေးပါ။")));
 const actions=put(node("div","actions"),actionButton("play",resumable?t("Resume training checkpoint","Module စမ်းသပ်မှု ဆက်ဖြေ"):t("Start module practice","Module စမ်းဖြေမယ်")+" · "+Math.min(10,ids.length),()=>startTrainingCheckpoint(num),"primary"));
 if(latest?.missed.length)actions.append(actionButton("retry",t("Retry last missed","နောက်ဆုံး မှားတာ ပြန်ဖြေ"),()=>startTrainingCheckpoint(num,latest.missed),"ghost"));
 panel.append(actions);return panel
}
