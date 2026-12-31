"use strict";
// Original illustrative sequential flow. Example values are not measurements or recommended targets.
(()=>{
 const objectives=new Set(["5.3.1","5.3.2","5.3.3"]);
 const steps=[
  ["Record request and required equipment","လိုအပ်သည့် ပစ္စည်းနှင့် Request မှတ်တမ်းတင်ရန်"],
  ["Check availability and compatibility","ပစ္စည်းရှိမှုနှင့် သင့်လျော်မှု စစ်ရန်"],
  ["Reserve equipment and room","ပစ္စည်းနှင့် အခန်း ကြိုတင်သတ်မှတ်ရန်"],
  ["Confirm handover and safety checks","လွှဲပြောင်းပေးအပ်မှုနှင့် လုံခြုံရေး စစ်ဆေးရန်"]
 ];
 const defaults={current:[[8,45],[12,90],[6,30],[9,15]],proposed:[[8,10],[12,25],[6,10],[9,5]]};
 const clone=()=>Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,v.map(r=>r.map(String))]));
 let values=clone();
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 const put=(n,...children)=>{n.append(...children);return n};
 const number=x=>typeof x==="string"&&x.trim()!==""&&Number.isFinite(Number(x))&&Number(x)>=0?Number(x):null;
 const format=n=>new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(n);
 function totals(rows){
  const parsed=rows.map(r=>r.map(number));if(parsed.some(r=>r.some(x=>x===null)))return null;
  const active=parsed.reduce((n,r)=>n+r[0],0),wait=parsed.reduce((n,r)=>n+r[1],0),lead=active+wait;
  if(!Number.isFinite(active)||!Number.isFinite(wait)||!Number.isFinite(lead))return null;
  const maximum=Math.max(...parsed.map(r=>r[1])),biggest=maximum>0?parsed.map((r,i)=>r[1]===maximum?i:-1).filter(i=>i>=0):[];
  const share=lead>0?(active/lead)*100:null;
  return {active,wait,lead,share,maximum,biggest};
 }
 function render(id,lang){
  if(!objectives.has(id))return null;
  const mm=lang==="mm"||lang==="my",t=(en,my)=>mm?my:en;
  const panel=put(el("details","value-stream-lab"),el("summary","",t("Value-stream lab · test a flow","Value Stream လက်တွေ့စမ်းသပ်ခြင်း")));panel.dataset.labObjective=id;
  const intro=put(el("section","lab-intro"),el("h3","",t("Equipment booking for a community theater","ရပ်ရွာဇာတ်ရုံ အတွက် ပစ္စည်းကြိုတင်ယူခြင်း")),el("p","",t("A volunteer requests sound equipment for a rehearsal. Compare the existing booking route with a proposed route that reduces unnecessary queues while retaining compatibility and safety checks. All times are invented. Edit the numbers to explore trade-offs, not to predict actual performance.","Volunteer တစ်ယောက်က လေ့ကျင့်ပွဲအတွက် အသံပစ္စည်း တောင်းယူသည်။ ပစ္စည်း သင့်လျော်မှုနှင့် လုံခြုံရေးစစ်ဆေးမှု ဆက်ထားပြီး မလိုအပ်သည့် စောင့်ဆိုင်းမှု လျော့မည့် Flow ကို လက်ရှိ Flow နှင့် ယှဉ်ပါ။ အချိန်များသည် ဖန်တီးထားသော နမူနာသာ ဖြစ်သည်။ အကျိုးဆက် နားလည်ရန် ပြောင်းစမ်းပါ၊ လက်တွေ့စွမ်းဆောင်ရည် ခန့်မှန်းရန် မဟုတ်ပါ။")),el("p","lab-model-note",t("One sequential route only: waiting is assigned before each activity, then active work. Parallel work and rework are not modeled. Values stay in this open app session only and are not sent or saved; reload resets them.","အစဉ်လိုက် လုပ်ငန်းလမ်းကြောင်း တစ်ခုသာ ဖြစ်သည်။ Activity တစ်ခုမစမီ စောင့်ချိန် ပြီးမှ လုပ်ဆောင်ချိန် ဖြစ်သည်။ ပြိုင်တူလုပ်ငန်းနှင့် ပြန်လုပ်ရမှု မထည့်ပါ။ ယခု App Session အတွင်းသာ တန်ဖိုးများ ရှိပြီး မသိမ်းဆည်း၊ မပို့ပါ။ Reload လုပ်လျှင် မူလတန်ဖိုး ပြန်ရသည်။")));
  const cards=el("div","lab-flows"),inputs=[],outputs={};
  for(const [key,title] of [["current",t("Current route","လက်ရှိ Flow")],["proposed",t("Proposed route","အဆိုပြု Flow")]]){
   const card=put(el("section","lab-flow"),el("h3","lab-flow-title",title));card.dataset.labFlow=key;
   const rows=el("ol","lab-steps");
   steps.forEach((pair,i)=>{
    const name=pair[mm?1:0],row=put(el("li","lab-step"),el("strong","lab-step-name",name)),fields=el("div","lab-fields");
    for(const [j,field] of [[0,t("Active min","လုပ်ဆောင် မိနစ်")],[1,t("Wait min","စောင့်ဆိုင်း မိနစ်")]]){
     const label=put(el("label","lab-field"),el("span","",field)),input=el("input","lab-number");
     input.type="number";input.min="0";input.step="any";input.inputMode="decimal";input.value=values[key][i][j];input.setAttribute("aria-label",title+" · "+name+" · "+field);input.dataset.step=String(i);input.dataset.kind=j===0?"active":"wait";
     input.addEventListener("input",()=>{values[key][i][j]=input.value;update()});label.append(input);fields.append(label);inputs.push({input,key,i,j});
    }
    row.append(fields);rows.append(row);
   });
   const metrics=el("dl","lab-metrics");metrics.setAttribute("role","status");
   const fields=[["active",t("Active minutes","လုပ်ဆောင် မိနစ်")],["wait",t("Waiting minutes","စောင့်ဆိုင်း မိနစ်")],["lead",t("Total lead time (min)","အစအဆုံး ကြာချိန် (မိနစ်)")],["share",t("Active / lead time","လုပ်ဆောင်ချိန် အချိုး")],["biggest",t("Largest individual wait","အများဆုံး စောင့်ရသည့်အဆင့်")]];
   outputs[key]={};for(const [field,label] of fields){const value=el("dd","lab-metric-value");value.dataset.metric=field;outputs[key][field]=value;metrics.append(put(el("div","lab-metric"),el("dt","",label),value))}
   card.append(rows,metrics);cards.append(card);
  }
  const validation=el("p","lab-validation");validation.setAttribute("role","status");
  const comparison=el("p","lab-comparison");comparison.setAttribute("role","status");
  const reset=el("button","lab-reset",t("Reset example values","နမူနာ တန်ဖိုးများ ပြန်ထားရန်"));reset.type="button";reset.addEventListener("click",()=>{values=clone();for(const {input,key,i,j} of inputs)input.value=values[key][i][j];update()});
  const method=put(el("details","lab-method"),el("summary","",t("How the calculations work","တွက်ချက်ပုံ နားလည်ရန်")),el("p","",t("For this sequential example, add active minutes and waiting minutes to obtain lead time. The active proportion is active minutes divided by the total lead time, expressed as a percentage. A zero total has no meaningful proportion. The largest single queue is not necessarily the only constraint. A high active proportion is not a universal target.","ဤအစဉ်လိုက် နမူနာတွင် လုပ်ဆောင်မိနစ်နှင့် စောင့်ဆိုင်းမိနစ် ပေါင်းလျှင် စုစုပေါင်း Lead Time ရသည်။ လုပ်ဆောင်မိနစ်ကို Lead Time ဖြင့် စား၍ ရာခိုင်နှုန်း ဖော်ပြသည်။ စုစုပေါင်း သုညဆိုလျှင် အချိုး အဓိပ္ပါယ်မရှိပါ။ အရှည်ဆုံး Queue တစ်ခုတည်းသာ ကန့်သတ်ချက် ဖြစ်မည် မဟုတ်ပါ။ Active အချိုး မြင့်ရမည်ဟု နေရာတိုင်းအတွက် မသတ်မှတ်ပါ။")));
  const reflection=put(el("section","lab-reflection"),el("h3","",t("Think before changing the flow","Flow မပြောင်းမီ စဉ်းစားရန်")),el("p","",t("Which waiting step would you investigate first? How would you know a shorter booking time still leaves equipment compatible, available and safe when the volunteer arrives?","ဘယ်စောင့်ဆိုင်းသည့် အဆင့်ကို အရင်လေ့လာမလဲ။ Booking ပိုမြန်လာသော်လည်း Volunteer ရောက်သည့်အခါ ပစ္စည်း ကိုက်ညီ၊ အသင့်ရှိ၊ လုံခြုံကြောင်း မည်သို့ စစ်ဆေးမလဲ။")),put(el("details","lab-reveal"),el("summary","",t("Reveal suggested reasoning","နမူနာ စဉ်းစားပုံ ကြည့်ရန်")),el("p","",t("Map the actual current route with participants and find the reason for a queue before changing it. Try a small bounded improvement, measure actual lead time and successful safe handover, check for errors, rework or shifted delays, then adapt. Keep needed compatibility and safety checks, and never equate the example percentage with value or guaranteed results.","ပါဝင်သူများနှင့် လက်ရှိအလုပ် လမ်းကြောင်းကို အမှန်တကယ် Map ရေးပြီး Queue ဖြစ်ရသည့် အကြောင်းရင်းကို ရှာပါ။ အကန့်အသတ်ရှိ တိုးတက်မှုကို စမ်းသပ်၊ Lead Time နှင့် လုံခြုံစွာ လွှဲပြောင်းပေးနိုင်မှုကို တိုင်း၊ အမှား၊ ပြန်လုပ်ရမှုနှင့် အခြားနေရာ စောင့်ချိန် တိုးမှုရှိမရှိ စစ်ပြီး ညှိပါ။ လိုအပ်သော Compatibility/Safety Check ကို ထိန်းထားပါ။ နမူနာ ရာခိုင်နှုန်းကို Value သို့မဟုတ် အာမခံရလဒ်ဟု မယူဆပါနှင့်။"))));
  panel.append(intro,cards,validation,comparison,reset,method,reflection);
  function update(){
   let invalid=false;for(const {input,key,i,j} of inputs){const bad=number(values[key][i][j])===null||input.validity.badInput;input.setAttribute("aria-invalid",String(bad));if(bad)invalid=true}
   const result={current:totals(values.current),proposed:totals(values.proposed)};
   for(const key of ["current","proposed"]){
    const v=result[key],out=outputs[key];
    if(!v){for(const value of Object.values(out))value.textContent=t("Unavailable","မတွက်နိုင်ပါ");continue}
    for(const field of ["active","wait","lead"])out[field].textContent=format(v[field]);
    out.share.textContent=v.share===null?t("N/A (zero lead time)","သုညကြာချိန် · မတွက်နိုင်"):format(v.share)+"%";
    out.biggest.textContent=v.biggest.length?v.biggest.map(i=>steps[i][mm?1:0]).join(" / ")+" ("+format(v.maximum)+" "+t("min","မိနစ်")+")":t("No positive waiting time","စောင့်ချိန် သုည");
   }
   validation.textContent=invalid||!result.current||!result.proposed?t("Enter a finite, non-negative number in every field; totals must remain finite.","အကွက်တိုင်း၌ သုည သို့မဟုတ် သုညထက်ကြီးသော အကန့်အသတ်ရှိ ဂဏန်း ထည့်ပါ။ စုစုပေါင်းလည်း အကန့်အသတ်ရှိရမည်။"):"";
   if(result.current&&result.proposed){const change=result.current.lead-result.proposed.lead;comparison.textContent=change>0?t("Proposed route is shorter in this model by ","နမူနာ Proposed Flow က ပိုတိုသည့်အချိန် ")+format(change)+" "+t("minutes. Verify actual results and quality.","မိနစ်။ လက်တွေ့ ရလဒ်နှင့် အရည်အသွေး ပြန်စစ်ပါ။"):change<0?t("Proposed route is longer in this model by ","နမူနာ Proposed Flow က ပိုကြာသည့်အချိန် ")+format(-change)+" "+t("minutes. Investigate the difference.","မိနစ်။ ကွာခြားမှု အကြောင်းရင်း ရှာပါ။"):t("Both modeled routes have equal lead time. Compare outcomes and risks as well.","နမူနာ Flow နှစ်ခု Lead Time တူသည်။ Outcome နှင့် Risk ကိုလည်း နှိုင်းပါ။");}
   else comparison.textContent=t("Complete valid values in both routes to compare lead time.","Lead Time နှိုင်းရန် Flow နှစ်ခုလုံး မှန်ကန်သော တန်ဖိုး ဖြည့်ပါ။");
  }update();return panel;
 }
 window.NOTEBOOK_VALUE_STREAM_LAB={render};
})();
