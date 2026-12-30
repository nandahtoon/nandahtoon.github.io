"use strict";
/* Browser-local learning state, validation, migration and persistence. */
const rows=window.LESSONS.map(([id,group,en,mm,ex,exmm,q,qmm,options,correct])=>({id,group,en,mm,ex,exmm,q,qmm,options,correct}));
const key="svc-learning-public-v1";
const groupsForResume={"Foundations":1,"Working smarter":1,"Systems and delivery":1,"Practical operations":1};
const blank=()=>({language:"en",cards:{},read:[],history:[],goal:5,lastLesson:null,activeQuiz:null,exam:null,examHistory:[],syllabusRecall:{},moduleSelected:1,learningMode:null,resume:null,reviewGaps:Object.create(null),answeredIds:[],visualSlideId:null});
let persist=true, state=blank();
function clean(raw){
  const s=blank();if(!raw||typeof raw!=="object")return s;
  s.language=raw.language==="mm"?"mm":"en";
  s.visualSlideId=typeof raw.visualSlideId==="string"&&window.VISUAL_SLIDES.some(slide=>slide.id===raw.visualSlideId)?raw.visualSlideId:null;
  // Preserve an existing valid notebook position during the UI rollback; it is not a score.
  if(typeof raw.bookObjectiveId==="string"&&window.SYLLABUS_PLAN.some(row=>row[0]===raw.bookObjectiveId))s.bookObjectiveId=raw.bookObjectiveId;
  s.read=Array.isArray(raw.read)?[...new Set(raw.read.filter(id=>rows.some(r=>r.id===id)))]:[];
  for(const r of rows){const c=raw.cards?.[r.id];if(c&&Number.isInteger(c.level)&&c.level>=0&&c.level<=4&&Number.isFinite(c.due))s.cards[r.id]={level:c.level,due:c.due,lastCorrectDay:typeof c.lastCorrectDay==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(c.lastCorrectDay)?c.lastCorrectDay:""};}
  s.history=Array.isArray(raw.history)?raw.history.filter(h=>h&&Number.isInteger(h.score)&&Number.isInteger(h.total)&&h.total>0&&h.total<=rows.length&&h.score>=0&&h.score<=h.total&&Number.isFinite(h.time)).slice(-50):[];
  s.history=s.history.map(h=>{const missed=Array.isArray(h.missed)?[...new Set(h.missed.filter(id=>rows.some(r=>r.id===id)))]:[];const validAttempted=Array.isArray(h.attempted)&&h.attempted.length===h.total&&new Set(h.attempted).size===h.total&&h.attempted.every(id=>rows.some(r=>r.id===id))&&missed.every(id=>h.attempted.includes(id))&&h.score===h.total-missed.length;
  return {score:h.score,total:h.total,time:h.time,missed,module:Number.isInteger(h.module)&&h.module>=1&&h.module<=7?h.module:null,...(validAttempted?{attempted:h.attempted.slice()}:{ }),...(validAttempted&&!h.module&&validTrainingTag(h.trainingModule,h.attempted)?{trainingModule:h.trainingModule}:{})};
  });
  s.lastLesson=rows.some(r=>r.id===raw.lastLesson)?raw.lastLesson:null;
  const q=raw.activeQuiz; if(q&&Array.isArray(q.items)&&q.items.length>0&&q.items.length<=rows.length&&new Set(q.items.map(i=>i?.id)).size===q.items.length&&q.items.every(i=>i&&rows.some(r=>r.id===i.id)&&Array.isArray(i.order)&&i.order.length===4&&new Set(i.order).size===4&&i.order.every(x=>Number.isInteger(x)&&x>=0&&x<4))&&Number.isInteger(q.pos)&&q.pos>=0&&q.pos<q.items.length&&Array.isArray(q.selections)&&q.selections.length>=q.pos&&q.selections.length<=q.pos+1&&q.selections.every(x=>Number.isInteger(x)&&x>=0&&x<4)){s.activeQuiz={items:q.items.map(i=>({id:i.id,order:i.order.slice()})),pos:q.pos,selections:q.selections.slice(),module:Number.isInteger(q.module)&&q.module>=1&&q.module<=7?q.module:null,...(!q.module&&validTrainingTag(q.trainingModule,q.items.map(i=>i.id))?{trainingModule:q.trainingModule}:{})};}
  s.exam=cleanExam(raw.exam);s.examHistory=cleanExamHistory(raw.examHistory);s.answeredIds=validIds([...(Array.isArray(raw.answeredIds)?raw.answeredIds:[]),...s.history.flatMap(h=>h.attempted||h.missed),...s.examHistory.flatMap(h=>h.ids.filter((id,i)=>h.answers[i]!==null))]);s.reviewGaps=cleanReviewGaps(raw.reviewGaps,s.examHistory,s.history);s.syllabusRecall=syllabusStatus(raw.syllabusRecall);s.moduleSelected=Number.isInteger(raw.moduleSelected)&&raw.moduleSelected>=1&&raw.moduleSelected<=7?raw.moduleSelected:1;s.learningMode=["module","topic","exam"].includes(raw.learningMode)?raw.learningMode:null;s.goal=[3,5,10].includes(raw.goal)?raw.goal:5;const resume=raw.resume;if(resume&&rows.some(r=>r.id===resume.id)&&["syllabus","topics","examfocus","memory"].includes(resume.origin)&&Array.isArray(resume.trail)&&resume.trail.length<=rows.length&&resume.trail.includes(resume.id)&&new Set(resume.trail).size===resume.trail.length&&resume.trail.every(id=>rows.some(r=>r.id===id)))s.resume={id:resume.id,origin:resume.origin,trail:resume.trail.slice(),module:Number.isInteger(resume.module)&&resume.module>=1&&resume.module<=7?resume.module:1,filter:typeof resume.filter==="string"?resume.filter.slice(0,120):"",group:Object.hasOwn(groupsForResume,resume.group)?resume.group:""};return s;
}
try{state=clean(JSON.parse(localStorage.getItem(key)||"null"))}catch{persist=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{persist=false}}

function due(){return rows.filter(r=>!state.cards[r.id]||state.cards[r.id].due<=Date.now())}

function rollup(){return Object.values(state.cards).filter(x=>x.level>=3).length}
