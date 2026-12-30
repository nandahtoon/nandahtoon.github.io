"use strict";
/* Presentation mode: visual explanation, workplace application and self-check. */
let visualIndex=0,visualFocus=false;
const VISUAL_SYMBOLS={"box":"M3 7l9-4 9 4v10l-9 4-9-4V7zm0 0 9 4 9-4M12 11v10","person":"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-2a8 8 0 0 1 16 0v2","people":"M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm6 0a3 3 0 1 0 0-6M2 20v-2a7 7 0 0 1 14 0v2m1-7a6 6 0 0 1 5 6v1","target":"M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5m-5 0 8-8m0 0v5m0-5h-5","check":"M4 12l5 5L20 6","value":"M12 3l8 5-3 10-5 3-5-3L4 8zM8 12l3 3 5-6","building":"M3 21h18M5 21V5h14v16M9 9h2m2 0h2M9 13h2m2 0h2M10 21v-4h4v4","wallet":"M3 5h16a2 2 0 0 1 2 2v11H3zM3 5l14-2v2m4 5h-6v5h6m-4-2.5h.01","compass":"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm4 5-2 6-6 2 2-6z","shield":"M12 3l8 4v6c0 4-3 7-8 9-5-2-8-5-8-9V7zM8 12l3 3 5-6","chain":"M8 7l2-2a5 5 0 0 1 7 7l-2 2M16 17l-2 2a5 5 0 0 1-7-7l2-2m0 5 6-6","tools":"M14 4a6 6 0 0 0-6 8L3 17l4 4 5-5a6 6 0 0 0 8-6l-4 4-4-4z","cycle":"M20 7a9 9 0 0 0-15-1L3 9m0-5v5h5M4 17a9 9 0 0 0 15 1l2-3m0 5v-5h-5","search":"M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm4 11 6 6","eye":"M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z","network":"M12 4v6M4 19v-6h16v6M12 13v6M9 1h6v3H9zM1 19h6v4H1zm8 0h6v4H9zm8 0h6v4h-6z","layers":"M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5","gear":"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3","pencil":"M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4","download":"M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4","arrow":"M3 8h17m-6-5 6 5-6 5M21 16H4m6-5-6 5 6 5","headset":"M4 13v-2a8 8 0 0 1 16 0v2M4 12h3v7H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zm16 0h-3v7h3a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2zM17 19v2h-5","list":"M5 5h3m3 0h10M5 12h3m3 0h10M5 19h3m3 0h10","chart":"M3 3v18h18M7 16v-4m5 4V8m5 8V5","clock":"M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 4v5l4 2","chip":"M6 6h12v12H6zM9 9h6v6H9zM3 9h3m-3 6h3m12-6h3m-3 6h3M9 3v3m6-3v3m-6 12v3m6-3v3","bubble":"M3 4h18v12h-9l-5 4v-4H3zM7 8h10m-10 4h7","idea":"M9 18v-3a6 6 0 1 1 6 0v3zm0 3h6M12 1v1m-8 3 1 1m14-1-1 1","brain":"M12 4a4 4 0 0 0-7 2 4 4 0 0 0-2 7 4 4 0 0 0 4 6c1 3 5 3 5 0V4zm0 0a4 4 0 0 1 7 2 4 4 0 0 1 2 7 4 4 0 0 1-4 6c-1 3-5 3-5 0M7 9h2m6 0h2M7 15h2m6 0h2","star":"M12 2l3 7 8 1-6 5 2 7-7-4-7 4 2-7-6-5 8-1z","play":"M7 4l14 8-14 8z","calendar":"M3 6h18v15H3zM7 3v6m10-6v6M3 11h18"};
const VISUAL_TERM_SYMBOLS={"Output":"box","Use":"person","Outcome":"target","Value":"value","Provider":"building","Customer":"target","User":"person","Sponsor":"wallet","Guiding principles":"compass","Governance":"shield","Value chain":"chain","Practices":"tools","Continual improvement":"cycle","Engage stakeholders":"people","Evaluate":"search","Direct":"compass","Monitor":"eye","Focus on value":"value","Start where you are":"chart","Progress iteratively with feedback":"cycle","Collaborate and promote visibility":"people","Think and work holistically":"network","Keep it simple and practical":"layers","Optimize and automate":"gear","Discover":"search","Design":"pencil","Acquire":"download","Build":"tools","Transition":"arrow","Operate":"gear","Deliver":"box","Support":"headset","Activity":"play","Practice":"tools","12 general management practices":"building","22 product/service management practices":"layers","Demand":"bubble","Review":"search","Fulfil":"box","Confirm":"check","Vision":"compass","Current state":"chart","Target state":"target","Plan":"calendar","Act":"play","Assess progress":"chart","Keep relevant":"cycle","Organizations and people":"people","Information and technology":"chip","Partners and suppliers":"chain","Value streams and processes":"network","Creation":"pencil","Curation":"layers","Clarification":"idea","Cognition":"brain","Communication":"bubble","Coordination":"network","ITIL":"value","PRINCE2":"calendar","PRINCE2 Agile":"cycle","DevOps":"gear"};

function visualSymbol(term){
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),path=document.createElementNS(ns,"path");
  svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("class","visual-symbol");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");
  path.setAttribute("d",VISUAL_SYMBOLS[VISUAL_TERM_SYMBOLS[term]||"layers"]);path.setAttribute("fill","none");path.setAttribute("stroke","currentColor");path.setAttribute("stroke-width","1.65");path.setAttribute("stroke-linecap","round");path.setAttribute("stroke-linejoin","round");
  svg.append(path);return svg;
}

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
  if(event.key==="ArrowRight"||event.key==="ArrowLeft"){event.preventDefault();selectVisual(visualIndex+(event.key==="ArrowRight"?1:-1))}
});

function visualEntry(){
  return put(node("article","card next-card visual-entry"),
    put(node("div","next-icon purple"),icon("learn")),
    put(node("div","next-copy"),
      node("div","eyebrow",t("VISUAL STUDY","ပုံဖြင့် သင်ယူရန်")),
      node("h2","",t("Visual presentations","ပုံဖြင့် ရှင်းပြသော သင်ခန်းစာများ")),
      node("p","muted",t("12 original slides across all 10 training modules; diagrams, examples and recall.","သင်တန်း Module ၁၀ ခုအတွက် ပုံဖြင့်ရှင်းပြချက် ၁၂ ခု၊ လက်တွေ့ဥပမာနှင့် ပြန်မှတ်ရန် မေးခွန်းများ။"))),
    button(t("Open visual presentations","ပုံဖြင့် သင်ခန်းစာ ဖွင့်ရန်"),()=>openVisual(),"ghost"));
}

function openVisual(module){
  if(state.exam){go("exam");return}
  if(Number.isInteger(module)){
    const first=window.VISUAL_SLIDES.findIndex(slide=>slide.module===module);
    if(first>=0)visualIndex=first;
  }
  go("visual");
}

function selectVisual(index){
  if(state.exam){go("exam");return}
  if(!Number.isInteger(index)||index<0||index>=window.VISUAL_SLIDES.length)return;
  visualIndex=index;
  go("visual");
}

function visualDiagram(slide){
  const isFlow=slide.layout==="flow";
  const figure=node("figure","visual-figure visual-"+slide.layout);
  const caption=put(node("figcaption","visual-caption"),
    node("span","eyebrow",t("CONCEPT MAP","အယူအဆ ပုံပြချက်")),
    node("strong","",slide.layout==="flow"?t("Follow the relationship","ဆက်စပ်ပုံကို ကြည့်ပါ"):slide.layout==="compare"?t("Compare the concepts","အယူအဆများ နှိုင်းယှဉ်ပါ"):t("See the connections","ဆက်စပ်ချက်များ ကြည့်ပါ")));
  const list=node(isFlow?"ol":"ul","visual-nodes");list.setAttribute("role","list");
  for(const [i,[term,en,mm]] of slide.nodes.entries()){
    const marker=put(node("span","visual-node-symbol"),visualSymbol(term));
    if(isFlow){const number=node("span","visual-node-number",String(i+1).padStart(2,"0"));number.setAttribute("aria-hidden","true");marker.append(number)}
    const item=put(node("li","visual-node"),marker,
      put(node("div","visual-node-copy"),node("strong","visual-term",term),node("p","",t(en,mm))));
    list.append(item);
  }
  figure.append(caption);
  if(slide.layout==="map")figure.append(put(node("div","visual-map-hub"),visualSymbol(slide.module===2?"Provider":"Value"),node("strong","",slide.module===2?t("Service relationship","ဝန်ဆောင်မှုဆက်ဆံရေး"):t("ITIL Value System","ITIL တန်ဖိုးစနစ်"))));
  figure.append(list,node("p","visual-note",t(...slide.note)));
  return figure;
}

function visualPage(){
  const deck=window.VISUAL_SLIDES,slide=deck[visualIndex]||deck[0];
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
  const previous=button(t("Previous slide","ယခင် ပုံပြချက်"),()=>selectVisual(visualIndex-1),"ghost");
  previous.disabled=visualIndex===0;
  const next=button(t("Next slide","နောက် ပုံပြချက်"),()=>selectVisual(visualIndex+1),"primary");
  next.disabled=visualIndex===deck.length-1;
  const focus=button(visualFocus?t("Exit focus","ပုံပြချက်ကြည့်မုဒ် ပိတ်ရန်"):t("Focus view","ပုံပြချက်ကိုသာ ကြည့်ရန်"),toggleVisualFocus,"ghost visual-focus-toggle");
  focus.setAttribute("aria-pressed",String(visualFocus));
  const progress=node("progress","visual-progress");progress.max=deck.length;progress.value=visualIndex+1;progress.setAttribute("aria-label",t("Presentation position","ပုံပြချက် အစဉ်"));
  const toolbar=put(node("div","visual-controls"),node("span","chip",t("Slide ","ပုံပြချက် ")+(visualIndex+1)+" / "+deck.length),picker,focus,previous,next,progress,
    node("small","visual-shortcuts",t("Keyboard: ← / → to navigate · Esc to exit focus view","Keyboard: ← / → ဖြင့် ရွှေ့နိုင် · Esc ဖြင့် ပုံပြချက်ကြည့်မုဒ် ပိတ်နိုင်")));
  toolbar.setAttribute("role","group");
  toolbar.setAttribute("aria-label",t("Presentation controls","ပုံပြချက် ထိန်းချုပ်ရန်"));
  const title=put(node("div","visual-slide-head"),
    node("span","eyebrow",t("TRAINING MODULE ","သင်တန်း MODULE ")+slide.module+" · "+trainingModuleName(slide.module)),
    node("h2","",t(...slide.title)));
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
      button(t("Study the full training module","သင်တန်း Module အပြည့်အစုံ လေ့လာရန်"),()=>openTrainingRecap(slide.module),"ghost"),
      button(t("Practice this module","Module စမ်းဖြေမယ်"),()=>startTrainingCheckpoint(slide.module),"primary")));
  main.append(toolbar,put(node("article","card visual-slide"),title,put(node("div","visual-stage"),visualDiagram(slide),explanation)),recall,
    node("p","muted",t("Original learning illustrations, not official slides or exam questions. Self-checks are not scored.","ကိုယ်ပိုင် သင်ယူမှုပုံပြချက်များသာဖြစ်ပြီး Official Slide သို့ စာမေးပွဲမေးခွန်း မဟုတ်ပါ။ ပြန်မှတ်မှုအတွက် အမှတ်မသတ်မှတ်ပါ။")));
}
