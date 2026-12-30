"use strict";
/* Shared DOM, translation, navigation labels and display primitives. */
const t=(a,b)=>state.language==="mm"?b:a;
const order=["home","learn","review","quiz","progress"];
const labels=[["Today","ယနေ့"],["Learn","လေ့လာ"],["Flashcards","ကတ်များ"],["Exam prep","စာမေးပွဲ"],["Progress","တိုးတက်မှု"]];
const groups={"Foundations":"အခြေခံ","Working smarter":"အလုပ်တိုးတက်ရေး","Systems and delivery":"စနစ်နှင့်ပေးအပ်မှု","Practical operations":"လက်တွေ့ IT လုပ်ငန်း"};

const $=s=>document.querySelector(s);const main=$("#main");
const ICONS={home:"M3 12 12 3l9 9v9h-6v-6H9v6H3z",learn:"M4 4h7a3 3 0 0 1 3 3v14a4 4 0 0 0-3-2H4z M14 7a3 3 0 0 1 3-3h3v15h-3a4 4 0 0 0-3 2",review:"M6 4h12v12H6z M3 8v12h13",quiz:"M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5",progress:"M4 20V4 M4 20h16 M8 16v-5 M12 16V7 M16 16v-8 M20 16V3",check:"m5 12 4 4L19 6",next:"m9 5 7 7-7 7"};
function icon(name){const v=document.createElementNS("http://www.w3.org/2000/svg","svg");v.setAttribute("viewBox","0 0 24 24");v.setAttribute("aria-hidden","true");v.setAttribute("class","icon");const p=document.createElementNS(v.namespaceURI,"path");p.setAttribute("d",ICONS[name]||ICONS.learn);p.setAttribute("fill","none");p.setAttribute("stroke","currentColor");p.setAttribute("stroke-width","1.8");p.setAttribute("stroke-linejoin","round");p.setAttribute("stroke-linecap","round");v.append(p);return v}

function titleRow(title,extra){return put(node("div","section-title"),node("h2","",title),extra||node("span"))}
function node(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n}
function put(parent,...items){parent.append(...items);return parent}
function button(label,fn,cls=""){const b=node("button",cls,label);b.type="button";b.onclick=fn;return b}
function section(title,desc){put(main,put(node("div","page-intro"),node("h1","",title),node("p","muted",desc)))}
function metric(value,label,kind="learn"){return put(node("div","metric"),put(node("div","metric-symbol"),icon(kind)),put(node("div","metric-copy"),node("strong","num",value),node("div","label",label)))}
function bar(n,total){const b=put(node("div","progress"),node("span"));b.setAttribute("role","progressbar");b.setAttribute("aria-label",t("Study progress","လေ့လာမှု တိုးတက်မှု"));b.setAttribute("aria-valuemin","0");b.setAttribute("aria-valuemax",String(total));b.setAttribute("aria-valuenow",String(n));b.firstChild.style.width=(total?Math.min(100,n/total*100):0)+"%";return b}

function loc(r){return t(r.en,r.mm)}
function groupName(g){return t(g,groups[g])}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
