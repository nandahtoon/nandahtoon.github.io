"use strict";
/* Presentation mode: visual explanation, workplace application and self-check. */
let visualFocus=false,visualQuery="",visualModuleFilter=0;
function visualObjectiveIds(slide){const known=new Set(window.SYLLABUS_PLAN.map(r=>r[0]));return [...new Set((slide.objectives||[]).filter(id=>known.has(id)))]}
function visualMappedCount(slides){return new Set(slides.flatMap(visualObjectiveIds)).size}
function visualModuleTarget(num){return window.TRAINING_RECAPS.find(r=>r[0]===num)?.[3]?.length||0}

function currentVisualIndex(){const index=window.VISUAL_SLIDES.findIndex(slide=>slide.id===state.visualSlideId);return Math.max(0,index)}
function syncVisualFocus(){
  if(view!=="visual"||state.exam)visualFocus=false;
  document.body.classList.toggle("presentation-focus",visualFocus);
}
function toggleVisualFocus(){
  if(view!=="visual"||state.exam)return;
  visualFocus=!visualFocus;render();window.scrollTo(0,0);
  main.querySelector(".visual-focus-toggle")?.focus({preventScroll:true});
}
document.addEventListener("keydown",event=>{
  if(view!=="visual"||state.exam||document.querySelector("dialog[open]")||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.defaultPrevented)return;
  if(event.key==="Escape"&&visualFocus){event.preventDefault();toggleVisualFocus();return}
  if(event.target?.closest?.("input,select,textarea,button,a,summary,[contenteditable]")||event.repeat)return;
  if(event.key==="ArrowRight"||event.key==="ArrowLeft"){event.preventDefault();selectVisual(currentVisualIndex()+(event.key==="ArrowRight"?1:-1))}
});

function visualEntry(){
  return put(node("article","card next-card visual-entry"),
    put(node("div","next-icon purple"),icon("learn")),
    put(node("div","next-copy"),
      node("div","eyebrow",t("VISUAL STUDY","ပုံဖြင့် သင်ယူရန်")),
      node("h2","",t("Visual presentations","ပုံဖြင့် ရှင်းပြသော သင်ခန်းစာများ")),
      node("p","muted",state.visualSlideId?t("Continue slide ","ဆက်လေ့လာရန် ပုံပြချက် ")+(currentVisualIndex()+1)+"/"+window.VISUAL_SLIDES.length+" · "+t(...window.VISUAL_SLIDES[currentVisualIndex()].title):window.VISUAL_SLIDES.length+t(" original slides · 10 training modules · "," ကိုယ်ပိုင်ပုံပြချက် · သင်တန်း Module ၁၀ · ")+visualMappedCount(window.VISUAL_SLIDES)+"/"+window.SYLLABUS_PLAN.length+t(" objectives mapped"," သင်ရိုးအချက်များ ချိတ်ဆက်ထားသည်"))),
    actionButton("slides",t("Open visual presentations","ပုံဖြင့် သင်ခန်းစာ ဖွင့်ရန်"),()=>openVisual(),"ghost"));
}

function openVisual(module){
  if(state.exam){go("exam");return}
  if(Number.isInteger(module)){
    const first=window.VISUAL_SLIDES.findIndex(slide=>slide.module===module);
    if(first>=0){selectVisual(first);return}
  }
  selectVisual(currentVisualIndex());
}

function selectVisual(index){
  if(state.exam){go("exam");return}
  if(!Number.isInteger(index)||index<0||index>=window.VISUAL_SLIDES.length)return;
  state.visualSlideId=window.VISUAL_SLIDES[index].id;
  save();go("visual");
}

function visualPage(){
  const deck=window.VISUAL_SLIDES,visualIndex=currentVisualIndex(),slide=deck[visualIndex];
  section(t("Visual presentations","ပုံဖြင့် ရှင်းပြသော သင်ခန်းစာများ"),
    t("Study one visual at a time. These original diagrams complement, rather than replace, the full syllabus lessons.","တစ်ခါလျှင် ပုံပြချက်တစ်ခုစီ လေ့လာပါ။ ဒီပုံပြချက်တွေက သင်ရိုးအပြည့်အစုံကို အားဖြည့်ဖို့ပါ၊ အစားထိုးတာ မဟုတ်ပါ။"));
  const picker=node("select","visual-picker");
  picker.setAttribute("aria-label",t("Choose a presentation slide","ပုံဖြင့် သင်ခန်းစာ ရွေးချယ်ရန်"));
  for(const num of [...new Set(deck.map(s=>s.module))]){
    const group=node("optgroup");group.label="M"+num+" · "+trainingModuleName(num);
    for(const [i,item] of deck.entries())if(item.module===num){const option=node("option","",String(i+1).padStart(2,"0")+" · "+t(...item.title));option.value=String(i);group.append(option)}picker.append(group);
  }
  picker.value=String(visualIndex);
  picker.onchange=()=>selectVisual(Number(picker.value));
  const previous=actionButton("prev",t("Previous slide","ယခင် ပုံပြချက်"),()=>selectVisual(visualIndex-1),"ghost");
  previous.disabled=visualIndex===0;
  const next=actionButton("next",t("Next slide","နောက် ပုံပြချက်"),()=>selectVisual(visualIndex+1),"primary");
  next.disabled=visualIndex===deck.length-1;
  const focus=actionButton(visualFocus?"focusOff":"focus",visualFocus?t("Exit focus","ပုံပြချက်ကြည့်မုဒ် ပိတ်ရန်"):t("Focus view","ပုံပြချက်ကိုသာ ကြည့်ရန်"),toggleVisualFocus,"ghost visual-focus-toggle");
  focus.setAttribute("aria-pressed",String(visualFocus));
  const progress=node("progress","visual-progress");progress.max=deck.length;progress.value=visualIndex+1;progress.setAttribute("aria-label",t("Presentation position","ပုံပြချက် အစဉ်"));
  const toolbar=put(node("div","visual-controls"),node("span","chip",t("Slide ","ပုံပြချက် ")+(visualIndex+1)+" / "+deck.length),picker,previous,focus,next,progress,
    node("small","visual-shortcuts",t("Keyboard: ← / → to navigate · Esc to exit focus view","Keyboard: ← / → ဖြင့် ရွှေ့နိုင် · Esc ဖြင့် ပုံပြချက်ကြည့်မုဒ် ပိတ်နိုင်")));
  toolbar.setAttribute("role","group");
  toolbar.setAttribute("aria-label",t("Presentation controls","ပုံပြချက် ထိန်းချုပ်ရန်"));
  const title=put(node("div","visual-slide-head"),put(node("div","visual-title-copy"),
    node("span","eyebrow",t("TRAINING MODULE ","သင်တန်း MODULE ")+slide.module+" · "+trainingModuleName(slide.module)+" · "+visualObjectiveIds(slide).length+t(" objectives mapped"," သင်ရိုးအချက် ချိတ်ထားသည်")),
    node("h2","",t(...slide.title))),actionButton("grid",t("Browse all slides","ပုံပြချက်အားလုံး ရှာရန်"),()=>go("visual-index"),"ghost visual-browse"));
  const explanation=put(node("aside","visual-explanation"),
    node("div","eyebrow",t("UNDERSTAND","နားလည်ရန်")),
    node("h3","",t("What it means","ဘာကိုဆိုလိုသလဲ")),
    node("p","",t(...slide.explain)),
    put(node("div","visual-example"),node("div","eyebrow",t("WORKPLACE EXAMPLE","လုပ်ငန်းခွင် ဥပမာ")),
      node("p","",t(...slide.example))));
  const recall=put(node("article","card visual-recall"),
    node("h3","",t("Explain it without looking","မကြည့်ဘဲ ပြန်ရှင်းပြပါ")),
    node("p","",t(...slide.question)),
    put(node("details","visual-answer"),node("summary","",t("Reveal suggested answer","နမူနာအဖြေ ကြည့်ရန်")),
      node("p","",t(...slide.answer))),
    put(node("div","actions"),
      actionButton("learn",t("Study the full training module","သင်တန်း Module အပြည့်အစုံ လေ့လာရန်"),()=>openTrainingRecap(slide.module),"ghost"),
      actionButton("quiz",t("Practice this module","Module စမ်းဖြေမယ်"),()=>startTrainingCheckpoint(slide.module),"primary")));
  const related=recapLinks(visualObjectiveIds(slide));related.classList.add("visual-objective-links");
  recall.append(node("small","visual-action-hint",t("Book: full module · checklist: practice","စာအုပ်ပုံ: Module အပြည့် · စာရင်းပုံ: စမ်းဖြေ")));
  const footerPrev=actionButton("prev",t("Previous presentation","ယခင် ပုံဖြင့်ရှင်းပြချက်"),()=>selectVisual(visualIndex-1),"ghost");footerPrev.disabled=visualIndex===0;
  const footerNext=actionButton("next",t("Next presentation","နောက် ပုံဖြင့်ရှင်းပြချက်"),()=>selectVisual(visualIndex+1),"primary");footerNext.disabled=visualIndex===deck.length-1;
  const footerNav=put(node("div","visual-footer-nav"),footerPrev,node("span","muted",t("Slide ","ပုံပြချက် ")+(visualIndex+1)+" / "+deck.length),footerNext);footerNav.setAttribute("role","group");footerNav.setAttribute("aria-label",t("Continue presentation","ပုံပြချက် ဆက်လေ့လာရန်"));
  main.append(toolbar,put(node("article","card visual-slide"),title,put(node("div","visual-stage"),visualDiagram(slide),explanation),related),recall,footerNav,
    node("p","muted",t("Original learning illustrations, not official slides or exam questions. Self-checks are not scored.","ကိုယ်ပိုင် သင်ယူမှုပုံပြချက်များသာဖြစ်ပြီး Official Slide သို့ စာမေးပွဲမေးခွန်း မဟုတ်ပါ။ ပြန်မှတ်မှုအတွက် အမှတ်မသတ်မှတ်ပါ။")));
}

/* Searchable slide library, grouped by the ten training modules. */
function visualLibraryPage(){
 const deck=window.VISUAL_SLIDES,index=currentVisualIndex(),modules=[...new Set(deck.map(s=>s.module))].sort((a,b)=>a-b);
 const total=window.SYLLABUS_PLAN.length,mapped=visualMappedCount(deck);
 section(t("Presentation library","ပုံပြချက် စုစည်းရာ"),t("Explore the course by training module or syllabus objective. Mapping does not mean mastery.","သင်တန်း Module သို့မဟုတ် သင်ရိုးအချက်ဖြင့် ပုံပြချက်များ ရှာပါ။ ချိတ်ဆက်ထားခြင်းသည် ကျွမ်းကျင်မှုမဟုတ်ပါ။"));
 const resume=put(node("article","card visual-resume"),put(node("div","visual-title-copy"),node("span","eyebrow",state.visualSlideId?t("LAST OPENED","နောက်ဆုံး ဖွင့်ထားသော ပုံပြချက်"):t("START HERE","ဒီကနေ စလေ့လာပါ")),node("h2","",t(...deck[index].title)),node("p","muted",t("Slide ","ပုံပြချက် ")+(index+1)+" / "+deck.length)),actionButton("play",state.visualSlideId?t("Resume presentation","ပုံပြချက် ဆက်လေ့လာ"):t("Start presentation","ပုံပြချက် စလေ့လာ"),()=>selectVisual(index),"primary"));
 const coverage=put(node("div","visual-coverage-strip"),node("span","visual-coverage-value",mapped+"/"+total),put(node("span","visual-coverage-copy"),node("strong","",t("Syllabus objectives mapped","သင်ရိုးအချက်များ ချိတ်ထားသည်")),node("small","muted",deck.length+t(" slides from 10 modules · not a score"," ပုံပြချက် · Module ၁၀ ခု · အမှတ်မဟုတ်ပါ"))));coverage.dataset.mapped=String(mapped);coverage.dataset.total=String(total);
 const input=node("input","visual-search");input.type="search";input.id="visual-search";input.value=visualQuery;input.placeholder=t("Term, slide title, or objective ID…","ဝေါဟာရ၊ ခေါင်းစဉ် သို့မဟုတ် သင်ရိုးအမှတ်…");
 const label=node("label","",t("Search presentations","ပုံပြချက်များ ရှာရန်"));label.htmlFor=input.id;
 const filter=node("select","visual-module-filter");filter.id="visual-module-filter";filter.setAttribute("aria-label",t("Filter by training module","သင်တန်း Module အလိုက် စစ်ရန်"));
 const all=node("option","",t("All modules","Module အားလုံး"));all.value="0";filter.append(all);
 for(const num of modules){const option=node("option","","M"+num+" · "+trainingModuleName(num)+" ("+deck.filter(s=>s.module===num).length+")");option.value=String(num);filter.append(option)}
 if(!modules.includes(visualModuleFilter))visualModuleFilter=0;filter.value=String(visualModuleFilter);
 const filterLabel=node("label","",t("Training module","သင်တန်း Module"));filterLabel.htmlFor=filter.id;
 const count=node("p","muted visual-library-count");count.setAttribute("role","status");
 const list=node("div","visual-library-list");
 function reset(){visualQuery="";visualModuleFilter=0;input.value="";filter.value="0";fill();input.focus()}
 const clear=actionButton("close",t("Clear presentation filters","ပုံပြချက် စစ်ထုတ်မှု ရှင်းရန်"),reset,"ghost visual-filter-clear");
 function fill(){
  list.replaceChildren();const query=visualQuery.trim().toLocaleLowerCase();
  const matches=deck.map((slide,i)=>({slide,i})).filter(({slide})=>{
   if(visualModuleFilter&&slide.module!==visualModuleFilter)return false;
   const ids=visualObjectiveIds(slide),objectiveRows=window.SYLLABUS_PLAN.filter(r=>ids.includes(r[0])),training=window.TRAINING_RECAPS.find(r=>r[0]===slide.module);
   if(window.SYLLABUS_PLAN.some(r=>r[0]===query))return ids.includes(query);
   const terms=[...slide.title,...slide.explain,...slide.nodes.flat(),...ids,...objectiveRows.flatMap(r=>[r[3],r[4]]),training?.[1]||"",training?.[2]||""];
   return !query||terms.some(value=>String(value).toLocaleLowerCase().includes(query));
  });
  count.textContent=matches.length+" / "+deck.length+" "+t("slides","ပုံပြချက်")+" · "+visualMappedCount(matches.map(x=>x.slide))+t(" objectives in results"," ရလဒ်တွင် သင်ရိုးအချက်");clear.disabled=!visualQuery&&!visualModuleFilter;
  for(const module of modules.filter(num=>matches.some(x=>x.slide.module===num))){
   const moduleDeck=deck.filter(s=>s.module===module),moduleResults=matches.filter(x=>x.slide.module===module);
   const group=put(node("section","visual-library-group"),node("h2","",t("Training module ","သင်တန်း Module ")+module+" · "+trainingModuleName(module)),node("p","muted visual-group-meta",moduleResults.length+"/"+moduleDeck.length+t(" slides · "," ပုံပြချက် · ")+visualMappedCount(moduleDeck)+"/"+visualModuleTarget(module)+t(" module objectives mapped"," Module သင်ရိုးအချက် ချိတ်ထားသည်")));
   group.dataset.visualModule=String(module);const grid=node("div","visual-library-grid");
   for(const {slide,i} of moduleResults){
    const item=button("",()=>selectVisual(i),"visual-library-card");item.dataset.slideId=slide.id;item.setAttribute("aria-label",t("Open slide ","ပုံပြချက် ဖွင့်ရန် ")+(i+1)+": "+t(...slide.title));
    const meta=put(node("span","visual-library-meta"),node("span","chip",t("Slide ","ပုံပြချက် ")+(i+1)),...(state.visualSlideId===slide.id?[node("span","visual-last-tag",t("Last opened","နောက်ဆုံး ဖွင့်ထားသည်"))]:[]));
    const icons=node("span","visual-library-icons");icons.setAttribute("aria-hidden","true");for(const [term] of slide.nodes.slice(0,4))icons.append(visualSymbol(term));
    const objectives=visualObjectiveIds(slide);item.dataset.objectiveCount=String(objectives.length);item.append(meta,icons,node("strong","",t(...slide.title)),node("small","muted visual-library-terms",slide.nodes.map(x=>x[0]).join(" · ")),node("small","visual-library-objectives",objectives.join(" · ")));grid.append(item);
   }group.append(grid);list.append(group);
  }
  if(!matches.length)list.append(put(node("article","card"),node("p","muted",t("No matching presentations.","ကိုက်ညီသော ပုံပြချက် မတွေ့ပါ။")),actionButton("close",t("Clear search","ရှာဖွေမှု ရှင်းရန်"),reset,"ghost")));
 }
 input.oninput=()=>{visualQuery=input.value;fill()};filter.onchange=()=>{visualModuleFilter=Number(filter.value);fill()};
 main.append(coverage,resume,put(node("div","card visual-filter"),put(node("div","visual-filter-fields"),put(node("div","visual-filter-field"),label,input),put(node("div","visual-filter-field"),filterLabel,filter),clear),count),list);fill();
}
