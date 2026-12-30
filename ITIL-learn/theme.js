"use strict";
// Appearance is a device preference, independent of the learner record or backups.
const THEME_KEY="itil-learn-appearance-v1";
const THEME_CHOICES=["system","light","paper","dark"];
const THEME_MEDIA=window.matchMedia("(prefers-color-scheme: dark)");
let appearanceChoice="system";
try{const value=localStorage.getItem(THEME_KEY);if(THEME_CHOICES.includes(value))appearanceChoice=value}catch{}
function applyAppearance(){
 const resolved=appearanceChoice==="system"?(THEME_MEDIA.matches?"dark":"light"):appearanceChoice;
 document.documentElement.dataset.theme=resolved;
 document.documentElement.dataset.themeChoice=appearanceChoice;
 const colors={light:"#ffffff",paper:"#fbf6e9",dark:"#1b2528"};
 document.querySelector('meta[name="theme-color"]')?.setAttribute("content",colors[resolved]);
 document.querySelectorAll("[data-theme-option]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.themeOption===appearanceChoice)));
}
function setAppearance(choice){
 if(!THEME_CHOICES.includes(choice))return;
 appearanceChoice=choice;try{localStorage.setItem(THEME_KEY,choice)}catch{}
 applyAppearance();
}
function updateAppearanceLabels(){
 const title=document.querySelector("#appearance-title");if(!title)return;
 const translate=(en,mm)=>document.documentElement.lang==="my"?mm:en;
 document.querySelector("#appearance").setAttribute("aria-label",translate("Appearance","အသွင်အပြင်"));
 document.querySelector("#appearance-label").textContent=translate("Theme","အရောင်");
 title.textContent=translate("Appearance","အသွင်အပြင်");
 document.querySelector("#appearance-description").textContent=translate("Choose a reading theme. Your study progress is unaffected.","ဖတ်ရှုရန် အရောင်ပုံစံရွေးပါ။ သင်ယူမှု မှတ်တမ်း မပြောင်းလဲပါ။");
 const names={system:["System","စက်အလိုက်"],light:["Light","အလင်း"],paper:["Paper","စာရွက်"],dark:["Dark","အမှောင်"]};
 document.querySelectorAll("[data-theme-name]").forEach(el=>{el.textContent=translate(...names[el.dataset.themeName])});
 document.querySelector("#appearance-done").textContent=translate("Done","ပြီးပြီ");
 applyAppearance();
}
applyAppearance();
function reactToSystemTheme(){if(appearanceChoice==="system")applyAppearance()}
if(typeof THEME_MEDIA.addEventListener==="function")THEME_MEDIA.addEventListener("change",reactToSystemTheme);else if(typeof THEME_MEDIA.addListener==="function")THEME_MEDIA.addListener(reactToSystemTheme);
document.addEventListener("DOMContentLoaded",()=>{
 const dialog=document.querySelector("#appearance-dialog");
 document.querySelector("#appearance").addEventListener("click",()=>{updateAppearanceLabels();if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","")});
 dialog.querySelectorAll("[data-theme-option]").forEach(b=>b.addEventListener("click",()=>setAppearance(b.dataset.themeOption)));
 document.querySelector("#appearance-done").addEventListener("click",()=>{if(typeof dialog.close!=="function")dialog.removeAttribute("open")});
 updateAppearanceLabels();
});
