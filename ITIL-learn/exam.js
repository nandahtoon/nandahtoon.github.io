"use strict";
/* Timed-practice engine, blueprint draw and persisted session lifecycle. */
const EXAM_SECONDS=3600, EXAM_COUNT=40;

function validIds(x){return Array.isArray(x)?[...new Set(x.filter(id=>rows.some(r=>r.id===id)))]:[]}
function cleanExam(raw){if(!raw||!Array.isArray(raw.items)||raw.items.length!==EXAM_COUNT||new Set(raw.items.map(i=>i?.id)).size!==EXAM_COUNT||!raw.items.every(i=>i&&rows.some(r=>r.id===i.id)&&Array.isArray(i.order)&&i.order.length===4&&new Set(i.order).size===4&&i.order.every(x=>Number.isInteger(x)&&x>=0&&x<4))||!Number.isFinite(raw.started)||!Number.isFinite(raw.deadline)||raw.deadline-raw.started!==EXAM_SECONDS*1000||!Number.isInteger(raw.pos)||raw.pos<0||raw.pos>=EXAM_COUNT||!Array.isArray(raw.answers)||raw.answers.length!==EXAM_COUNT||!raw.answers.every(x=>x===null||Number.isInteger(x)&&x>=0&&x<4))return null;
 return {items:raw.items.map(i=>({id:i.id,order:i.order.slice()})),started:raw.started,deadline:raw.deadline,pos:raw.pos,answers:raw.answers.slice(),flags:validIds(raw.flags).filter(id=>raw.items.some(i=>i.id===id))}}
function cleanExamHistory(raw){
 if(!Array.isArray(raw))return [];
 return raw.filter(h=>h&&Array.isArray(h.ids)&&h.ids.length===EXAM_COUNT&&new Set(h.ids).size===EXAM_COUNT&&h.ids.every(id=>rows.some(r=>r.id===id))&&Array.isArray(h.answers)&&h.answers.length===EXAM_COUNT&&h.answers.every(a=>a===null||Number.isInteger(a)&&a>=0&&a<4)&&Number.isFinite(h.time)&&Number.isFinite(h.elapsed)&&h.elapsed>=0&&h.elapsed<=EXAM_SECONDS).slice(-30).map(h=>{const flags=validIds(h.flags).filter(id=>h.ids.includes(id));return {ids:h.ids.slice(),answers:h.answers.slice(),flags,time:h.time,elapsed:h.elapsed,score:h.ids.filter((id,i)=>h.answers[i]===rows.find(r=>r.id===id).correct).length};})
}
function drawExam(){
 const quotas=window.SYLLABUS_MODULES.map(m=>{const cat=Number(m[0]),need=m[3],one=rows.filter(r=>window.QUESTION_META[r.id]?.cat===cat&&window.QUESTION_META[r.id]?.bl===1),two=rows.filter(r=>window.QUESTION_META[r.id]?.cat===cat&&window.QUESTION_META[r.id]?.bl===2);return {cat,need,one,two,min:Math.max(0,need-two.length),max:Math.min(need,one.length)}});
 let bl1=16;const chosen=[];for(const [i,q] of quotas.entries()){const future=quotas.slice(i+1),lo=Math.max(q.min,bl1-future.reduce((n,x)=>n+x.max,0)),hi=Math.min(q.max,bl1-future.reduce((n,x)=>n+x.min,0));if(lo>hi)throw Error("Question pool cannot satisfy blueprint");const count=lo+Math.floor(Math.random()*(hi-lo+1));bl1-=count;chosen.push(...shuffle(q.one).slice(0,count),...shuffle(q.two).slice(0,q.need-count));}
 if(bl1!==0||chosen.length!==40||new Set(chosen.map(r=>r.id)).size!==40)throw Error("Blueprint allocation failed");return shuffle(chosen).map(r=>({id:r.id,order:shuffle([0,1,2,3])}));
}
function matchesBlueprint(ids){return ids.length===40&&window.SYLLABUS_MODULES.every(m=>ids.filter(id=>window.QUESTION_META[id]?.cat===Number(m[0])).length===m[3])&&ids.filter(id=>window.QUESTION_META[id]?.bl===1).length===16&&ids.filter(id=>window.QUESTION_META[id]?.bl===2).length===24;}

let timedResult=null,examTick=null;

function startExam(){
 if(state.exam){go("exam");return}
 const now=Date.now();state.exam={items:drawExam(),started:now,deadline:now+EXAM_SECONDS*1000,pos:0,answers:Array(EXAM_COUNT).fill(null),flags:[]};timedResult=null;save();go("exam");
}
function timeRemaining(exam){return Math.max(0,Math.min(EXAM_SECONDS,Math.ceil((exam.deadline-Date.now())/1000)))}
function timerText(seconds){return Math.floor(seconds/60).toString().padStart(2,"0")+":"+(seconds%60).toString().padStart(2,"0")}
function finishExam(){const e=state.exam;if(!e)return;const ended=Math.max(e.started,Math.min(e.deadline,Date.now()));const result={ids:e.items.map(i=>i.id),answers:e.answers.slice(),flags:e.flags.slice(),time:ended,elapsed:Math.floor((ended-e.started)/1000),score:e.items.filter((item,i)=>e.answers[i]===rows.find(r=>r.id===item.id).correct).length};recordAnswered(result.ids.filter((id,i)=>result.answers[i]!==null));state.exam=null;state.examHistory.push(result);state.examHistory=state.examHistory.slice(-30);applyTimedEvidence(state.reviewGaps,result);timedResult=result;save();render();}
function armTimer(){if(examTick!==null){clearInterval(examTick);examTick=null}if(!state.exam)return;const update=()=>{if(!state.exam){clearInterval(examTick);examTick=null;return}const secs=timeRemaining(state.exam);if(secs<=0){finishExam();return}const clock=$("#exam-clock");if(clock){clock.textContent=timerText(secs);clock.classList.toggle("urgent",secs<300)}};examTick=setInterval(update,1000);update()}
function navigateExam(i){if(!state.exam)return;if(timeRemaining(state.exam)===0){finishExam();return}state.exam.pos=i;save();render();main.focus({preventScroll:true})}
