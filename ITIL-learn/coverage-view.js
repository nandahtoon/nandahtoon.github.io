"use strict";
/* Objective guide and syllabus-content coverage dashboard. */
const OBJECTIVE_NOTE_MAP=new Map(window.OBJECTIVE_NOTES.map(x=>[x[0],x]));
function objectiveGuide(id){
 const row=OBJECTIVE_NOTE_MAP.get(id);if(!row)return node("p","feedback bad",t("Study note unavailable.","Study note မရသေးပါ။"));
 const [_,en,mm,q,qmm,answer,answermm]=row;
 const alternate=put(node("details","objective-language"),node("summary","",t("မြန်မာလို ရှင်းလင်းချက်","English မူရင်းရှင်းလင်းချက်")),node("p","",t(mm,en)));
 const recall=put(node("section","objective-recall"),node("div","eyebrow",t("ACTIVE RECALL","မကြည့်ဘဲ ပြန်လည်ဖြေဆိုပါ")),node("h4","",t("Explain without looking","မကြည့်ဘဲ ပြန်ရှင်းပါ")),node("p","",t(q,qmm)));
 const answerBox=put(node("details","objective-answer"),node("summary","",t("Reveal recall answer","အဖြေနှင့် နှိုင်းယှဉ်စစ်ဆေးရန်")),node("p","",t(answer,answermm)),node("p","muted",t("Compare your own explanation before rating yourself.","မိမိဖြေခဲ့သည့်အဖြေနှင့် နှိုင်းယှဉ်ပြီး ပြန်ရှင်းနိုင်မှုကို ကိုယ်တိုင် သုံးသပ်ပါ။")));recall.append(answerBox);
 const guide=put(node("section","objective-guide"),node("div","eyebrow",t("STEP 1 · UNDERSTAND","၁ · နားလည်")),node("p","objective-explain",t(en,mm)),alternate,recall);guide.dataset.noteId=id;return guide;
}
function coverageData(cat){
 const objectives=window.SYLLABUS_PLAN.filter(x=>!cat||x[1]===cat);
 const complete=objectives.filter(x=>{const n=OBJECTIVE_NOTE_MAP.get(x[0]);return n&&n.length===7&&n.slice(1).every(v=>typeof v==="string"&&v.trim())});
 return {total:objectives.length,notes:complete.length,recall:complete.length,bl1:objectives.filter(x=>x[2]===1).length,bl2:objectives.filter(x=>x[2]===2).length};
}
function coveragePanel(){
 const audit=coverageData(),box=put(node("article","card coverage-panel"),node("div","eyebrow",t("COURSE CONTENT MAP","သင်ရိုး အကြောင်းအရာ")),node("h2","",t("Every syllabus objective has a study unit","Syllabus objective တိုင်း သင်ခန်းစာရှိသည်")),node("p","muted",t("Independent bilingual explanations and recall checks mapped to the verified February 2026 Version 5 syllabus. The June 2026 v5.1 book is a separate concept reference. This is coverage of syllabus objectives, not official textbook replacement, official mock questions or proof of mastery.","February 2026 Version 5 syllabus အရ ကိုယ်ပိုင် bilingual ရှင်းပြချက်နှင့် recall check များ ချိတ်ထားပါသည်။ June 2026 v5.1 စာအုပ်က concept reference သီးခြားပါ။ Official textbook အစားထိုး၊ official mock မေးခွန်း သို့ mastery အတည်ပြုချက် မဟုတ်ပါ။")));
 const stats=put(node("div","coverage-stats"),put(node("div","coverage-stat"),node("strong","",audit.notes+"/"+audit.total),node("small","",t("Objective notes","သင်ရိုးအချက် ရှင်းလင်းချက်"))),put(node("div","coverage-stat"),node("strong","",audit.recall+"/"+audit.total),node("small","",t("Recall checks","မကြည့်ဘဲ ပြန်လည်ဖြေဆိုရန်"))),put(node("div","coverage-stat"),node("strong","",audit.bl1+" / "+audit.bl2),node("small","",t("Recall / explain objectives","မှတ်မိ / ရှင်းပြ objective"))));box.append(stats);
 const list=node("div","coverage-grid");for(const mod of window.SYLLABUS_MODULES){const c=Number(mod[0]),v=coverageData(c);const row=button("",()=>selectModule(c),"coverage-module");row.setAttribute("aria-label",t("View content for module ","Module အကြောင်းအရာ ကြည့် ")+c);row.append(node("span","coverage-index",mod[0]),node("span","coverage-name",moduleName(c)),node("span","coverage-count",v.notes+"/"+v.total+" · "+mod[3]+"/40"),icon("next"));list.append(row)}box.append(list);return box;
}
