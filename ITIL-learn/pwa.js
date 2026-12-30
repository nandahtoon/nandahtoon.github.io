"use strict";
let installEvent=null,workerRegistration=null,offlineReady=false,installState=false,requestReload=false;
const SHELL_CACHE="itil-learn-shell-v20",SHELL_PATHS=["./","./index.html","./theme.js","./data.js","./visual-data.js","./syllabus.js","./coverage.js","./syllabus-view.js","./exam.js","./coverage-view.js","./training.js","./modes.js","./state.js","./ui.js","./home.js","./study.js","./flashcards.js","./practice.js","./exam-view.js","./memory.js","./progress.js","./visual-diagram.js","./visual-lessons.js","./book.js","./pwa.js","./app.js","./style.css","./visual.css","./book.css","./icon.svg","./icon-192.png","./icon-512.png","./manifest.webmanifest"];
function standalone(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true||installState}
function updatePwaUI(){
 const el=document.querySelector("#offline-status"),install=document.querySelector("#install-app"),update=document.querySelector("#update-app");
 if(!el)return;el.textContent=!navigator.onLine?(offlineReady?t("Offline · learning available","Offline · ဆက်လေ့လာနိုင်"):t("Offline · cache not confirmed","Offline · cache မစစ်နိုင်သေး")):offlineReady?t("Offline ready · progress on this device","Offline အသင့် · မှတ်တမ်း ဒီစက်တွင်"):t("Online · preparing offline access","Online · Offline ပြင်ဆင်နေ");
 if(!("serviceWorker" in navigator))el.textContent=t("Offline mode unavailable in this browser","ဒီ browser မှာ Offline မရနိုင်ပါ");
 setActionIcon(install,standalone()?"check":"download",standalone()?t("App installed","App ထည့်ပြီး"):t("Install app","App ထည့်မယ်"));install.disabled=standalone();
 update.hidden=!workerRegistration?.waiting||!!state.exam;setActionIcon(update,"update",t("Update app","App အဆင့်မြှင့်"));
}
async function checkOffline(){
 try{const keys=await caches.keys();if(!navigator.serviceWorker.controller||workerRegistration?.waiting||!keys.includes(SHELL_CACHE)){offlineReady=false;updatePwaUI();return}const c=await caches.open(SHELL_CACHE);offlineReady=(await Promise.all(SHELL_PATHS.map(p=>c.match(new URL(p,location.href).href)))).every(Boolean)}catch{offlineReady=false}updatePwaUI();
}
function installGuide(){
 const d=document.querySelector("#install-help");document.querySelector("#install-title").textContent=t("Install ITIL Learning Lab","ITIL Learning Lab ထည့်သွင်းရန်");
 document.querySelector("#install-description").textContent=t("Open the app directly from your home screen or desktop, with no account required.","Home screen သို့ desktop ကနေ အကောင့်မလိုဘဲ ဖွင့်နိုင်ပါတယ်။");
 const steps=[t("iPhone / iPad: open in Safari → Share → Add to Home Screen. Enable Open as Web App if offered.","iPhone / iPad: Safari → Share → Add to Home Screen။ Open as Web App ရှိလျှင် ဖွင့်ပါ။"),t("Android / Windows: Chrome or Edge menu → Install app or Add to Home screen, if supported.","Android / Windows: Chrome သို့ Edge menu → Install app သို့ Add to Home screen ရှိလျှင် ရွေးပါ။"),t("Open online once and wait for Offline ready before studying without internet.","အင်တာနက်ရှိစဉ် တစ်ခါဖွင့်ပြီး Offline အသင့် ပြသမှ အင်တာနက်မရှိဘဲ လေ့လာပါ။")];
 document.querySelector("#install-steps").replaceChildren(...steps.map(s=>{const li=document.createElement("li");li.textContent=s;return li}));
 document.querySelector("#install-note").textContent=t("Progress belongs to this browser or installed app profile. Use Progress → Export backup before switching devices or clearing data.","Progress က browser သို့ app profile ထဲမှာသာ ရှိပါတယ်။ စက်မပြောင်းမီ Progress → Export backup လုပ်ပါ။");setActionIcon(document.querySelector("#close-install"),"close",t("Close","ပိတ်မယ်"));if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","");
}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;updatePwaUI()});
window.addEventListener("appinstalled",()=>{installState=true;installEvent=null;updatePwaUI()});
window.addEventListener("online",()=>{checkOffline();workerRegistration?.update().catch(()=>{})});
window.addEventListener("offline",updatePwaUI);
document.addEventListener("DOMContentLoaded",()=>{
 document.querySelector("#install-app").addEventListener("click",async()=>{if(!installEvent){installGuide();return}const event=installEvent;installEvent=null;try{await event.prompt();const choice=await event.userChoice;if(choice?.outcome==="accepted")installState=true;updatePwaUI()}catch{installGuide()}});
 document.querySelector("#update-app").addEventListener("click",()=>{if(state.exam||!workerRegistration?.waiting)return;requestReload=true;workerRegistration.waiting.postMessage({type:"ACTIVATE_UPDATE"})});
 if("serviceWorker" in navigator && location.protocol!=="file:"){
 navigator.serviceWorker.addEventListener("controllerchange",()=>{checkOffline();if(requestReload){requestReload=false;if(!state.exam)location.reload()}});
 navigator.serviceWorker.register("./sw.js").then(reg=>{workerRegistration=reg;updatePwaUI();reg.addEventListener("updatefound",()=>{const w=reg.installing;w?.addEventListener("statechange",()=>{updatePwaUI();if(w.state==="activated")checkOffline()})});navigator.serviceWorker.ready.then(checkOffline);checkOffline()}).catch(()=>{document.querySelector("#offline-status").textContent=t("Offline setup unavailable. Online study still works.","Offline ပြင်ဆင်၍မရပါ။ Online လေ့လာနိုင်ပါသည်။")});
 }else updatePwaUI();
});
