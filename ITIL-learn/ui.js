"use strict";
/* Shared DOM, translation, navigation labels and display primitives. */
const t=(a,b)=>state.language==="mm"?b:a;
const order=["home","learn","review","quiz","progress"];
const labels=[["Today","ယနေ့"],["Learn","လေ့လာ"],["Flashcards","ကတ်များ"],["Exam prep","စာမေးပွဲ"],["Progress","တိုးတက်မှု"]];
const groups={"Foundations":"အခြေခံ","Working smarter":"အလုပ်တိုးတက်ရေး","Systems and delivery":"စနစ်နှင့်ပေးအပ်မှု","Practical operations":"လက်တွေ့ IT လုပ်ငန်း"};

const $=s=>document.querySelector(s);const main=$("#main");
const ICONS={home:"M3 12 12 3l9 9v9h-6v-6H9v6H3z",learn:"M4 4h7a3 3 0 0 1 3 3v14a4 4 0 0 0-3-2H4z M14 7a3 3 0 0 1 3-3h3v15h-3a4 4 0 0 0-3 2",review:"M6 4h12v12H6z M3 8v12h13",quiz:"M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5",progress:"M4 20V4 M4 20h16 M8 16v-5 M12 16V7 M16 16v-8 M20 16V3",check:"m5 12 4 4L19 6",next:"m9 5 7 7-7 7"};
Object.assign(ICONS,{"notebook":"M6 3h13v18H6V3zM3 6h5M3 12h5M3 18h5M10 7h6M10 11h6M10 15h4","play":"M8 5v14l11-7z","prev":"m15 5-7 7 7 7","back":"m10 5-7 7 7 7M3 12h18","checkNext":"m3 10 4 4 6-7m1 0 5 5-5 5","grid":"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","list":"M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1","shuffle":"M3 5h3c4 0 8 14 12 14h3m-4-4 4 4-4 4M3 19h3c4 0 8-14 12-14h3m-4-4 4 4-4 4","eye":"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6","eyeOff":"M3 3l18 18M10 5a11 11 0 0 1 12 7 16 16 0 0 1-4 4M6 6a16 16 0 0 0-4 6s4 7 10 7c1 0 2-.2 3-.6","retry":"M3 11a9 9 0 1 1 2.4 6M3 4v7h7","timer":"M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18m0 3v5l3 2M9 2h6","flag":"M5 22V3m0 1c5-4 9 4 14 0v11c-5 4-9-4-14 0","download":"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5","upload":"M12 16V4m-5 5 5-5 5 5M4 15v5h16v-5","slides":"M3 3h18v13H3zM8 21l4-5 4 5M7 7h10m-10 4h6","focus":"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6","focusOff":"M9 3v6H3m12-6v6h6m-6 12v-6h6M9 21v-6H3","close":"m5 5 14 14M19 5 5 19","globe":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c-5 5-5 15 0 20m0-20c5 5 5 15 0 20","sun":"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10","update":"M20 9a8 8 0 1 0 0 6M20 3v6h-6","bookDone":"M4 4h7a3 3 0 0 1 3 3v13a4 4 0 0 0-3-2H4z M14 7a3 3 0 0 1 3-3h3v8m-4 5 2 2 4-5"});
function icon(name){const v=document.createElementNS("http://www.w3.org/2000/svg","svg");v.setAttribute("viewBox","0 0 24 24");v.setAttribute("aria-hidden","true");v.setAttribute("class","icon");const p=document.createElementNS(v.namespaceURI,"path");p.setAttribute("d",ICONS[name]||ICONS.learn);p.setAttribute("fill","none");p.setAttribute("stroke","currentColor");p.setAttribute("stroke-width","1.8");p.setAttribute("stroke-linejoin","round");p.setAttribute("stroke-linecap","round");v.append(p);return v}

function titleRow(title,extra){return put(node("div","section-title"),node("h2","",title),extra||node("span"))}
function node(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n}
function put(parent,...items){parent.append(...items);return parent}
function button(label,fn,cls=""){const b=node("button",cls,label);b.type="button";b.onclick=fn;return b}
// An action has a visible vector, an explicit accessible name, and a hover title.
function setActionIcon(b,kind,label,badge=""){
 b.classList.add("icon-action");b.dataset.actionIcon=kind;b.setAttribute("aria-label",label);b.title=label;
 b.replaceChildren(icon(kind));if(badge)b.append(node("span","icon-badge",badge));return b;
}
function actionButton(kind,label,fn,cls=""){return setActionIcon(button(label,fn,cls),kind,label)}
function labeledAction(kind,label,fn,cls=""){const b=button(label,fn,cls);b.prepend(icon(kind));return b}
function section(title,desc){put(main,put(node("div","page-intro"),node("h1","",title),node("p","muted",desc)))}
function metric(value,label,kind="learn"){return put(node("div","metric"),put(node("div","metric-symbol"),icon(kind)),put(node("div","metric-copy"),node("strong","num",value),node("div","label",label)))}
function bar(n,total){const b=put(node("div","progress"),node("span"));b.setAttribute("role","progressbar");b.setAttribute("aria-label",t("Study progress","လေ့လာမှု တိုးတက်မှု"));b.setAttribute("aria-valuemin","0");b.setAttribute("aria-valuemax",String(total));b.setAttribute("aria-valuenow",String(n));b.firstChild.style.width=(total?Math.min(100,n/total*100):0)+"%";return b}

function loc(r){return t(r.en,r.mm)}
function groupName(g){return t(g,groups[g])}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
