"use strict";
/* Notebook reader: stable objective IDs, independent of assessment state. */
let notebookDirection="";
function notebookPages(){
 const byId=new Map(window.SYLLABUS_PLAN.map(row=>[row[0],row]));
 return window.TRAINING_RECAPS.flatMap(([module,en,mm,ids])=>ids.map(id=>({module,row:byId.get(id)}))).filter(p=>p.row);
}
function notebookIndex(){return Math.max(0,notebookPages().findIndex(p=>p.row[0]===state.bookObjectiveId))}
function openNotebook(index){
 if(state.exam){go("exam");return}
 const pages=notebookPages(),old=notebookIndex(),next=index===undefined?old:index;
 if(!Number.isInteger(next)||next<0||next>=pages.length)return;
 notebookDirection=view==="book"&&next!==old?(next>old?"forward":"backward"):"";
 state.bookObjectiveId=pages[next].row[0];save();go("book");
}
function notebookEntry(){
 const pages=notebookPages(),page=pages[notebookIndex()];
 const cover=put(node("div","notebook-cover-art"),node("span","cover-edition","FOUNDATION"),node("strong","cover-name","ITIL"),node("span","cover-edition","STUDY NOTES"),node("span","cover-rule"));cover.setAttribute("aria-hidden","true");
 return put(node("article","notebook-entry"),cover,
  put(node("div","next-copy"),node("div","eyebrow",t("READ & REMEMBER","စာဖတ်၍ မှတ်မိရန်")),
   node("h2","",t("Study notebook","လေ့လာရေး မှတ်စုစာအုပ်")),
   node("p","muted",state.bookObjectiveId?t("Continue page ","ဆက်ဖတ်ရန် စာမျက်နှာ ")+(notebookIndex()+1)+"/"+pages.length+" · "+t(page.row[3],page.row[4]):t("95 bilingual pages · 10 chapters · saved reading position","နှစ်ဘာသာ စာမျက်နှာ ၉၅ · အခန်း ၁၀ · ဖတ်လက်စနေရာ သိမ်းထားနိုင်သည်"))),
  actionButton("play",t("Open study notebook","မှတ်စုစာအုပ် ဖွင့်ရန်"),()=>openNotebook(),"primary notebook-open"));
}
function notebookNav(index,total,cls){
 const back=actionButton("prev",t("Previous notebook page","ယခင်စာမျက်နှာ"),()=>openNotebook(index-1),"ghost");
 const next=actionButton("next",t("Next notebook page","နောက်စာမျက်နှာ"),()=>openNotebook(index+1),"primary");
 back.disabled=index===0;next.disabled=index===total-1;
 const n=put(node("div",cls),back,node("span","notebook-page-count",t("Page ","စာမျက်နှာ ")+(index+1)+" / "+total),next);
 n.setAttribute("role","group");n.setAttribute("aria-label",t("Notebook page navigation","မှတ်စုစာအုပ် စာမျက်နှာပြောင်းရန်"));return n;
}
function notebookPage(){
 const pages=notebookPages(),index=notebookIndex(),{module,row}=pages[index],id=row[0],note=OBJECTIVE_NOTE_MAP.get(id);
 const readerTitle=put(node("div","notebook-heading"),put(node("div","notebook-heading-copy"),node("div","eyebrow",t("ITIL FOUNDATION · STUDY EDITION","ITIL FOUNDATION · လေ့လာရေးစာအုပ်")),node("h1","",t("Study notebook","လေ့လာရေး မှတ်စုစာအုပ်"))),put(node("span","notebook-saved"),icon("check"),node("span","",t("Place saved","ဖတ်လက်စ သိမ်းထားသည်"))));main.append(readerTitle);
 const picker=node("select","notebook-picker");picker.id="notebook-picker";picker.setAttribute("aria-label",t("Choose notebook chapter and page","အခန်းနှင့် စာမျက်နှာ ရွေးပါ"));
 for(const [num] of window.TRAINING_RECAPS){
  const g=node("optgroup");g.label=t("Chapter ","အခန်း ")+num+" · "+trainingModuleName(num);
  pages.forEach((p,i)=>{if(p.module===num){const opt=node("option","",String(i+1).padStart(2,"0")+" · "+p.row[0]+" · "+t(p.row[3],p.row[4]));opt.value=p.row[0];g.append(opt)}});picker.append(g);
 }
 picker.value=id;picker.onchange=()=>openNotebook(pages.findIndex(p=>p.row[0]===picker.value));
 const toolbar=put(node("div","notebook-toolbar"),actionButton("back",t("Back to learning modes","လေ့လာနည်းများသို့ ပြန်ရန်"),()=>go("learn"),"ghost"),picker,notebookNav(index,pages.length,"notebook-nav"));
 const spread=node("article","notebook-spread"+(notebookDirection?" notebook-"+notebookDirection:""));notebookDirection="";spread.dataset.bookObjective=id;
 const opposite=node("p","",t(note[2],note[1]));opposite.lang=t("my","en");
 const left=put(node("section","notebook-leaf notebook-main"),node("div","notebook-running",t("CHAPTER ","အခန်း ")+String(module).padStart(2,"0")+" · "+trainingModuleName(module)),
  put(node("div","notebook-meta"),node("span","notebook-id",id),node("span","notebook-bl",row[2]===1?t("Remember","မှတ်မိရန်"):t("Understand","နားလည်ရန်"))),
  node("h2","notebook-title",t(row[3],row[4])),
  node("div","notebook-label",t("Key idea","အဓိကအယူအဆ")),
  node("p","notebook-explanation",t(note[1],note[2])),
  put(node("details","notebook-translation"),node("summary","",t("မြန်မာလို ဖတ်ရန်","Read in English")),opposite),
  node("div","notebook-folio",t("Study note","လေ့လာမှု မှတ်စု")+" · "+(index+1)));
 const recall=put(node("details","notebook-recall"),node("summary","",t("Check my explanation","မိမိရှင်းပြချက် စစ်ရန်")),node("p","",t(note[5],note[6])));
 const right=put(node("section","notebook-leaf notebook-notes"),node("div","notebook-running",t("ACTIVE RECALL","မကြည့်ဘဲ ပြန်မှတ်ရန်")),
  node("h3","notebook-question",t(note[3],note[4])),node("p","muted",t("Say it in your own words before opening the answer.","အဖြေ မဖွင့်ခင် ကိုယ့်စကားနဲ့ ပြန်ရှင်းကြည့်ပါ။")),recall);
 const visualIndex=window.VISUAL_SLIDES.findIndex(slide=>slide.objectives.includes(id));
 if(visualIndex>=0){
  const slide=window.VISUAL_SLIDES[visualIndex],figure=put(node("div","notebook-figure"),node("div","notebook-label",t("Visual memory cue","ပုံဖြင့် မှတ်ဉာဏ်ကူ")),node("strong","",t(...slide.title)));
  const chips=node("div","notebook-terms");for(const term of slide.nodes)chips.append(node("span","",t(term[0],term[0]+" · "+term[2])));figure.append(chips);
  figure.append(put(node("div","notebook-link-row"),actionButton("slides",t("Open related visual presentation","ဆက်စပ်ပုံပြချက် ဖွင့်ရန်"),()=>selectVisual(visualIndex),"ghost"),node("small","",t("Open the diagram and example","Diagram နှင့် ဥပမာ ကြည့်ရန်"))));right.append(figure);
 }
 right.append(put(node("div","notebook-link-row"),actionButton("learn",t("Open full syllabus objective","သင်ရိုးအချက် အပြည့်အစုံ ဖွင့်ရန်"),()=>recapObjective(id),"ghost"),node("small","",t("Full lesson and practice links","သင်ခန်းစာ အပြည့်နှင့် လေ့ကျင့်ရန်"))),node("div","notebook-folio",t("Recall note","ပြန်မှတ်ရန် မှတ်စု")+" · "+(index+1)));
 const binding=node("div","notebook-binding");binding.setAttribute("aria-hidden","true");for(let i=0;i<8;i++)binding.append(node("i","notebook-loop"));spread.append(left,right,binding);
 // Horizontal touch gestures only, never steal scrolling or interactive controls.
 let swipe=null;spread.addEventListener("pointerdown",e=>{if(e.pointerType!=="touch"||!e.isPrimary||e.target.closest("button,a,summary,details,input,select,textarea"))return;swipe={x:e.clientX,y:e.clientY,id:e.pointerId}});spread.addEventListener("pointercancel",()=>{swipe=null});spread.addEventListener("pointerup",e=>{if(!swipe||e.pointerId!==swipe.id)return;const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;if(Math.abs(dx)>72&&Math.abs(dx)>1.7*Math.abs(dy)&&!window.getSelection()?.toString())openNotebook(index+(dx<0?1:-1))});
 main.append(toolbar,spread,notebookNav(index,pages.length,"notebook-bottom-nav"),node("p","notebook-disclaimer muted",t("Swipe sideways or use the arrows to turn pages. Independent study notes · 95 objectives · not an exam score.","ဘေးတိုက်ပွတ်၍ သို့ မြားနှိပ်၍ စာမျက်နှာလှန်နိုင်သည်။ ကိုယ်ပိုင်လေ့လာရေးမှတ်စု · သင်ရိုးအချက် ၉၅ ခု · စာမေးပွဲအမှတ် မဟုတ်ပါ။")));
}
document.addEventListener("keydown",event=>{
 if(view!=="book"||state.exam||document.querySelector("dialog[open]")||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.defaultPrevented||event.repeat||event.target?.closest?.("input,select,textarea,button,a,summary,[contenteditable]"))return;
 if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();openNotebook(notebookIndex()+(event.key==="ArrowRight"?1:-1))}
});
