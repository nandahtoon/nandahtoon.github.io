"use strict";
/* Presentation mode: visual explanation, workplace application and self-check. */
let visualIndex=0;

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
  const list=node(isFlow?"ol":"ul","visual-nodes");
  for(const [i,[term,en,mm]] of slide.nodes.entries()){
    const marker=node("span","visual-node-index",isFlow?String(i+1).padStart(2,"0"):"•");marker.setAttribute("aria-hidden","true");
    const item=put(node("li","visual-node"),marker,
      node("strong","visual-term",term),node("p","",t(en,mm)));
    list.append(item);
  }
  figure.append(caption);
  if(slide.layout==="map")figure.append(node("div","visual-map-hub",slide.module===2?t("Service relationship","ဝန်ဆောင်မှုဆက်ဆံရေး"):t("ITIL Value System","ITIL တန်ဖိုးစနစ်")));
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
  const toolbar=put(node("div","visual-controls"),node("span","chip",t("Slide ","ပုံပြချက် ")+(visualIndex+1)+" / "+deck.length),picker,previous,next);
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
