"use strict";
/* Original vector symbols and accessible diagram rendering. */
const VISUAL_SYMBOLS={"box":"M3 7l9-4 9 4v10l-9 4-9-4V7zm0 0 9 4 9-4M12 11v10","person":"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-2a8 8 0 0 1 16 0v2","people":"M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm6 0a3 3 0 1 0 0-6M2 20v-2a7 7 0 0 1 14 0v2m1-7a6 6 0 0 1 5 6v1","target":"M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5m-5 0 8-8m0 0v5m0-5h-5","check":"M4 12l5 5L20 6","value":"M12 3l8 5-3 10-5 3-5-3L4 8zM8 12l3 3 5-6","building":"M3 21h18M5 21V5h14v16M9 9h2m2 0h2M9 13h2m2 0h2M10 21v-4h4v4","wallet":"M3 5h16a2 2 0 0 1 2 2v11H3zM3 5l14-2v2m4 5h-6v5h6m-4-2.5h.01","compass":"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm4 5-2 6-6 2 2-6z","shield":"M12 3l8 4v6c0 4-3 7-8 9-5-2-8-5-8-9V7zM8 12l3 3 5-6","chain":"M8 7l2-2a5 5 0 0 1 7 7l-2 2M16 17l-2 2a5 5 0 0 1-7-7l2-2m0 5 6-6","tools":"M14 4a6 6 0 0 0-6 8L3 17l4 4 5-5a6 6 0 0 0 8-6l-4 4-4-4z","cycle":"M20 7a9 9 0 0 0-15-1L3 9m0-5v5h5M4 17a9 9 0 0 0 15 1l2-3m0 5v-5h-5","search":"M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm4 11 6 6","eye":"M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z","network":"M12 4v6M4 19v-6h16v6M12 13v6M9 1h6v3H9zM1 19h6v4H1zm8 0h6v4H9zm8 0h6v4h-6z","layers":"M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5","gear":"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3","pencil":"M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4","download":"M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4","arrow":"M3 8h17m-6-5 6 5-6 5M21 16H4m6-5-6 5 6 5","headset":"M4 13v-2a8 8 0 0 1 16 0v2M4 12h3v7H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zm16 0h-3v7h3a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2zM17 19v2h-5","list":"M5 5h3m3 0h10M5 12h3m3 0h10M5 19h3m3 0h10","chart":"M3 3v18h18M7 16v-4m5 4V8m5 8V5","clock":"M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 4v5l4 2","chip":"M6 6h12v12H6zM9 9h6v6H9zM3 9h3m-3 6h3m12-6h3m-3 6h3M9 3v3m6-3v3m-6 12v3m6-3v3","bubble":"M3 4h18v12h-9l-5 4v-4H3zM7 8h10m-10 4h7","idea":"M9 18v-3a6 6 0 1 1 6 0v3zm0 3h6M12 1v1m-8 3 1 1m14-1-1 1","brain":"M12 4a4 4 0 0 0-7 2 4 4 0 0 0-2 7 4 4 0 0 0 4 6c1 3 5 3 5 0V4zm0 0a4 4 0 0 1 7 2 4 4 0 0 1 2 7 4 4 0 0 1-4 6c-1 3-5 3-5 0M7 9h2m6 0h2M7 15h2m6 0h2","star":"M12 2l3 7 8 1-6 5 2 7-7-4-7 4 2-7-6-5 8-1z","play":"M7 4l14 8-14 8z","calendar":"M3 6h18v15H3zM7 3v6m10-6v6M3 11h18"};
const VISUAL_TERM_SYMBOLS={"Output":"box","Use":"person","Outcome":"target","Value":"value","Provider":"building","Customer":"target","User":"person","Sponsor":"wallet","Guiding principles":"compass","Governance":"shield","Value chain":"chain","Practices":"tools","Continual improvement":"cycle","Engage stakeholders":"people","Evaluate":"search","Direct":"compass","Monitor":"eye","Focus on value":"value","Start where you are":"chart","Progress iteratively with feedback":"cycle","Collaborate and promote visibility":"people","Think and work holistically":"network","Keep it simple and practical":"layers","Optimize and automate":"gear","Discover":"search","Design":"pencil","Acquire":"download","Build":"tools","Transition":"arrow","Operate":"gear","Deliver":"box","Support":"headset","Activity":"play","Practice":"tools","12 general management practices":"building","22 product/service management practices":"layers","Demand":"bubble","Review":"search","Fulfil":"box","Confirm":"check","Vision":"compass","Current state":"chart","Target state":"target","Plan":"calendar","Act":"play","Assess progress":"chart","Keep relevant":"cycle","Organizations and people":"people","Information and technology":"chip","Partners and suppliers":"chain","Value streams and processes":"network","Creation":"pencil","Curation":"layers","Clarification":"idea","Cognition":"brain","Communication":"bubble","Coordination":"network","ITIL":"value","PRINCE2":"calendar","PRINCE2 Agile":"cycle","DevOps":"gear"};

Object.assign(VISUAL_TERM_SYMBOLS,{"Digital product":"chip","Digital service":"headset","Lifecycle":"cycle","Goods":"box","Access to resources":"chain","Service actions":"tools","Utility":"target","Warranty":"shield","User experience":"person","Sustainability":"cycle","Cost":"wallet","Risk":"shield","Value judgement":"value","Organization":"building","Consumer":"person","Digital product vendor":"building","Basic":"box","Cooperative":"people","Collaborative":"network","Onboarding":"arrow","Feedback":"bubble","Exit":"arrow","Service quality":"star","Service level":"chart","SLA":"list","Utility and warranty":"shield","Experience and sustainability":"cycle","Purpose":"target","Operating model":"network","Specification":"list","Prototype":"pencil","Event":"eye","Incident":"headset","Monitoring":"eye","Testing":"search","Deployment":"download","Release":"box","Continuous integration":"chain","Continuous delivery":"check","Continuous deployment":"arrow","Reliability":"shield","SRE":"gear","Observability":"eye","Signals":"chart","Disaster":"shield","Problem":"search","Error":"tools","Known error":"list","General information":"list","Capability assessment and development":"chart","Recommendations":"idea","Critical success factor":"target","Metric":"chart","Evidence":"check","Core value stream":"value","Enabling value stream":"chain","Value stream mapping":"network","Value stream management":"gear","Ordered":"list","Complex":"network","Chaotic":"arrow","Confused":"search","Identify opportunity":"search","Experiment":"tools","Share learning":"bubble","Embed improvement":"gear","Reassess":"cycle","Political":"building","Economic":"wallet","Social":"people","Technological":"chip","Legal":"list","Environmental":"cycle","AI":"brain","Generative AI":"pencil","Agentic AI":"network","AI maturity":"chart","Authorization":"shield","Data quality and security":"shield","Human validation":"person","Transparency":"eye","Monitor and adapt":"cycle"});

function visualSymbol(term){
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),path=document.createElementNS(ns,"path");
  svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("class","visual-symbol");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");
  path.setAttribute("d",VISUAL_SYMBOLS[VISUAL_TERM_SYMBOLS[term]||"layers"]);path.setAttribute("fill","none");path.setAttribute("stroke","currentColor");path.setAttribute("stroke-width","1.65");path.setAttribute("stroke-linecap","round");path.setAttribute("stroke-linejoin","round");
  svg.append(path);return svg;
}


/* Original marker-board topology. HTML labels stay legible; SVG only draws relations. */
let boardSerial=0;
const liveBoards=new Map();
const boardObserver=new ResizeObserver(entries=>{for(const {target} of entries){if(target.isConnected)liveBoards.get(target)?.();else{boardObserver.unobserve(target);liveBoards.delete(target)}}});
const boardCleanup=new MutationObserver(()=>{for(const board of liveBoards.keys())if(!board.isConnected){boardObserver.unobserve(board);liveBoards.delete(board)}});
boardCleanup.observe(document.body,{childList:true,subtree:true});
const feedbackIds=new Set(["module-overview-4","module-overview-7","module-overview-8","governance","continual-improvement","improvement-culture","discover-design","ai-governance"]);
const branchIds=new Set(["module-overview-6","lifecycle-activities","ai-lifecycle"]);
const svgNS="http://www.w3.org/2000/svg";
function boardSVG(tag,attrs={}){const el=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));return el}
function boardKind(slide){if(slide.id==="module-overview-3")return "parallel";if(feedbackIds.has(slide.id))return "feedback";if(branchIds.has(slide.id))return "branch";if(["four-dimensions","ai-capabilities"].includes(slide.id))return "map";if(slide.id==="activity-metrics")return "matrix";return slide.layout}
function boardLabel(kind){
 return kind==="feedback"?t("Recurring activities · feedback, not a fixed sequence","ထပ်တလဲလဲ ဆောင်ရွက်မှုများ · တုံ့ပြန်မှုဖြင့် လိုသလို ညှိနှိုင်းရန်"):kind==="branch"?t("Linked activities · iterate and combine as needed","ဆက်စပ် လုပ်ဆောင်မှုများ · လိုသလို ပေါင်းစပ် အကြိမ်ကြိမ် ဆောင်ရွက်ရန်"):kind==="parallel"?t("Parallel inputs and value","အပြိုင် အဝင်အချက်များနှင့် တန်ဖိုး"):kind==="flow"?t("Follow the relationship","ဆက်စပ်ပုံကို ကြည့်ပါ"):kind==="compare"?t("Compare the concepts","အယူအဆများ နှိုင်းယှဉ်ပါ"):kind==="map"?t("Connected concepts","ဆက်စပ်နေသော အယူအဆများ"):t("Concept matrix","အယူအဆ အကွက်ချ၍ ကြည့်ပါ");
}
function boardPosition(board,list,nodes,hub,kind){
 const width=board.clientWidth;if(!width)return;const annotations=nodes.filter(n=>n.dataset.crosscutting==="true");nodes=nodes.filter(n=>!n.dataset.crosscutting);
 let cols=kind==="flow"||kind==="feedback"?(width>=560?3:width>=300?2:1):kind==="map"||kind==="branch"?(width>=530?3:2):kind==="parallel"||kind==="matrix"?2:(width>=630?3:2);
 board.dataset.columns=String(cols);list.style.gridTemplateColumns="repeat("+cols+",minmax(0,1fr))";let finalRow=0;
 function place(el,row,col,span=1){finalRow=Math.max(finalRow,row);el.style.gridRow=String(row);el.style.gridColumn=col+" / span "+span}
 if(kind==="flow"||kind==="feedback"){
  nodes.forEach((el,i)=>{const row=Math.floor(i/cols),offset=i%cols;place(el,row+1,row%2?cols-offset:offset+1)});
 }else if(kind==="parallel"){
  place(nodes[0],1,1);place(nodes[1],1,2);place(nodes[2],2,1,2);place(nodes[3],3,1,2);
 }else if(hub&&cols===3){
  const rows=Math.ceil(nodes.length/2);place(hub,Math.ceil(rows/2),2);nodes.forEach((el,i)=>place(el,Math.floor(i/2)+1,i%2?3:1));
 }else if(hub){
  const top=Math.ceil(nodes.length/2),hubRow=Math.ceil(top/2)+1;place(hub,hubRow,1,2);
  nodes.forEach((el,i)=>{if(i<top)place(el,Math.floor(i/2)+1,i%2+1);else{const j=i-top;place(el,hubRow+1+Math.floor(j/2),j%2+1)}});
 }else{
  nodes.forEach((el,i)=>{const span=i===nodes.length-1&&i%cols===0&&cols===2?2:1;place(el,Math.floor(i/cols)+1,i%cols+1,span)});
 }
 for(const annotation of annotations)place(annotation,finalRow+1,1,cols);
}
function boardEdges(board,svg,nodes,hub,kind,serial){
 const W=board.clientWidth,H=board.clientHeight;if(!W||!H)return;
 svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.replaceChildren();
 const arrowId="board-arrow-"+serial,defs=boardSVG("defs"),marker=boardSVG("marker",{id:arrowId,markerWidth:7,markerHeight:7,refX:6,refY:3.5,orient:"auto",markerUnits:"strokeWidth"});
 marker.append(boardSVG("path",{d:"M0 0 L7 3.5 L0 7 z",fill:"currentColor"}));defs.append(marker);svg.append(defs);
 const B=board.getBoundingClientRect(),rect=el=>{const r=el.getBoundingClientRect();return {left:r.left-B.left,right:r.right-B.left,top:r.top-B.top,bottom:r.bottom-B.top,x:(r.left+r.right)/2-B.left,y:(r.top+r.bottom)/2-B.top}};
 function path(d,arrow=false,feedback=false){const el=boardSVG("path",{d,fill:"none",stroke:"currentColor","stroke-width":feedback?1.7:2.1,"stroke-linecap":"round","stroke-linejoin":"round",class:feedback?"board-connector board-feedback-path":"board-connector"});if(arrow)el.setAttribute("marker-end","url(#"+arrowId+")");if(feedback)el.setAttribute("stroke-dasharray","5 4");svg.append(el)}
 function connect(a,b,arrow){const A=rect(a),C=rect(b),dx=C.x-A.x,dy=C.y-A.y;let x1,y1,x2,y2,d;
  if(Math.abs(dx)>Math.abs(dy)){x1=dx>0?A.right:A.left;x2=dx>0?C.left-3:C.right+3;y1=A.y;y2=C.y;const m=(x1+x2)/2;d="M"+x1+" "+y1+" H"+m+" V"+y2+" H"+x2}
  else{x1=A.x;x2=C.x;y1=dy>0?A.bottom:A.top;y2=dy>0?C.top-3:C.bottom+3;const m=(y1+y2)/2;d="M"+x1+" "+y1+" V"+m+" H"+x2+" V"+y2}
  path(d,arrow);
 }
 if(kind==="flow"||kind==="feedback"){nodes.slice(1).forEach((n,i)=>connect(nodes[i],n,true));if(kind==="feedback"&&nodes.length>1){const a=rect(nodes[nodes.length-1]),b=rect(nodes[0]),x=W-6;path("M"+a.x+" "+a.bottom+" V"+(H-5)+" H"+x+" V"+(b.top-5)+" H"+b.x+" V"+(b.top-2),true,true)}}
 else if(kind==="parallel"){const input0=rect(nodes[0]),input1=rect(nodes[1]),target=rect(nodes[2]);for(const input of [input0,input1]){const x=Math.max(target.left+10,Math.min(target.right-10,input.x));path("M"+input.x+" "+input.bottom+" V"+(target.top-5)+" H"+x+" V"+(target.top-2),true)}connect(nodes[2],nodes[3],true)}
 else if(hub)nodes.filter(n=>!n.dataset.crosscutting).forEach(n=>connect(hub,n,false));
}
function visualDiagram(slide){
 const kind=boardKind(slide),serial=++boardSerial,figure=node("figure","visual-figure marker-figure");
 figure.classList.add("visual-"+slide.layout);
 const caption=put(node("figcaption","visual-caption"),node("span","eyebrow",t("WHITEBOARD","သင်ပုန်းပေါ် ပုံပြချက်")),node("strong","",boardLabel(kind)));
 const board=node("div","visual-board board-"+kind);board.dataset.boardKind=kind;board.setAttribute("aria-label",boardLabel(kind));
 const svg=boardSVG("svg",{class:"board-connections","aria-hidden":"true",focusable:"false",preserveAspectRatio:"none"});
 const list=node(kind==="flow"?"ol":"ul","visual-nodes board-nodes");list.setAttribute("role","list");
 const nodes=slide.nodes.map(([term],i)=>{const symbol=put(node("span","visual-node-symbol"),visualSymbol(term));const label=node("strong","visual-term",term);const item=put(node("li","visual-node"),symbol,put(node("div","visual-node-copy"),label));item.dataset.boardNode=String(i);if(i===slide.nodes.length-1&&["module-overview-6","module-overview-9"].includes(slide.id)){item.dataset.crosscutting="true";item.classList.add("board-annotation");item.prepend(node("small","board-annotation-label",slide.id==="module-overview-6"?t("Enabling practices across activities","လုပ်ဆောင်မှုများအတွက် အထောက်အကူပြု practices"):t("Cross-cutting AI capability · not a dimension","ရှုထောင့်တစ်ခု မဟုတ်ဘဲ အားလုံးအတွက် AI စွမ်းဆောင်ရည်")));}list.append(item);return item});
 let hub=null;if(kind==="map"||kind==="branch"){const label=kind==="branch"?boardLabel(kind):["four-dimensions","module-overview-9"].includes(slide.id)?t("Four dimensions of service management","ဝန်ဆောင်မှု စီမံခန့်ခွဲမှု ရှုထောင့်လေးမျိုး"):slide.id==="ai-capabilities"?t("AI capabilities","AI စွမ်းဆောင်ရည်များ"):t(...slide.title);hub=put(node("li","board-hub"),visualSymbol("Value"),node("strong","",label));list.append(hub)}
 board.append(svg,list);
 let pending=false;
 function refresh(){pending=false;if(!board.isConnected){boardObserver.unobserve(board);liveBoards.delete(board);return}boardPosition(board,list,nodes,hub,kind);boardEdges(board,svg,nodes,hub,kind,serial)}
 function schedule(){if(!pending){pending=true;requestAnimationFrame(refresh)}}
 requestAnimationFrame(()=>{if(!board.isConnected)return;liveBoards.set(board,schedule);boardObserver.observe(board);schedule()});
 const legend=put(node("details","visual-legend"),node("summary","",t("Explain nodes","ပုံပြချက် အချက်များ ရှင်းလင်းရန်")));
 const dl=node("dl","board-legend");for(const [term,en,mm] of slide.nodes){dl.append(node("dt","",term),node("dd","",t(en,mm)))}legend.append(dl);
 figure.append(caption,board,node("p","visual-note",t(...slide.note)),legend);return figure;
}
