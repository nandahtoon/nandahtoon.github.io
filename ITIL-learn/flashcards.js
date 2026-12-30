"use strict";
/* Recall session and spaced-repetition ratings. */
let cardQueue=[],cardPos=0,revealed=false;

function startReview(all){if(state.exam){go("exam");return}cardQueue=(all?shuffle(rows):due().slice().sort((a,b)=>(state.cards[a.id]?.level||0)-(state.cards[b.id]?.level||0))).slice(0,state.goal);cardPos=0;revealed=false;render()}
function review(){
 section(t("Recall cards","ပြန်မှတ်မိရန် ကတ်များ"),t("Try explaining aloud before revealing the answer. Be honest when rating.","အဖြေမကြည့်ခင် အသံထွက် ရှင်းပြကြည့်ပါ။ ကိုယ်တိုင် မှန်ကန်စွာ အဆင့်သတ်မှတ်ပါ။"));
 if(!cardQueue.length||cardPos>=cardQueue.length){put(main,put(node("article","card"),node("h2","",cardQueue.length?t("Session complete","ဒီအပိုင်း ပြီးပါပြီ"):t("Ready to recall?","အသင့်ဖြစ်ပြီလား။")),node("p","",t(due().length+" cards due · daily target "+state.goal,"ပြန်လေ့လာရန် ကတ် "+due().length+" ခု · နေ့စဉ် "+state.goal+" ခု")),put(node("div","actions"),actionButton("review",t("Review due cards","လိုအပ်တာ ပြန်လေ့လာ"),()=>{if(due().length)startReview(false);else alert(t("No cards due right now. Try any cards or come back tomorrow.","အခု လေ့လာရန် ကတ်မရှိပါ။ ကတ်အားလုံးမှ စမ်းပါ၊ သို့မဟုတ် မနက်ဖြန် ပြန်လာပါ။"))},"primary"),actionButton("shuffle",t("Review any cards","ကတ်အားလုံးမှ ပြန်လေ့လာ"),()=>startReview(true)))));return}
 const r=cardQueue[cardPos];const c=put(node("article","card"),node("div","eyebrow",(cardPos+1)+" / "+cardQueue.length+" · "+groupName(r.group)),bar(cardPos,cardQueue.length),node("h2","",loc(r)),node("p","muted",t("What does this mean in a real IT service?","လက်တွေ့ IT service မှာ ဒီအယူအဆက ဘာကိုဆိုလိုလဲ။")));
 if(!revealed)put(c,actionButton("eye",t("Reveal answer","အဖြေပြပါ"),()=>{revealed=true;render();main.focus({preventScroll:true})},"primary"));
 else{put(c,node("div","feedback",t(r.ex,r.exmm)),node("p","muted",t("How well did you remember?","ဘယ်လောက် မှတ်မိသလဲ။")),put(node("div","actions"),labeledAction("retry",t("Again","ပြန်လေ့လာ"),()=>rate(r,0)),labeledAction("review",t("Partial","တစ်စိတ်တစ်ပိုင်း"),()=>rate(r,1)),labeledAction("check",t("Correct","မှန်တယ်"),()=>rate(r,2),"primary")))}
 put(main,c);
}
function rate(r,v){const old=state.cards[r.id]||{level:0,lastCorrectDay:""};const prev=old.level;const day=new Date().toISOString().slice(0,10);const level=v===0?0:v===1?Math.max(0,prev-1):old.lastCorrectDay===day?Math.max(1,prev):Math.min(4,prev+1);const days=v===0?0:v===1?0:[0,1,3,7,14][level];state.cards[r.id]={level,due:Date.now()+days*86400000,lastCorrectDay:v===2?day:""};save();cardPos++;revealed=false;render();main.focus({preventScroll:true})}
