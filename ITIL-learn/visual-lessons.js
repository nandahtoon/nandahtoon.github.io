"use strict";
/* Presentation mode: visual explanation, workplace application and self-check. */
let visualFocus=false,visualQuery="";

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
      node("p","muted",state.visualSlideId?t("Continue slide ","ဆက်လေ့လာရန် ပုံပြချက် ")+(currentVisualIndex()+1)+"/"+window.VISUAL_SLIDES.length+" · "+t(...window.VISUAL_SLIDES[currentVisualIndex()].title):t("12 original slides across all 10 training modules; diagrams, examples and recall.","သင်တန်း Module ၁၀ ခုအတွက် ပုံဖြင့်ရှင်းပြချက် ၁၂ ခု၊ လက်တွေ့ဥပမာနှင့် ပြန်မှတ်ရန် မေးခွန်းများ။"))),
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
  for(const [i,item] of deck.entries()){
    const option=node("option","",String(i+1).padStart(2,"0")+" · M"+item.module+" — "+t(...item.title));
    option.value=String(i);picker.append(option);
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
  const toolbar=put(node("div","visual-controls"),node("span","chip",t("Slide ","ပုံပြချက် ")+(visualIndex+1)+" / "+deck.length),picker,focus,previous,next,progress,
    node("small","visual-shortcuts",t("Keyboard: ← / → to navigate · Esc to exit focus view","Keyboard: ← / → ဖြင့် ရွှေ့နိုင် · Esc ဖြင့် ပုံပြချက်ကြည့်မုဒ် ပိတ်နိုင်")));
  toolbar.setAttribute("role","group");
  toolbar.setAttribute("aria-label",t("Presentation controls","ပုံပြချက် ထိန်းချုပ်ရန်"));
  const title=put(node("div","visual-slide-head"),put(node("div","visual-title-copy"),
    node("span","eyebrow",t("TRAINING MODULE ","သင်တန်း MODULE ")+slide.module+" · "+trainingModuleName(slide.module)),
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
  main.append(toolbar,put(node("article","card visual-slide"),title,put(node("div","visual-stage"),visualDiagram(slide),explanation)),recall,
    node("p","muted",t("Original learning illustrations, not official slides or exam questions. Self-checks are not scored.","ကိုယ်ပိုင် သင်ယူမှုပုံပြချက်များသာဖြစ်ပြီး Official Slide သို့ စာမေးပွဲမေးခွန်း မဟုတ်ပါ။ ပြန်မှတ်မှုအတွက် အမှတ်မသတ်မှတ်ပါ။")));
}

/* Searchable slide library, grouped by the ten training modules. */
function visualLibraryPage(){
  const deck=window.VISUAL_SLIDES,index=currentVisualIndex();
  section(t("Presentation library","ပုံပြချက် စုစည်းရာ"),t("Find a concept or browse the ten training modules. Opening a slide does not mark it mastered.","အယူအဆတစ်ခု ရှာပါ သို့မဟုတ် သင်တန်း Module ၁၀ ခုအလိုက် ကြည့်ပါ။ ပုံပြချက် ဖွင့်တာနဲ့ ကျွမ်းကျင်ပြီလို့ မသတ်မှတ်ပါ။"));
  const resume=put(node("article","card visual-resume"),put(node("div","visual-title-copy"),node("span","eyebrow",state.visualSlideId?t("LAST OPENED","နောက်ဆုံး ဖွင့်ထားသော ပုံပြချက်"):t("START HERE","ဒီကနေ စလေ့လာပါ")),node("h2","",t(...deck[index].title)),node("p","muted",t("Slide ","ပုံပြချက် ")+(index+1)+" / "+deck.length)),actionButton("play",state.visualSlideId?t("Resume presentation","ပုံပြချက် ဆက်လေ့လာ"):t("Start presentation","ပုံပြချက် စလေ့လာ"),()=>selectVisual(index),"primary"));
  const input=node("input","visual-search");input.type="search";input.id="visual-search";input.value=visualQuery;input.placeholder=t("Search terms or slide titles…","ဝေါဟာရ သို့ ခေါင်းစဉ် ရှာရန်…");
  const label=node("label","",t("Search presentations","ပုံပြချက်များ ရှာရန်"));label.htmlFor=input.id;
  const count=node("p","muted visual-library-count");count.setAttribute("role","status");
  const list=node("div","visual-library-list");
  function fill(){
    list.replaceChildren();const query=visualQuery.trim().toLocaleLowerCase();
    const matches=deck.map((slide,i)=>({slide,i})).filter(({slide})=>!query||[...slide.title,...slide.explain,...slide.nodes.flat(),trainingModuleName(slide.module)].some(value=>value.toLocaleLowerCase().includes(query)));
    count.textContent=matches.length+" / "+deck.length+" "+t("slides","ပုံပြချက်");
    for(const module of [...new Set(matches.map(x=>x.slide.module))]){
      const group=put(node("section","visual-library-group"),node("h2","",t("Training module ","သင်တန်း Module ")+module+" · "+trainingModuleName(module)));
      const grid=node("div","visual-library-grid");
      for(const {slide,i} of matches.filter(x=>x.slide.module===module)){
        const item=button("",()=>selectVisual(i),"visual-library-card");
        item.dataset.slideId=slide.id;item.setAttribute("aria-label",t("Open slide ","ပုံပြချက် ဖွင့်ရန် ")+(i+1)+": "+t(...slide.title));
        const meta=put(node("span","visual-library-meta"),node("span","chip",t("Slide ","ပုံပြချက် ")+(i+1)),...(state.visualSlideId===slide.id?[node("span","visual-last-tag",t("Last opened","နောက်ဆုံး ဖွင့်ထားသည်"))]:[]));
        const icons=node("span","visual-library-icons");icons.setAttribute("aria-hidden","true");
        for(const [term] of slide.nodes.slice(0,4))icons.append(visualSymbol(term));
        item.append(meta,icons,node("strong","",t(...slide.title)),node("small","muted",slide.nodes.map(x=>x[0]).join(" · ")));grid.append(item);
      }
      group.append(grid);list.append(group);
    }
    if(!matches.length)list.append(put(node("article","card"),node("p","muted",t("No matching presentations.","ကိုက်ညီသော ပုံပြချက် မတွေ့ပါ။")),actionButton("close",t("Clear search","ရှာဖွေမှု ရှင်းရန်"),()=>{visualQuery="";input.value="";fill();input.focus()},"ghost")));
  }
  input.oninput=()=>{visualQuery=input.value;fill()};
  main.append(resume,put(node("div","card visual-filter"),label,input,count),list);fill();
}
