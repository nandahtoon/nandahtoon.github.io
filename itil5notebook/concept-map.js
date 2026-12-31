"use strict";
/* Original interactive study map. The hub is a pedagogical lens, not an official ITIL model. */
(()=>{
 const nodes=[
  {area:1,short:["Value & relationships","တန်ဖိုးနှင့် ဆက်ဆံရေး"],insight:["Value is understood through the outcomes and experience of consumers. Providers, consumers and vendors have distinct roles in the relationships that support value co-creation.","သုံးစွဲသူ ရရှိသည့် ရလဒ်နှင့် အတွေ့အကြုံကို ကြည့်ပြီး တန်ဖိုးကို နားလည်နိုင်ပါတယ်။ Provider၊ Consumer နှင့် Vendor တို့က တန်ဖိုး ပူးတွဲဖန်တီးနိုင်မည့် ဆက်ဆံရေးတွင် တာဝန်ကွဲပြားစွာ ပါဝင်ကြပါတယ်။"],related:[2,3,4]},
  {area:2,short:["Four dimensions","ရှုထောင့်လေးမျိုး"],insight:["Use the four dimensions together to examine products and services: organizations and people; information and technology; partners and suppliers; value streams and processes. They are complementary lenses, not successive steps.","ထုတ်ကုန်နှင့် ဝန်ဆောင်မှုကို ရှုထောင့်လေးမျိုးလုံးဖြင့် တွဲဖက်သုံးသပ်ပါ။ အဖွဲ့အစည်းနှင့် လူများ၊ သတင်းအချက်အလက်နှင့် နည်းပညာ၊ မိတ်ဖက်နှင့် ပေးသွင်းသူများ၊ Value Streams နှင့် Processes တို့ဖြစ်ပါတယ်။ ၎င်းတို့သည် အစဉ်လိုက် လုပ်ငန်းအဆင့်များ မဟုတ်ပါ။"],related:[3,4,6]},
  {area:3,short:["Lifecycle","Lifecycle"],insight:["Connect work from discovering needs through design, acquisition, build, transition, operation, delivery and support. Activities may be revisited as products and services evolve.","လိုအပ်ချက်ရှာဖွေခြင်းမှ ဒီဇိုင်း၊ ရယူခြင်း၊ တည်ဆောက်ခြင်း၊ Transition၊ Operate၊ Deliver နှင့် Support အထိ လုပ်ငန်းများကို ဆက်စပ်ကြည့်ပါ။ ထုတ်ကုန်နှင့် ဝန်ဆောင်မှု ပြောင်းလဲလာသည်နှင့်အမျှ လုပ်ငန်းအဆင့်အချို့ကို ပြန်လည်ဆောင်ရွက်နိုင်ပါတယ်။"],related:[1,4,5]},
  {area:4,short:["Value System","တန်ဖိုးစနစ်"],insight:["The guiding principles, governance, value chain, management practices and continual improvement work together in the ITIL Value System. Distinguish the system as a whole from a chain activity or one actual value stream.","Guiding Principles၊ Governance၊ Value Chain၊ Management Practices နှင့် Continual Improvement တို့သည် ITIL Value System တွင် အပြန်အလှန်ဖြည့်ဆည်း ဆောင်ရွက်ကြပါတယ်။ စနစ်တစ်ခုလုံးကို Value Chain ၏ လုပ်ငန်းတစ်ခု သို့မဟုတ် လက်တွေ့ Value Stream တစ်ခုနှင့် မရောထွေးပါနှင့်။"],related:[2,3,5]},
  {area:5,short:["Value streams","တန်ဖိုးစီးဆင်းမှု"],insight:["Follow actual work and information to understand how intended value is achieved. Map current steps and handoffs, identify delays or rework, and test improvements against real outcomes.","ရည်ရွယ်ထားသော တန်ဖိုးကို ဘယ်လိုရရှိသလဲဆိုတာ လက်တွေ့လုပ်ငန်းနှင့် သတင်းအချက်အလက်စီးဆင်းမှုကို လိုက်ကြည့်ပါ။ လက်ရှိအဆင့်များနှင့် တာဝန်လွှဲပြောင်းရာနေရာများကို မြေပုံဖော်၍ နှောင့်နှေးမှု၊ ပြန်လုပ်ရမှုတို့ကို ရှာပြီး တိုးတက်မှုကို အမှန်တကယ်ရလဒ်ဖြင့် စစ်ဆေးပါ။"],related:[1,3,4]},
  {area:6,short:["AI & governance","AI နှင့် ကြီးကြပ်မှု"],insight:["Select AI capabilities to suit the work, then apply responsible oversight in context. AI contribution and governance are related but do not mean the same thing.","လုပ်ငန်းနှင့် ကိုက်ညီသည့် AI စွမ်းဆောင်ရည်များ ရွေးချယ်ပြီး အခြေအနေအလိုက် တာဝန်ယူမှုရှိစွာ ကြီးကြပ်ပါ။ AI အသုံးချမှုနှင့် Governance တို့ ဆက်စပ်သော်လည်း အဓိပ္ပါယ်တူ မဟုတ်ပါ။"],related:[2,4,5]},
  {area:7,short:["Other frameworks","အခြားမူဘောင်များ"],insight:["Use complementary approaches where they fit the organization's purpose and context. For example, project management and ongoing service management address different, connected needs.","အဖွဲ့အစည်း၏ ရည်ရွယ်ချက်နှင့် အခြေအနေကိုက်ညီသည့် အခြားနည်းလမ်းများကို ဖြည့်စွက်သုံးပါ။ ဥပမာ Project Management နှင့် ဆက်လက်ဝန်ဆောင်မှုစီမံခြင်းသည် မတူသော်လည်း ဆက်စပ်သည့် လိုအပ်ချက်များကို ဖြေရှင်းပေးပါတယ်။"],related:[2,3,4]}
 ];
 const weights=[12,4,4,16,2,1,1];
 const pair=p=>Array.isArray(p)&&p.length===2&&p.every(x=>typeof x==="string"&&x.trim());
 function ready(pages,areas){
  if(!Array.isArray(pages)||pages.length!==95||new Set(pages.map(p=>p?.row?.[0])).size!==95||!Array.isArray(areas)||areas.length!==7)return false;
  return nodes.every(n=>pair(n.short)&&pair(n.insight)&&n.related.length===new Set(n.related).size&&n.related.every(a=>a!==n.area&&nodes.some(x=>x.area===a))&&areas.some(a=>a[0]===n.area&&pair(a.slice(1,3))&&a[3]===weights[n.area-1])&&pages.some(p=>p.row[1]===n.area))&&pages.every(p=>Array.isArray(p.row)&&p.row.length>=5&&typeof p.row[0]==="string"&&pair(p.row.slice(3,5))&&nodes.some(n=>n.area===p.row[1])&&Array.isArray(p.chapter)&&p.chapter[3]?.includes(p.row[0])&&pair(p.chapter.slice(1,3)));
 }
 const element=(tag,cls,content)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e};
 const append=(e,...children)=>{e.append(...children);return e};
 function button(cls,content,handler){const b=element("button",cls,content);b.type="button";b.addEventListener("click",handler);return b}
 function network(wide){
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");
  svg.setAttribute("class","mind-connectors "+(wide?"mind-wide":"mind-narrow"));
  svg.setAttribute("viewBox",wide?"0 0 300 300":"0 0 200 500");
  svg.setAttribute("preserveAspectRatio","none");svg.setAttribute("aria-hidden","true");
  function line(d,area){const p=document.createElementNS(ns,"path");p.setAttribute("d",d);p.setAttribute("vector-effect","non-scaling-stroke");if(area)p.dataset.area=String(area);svg.append(p)}
  if(wide){
   [[1,50,50],[2,150,50],[3,250,50],[4,50,150],[5,250,150],[6,50,250],[7,250,250]].forEach(([area,x,y])=>line("M150 150L"+x+" "+y,area));
  }else{
   line("M100 50V450");
   [[1,50,150],[2,150,150],[3,50,250],[4,150,250],[5,50,350],[6,150,350],[7,100,450]].forEach(([area,x,y])=>line("M100 "+(area===7?350:y)+"L"+x+" "+y,area));
  }
  return svg;
 }
 function render({pages,areas,lang,currentId,openObjective}){
  if(!ready(pages,areas)||typeof openObjective!=="function")return null;
  const tr=(en,mm)=>lang==="mm"?mm:en;
  const lookup=new Map(areas.map(a=>[a[0],a]));
  const selectedPage=pages.find(p=>p.row[0]===currentId);
  const root=element("div","mind-workspace");
  const map=element("section","mind-map");
  const note=element("p","mind-intro",tr("An original learning map, not an official ITIL model or prescribed sequence. Choose a branch to see its concepts and linked study pages.","လေ့လာရန် သီးသန့်ဖန်တီးထားသော ပုံဖြစ်ပြီး ITIL တရားဝင် ပုံစံ သို့မဟုတ် သတ်မှတ်ထားသော အဆင့်စဉ် မဟုတ်ပါ။ ဆက်စပ်အယူအဆများနှင့် စာမျက်နှာများကို ကြည့်ရန် အကိုင်းတစ်ခု ရွေးပါ။"));
  const board=element("div","mind-board");board.setAttribute("role","group");board.setAttribute("aria-label",tr("Seven connected syllabus areas","ဆက်စပ်နေသော သင်ရိုးအပိုင်း ခုနစ်ခု"));
  const hub=append(element("div","mind-hub"),element("small","",tr("Study lens","လေ့လာမှု ရှုထောင့်")),element("strong","",tr("Value co-creation","တန်ဖိုး ပူးတွဲဖန်တီးမှု")));
  board.append(network(true),network(false),hub);
  const controls=new Map();
  const panel=element("section","mind-detail");panel.setAttribute("aria-label",tr("Selected learning area","ရွေးထားသော လေ့လာမှုအပိုင်း"));
  const status=element("p","sr");status.setAttribute("role","status");
  let selected=selectedPage?.row[1]||1;
  for(const n of nodes){
   const a=lookup.get(n.area),b=button("mind-map-node","",e=>select(n.area,e.detail!==0));
   b.dataset.area=String(n.area);b.setAttribute("aria-label",n.area+" · "+tr(a[1],a[2])+" · "+a[3]+"/40");
   b.append(element("small","mind-node-meta",tr("Area ","အပိုင်း ")+n.area+" · "+a[3]+"/40"),element("strong","mind-node-title",tr(...n.short)));
   controls.set(n.area,b);board.append(b);
  }
  function select(area,scroll=false){
   selected=area;const n=nodes.find(x=>x.area===area),a=lookup.get(area);
   for(const [key,b] of controls)b.setAttribute("aria-pressed",String(key===area));
   board.querySelectorAll("path[data-area]").forEach(p=>p.classList.toggle("selected-branch",p.dataset.area===String(area)));
   const rows=pages.filter(p=>p.row[1]===area);
   const heading=element("h3","mind-detail-title",tr(a[1],a[2]));heading.tabIndex=-1;
   const returnButton=button("mind-return",tr("Back to map","ပုံသို့ ပြန်ရန်"),()=>{const b=controls.get(selected);b.focus({preventScroll:true});b.scrollIntoView({block:"nearest",inline:"nearest",behavior:"auto"})});
   const meta=element("p","mind-meta",tr("Syllabus weighting: ","သင်ရိုး အမှတ်ခွဲဝေမှု — ")+a[3]+"/40 · "+rows.length+" "+tr("objectives","အချက်များ"));
   const rel=element("div","mind-related");
   for(const id of n.related){const item=nodes.find(x=>x.area===id);const b=button("mind-related-link",tr(...item.short),e=>{select(id,e.detail!==0);panel.querySelector(".mind-detail-title").focus({preventScroll:true})});b.dataset.relatedArea=String(id);b.setAttribute("aria-label",tr("Explore ","ဆက်လေ့လာရန် ")+tr(...item.short));rel.append(b)}
   const list=element("div","mind-objectives");
   let chapter=null,group;
   for(const p of rows){
    if(chapter!==p.chapter[0]){chapter=p.chapter[0];group=element("div","mind-chapter");group.append(element("h4","",tr("Chapter ","အခန်း ")+String(chapter).padStart(2,"0")+" · "+tr(p.chapter[1],p.chapter[2])));list.append(group)}
    const id=p.row[0],title=tr(p.row[3],p.row[4]),b=button("mind-objective","",()=>openObjective(id));b.dataset.objective=id;
    b.setAttribute("aria-label",id+" · "+title);if(id===currentId)b.setAttribute("aria-current","page");
    b.append(element("span","mind-objective-id",id),element("span","mind-objective-title",title));group.append(b)
   }
   panel.replaceChildren(append(element("div","mind-detail-head"),heading,returnButton),meta,element("p","mind-insight",tr(...n.insight)),element("h4","mind-subheading",tr("Connected study areas","ဆက်စပ် လေ့လာရန် အပိုင်းများ")),rel,element("h4","mind-subheading",tr("Read the linked objectives","ဆက်စပ် သင်ရိုးအချက်များ ဖတ်ရန်")),list);
   status.textContent=tr(a[1],a[2])+" · "+rows.length+" "+tr("objectives","အချက်များ");
   if(scroll&&window.matchMedia("(max-width:759px), (max-height:519px), (orientation:portrait)").matches){heading.scrollIntoView({block:"start",inline:"nearest",behavior:"auto"});heading.focus({preventScroll:true})}
  }
  map.append(note,board);root.append(map,panel,status);select(selected);
  return root;
 }
 window.NOTEBOOK_MIND_MAP=Object.freeze({ready,render});
})();
