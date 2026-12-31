"use strict";
/* Original supplementary study exercises. No course transcript or official questions reproduced. */
window.NOTEBOOK_APPLIED_SOURCE={
  "title": "ITSM Foundations Version 5 Uncovered — Arno Esterhuizen, Udemy",
  "url": "https://www.udemy.com/course/itsm-5-foundation/"
};
window.NOTEBOOK_APPLIED_EXERCISES=[
  {
    "id": "S01",
    "title": [
      "A library kiosk is not just a software project",
      "စာကြည့်တိုက် Kiosk က Software Project တစ်ခုတည်း မဟုတ်ပါ"
    ],
    "objectives": [
      "3.1.1",
      "3.1.2",
      "3.1.3",
      "3.2.1",
      "3.2.2",
      "3.2.3",
      "3.2.4",
      "3.2.5",
      "3.2.6",
      "3.2.7",
      "3.2.8",
      "4.4.11"
    ],
    "scenario": [
      "A library plans self-service returns. Visitors need to deposit books after the desk closes. The service must confirm returns, protect records and remain usable when a scanner fails. The current desk continues operating while a small kiosk pilot is prepared.",
      "စာကြည့်တိုက်က Self-service Return စနစ် စီစဉ်နေပါတယ်။ ကောင်တာပိတ်ပြီးချိန်မှာ စာအုပ်ပြန်အပ်လိုသူများ ရှိပါတယ်။ Service က ပြန်အပ်ထားကြောင်း အတည်ပြုနိုင်ရမယ်၊ မှတ်တမ်းတွေကို ကာကွယ်ရမယ်၊ Scanner ပျက်လျှင်လည်း သင့်တော်သောနည်းဖြင့် ဆက်သုံးနိုင်ရပါမယ်။ Kiosk Pilot ငယ် ပြင်ဆင်နေစဉ် လက်ရှိကောင်တာလည်း ဆက်လည်ပတ်ပါတယ်။"
    ],
    "task": [
      "Allocate eight work examples to their activity categories. Identify which activities can overlap, one meaningful performance measure for each, and the distinction between routine returns and unexpected scanner faults.",
      "အလုပ်နမူနာရှစ်ခုကို Activity အမျိုးအစားအလိုက် ခွဲပါ။ တစ်ပြိုင်နက် ဆောင်ရွက်နိုင်သော Activity များ၊ တစ်ခုစီအတွက် အရေးပါသော Metric တစ်ခုနှင့် ပုံမှန်စာအုပ်ပြန်အပ်မှု/မမျှော်လင့်သော Scanner Fault ကွာခြားချက်ကို ဖော်ပြပါ။"
    ],
    "reasoning": [
      [
        "Discover: find user needs and select a viable opportunity. Measure the proportion of prioritized requirements confirmed by visitors.",
        "Discover — User လိုအပ်ချက် ရှာပြီး သင့်တော်သော အခွင့်အရေးရွေးပါ။ ဦးစားပေး Requirement များအနက် Visitor က အတည်ပြုထားသော အချိုးကို တိုင်းနိုင်ပါတယ်။"
      ],
      [
        "Design: prototype the return interaction, fallback and privacy arrangement. Measure representative users' task-success rate in the prototype.",
        "Design — စာအုပ်ပြန်အပ်မည့် ပုံစံ၊ အစားထိုးနည်းလမ်းနှင့် Privacy အစီအစဉ်ကို Prototype လုပ်ပါ။ စမ်းသုံးသူများ Task အောင်မြင်နှုန်းကို တိုင်းပါ။"
      ],
      [
        "Acquire: allocate existing devices or obtain suitable scanners and supplier support. Measure resource acceptance against requirements.",
        "Acquire — ရှိပြီးသား Device ခွဲဝေပါ သို့မဟုတ် သင့်တော်သော Scanner နှင့် Supplier Support ရယူပါ။ လက်ခံရရှိသော Resource က Requirement များ ပြည့်မီမှုကို တိုင်းပါ။"
      ],
      [
        "Build: configure and integrate the solution with record checks and validation. Measure verified functional test success.",
        "Build — Solution ကို မှတ်တမ်းစစ်ဆေးမှုနှင့် Validation များပါအောင် Configure/Integrate လုပ်ပါ။ Function Test အတည်ပြု အောင်မြင်နှုန်းကို တိုင်းပါ။"
      ],
      [
        "Transition: prepare staff, support, security and recovery arrangements for the kiosk introduction. Measure change failure rate during introduction.",
        "Transition — Kiosk မိတ်ဆက်ရန် Staff၊ Support၊ Security နှင့် Recovery အစီအစဉ် ပြင်ပါ။ မိတ်ဆက်ချိန် Change Failure Rate ကို တိုင်းနိုင်ပါတယ်။"
      ],
      [
        "Operate: monitor and maintain live capability. Measure availability during agreed return-service hours.",
        "Operate — လည်ပတ်နေသော Capability ကို Monitor လုပ်ပြီး ထိန်းသိမ်းပါ။ စာအုပ်ပြန်အပ်ရန် သဘောတူထားသော အချိန်အတွင်း Availability ကို တိုင်းပါ။"
      ],
      [
        "Deliver: enable routine returns and confirmations within agreed conditions. Measure successfully confirmed returns or routine completion time.",
        "Deliver — ပုံမှန်စာအုပ်ပြန်အပ်မှုနှင့် အတည်ပြုချက်များကို သတ်မှတ်ထားသည့် အခြေအနေအတွင်း ပေးပါ။ အတည်ပြုအောင်မြင်သော Return အရေအတွက် သို့မဟုတ် ပြီးစီးချိန်ကို တိုင်းပါ။"
      ],
      [
        "Support: diagnose scanner disruptions, restore service or provide an appropriate fallback. Measure restoration time and investigate recurring failures when needed.",
        "Support — Scanner ပြတ်တောက်မှုကို စစ်ဆေး၊ Service ပြန်ရစေ သို့မဟုတ် သင့်တော်သော အစားထိုးနည်းလမ်းပေးပါ။ ပြန်ရချိန်ကို တိုင်းပြီး ထပ်ဖြစ်မှုကို လိုပါက စုံစမ်းပါ။"
      ],
      [
        "Pilot feedback can send work back to Design or Discover while Operate and Support maintain existing service. Acquire and Build may overlap when dependencies permit.",
        "Pilot Feedback အရ Design သို့မဟုတ် Discover ကို ပြန်လုပ်နိုင်ပြီး Operate နှင့် Support က လက်ရှိ Service ကို ဆက်ထိန်းနိုင်ပါတယ်။ မှီခိုမှုအခြေအနေ ခွင့်ပြုလျှင် Acquire နှင့် Build တစ်ပြိုင်နက် လုပ်နိုင်ပါတယ်။"
      ]
    ],
    "takeaway": [
      "Activities are categories of work, not eight compulsory sequential gates. Metrics are original illustrative choices, not mandatory official targets.",
      "Activity များက အလုပ်အမျိုးအစားများ ဖြစ်ပြီး မဖြစ်မနေ အစဉ်လိုက် ရှစ်ဆင့် မဟုတ်ပါ။ Metric များမှာ မူရင်းသရုပ်ပြ နမူနာများသာ ဖြစ်ပြီး တရားဝင်မဖြစ်မနေ ရည်မှန်းချက်များ မဟုတ်ပါ။"
    ],
    "sourceTopic": "Lifecycle, nonlinearity and activity outcomes"
  },
  {
    "id": "S02",
    "title": [
      "One organization, several relationship roles",
      "အဖွဲ့အစည်းတစ်ခုမှာ Relationship Role အမျိုးမျိုးရှိနိုင်သည်"
    ],
    "objectives": [
      "1.4.1",
      "1.4.3",
      "1.4.4",
      "1.4.7",
      "1.4.8",
      "1.4.9",
      "1.4.10"
    ],
    "scenario": [
      "A community center offers room booking to local groups. Its internal IT team operates the booking service using scheduling software developed and improved by an external company. A group leader specifies requirements; volunteers reserve rooms; the group treasurer approves spending. The service team also prepares access and investigates booking errors behind the scenes.",
      "Community Center က ဒေသတွင်းအုပ်စုများကို အခန်း Booking Service ပေးပါတယ်။ Internal IT Team က ပြင်ပကုမ္ပဏီ ဖန်တီးပြီး ဆက်လက်တိုးတက်စေသော Scheduling Software သုံး၍ Service လည်ပတ်ပါတယ်။ အုပ်စုခေါင်းဆောင်က Requirement သတ်မှတ်၊ Volunteer များက အခန်း Booking လုပ်၊ Treasurer က ငွေသုံးစွဲမှု အတည်ပြုပါတယ်။ Service Team က နောက်ကွယ်တွင် Access ပြင်ဆင်ပြီး Booking Error များကို စုံစမ်းပါတယ်။"
    ],
    "task": [
      "Identify the provider, consumer, digital product vendor and three consumer roles. Mark actions both sides perform before, during and after a booking; identify a reasonable relationship depth for standard reservations versus jointly planned innovations.",
      "Provider၊ Consumer၊ Digital Product Vendor နှင့် Consumer Role သုံးမျိုးကို ခွဲပါ။ Booking မတိုင်မီ၊ လုပ်နေစဉ်နှင့် ပြီးနောက် နှစ်ဖက်လုပ်ဆောင်မှုများ သတ်မှတ်ပါ။ ပုံမှန် Booking နှင့် ပူးတွဲစီစဉ်သည့် Innovation အတွက် သင့်တော်သော Relationship Depth ကို ခွဲပါ။"
    ],
    "reasoning": [
      [
        "The center provides room booking; the local group consumes it. The software company is the digital product vendor in relation to the scheduling product. The center may also consume a vendor service.",
        "Center က Room Booking ပေးပြီး ဒေသတွင်းအုပ်စုက သုံးစွဲပါတယ်။ Software Company က Scheduling Product အရ Digital Product Vendor ဖြစ်ပါတယ်။ Center ကိုယ်တိုင်လည်း Vendor Service သုံးစွဲသော Consumer ဖြစ်နိုင်ပါတယ်။"
      ],
      [
        "Group leader = customer when defining needs and taking responsibility for outcomes; volunteers = users; treasurer = sponsor when authorizing budget. One person may hold multiple roles.",
        "လိုအပ်ချက်သတ်မှတ်ပြီး Outcome တာဝန်ယူသော Group Leader က Customer၊ Volunteer များက User၊ Budget အတည်ပြုသော Treasurer က Sponsor ဖြစ်ပါတယ်။ လူတစ်ဦးမှာ Role များစွာ ပါနိုင်ပါတယ်။"
      ],
      [
        "The provider prepares room data and account access; the consumer supplies dates and accessibility needs. Both confirm the booking, use or support the service, and share feedback. Some preparation is invisible to users.",
        "Provider က Room Data နှင့် Account Access ပြင်ပြီး Consumer က ရက်စွဲ၊ Accessibility လိုအပ်ချက် ပေးပါတယ်။ နှစ်ဖက် Booking အတည်ပြု၊ Service အသုံးပြု/ပံ့ပိုး၊ Feedback မျှဝေပါတယ်။ ပြင်ဆင်မှုအချို့ကို User မမြင်နိုင်ပါ။"
      ],
      [
        "Standard published reservations can be basic. Joint strategy and new capabilities may justify collaboration; coordination and negotiated improvements may fit a cooperative arrangement.",
        "ပုံမှန်ထုတ်ပြန်ထားသော Booking က Basic ဖြစ်နိုင်ပါတယ်။ ပူးတွဲ Strategy နှင့် Capability အသစ် ဖန်တီးမှုအတွက် Collaborative ဖြစ်နိုင်ပြီး ညှိနှိုင်းထားသော Improvement များက Cooperative Relationship နှင့် ကိုက်နိုင်ပါတယ်။"
      ]
    ],
    "takeaway": [
      "Role follows responsibility in a particular relationship. Journey analysis includes provider and consumer work, not just visible touchpoints; the sequence is illustrative, not a mandated set of stages.",
      "Role ကို သီးခြား Relationship အတွင်း ထမ်းဆောင်သည့် တာဝန်ဖြင့် ဆုံးဖြတ်ပါ။ Journey ဆန်းစစ်ရာ၌ မြင်ရသော Touchpoint သာမက နှစ်ဖက်အလုပ် ပါပါတယ်။ ပြထားသည့် အစဉ်က နမူနာသာဖြစ်ပြီး မဖြစ်မနေ အဆင့်များ မဟုတ်ပါ။"
    ],
    "sourceTopic": "Service relationships, roles and journey"
  },
  {
    "id": "S03",
    "title": [
      "An improvement can move a bottleneck",
      "တိုးတက်မှုတစ်ခုက အခက်အခဲကို အခြားနေရာ ရွှေ့နိုင်သည်"
    ],
    "objectives": [
      "2.1.1",
      "2.1.2",
      "2.1.3",
      "2.2.1",
      "2.2.2",
      "5.3.3"
    ],
    "scenario": [
      "A regional maintenance service introduces a mobile inspection form. Field staff enter results faster, but a contracted reviewer must retype data into another system before repairs can be approved. Some field locations have poor coverage from the regional external network infrastructure. A new record-retention requirement also changes the service's obligations.",
      "ဒေသတွင်း Maintenance Service က Mobile Inspection Form မိတ်ဆက်ပါတယ်။ ကွင်းဆင်းဝန်ထမ်းတွေ Result ဖြည့်ရတာ ပိုမြန်သော်လည်း Repair အတည်မပြုမီ ပြင်ပ Reviewer က Data ကို အခြားစနစ်ထဲ ပြန်ရိုက်ရပါတယ်။ ကွင်းဆင်းနေရာအချို့မှာ ဒေသတွင်း ပြင်ပ Network Infrastructure ရဲ့ Coverage အားနည်းပါတယ်။ မှတ်တမ်းထိန်းသိမ်းမှု စည်းကမ်းအသစ်က Service တာဝန်များကိုလည်း ပြောင်းလဲစေပါတယ်။"
    ],
    "task": [
      "Diagnose the issue using the four dimensions, identify the external PESTLE factor, and select an outcome measure before declaring success.",
      "Four Dimensions ဖြင့် ပြဿနာ ဆန်းစစ်ပါ။ သက်ဆိုင်ရာ ပြင်ပ PESTLE Factor ကို ဖော်ထုတ်ပြီး အောင်မြင်ပြီဟု မပြောမီ Outcome Metric ရွေးပါ။"
    ],
    "reasoning": [
      [
        "Organizations and people: check field skills, reviewer authority and who owns exception handling.",
        "Organizations and People — Field Staff ကျွမ်းကျင်မှု၊ Reviewer လုပ်ပိုင်ခွင့်နှင့် ခြွင်းချက်ကို ဘယ်သူကိုင်တွယ်မလဲ စစ်ပါ။"
      ],
      [
        "Partners and suppliers: review the contractor's data handoff arrangements and shared acceptance criteria.",
        "Partners and Suppliers — Contractor နှင့် Data လွှဲပြောင်းမှု သဘောတူညီချက်နှင့် ပူးတွဲလက်ခံစံနှုန်းများ စစ်ပါ။"
      ],
      [
        "Information and technology: validate field connectivity, data integration, access and record quality.",
        "Information and Technology — Field Connectivity၊ Data Integration၊ Access နှင့် Record Quality စစ်ပါ။"
      ],
      [
        "Value streams and processes: map actual work from inspection to approved repair; distinguish waiting, active work and repeated entry.",
        "Value Streams and Processes — Inspection မှ Repair အတည်ပြုသည်အထိ လက်တွေ့ Flow ကို Map ရေးပါ။ စောင့်ချိန်၊ အလုပ်လုပ်ချိန်နှင့် Data ပြန်ရိုက်မှုကို ခွဲပါ။"
      ],
      [
        "Legal is the direct retention requirement factor; regional external network infrastructure is a technological PESTLE influence. Internal integration/tools are information and technology dimension concerns.",
        "Record Retention စည်းကမ်းက Legal Factor ဖြစ်ပါတယ်။ ဒေသတွင်း ပြင်ပ Network Infrastructure က Technological PESTLE Factor ဖြစ်ပြီး အတွင်းပိုင်း Data Integration နဲ့ Tool များက Information and Technology Dimension နဲ့ သက်ဆိုင်ပါတယ်။"
      ],
      [
        "Measure elapsed inspection-to-repair approval time together with accuracy and compliance evidence; an improved entry time alone is insufficient.",
        "Inspection မှ Repair အတည်ပြုချိန်အထိ အစအဆုံးကြာချိန်၊ မှန်ကန်မှုနှင့် Compliance အထောက်အထားများကို တိုင်းပါ။ Form ဖြည့်ချိန် ပိုမြန်ရုံ မလုံလောက်ပါ။"
      ]
    ],
    "takeaway": [
      "A local metric can improve while the service worsens. Analyze the four lenses and dependencies together, not in a prescribed order.",
      "သီးခြား Metric တိုးတက်ပေမဲ့ Service တစ်ခုလုံး ပိုဆိုးနိုင်ပါတယ်။ ရှုထောင့်လေးမျိုးနှင့် မှီခိုမှုများကို အတူသုံးသပ်ပါ။ မဖြစ်မနေ အစဉ်လိုက် စစ်ရန် မလိုပါ။"
    ],
    "sourceTopic": "Four dimensions, PESTLE, observed work"
  },
  {
    "id": "S04",
    "title": [
      "A fast service can still disappoint users",
      "Service မြန်ဆန်သော်လည်း User မကျေနပ်နိုင်ပါ"
    ],
    "objectives": [
      "1.1.7",
      "1.3.1",
      "1.3.2",
      "1.3.3",
      "1.3.6",
      "1.4.5",
      "1.4.6",
      "1.4.11"
    ],
    "scenario": [
      "A remote document-signing service meets the uptime target. Users nevertheless abandon some signing attempts because instructions are unclear, and large unnecessary notifications increase operating cost and resource use. The provider and consumer want a more informative quality agreement and evidence that work is being completed.",
      "Remote Document-signing Service က Uptime Target ပြည့်မီပါတယ်။ ဒါပေမဲ့ Instructions မရှင်းလင်းလို့ User အချို့ လက်မှတ်ထိုးမှု မပြီးဘဲ ထွက်သွားကြပါတယ်။ မလိုအပ်သော Notification များလွန်းခြင်းက လည်ပတ်စရိတ်နှင့် Resource အသုံးပြုမှု တိုးစေပါတယ်။ Provider နှင့် Consumer က ပိုအသုံးဝင်သော Quality Agreement နှင့် အလုပ်ပြီးမြောက်ကြောင်း အထောက်အထား လိုချင်ပါတယ်။"
    ],
    "task": [
      "Propose one example measure for each of the four service-quality lenses, distinguish the SLA from actual performance, and explain what additional evidence would support an improved-value claim.",
      "Service Quality ရှုထောင့်လေးမျိုး တစ်ခုစီအတွက် Metric နမူနာတစ်ခု အဆိုပြုပါ။ SLA နှင့် လက်တွေ့ Performance ကို ခွဲပြီး Value တိုးတက်ကြောင်း ဆိုရန် နောက်ထပ် ဘာအထောက်အထားလိုသလဲ ရှင်းပြပါ။"
    ],
    "reasoning": [
      [
        "Utility: check the percentage of intended document types that can be signed correctly.",
        "Utility — လိုအပ်သော Document အမျိုးအစားများအနက် မှန်ကန်စွာ လက်မှတ်ထိုးနိုင်မှုရာခိုင်နှုန်းကို စစ်နိုင်ပါတယ်။"
      ],
      [
        "Warranty: measure availability and agreed transaction completion conditions within defined service hours.",
        "Warranty — သတ်မှတ် Service Hours အတွင်း Availability နှင့် သဘောတူ Transaction ပြီးစီးမှု အခြေအနေကို တိုင်းနိုင်ပါတယ်။"
      ],
      [
        "User experience: measure representative users' task completion and confidence, and examine reasons for abandonment.",
        "User Experience — ကိုယ်စားပြု User များ Task ပြီးစီးမှုနှင့် စိတ်ချမှုကို စစ်ပါ။ မပြီးဘဲ ထွက်သည့် အကြောင်းရင်းများကို လေ့လာပါ။"
      ],
      [
        "Sustainability: review resource consumption per completed signing and whether overall operating costs remain viable; consider relevant social impacts such as inclusive access.",
        "Sustainability — အောင်မြင်သော Signing တစ်ကြိမ်အတွက် Resource သုံးစွဲမှုပမာဏနှင့် လည်ပတ်စရိတ် ရေရှည်ခံနိုင်မှုကို သုံးသပ်ပါ။ လူတိုင်းအသုံးပြုနိုင်မှုကဲ့သို့ သက်ဆိုင်ရာ လူမှုရေးသက်ရောက်မှုကိုလည်း ကြည့်ပါ။"
      ],
      [
        "The SLA records agreed service and quality expectations; observed measurements indicate performance. Agree scope, timing and methods rather than treating a dashboard as the agreement itself.",
        "SLA က သဘောတူ Service နှင့် Quality မျှော်လင့်ချက်များကို မှတ်တမ်းတင်ပြီး လက်တွေ့ Metric က Performance ကို ဖော်ပြပါတယ်။ Dashboard ကို Agreement ကိုယ်တိုင်ဟု မယူဆဘဲ Scope၊ အချိန်နှင့် တိုင်းတာပုံကို ညှိပါ။"
      ],
      [
        "Signed documents are outputs; workers completing intended approvals with fewer delays is an outcome. Assess perceived benefit alongside monetary costs and potential harms. Time/effort savings alone are not automatically cash savings.",
        "လက်မှတ်ထိုးပြီးသော Document များက Output ဖြစ်ပြီး ဝန်ထမ်းများ လိုအပ်သော Approval ကို နှောင့်နှေးမှုနည်းစွာ ပြီးမြောက်နိုင်ခြင်းက Outcome ဖြစ်ပါတယ်။ ရရှိသောအကျိုးကို ငွေကြေး Cost နှင့် ဖြစ်လာနိုင်သည့် ထိခိုက်မှုများနှင့်အတူ သုံးသပ်ပါ။ အချိန်/အားထုတ်မှု သက်သာရုံနဲ့ ငွေကြေးသက်သာပြီးပြီဟု မဆိုနိုင်ပါ။"
      ]
    ],
    "takeaway": [
      "Use balanced measures appropriate to the relationship. The examples are illustrative; do not infer a universal mandatory SLA contents checklist from a supplementary course.",
      "Relationship နှင့် ကိုက်ညီသော Metric များကို မျှတစွာ အသုံးပြုပါ။ ဒါတွေက နမူနာများဖြစ်ပါတယ်။ ထပ်ဆောင်းသင်တန်းကို အခြေခံပြီး SLA တိုင်း မဖြစ်မနေ ပါရမည့်စာရင်းဟု မယူဆပါနှင့်။"
    ],
    "sourceTopic": "Value, costs, risks and balanced service quality"
  },
  {
    "id": "S05",
    "title": [
      "Governance sets direction; the operating teams make it work",
      "Governance က ဦးတည်ချက်ပေးပြီး Team များက လက်တွေ့အကောင်အထည်ဖော်သည်"
    ],
    "objectives": [
      "4.1.1",
      "4.1.2",
      "4.3.1",
      "4.3.2",
      "4.4.9",
      "4.4.12",
      "4.5.1",
      "4.5.3"
    ],
    "scenario": [
      "An organization wants reliable access to its field-maintenance records. Teams advocate different platforms. Managers need direction on security, recovery priorities and acceptable investments. The governing body wants evidence that field work is not interrupted, rather than simply counting new software releases.",
      "အဖွဲ့အစည်းတစ်ခုက ကွင်းဆင်း Maintenance Record များကို ယုံကြည်စိတ်ချစွာ ဝင်ရောက်သုံးချင်ပါတယ်။ Team များက Platform အမျိုးမျိုး အဆိုပြုကြပါတယ်။ Manager များက Security၊ Recovery ဦးစားပေးမှုနှင့် လက်ခံနိုင်သော ရင်းနှီးမြှုပ်နှံမှုအတွက် ဦးတည်ချက် လိုပါတယ်။ Governing Body က Software Release အသစ် အရေအတွက်ထက် Field Work ပြတ်တောက်မှုမရှိကြောင်း အထောက်အထား လိုချင်ပါတယ်။"
    ],
    "task": [
      "Describe the four governance activities in this decision, identify the five Value System components and show how the operating model, value-chain work and practices enable the stated purpose.",
      "ဒီဆုံးဖြတ်ချက်မှာ Governance Activity လေးခုကို ဖော်ပြပါ။ Value System အစိတ်အပိုင်းငါးခုကို ခွဲပြီး Operating Model၊ Value-chain Work နှင့် Practice များက ရည်ရွယ်ချက်ကို ဘယ်လိုပံ့ပိုးသလဲ ရှင်းပြပါ။"
    ],
    "reasoning": [
      [
        "Engage stakeholders: hear field staff, security teams and funders; Evaluate: compare benefits, risks and constraints against organizational purpose.",
        "Engage Stakeholders — Field Staff၊ Security Team နှင့် ငွေကြေးပံ့ပိုးသူများ၏ အမြင်ကို နားထောင်ပါ။ Evaluate — အကျိုး၊ Risk နှင့် ကန့်သတ်ချက်များကို Organization Purpose နှင့် နှိုင်းယှဉ်သုံးသပ်ပါ။"
      ],
      [
        "Direct: establish priorities and policy boundaries. Monitor: examine outcome and compliance evidence, revisit direction and engage stakeholders as necessary. Governance is recurrent, not a rigid sequence.",
        "Direct — ဦးစားပေးချက်နှင့် Policy နယ်နိမိတ် သတ်မှတ်ပါ။ Monitor — Outcome နှင့် Compliance အထောက်အထား စစ်ပြီး လိုအပ်လျှင် ဦးတည်ချက် ပြန်သုံးသပ်ကာ Stakeholder များနှင့် ပြန်ညှိပါ။ Governance က ဆက်တိုက်လုပ်ရပြီး မပြောင်းမလဲ အစဉ်တစ်ခု မဟုတ်ပါ။"
      ],
      [
        "The Value System connects guiding principles, governance, value chain, management practices and continual improvement. Demand and opportunity are inputs; value is the intended result.",
        "Value System က Guiding Principles၊ Governance၊ Value Chain၊ Management Practices နှင့် Continual Improvement ကို ချိတ်ဆက်ပါတယ်။ Demand နှင့် Opportunity က အဝင်အချက်များဖြစ်ပြီး Value က ရည်ရွယ်ထားသောရလဒ် ဖြစ်ပါတယ်။"
      ],
      [
        "The operating model arranges responsibilities, capabilities and resources; chain activities organize work. Appropriate practices contribute repeatable capabilities, e.g. information security management and service continuity management to multiple activities.",
        "Operating Model က တာဝန်၊ Capability နှင့် Resource များ စီစဉ်ပြီး Chain Activity က အလုပ်အမျိုးအစားများကို စီစဉ်ပါတယ်။ Information Security Management နှင့် Service Continuity Management ကဲ့သို့ သင့်တော်သော Practice များက Activity အများအပြားကို ထပ်မံအသုံးချနိုင်သော စွမ်းရည်ပေးပါတယ်။"
      ],
      [
        "Managers implement the chosen approach within direction, coordinate work and report evidence. Compare the percentage of field tasks completed without access disruption; use feedback to refine decisions and improvements.",
        "Manager များက သတ်မှတ်ဦးတည်ချက်အတွင်း နည်းလမ်းကို အကောင်အထည်ဖော်၊ အလုပ်ညှိနှိုင်းပြီး အထောက်အထား တင်ပြပါတယ်။ Access မပြတ်ဘဲ ပြီးမြောက်သော Field Task အချိုးကို နှိုင်းယှဉ်၍ Feedback ဖြင့် ဆုံးဖြတ်ချက်နှင့် Improvement များ ပြန်ညှိပါ။"
      ]
    ],
    "takeaway": [
      "Governance does not perform every operational task. Value comes from the interaction of system components and actual stakeholder outcomes.",
      "Governance က Operational Task တိုင်းကို ကိုယ်တိုင်မလုပ်ပါ။ Value က System အစိတ်အပိုင်းများ အပြန်အလှန်ပံ့ပိုးမှုနှင့် Stakeholder အမှန်တကယ်ရရှိသော Outcome မှ ဖြစ်လာပါတယ်။"
    ],
    "sourceTopic": "Integrated Value System, governance and practices"
  },
  {
    "id": "S06",
    "title": [
      "From a slow request to evidence-led improvement",
      "Request နှေးမှုမှ အထောက်အထားအခြေပြု Improvement သို့"
    ],
    "objectives": [
      "4.6.1",
      "4.6.2",
      "4.6.3",
      "5.1.2",
      "5.3.1",
      "5.3.2",
      "5.3.3"
    ],
    "scenario": [
      "A museum education team requests replacement tablets. A hypothetical current-state sample shows that approval waits take three working days and technical preparation takes twenty minutes. A pilot reduces waiting, but staff report some requests now arrive without complete equipment details. The team must improve flow without losing required checks.",
      "Museum Education Team က Tablet အစားထိုးရန် Request တင်ပါတယ်။ သရုပ်ပြ Current-state Sample အရ Approval စောင့်ရတာ အလုပ်လုပ်သည့်ရက် သုံးရက်၊ Technical Preparation က မိနစ်နှစ်ဆယ် ကြာပါတယ်။ Pilot က စောင့်ချိန် လျှော့ပေးပေမဲ့ Request အချို့မှာ ပစ္စည်းအချက်အလက် မပြည့်စုံတော့ကြောင်း Staff က တင်ပြပါတယ်။ Team က လိုအပ်သော Check များ မဆုံးရှုံးဘဲ Flow ကို တိုးတက်စေရပါမယ်။"
    ],
    "task": [
      "Create a current-state map and explain the seven improvement decision points. Propose an example target, a controlled experiment, a balanced outcome check and a way to keep improvements relevant.",
      "Current-state Map ရေးပြီး Improvement ဆုံးဖြတ်ချက် ခုနစ်ချက် ရှင်းပါ။ Target နမူနာ၊ ထိန်းချုပ်ထားသော စမ်းသပ်မှု၊ မျှတသော Outcome Check နှင့် Improvement ဆက်သင့်တော်နေစေမည့် နည်းလမ်း အဆိုပြုပါ။"
    ],
    "reasoning": [
      [
        "Map actual request, validation, approval queue, preparation and handoff; record waiting time separately from active processing and identify rework and decision owners.",
        "လက်တွေ့ Request၊ Validation၊ Approval Queue၊ Preparation နှင့် Handoff ကို Map ရေးပါ။ Active Processing နှင့် စောင့်ချိန်ကို သီးခြားမှတ်ပြီး Rework နှင့် ဆုံးဖြတ်ချက်တာဝန်ရှင်များ သတ်မှတ်ပါ။"
      ],
      [
        "Vision: reliable and timely device access for teaching. Current state: verify the sample and incomplete-request baseline, rather than assuming the hypothetical numbers apply universally.",
        "Vision — သင်ကြားမှုအတွက် အချိန်မီ စိတ်ချရသော Device Access ရရှိခြင်း။ Current State — ပေးထားသော သရုပ်ပြကိန်းများကို နေရာတိုင်း သက်ဆိုင်သည်ဟု မယူဆဘဲ Sample နှင့် မပြည့်စုံသော Request အခြေအနေစစ်ပါ။"
      ],
      [
        "Desired state: agree an illustrative target such as reducing median elapsed time while maintaining completeness and required approvals. No universal numerical target is implied.",
        "Desired State — လိုအပ်သော Approval နှင့် အချက်အလက်ပြည့်စုံမှု ထိန်းရင်း Median Elapsed Time လျှော့ချရန် Target နမူနာ ညှိပါ။ နေရာတိုင်း မဖြစ်မနေ ကိန်းဂဏန်းတစ်ခု မသတ်မှတ်ပါ။"
      ],
      [
        "Plan: agree owners, a structured request form and a small pilot with appropriate controls. Action: run the pilot with a limited group and record observations.",
        "Plan — တာဝန်ရှင်၊ စနစ်တကျ Request Form နှင့် သင့်တော်သော Control ထားသည့် Pilot ငယ်ကို ညှိပါ။ Action — အုပ်စုအကန့်အသတ်ဖြင့် Pilot လုပ်ပြီး တွေ့ရှိချက်မှတ်ပါ။"
      ],
      [
        "Evaluate: compare elapsed time, completeness and compliance with the target and baseline. Faster approval with unacceptable incomplete data is not full success.",
        "Evaluate — Target နှင့် Baseline ကို အခြေခံပြီး Elapsed Time၊ အချက်အလက်ပြည့်စုံမှုနှင့် Compliance ကို နှိုင်းယှဉ်ပါ။ Approval မြန်ပေမဲ့ Data မပြည့်စုံမှု လက်မခံနိုင်လျှင် အပြည့်အဝ မအောင်မြင်ပါ။"
      ],
      [
        "Keep improvements relevant: refine the form with staff feedback, confirm ownership and repeat measurements as needs change. Management continues after the map has been created.",
        "Keep Improvements Relevant — Staff Feedback ဖြင့် Form ပြန်ညှိ၊ တာဝန်ရှင် အတည်ပြုပြီး လိုအပ်ချက်ပြောင်းလာလျှင် ပြန်တိုင်းပါ။ Map ရေးပြီးသွားလည်း Management ဆက်ရှိပါတယ်။"
      ]
    ],
    "takeaway": [
      "Mapping makes work visible; management turns evidence into coordinated improvement decisions and tests them. The improvement model is iterative, not a compulsory one-way project.",
      "Mapping က အလုပ်စီးဆင်းမှုကို မြင်သာစေပြီး Management က အထောက်အထားကို ပူးတွဲ Improvement ဆုံးဖြတ်ချက်အဖြစ် အသုံးချ၍ စမ်းသပ်ပါတယ်။ Improvement Model က ပြန်လည်ဆောင်ရွက်နိုင်ပြီး မဖြစ်မနေ တစ်လမ်းတည်း Project မဟုတ်ပါ။"
    ],
    "sourceTopic": "Value stream mapping, management and continual improvement"
  },
  {
    "id": "S07",
    "title": [
      "Six AI capabilities, one accountable decision",
      "AI Capability ခြောက်မျိုးနှင့် တာဝန်ခံဆုံးဖြတ်ချက်တစ်ခု"
    ],
    "objectives": [
      "2.1.2",
      "2.2.2",
      "6.1.1",
      "6.1.2",
      "6.1.3",
      "6.2.1",
      "6.2.2"
    ],
    "scenario": [
      "A transit agency has incomplete maintenance records for ticket machines. An approved assistant may analyze historical reports and draft work orders, but it cannot authorize machine replacement or access unrelated employee information. A supervisor must decide which devices to inspect.",
      "အများသုံးယာဉ် Service အဖွဲ့မှာ Ticket Machine များ၏ Maintenance Record အချို့ မပြည့်စုံပါ။ ခွင့်ပြုထားသော AI Assistant က ယခင် Report များ ဆန်းစစ်ပြီး Work Order မူကြမ်း ရေးနိုင်ပေမဲ့ Machine အစားထိုးရန် အတည်ပြုခွင့် မရှိသလို မသက်ဆိုင်သော ဝန်ထမ်းအချက်အလက်လည်း မဖတ်ရပါ။ ဘယ် Device များကို စစ်မလဲဆိုတာ Supervisor က ဆုံးဖြတ်ရပါတယ်။"
    ],
    "task": [
      "Match six possible AI tasks to their capabilities, distinguish data from information and usable knowledge as an enrichment concept, and identify who decides work and how sensitive access is controlled.",
      "AI ကူညီနိုင်သော အလုပ်ခြောက်မျိုးကို Capability များနှင့် ချိတ်ပါ။ ထပ်ဆောင်းလေ့လာမှုအဖြစ် Data၊ Information နှင့် အသုံးချနိုင်သော Knowledge ကို ခွဲပါ။ အလုပ်ကို ဘယ်သူဆုံးဖြတ်ပြီး Sensitive Access ကို ဘယ်လိုထိန်းချုပ်မလဲ ဖော်ပြပါ။"
    ],
    "reasoning": [
      [
        "Creation drafts a maintenance checklist; Curation groups relevant existing reports, removes duplicates and preserves source information.",
        "Creation က Maintenance Checklist မူကြမ်းဖန်တီးပြီး Curation က သက်ဆိုင်သော Report များကို စုစည်း၊ ထပ်နေမှု ဖယ်ရှားကာ မူရင်းအထောက်အထား ဆက်ထိန်းပါတယ်။"
      ],
      [
        "Clarification explains a technician's technical warning in plain language; Cognition identifies possible recurring fault patterns and uncertainty requiring confirmation.",
        "Clarification က Technician ရဲ့ Technical Warning ကို နားလည်လွယ်အောင် ရှင်းပြပြီး Cognition က ထပ်ဖြစ်နိုင်သော Fault Pattern နှင့် အတည်ပြုရန်လိုသော မသေချာမှု ဖော်ထုတ်ပါတယ်။"
      ],
      [
        "Communication shares an approved status update with dispatchers; Coordination arranges inspection tasks only within authorized workflow and escalation limits.",
        "Communication က အတည်ပြုထားသော Status Update ကို Dispatcher များထံ မျှဝေပြီး Coordination က ခွင့်ပြုထားသော Workflow နှင့် Escalation နယ်နိမိတ်အတွင်း Inspection အလုပ်များ ညှိနှိုင်းပါတယ်။"
      ],
      [
        "A device error code and timestamp are observations (data); a report grouping them by device and time adds context (information); a verified interpretation and repair instruction is usable knowledge. This distinction is supplementary and contextual, not necessarily a fixed sequence.",
        "Device Error Code နှင့် Timestamp က စောင့်ကြည့်တွေ့ရှိချက် (Data)၊ Device နှင့် အချိန်အလိုက် စုစည်းထားသော Report က အကြောင်းအရာနားလည်စေသည့် Information၊ အတည်ပြုပြီး အဓိပ္ပါယ်ဖော်ကာ ပြုပြင်နည်းညွှန်ကြားချက်က အသုံးချနိုင်သော Knowledge ဖြစ်ပါတယ်။ ဤခွဲခြားချက်က ထပ်ဆောင်းသဘောတရားဖြစ်ပြီး မဖြစ်မနေ အစဉ်လိုက် မဟုတ်ပါ။"
      ],
      [
        "The supervisor checks missing records and possible false patterns, approves the inspection scope and tracks outcomes. Set access permissions, audit evidence and human review proportional to risk; do not let AI infer authorization from its own output.",
        "Supervisor က Record မပြည့်စုံမှုနှင့် Pattern မှားနိုင်ခြေ စစ်ပြီး Inspection Scope အတည်ပြုကာ Outcome စောင့်ကြည့်ပါတယ်။ Risk အလိုက် Access Permission၊ Audit Evidence နှင့် Human Review သတ်မှတ်ပါ။ AI ရဲ့ Output တစ်ခုတည်းကို အခြေခံပြီး ခွင့်ပြုချက်ရှိသည်ဟု မယူဆပါနှင့်။"
      ]
    ],
    "takeaway": [
      "The 6C terms describe complementary functions, not maturity stages or permissions. A convincing AI suggestion is not verified evidence or authorization.",
      "6C Term များက ဖြည့်စွက်ပေးသော Function အမျိုးအစားများ ဖြစ်ပြီး Maturity အဆင့် သို့မဟုတ် လုပ်ပိုင်ခွင့် မဟုတ်ပါ။ ယုံကြည်ချင်စရာ AI အကြံပြုချက်က အတည်ပြုထားသော Evidence သို့မဟုတ် Authorization မဟုတ်ပါ။"
    ],
    "sourceTopic": "AI 6C, responsible oversight and information quality"
  },
  {
    "id": "S08",
    "title": [
      "Different uncertainty needs different leadership",
      "မသေချာမှုအမျိုးမျိုးအတွက် Leadership နည်းလမ်း ကွာခြားသည်"
    ],
    "objectives": [
      "2.1.2",
      "2.1.3",
      "2.2.2",
      "4.2.4",
      "4.2.5",
      "5.1.3",
      "5.2.1"
    ],
    "scenario": [
      "A college IT team handles four situations in one afternoon: a routine mailbox reset, a new intermittent timetable-sync fault with unclear patterns, a rapidly escalating campus access outage with no reliable control yet, and a vague message that 'everything is slow' without enough information. A junior engineer hesitates to report a possible connection because a previous warning was dismissed.",
      "College IT Team က နေ့လယ်တစ်ချိန်ထဲ အခြေအနေလေးမျိုးကို ကြုံတွေ့ပါတယ်။ ပုံမှန် Mailbox Reset၊ Pattern မရှင်းသော Timetable Sync ပြတ်တောင်းပြတ်တောင်း Fault အသစ်၊ လျင်မြန်စွာ ဆိုးလာပြီး ယုံကြည်ရသော ထိန်းချုပ်မှု မရှိသေးသည့် Campus Access Outage နှင့် အချက်အလက်မလုံလောက်ဘဲ 'အားလုံးနှေးနေတယ်' ဆိုသော မက်ဆေ့ချ် ဖြစ်ပါတယ်။ ယခင် Warning တစ်ခု ငြင်းပယ်ခံခဲ့ရဖူးလို့ Engineer အငယ်တစ်ယောက်က ဆက်စပ်နိုင်ခြေကို မတင်ပြရဲပါ။"
    ],
    "task": [
      "Distinguish ordered, complex, chaotic and confused contexts. Select safe next actions and describe how leadership can create a culture of speaking up and learning.",
      "Ordered၊ Complex၊ Chaotic နှင့် Confused Context များကို ခွဲပါ။ လုံခြုံသင့်တော်သော နောက်အဆင့် ရွေးပြီး Leadership က ပြောရဲဆိုရဲနှင့် သင်ယူနိုင်သော Culture ကို ဘယ်လိုဖန်တီးမလဲ ရှင်းပြပါ။"
    ],
    "reasoning": [
      [
        "Ordered: follow the verified reset method; where the causal relationship is knowable but unfamiliar, seek suitable expertise instead of improvising.",
        "Ordered — အတည်ပြုပြီး Reset နည်းလမ်းအတိုင်း လုပ်ပါ။ အကြောင်းနှင့် အကျိုး ဆက်စပ်မှုကို သိနိုင်သော်လည်း မကျွမ်းကျင်ပါက ခန့်မှန်းလုပ်မည့်အစား သင့်တော်သော Expert ကို မေးပါ။"
      ],
      [
        "Complex: the intermittent fault may require small reversible experiments, observation and feedback; retain change controls and improve understanding iteratively.",
        "Complex — ကြားဖြတ် Fault အတွက် ပြန်ပြင်နိုင်သော စမ်းသပ်မှုငယ်များ၊ Observation နှင့် Feedback လိုနိုင်ပါတယ်။ Change Control ထိန်းပြီး နားလည်မှုကို အဆင့်လိုက် တိုးတက်စေပါ။"
      ],
      [
        "Chaotic: protect affected users and stabilize the outage safely; investigate systematically once immediate disruption is contained.",
        "Chaotic — ထိခိုက်နေသူများကို ကာကွယ်ပြီး Outage ကို လုံခြုံစွာ တည်ငြိမ်အောင်လုပ်ပါ။ ချက်ချင်းပျက်ယွင်းမှု ထိန်းထားနိုင်ပြီးမှ စနစ်တကျ စုံစမ်းပါ။"
      ],
      [
        "Confused: clarify scope, symptoms, timing and evidence before choosing a response. Different parts of a widespread issue may fall into different contexts.",
        "Confused — တုံ့ပြန်နည်း မရွေးခင် Scope၊ Symptom၊ ဖြစ်ချိန်နှင့် Evidence ကို ရှင်းလင်းပါ။ ကျယ်ပြန့်သော ပြဿနာတစ်ခု၏ အစိတ်အပိုင်းများ Context မတူနိုင်ပါတယ်။"
      ],
      [
        "The leader invites the engineer to share observations without blame, verifies the evidence, assigns authority for bounded tests and discusses what the team learned. Safety culture does not remove accountability or necessary service controls.",
        "Leader က Engineer ကို အပြစ်တင်မှုမရှိဘဲ တွေ့ရှိချက် မျှဝေစေပြီး Evidence စစ်ကာ အကန့်အသတ်ရှိသော Test အတွက် တာဝန်နှင့် လုပ်ပိုင်ခွင့် သတ်မှတ်ပါတယ်။ Team သင်ယူရရှိမှုကို ဆွေးနွေးပါ။ Safety Culture က တာဝန်ခံမှုနှင့် လိုအပ်သော Service Control များကို မဖယ်ရှားပါ။"
      ]
    ],
    "takeaway": [
      "Do not force one procedure onto every situation. Combine context-sensitive decision-making, truthful feedback and accountable leadership.",
      "အခြေအနေတိုင်းအတွက် Procedure တစ်ခုတည်း အတင်းမသုံးပါနှင့်။ Context အလိုက် ဆုံးဖြတ်ခြင်း၊ မှန်ကန်သော Feedback နှင့် တာဝန်ခံ Leadership ကို ပေါင်းပါ။"
    ],
    "sourceTopic": "Complexity thinking, culture and leadership"
  },
  {
    "id": "S09",
    "title": [
      "A device can be digital without being software only",
      "Device တစ်ခုက Software တစ်မျိုးတည်း မဟုတ်ဘဲ Digital ဖြစ်နိုင်သည်"
    ],
    "objectives": [
      "1.1.2",
      "1.1.3",
      "1.1.6",
      "1.2.1",
      "1.2.2",
      "1.2.3",
      "1.2.4",
      "1.4.7",
      "1.4.8",
      "1.4.9"
    ],
    "scenario": [
      "A university lends instrument kits to research teams. One mechanical measuring tool functions without electronics, another has an optional recording app, and a networked sensor depends on embedded software to perform its main function. A browser-based analysis product provides calculations. The university offers instrument access, ownership of a consumable pack, and technician-assisted calibration.",
      "တက္ကသိုလ်က Research Team များကို Instrument Kit များ ငှားပေးပါတယ်။ Mechanical တိုင်းတာကိရိယာတစ်ခုက Electronics မလိုဘဲ အလုပ်လုပ်တယ်။ နောက်တစ်ခုမှာ အပို Recording App ရှိပြီး Network Sensor က အဓိက Function အတွက် Embedded Software ကို မှီခိုပါတယ်။ Browser-based Analysis Product က တွက်ချက်မှု ပေးပါတယ်။ တက္ကသိုလ်က Instrument သုံးခွင့်၊ Consumable Pack ပိုင်ဆိုင်ခွင့်နှင့် Technician Calibration အကူအညီ ပေးပါတယ်။"
    ],
    "task": [
      "Compare how much each product depends on digital technology, identify the service versus product, and classify the three offering components. State which parties perform vendor, provider and consumer responsibilities.",
      "Product တစ်ခုစီက Digital Technology ကို မည်မျှမှီခိုသလဲ နှိုင်းပါ။ Service နှင့် Product ကို ခွဲပြီး Offering အစိတ်အပိုင်းသုံးမျိုး သတ်မှတ်ပါ။ Vendor၊ Provider နှင့် Consumer တာဝန် ဘယ်သူထမ်းဆောင်သလဲ ဖော်ပြပါ။"
    ],
    "reasoning": [
      [
        "As illustrative supplementary vocabulary, dependence ranges from analogue through digitally supported and digitally enabled to purely digital. The optional app is not central to the measuring tool's main function, while the networked sensor depends substantially on digital technology. Hardware presence does not exclude a digital product.",
        "ထပ်ဆောင်းနမူနာ ဝေါဟာရအဖြစ် Analogue မှ Digitally Supported၊ Digitally Enabled၊ Purely Digital အထိ မှီခိုမှု ကွာနိုင်ပါတယ်။ Optional App က တိုင်းတာကိရိယာရဲ့ အဓိက Function အတွက် မလိုအပ်ပေမဲ့ Network Sensor က Digital Technology ကို အဓိက မှီခိုပါတယ်။ Hardware ပါရုံနဲ့ Digital Product မဖြစ်နိုင်ဘူးဟု မဆိုပါ။"
      ],
      [
        "The analysis application and sensor can supply product capabilities. The research measurement service enables desired research outcomes under agreed terms without teams managing every supporting technology responsibility.",
        "Analysis Application နှင့် Sensor က Product Capability ပေးနိုင်ပါတယ်။ Research Measurement Service က သဘောတူထားသည့် အစီအစဉ်အရ Research Outcome ရစေပြီး Team များက နောက်ခံ Technology တာဝန်အားလုံး မစီမံရပါ။"
      ],
      [
        "Loaned kit use is access to resources without ownership transfer; consumables transferred to the team are goods; calibration performed for or jointly with the team is a service action.",
        "ငှားထားသော Kit သုံးခွင့်က ပိုင်ဆိုင်ခွင့်မလွှဲသော Access to Resources ဖြစ်ပါတယ်။ Team ထံ လွှဲသော Consumable များက Goods၊ Team အတွက် သို့မဟုတ် Team နှင့်အတူ Calibration လုပ်ခြင်းက Service Action ဖြစ်ပါတယ်။"
      ],
      [
        "The university delivers and supports the agreed service, the research teams consume it and provide requirements, and the manufacturer/developer creates or improves relevant digital products. One organization may perform multiple roles in different relationships.",
        "တက္ကသိုလ်က သဘောတူ Service ပေးအပ်ပံ့ပိုးပြီး Research Team များ သုံးစွဲကာ လိုအပ်ချက် ပေးပါတယ်။ Manufacturer/Developer က သက်ဆိုင်သော Digital Product ဖန်တီးတိုးတက်စေပါတယ်။ Organization တစ်ခုမှာ Relationship မတူသလို Role အမျိုးမျိုး ထမ်းဆောင်နိုင်ပါတယ်။"
      ]
    ],
    "takeaway": [
      "Digital product, service and offering component are distinct classifications. Ask what provides capability, what enables the result, what is owned, and what work is performed.",
      "Digital Product၊ Service နှင့် Offering Component က ခွဲခြားချက် မတူပါ။ ဘာက Capability ပေးသလဲ၊ ဘာက Outcome ရစေသလဲ၊ ဘာကို ပိုင်သလဲ၊ ဘာအလုပ်လုပ်ပေးသလဲ စစ်ပါ။"
    ],
    "sourceTopic": "Digital dependence, product/service and offering components"
  },
  {
    "id": "S10",
    "title": [
      "A warning, a broken service, and the cause",
      "Warning၊ Service ပျက်မှုနှင့် အကြောင်းရင်း"
    ],
    "objectives": [
      "4.4.3",
      "4.4.6",
      "4.4.7",
      "4.4.8",
      "4.4.10",
      "4.5.1",
      "4.5.3",
      "4.5.6"
    ],
    "scenario": [
      "A museum lighting-control service reports reduced spare storage but still operates. Later, a control panel cannot save lighting settings, disrupting bookings. A technician restores operation using a fallback. Analysis confirms a recurring configuration flaw, but permanent remediation is pending. Staff also request a routine new booking account. A separate prolonged disaster could prevent critical scheduled operations.",
      "Museum Lighting-control Service က လွတ်နေသော Storage လျော့နည်းနေကြောင်း Warning ပြပေမဲ့ ဆက်လည်ပတ်နိုင်ပါတယ်။ နောက်ပိုင်း Control Panel က Lighting Setting မသိမ်းနိုင်လို့ Booking လုပ်ငန်း ထိခိုက်ပါတယ်။ Technician က အစားထိုးနည်းဖြင့် Service ပြန်ရစေပါတယ်။ စုံစမ်းသုံးသပ်မှုအရ ထပ်ဖြစ်သော Configuration Flaw အတည်ပြုပေမဲ့ အပြီးသတ်ဖြေရှင်းမှု ကျန်နေပါတယ်။ Staff က ပုံမှန် Booking Account အသစ်လည်း တောင်းပါတယ်။ သီးခြား ကြီးမားသော Disaster ဖြစ်လျှင် အရေးကြီးလုပ်ငန်းများ အချိန်ကြာကြာ မလုပ်နိုင်တော့နိုင်ပါတယ်။"
    ],
    "task": [
      "Identify event, incident, problem, error, known error and service request. Match relevant practices to restoration, investigation, communication, routine fulfillment, availability and continuity. Choose distinct evidence of success.",
      "Event၊ Incident၊ Problem၊ Error၊ Known Error နှင့် Service Request ကို ခွဲခြားပါ။ Service ပြန်ရစေခြင်း၊ စုံစမ်းခြင်း၊ ဆက်သွယ်ခြင်း၊ ပုံမှန်ဖြည့်ဆည်းခြင်း၊ Availability နှင့် Continuity အတွက် သက်ဆိုင်ရာ Practice များ ချိတ်ပါ။ အောင်မြင်မှုအထောက်အထားများ သီးခြားရွေးပါ။"
    ],
    "reasoning": [
      [
        "The storage warning is an event if significant for service management, not necessarily an incident. The unexpected inability to save settings reduces service quality, so it is an incident.",
        "Storage Warning က Service Management အတွက် အရေးပါလျှင် Event ဖြစ်ပြီး Incident ဖြစ်ရန် မလိုပါ။ Setting မသိမ်းနိုင်တော့သော မမျှော်လင့်သည့် အခြေအနေက Service Quality ကျဆင်းစေသဖြင့် Incident ဖြစ်ပါတယ်။"
      ],
      [
        "The configuration flaw is an error; an actual or potential cause of incidents is a problem. Once the recurring cause has been analyzed and remains unresolved, the problem is a known error. The fallback can restore service before permanent correction.",
        "Configuration Flaw က Error ဖြစ်ပါတယ်။ Incident ဖြစ်စေသော သို့မဟုတ် ဖြစ်နိုင်စေသော အကြောင်းရင်းကို Problem ဟု ခေါ်ပါတယ်။ ထပ်ဖြစ်အကြောင်းရင်းကို သုံးသပ်ပြီး မဖြေရှင်းရသေးသော Problem က Known Error ဖြစ်ပါတယ်။ အပြီးပြင်ဆင်မှု မတိုင်မီ Fallback ဖြင့် Service ပြန်ရနိုင်ပါတယ်။"
      ],
      [
        "Service desk provides the user entry/contact point; incident management minimizes negative impact through restoration; problem management analyzes causes and manages workarounds/known errors. The routine account request uses service request management under agreed normal service arrangements.",
        "Service Desk က User ဝင်ရောက်ဆက်သွယ်ရာ နေရာဖြစ်ပြီး Incident Management က Service ပြန်ရစေ၍ ထိခိုက်မှု လျော့စေပါတယ်။ Problem Management က အကြောင်းရင်းများ စစ်ဆေးပြီး Workaround နှင့် Known Error များကို စီမံပါတယ်။ ပုံမှန် Account Request ကို သဘောတူထားသော Service အစီအစဉ်အရ Service Request Management ဖြင့် ဖြည့်ဆည်းပါတယ်။"
      ],
      [
        "Availability management ensures agreed usability when needed; continuity management prepares to maintain sufficient service levels and recover during a disaster. Severe impact and defined minimum period of prevented critical functions distinguish a disaster from an ordinary or even major incident.",
        "Availability Management က လိုအပ်သည့်အချိန် သဘောတူထားသလို အသုံးပြုနိုင်မှုကို ဆောင်ရွက်ပါတယ်။ Continuity Management က Disaster ဖြစ်ချိန် လုံလောက်သော Service Level ထိန်းထားနိုင်ရန်နှင့် Recovery လုပ်ရန် ပြင်ဆင်ပါတယ်။ ပြင်းထန်ထိခိုက်မှုနှင့် သတ်မှတ်အနည်းဆုံးကာလအထိ အရေးကြီးလုပ်ငန်း မဆောင်ရွက်နိုင်ခြင်းက Disaster ကို ရိုးရိုး Incident သို့မဟုတ် Major Incident နှင့် ခွဲပါတယ်။"
      ],
      [
        "Illustrative measures: relevant alert detection time, median incident restoration time, recurrence after a treated problem, agreed routine-request fulfillment time, availability in required hours, and recovery exercises meeting objectives. A success condition is essential to achieving the result; the metric evaluates evidence of it.",
        "Metric နမူနာများမှာ အရေးပါသော Alert တွေ့ချိန်၊ Incident ပြန်ရချိန် Median၊ Problem ကို ဖြေရှင်းဆောင်ရွက်ပြီးနောက် ထပ်ဖြစ်မှု၊ ပုံမှန် Request ဖြည့်ဆည်းချိန်၊ လိုအပ်သော အချိန်အတွင်း Availability နှင့် Recovery Exercise Target ပြည့်မီမှုတို့ ဖြစ်ပါတယ်။ Success Condition က ရလဒ်ရရန် မရှိမဖြစ်အခြေအနေဖြစ်ပြီး Metric က အထောက်အထားကို တိုင်းတာပါတယ်။"
      ]
    ],
    "takeaway": [
      "One incident may involve several practices. Do not confuse a user contact, significant event, restoration result, investigated cause, or disaster. Practice examples do not expand the syllabus.",
      "Incident တစ်ခုမှာ Practice များစွာ ပူးပေါင်းနိုင်ပါတယ်။ User Contact၊ အရေးပါသော Event၊ Service ပြန်ရစေမှု၊ စုံစမ်းထားသော အကြောင်းရင်းနှင့် Disaster ကို မရောထွေးပါနှင့်။ Practice နမူနာများက သင်ရိုးကို တိုးချဲ့သတ်မှတ်တာ မဟုတ်ပါ။"
    ],
    "sourceTopic": "Incident and request distinctions, continuity and practice capability"
  },
  {
    "id": "S11",
    "title": [
      "Shipping code is not the same as releasing capability",
      "Code Deploy လုပ်ခြင်းက Capability Release လုပ်ခြင်းနှင့် မတူပါ"
    ],
    "objectives": [
      "3.2.4",
      "3.2.5",
      "4.4.4",
      "4.4.5",
      "4.5.3",
      "4.5.5"
    ],
    "scenario": [
      "A municipal records product team merges small changes into a shared repository several times each day, runs automated checks, and keeps passing packages ready for production. Today a change has been deployed into production behind an access restriction. An approved operator decides when to make it available to records officers. A separate pipeline deploys qualifying verified changes automatically to production without individual authorization.",
      "မြို့နယ် Records Product Team က တစ်နေ့အတွင်း Change ငယ်များကို Shared Repository ထဲ အကြိမ်ကြိမ် ပေါင်းစပ်ပြီး Automated Check လုပ်ကာ အောင်မြင်သော Package များကို Production အတွက် အသင့်ထားပါတယ်။ ယနေ့ Change တစ်ခု Production ထဲ Deploy လုပ်ပြီးသော်လည်း Access ပိတ်ထားပါတယ်။ ခွင့်ပြုထားသော Operator က Records Officer များ သုံးနိုင်မည့်အချိန်ကို ဆုံးဖြတ်ပါတယ်။ အခြား Pipeline တစ်ခုက သတ်မှတ်ချက်ပြည့်မီပြီး စစ်ဆေးပြီးသော Change များကို တစ်ခုချင်းထပ်အတည်ပြုမှု မလိုဘဲ Production သို့ အလိုအလျောက် Deploy လုပ်ပါတယ်။"
    ],
    "task": [
      "Identify CI, continuous delivery, continuous deployment, testing, deployment and release. Explain the possible production deployment and release decisions without assuming they always occur together.",
      "CI၊ Continuous Delivery၊ Continuous Deployment၊ Testing၊ Deployment နှင့် Release ကို ခွဲပါ။ Production Deployment နှင့် Release ဆုံးဖြတ်ချက်များ အမြဲတူတူဖြစ်ရမည်ဟု မယူဆဘဲ ခွဲရှင်းပါ။"
    ],
    "reasoning": [
      [
        "Continuous integration frequently merges and verifies changes, often with automatic builds and tests. Testing gathers evidence against expected behavior; it is not itself authorization to deploy or release.",
        "Continuous Integration က Change များကို မကြာခဏ ပေါင်းစပ်စစ်ဆေးပြီး Automated Build/Test များ ပါတတ်ပါတယ်။ Testing က မျှော်မှန်းလုပ်ဆောင်ပုံနှင့် တိုက်ဆိုင် Evidence ရယူတာဖြစ်ပြီး Deploy သို့မဟုတ် Release အတည်ပြုချက် ကိုယ်တိုင် မဟုတ်ပါ။"
      ],
      [
        "Continuous delivery keeps updates ready to deploy to production when decided; the deployment decision can be made case by case. The alternate pipeline exemplifies continuous deployment when changes satisfying requirements are put into production automatically without additional individual authorization.",
        "Continuous Delivery က ဆုံးဖြတ်လိုက်သည့်အခါ Production သို့ Deploy လုပ်နိုင်ရန် Update များကို အသင့်ထားပါတယ်။ Deployment ကို အခြေအနေတစ်ခုချင်းအလိုက် ဆုံးဖြတ်နိုင်ပါတယ်။ အခြား Pipeline က Requirement ပြည့်သည့် Change များကို ထပ်မံတစ်ခုချင်း Authorization မယူဘဲ Production သို့ အလိုအလျောက်သွင်းလျှင် Continuous Deployment ကို ဖော်ပြပါတယ်။"
      ],
      [
        "Deployment moves components into a controlled environment, such as production. Release makes an identifiable version or collection available for intended use. A component behind access restriction can already be deployed without being released to those users.",
        "Deployment က Component များကို Production ကဲ့သို့ ထိန်းချုပ်ထားသော Environment ထဲ ရွှေ့သွင်းခြင်း ဖြစ်ပါတယ်။ Release က သတ်မှတ်ထားသည့် Version သို့မဟုတ် အစုအဝေးကို ရည်ရွယ် User များ သုံးနိုင်စေခြင်း ဖြစ်ပါတယ်။ Access ပိတ်ထားသော Component ကို Deploy ပြီးသော်လည်း ထို User များထံ Release မလုပ်ရသေးဘဲ ရှိနိုင်ပါတယ်။"
      ],
      [
        "Change enablement contributes risk-based authorization arrangements; service validation/testing provides evidence; deployment and release management support their distinct decisions. Controls can include approved automated policies, human escalation and recovery arrangements.",
        "Change Enablement က Risk အလိုက် Authorization အစီအစဉ် ပံ့ပိုးပြီး Service Validation and Testing က Evidence ပေးပါတယ်။ Deployment Management နှင့် Release Management က သီးခြားဆုံးဖြတ်ချက်များကို ပံ့ပိုးပါတယ်။ Control များတွင် အတည်ပြုပြီး Automated Policy၊ Human Escalation နှင့် Recovery Arrangement များ ပါနိုင်ပါတယ်။"
      ]
    ],
    "takeaway": [
      "Continuous deployment is automatic production deployment for qualifying changes. Availability to consumers is a separate release decision when necessary; automation never implies absence of governance.",
      "Continuous Deployment က လိုအပ်ချက်ပြည့်သော Change ကို Production သို့ အလိုအလျောက် Deploy လုပ်ခြင်း ဖြစ်ပါတယ်။ လိုအပ်လျှင် Consumer သုံးနိုင်မှုကို သီးခြား Release ဆုံးဖြတ်ချက်ဖြင့် စီမံပါတယ်။ Automation ရှိတာနဲ့ Governance မရှိတော့သည် မဟုတ်ပါ။"
    ],
    "sourceTopic": "CI/CD, testing, deployment, release and change controls"
  },
  {
    "id": "S12",
    "title": [
      "Choose the sourcing arrangement for the service purpose",
      "Service ရည်ရွယ်ချက်နှင့် ကိုက်ညီသော Sourcing Arrangement ရွေးပါ"
    ],
    "objectives": [
      "1.3.6",
      "1.4.2",
      "1.4.7",
      "1.4.9",
      "1.4.10",
      "2.1.2",
      "2.2.2",
      "3.2.3",
      "4.4.12",
      "4.5.3",
      "5.1.4",
      "5.3.2"
    ],
    "scenario": [
      "A small publishing company wants reliable document access for its editors. It can operate infrastructure internally, buy a managed storage service, or coordinate specialized suppliers. Editors need predictable access and recovery. Long-term joint development is not currently required, but internal staff lack some platform expertise. The company must also meet retention requirements while avoiding unnecessary expenditure.",
      "Publishing Company ငယ်တစ်ခုက Editor များအတွက် Document Access ယုံကြည်စိတ်ချရမှု လိုပါတယ်။ Infrastructure ကို အတွင်းပိုင်း လည်ပတ်နိုင်သလို Managed Storage Service ဝယ်ယူနိုင်ပြီး Specialized Supplier များကိုလည်း ညှိနှိုင်းအသုံးပြုနိုင်ပါတယ်။ Editor များ Predictable Access နှင့် Recovery လိုပါတယ်။ လောလောဆယ် ရေရှည်ပူးတွဲဖွံ့ဖြိုးမှု မလိုသေးပေမဲ့ Internal Staff မှာ Platform ကျွမ်းကျင်မှုအချို့ လိုပါတယ်။ Retention Requirement ပြည့်မီစေရင်း မလိုအပ်သော အသုံးစရိတ်လည်း ရှောင်ရပါမယ်။"
    ],
    "task": [
      "Compare sourcing and relationship choices using purpose, capabilities, monetary costs, risks, external constraints and demand. Identify what the company still owns even if suppliers carry out work, and how its operating model changes the selected activities and streams.",
      "Purpose၊ Capability၊ ငွေကြေး Cost၊ Risk၊ ပြင်ပကန့်သတ်ချက်နှင့် Demand ဖြင့် Sourcing/Relationship Choice များကို နှိုင်းပါ။ Supplier က အလုပ်ဆောင်ရွက်သော်လည်း Company ထံ ဆက်ကျန်သော တာဝန်နှင့် Operating Model ကြောင့် Activity/Stream ရွေးချယ်ပုံ ပြောင်းလဲမှုကို ဖော်ပြပါ။"
    ],
    "reasoning": [
      [
        "Start from the desired editing outcome and evidence of demand, retention and recovery needs. Compare existing internal capability, supplier expertise, financial expenditure, risk of dependency and compliance; no generic sourcing choice is always best.",
        "Editing Outcome နှင့် Demand၊ Retention၊ Recovery လိုအပ်ချက် Evidence မှ စပါ။ လက်ရှိ Internal Capability၊ Supplier ကျွမ်းကျင်မှု၊ ငွေကြေးအသုံးစရိတ်၊ မှီခိုမှု Risk နှင့် Compliance ကို နှိုင်းပါ။ Sourcing နည်းတစ်မျိုးက အမြဲအကောင်းဆုံး မဟုတ်ပါ။"
      ],
      [
        "A standardized offering may be enough for simple storage; negotiated recovery support and coordinated improvements may justify cooperative terms. Collaborative strategic innovation requires deeper shared decisions and is not a default for this service.",
        "ရိုးရှင်းသော Storage အတွက် စံသတ်မှတ် Offering လုံလောက်နိုင်ပါတယ်။ Recovery Support နှင့် ပူးတွဲ Improvement ညှိနှိုင်းရန် လိုလျှင် Cooperative Terms သင့်တော်နိုင်ပါတယ်။ Collaborative Strategy/Innovation မှာ ပိုနက်ရှိုင်းသော ဆုံးဖြတ်မှုများ ပူးတွဲလုပ်ရပြီး ဒီ Service အတွက် အလိုအလျောက် မရွေးသင့်ပါ။"
      ],
      [
        "The company remains accountable for the responsibilities assigned to it, including editorial requirements, data decisions and user service expectations. An external digital-product vendor is responsible for creating and continually improving digital products and related offerings; a managed provider may undertake operation and support.",
        "Company က မိမိထံ ခွဲဝေထားသော တာဝန်များဖြစ်သည့် Editing Requirement၊ Data ဆုံးဖြတ်ချက်နှင့် User Service မျှော်လင့်ချက်အတွက် ဆက်လက်တာဝန်ခံရပါတယ်။ ပြင်ပ Digital Product Vendor က Digital Product နဲ့ ဆက်စပ် Offering များ ဖန်တီးပြီး ဆက်လက်တိုးတက်စေရန် တာဝန်ယူကာ Managed Provider က Operation နှင့် Support ဆောင်ရွက်နိုင်ပါတယ်။"
      ],
      [
        "Acquire arranges internal or external resources; supplier management coordinates dependencies; the operating model assigns capabilities and responsibilities. Individual value streams select and may repeat suitable value-chain activities, including contributions from partners under agreed arrangements.",
        "Acquire က အတွင်း/ပြင်ပ Resource ရယူစီစဉ်ပြီး Supplier Management က မှီခိုမှုများ ညှိပါတယ်။ Operating Model က Capability နဲ့ တာဝန်တွေ ခွဲဝေပါတယ်။ Value Stream တစ်ခုစီက သင့်တော်တဲ့ Value Chain Activity တွေကို ရွေးပြီး လိုသလို ထပ်ဆောင်ရွက်နိုင်ပါတယ်။ Partner တွေရဲ့ သဘောတူထားသော ပံ့ပိုးမှုလည်း ပါဝင်နိုင်ပါတယ်။"
      ],
      [
        "For the publisher as a whole, releasing publications to readers directly supports its purpose; internal storage provision enables that work. From the managed storage provider's perspective a similar storage flow may be core. Improve the actual shared flows by improving work design, practice capabilities and service arrangements.",
        "Publisher တစ်ခုလုံးအတွက် စာပေများ Reader ထံ ပေးအပ်ခြင်းက Purpose ကို တိုက်ရိုက်ပံ့ပိုးပြီး Internal Storage Service က ထိုအလုပ်ကို Enable လုပ်ပါတယ်။ Managed Storage Provider ရှုထောင့်မှ အလားတူ Storage Flow က Core ဖြစ်နိုင်ပါတယ်။ လက်တွေ့ပူးတွဲ Flow များကို တိုးတက်စေရန် Work Design၊ Practice Capability နှင့် Service Arrangement များ ပြင်ဆင်ပါ။"
      ]
    ],
    "takeaway": [
      "Sourcing choices start from organizational purpose and value. Do not assign all accountability to a supplier or assume a single activity pattern, relationship depth or practice combination fits every operating model.",
      "Sourcing Choice က Organization Purpose နှင့် Value မှ စတင်ပါတယ်။ တာဝန်အားလုံး Supplier ထံ လွှဲမထားပါနှင့်။ Operating Model တိုင်းအတွက် Activity Pattern၊ Relationship Depth သို့မဟုတ် Practice Combination တစ်မျိုးတည်း သင့်တော်မည်ဟု မယူဆပါနှင့်။"
    ],
    "sourceTopic": "Supplier decisions, operating-model boundaries and core/enabling streams"
  }
];

/* Original illustrative matrix: contextual examples, not a prescribed course matrix. */
window.NOTEBOOK_LIFECYCLE_CONTEXT=[
  [
    "Discover",
    "3.2.1",
    [
      "Consumer feedback, strategic or context change, or periodic review",
      "Consumer Feedback၊ မဟာဗျူဟာ/အခြေအနေ ပြောင်းလဲမှု သို့မဟုတ် ပုံမှန်ပြန်သုံးသပ်ချိန်"
    ],
    [
      "Product team, service owner, relationship stakeholders",
      "Product Team၊ Service Owner နှင့် Relationship Stakeholder များ"
    ],
    [
      "Reprioritized roadmap and service-offering decisions",
      "ဦးစားပေးမှု ပြန်စီထားသော Roadmap နှင့် Service Offering ဆုံးဖြတ်ချက်များ"
    ],
    [
      "Share of prioritized roadmap items tied to verified needs",
      "အတည်ပြုလိုအပ်ချက်နှင့် ချိတ်ဆက်ထားသော Roadmap Item အချိုး"
    ]
  ],
  [
    "Design",
    "3.2.2",
    [
      "New or changed needs, performance evidence, or feedback from implementation",
      "လိုအပ်ချက်အသစ်/ပြောင်းလဲမှု၊ Performance Evidence သို့မဟုတ် Implementation Feedback"
    ],
    [
      "Multidisciplinary product team, designers, analysts, representative users",
      "Product Team၊ Designer၊ Analyst နှင့် ကိုယ်စားပြု User များ"
    ],
    [
      "Evaluated specifications and prototypes, including service interactions",
      "အကဲဖြတ်ပြီး Specification/Prototype နှင့် Service Interaction အစီအစဉ်"
    ],
    [
      "Representative users completing prototype tasks successfully",
      "ကိုယ်စားပြု User များ Prototype Task အောင်မြင်စွာ ပြီးစီးမှု"
    ]
  ],
  [
    "Acquire",
    "3.2.3",
    [
      "Validated demand for additional or reallocated resources",
      "Resource ထပ်မံရယူရန် သို့မဟုတ် ပြန်ခွဲဝေရန် အတည်ပြုထားသော လိုအပ်ချက်"
    ],
    [
      "Product/resource owners, procurement and supplier participants",
      "Product/Resource Owner၊ Procurement နှင့် Supplier ဘက်မှ တာဝန်ရှိသူများ"
    ],
    [
      "Needed internal or external resources allocated or procured",
      "လိုအပ်သော Internal/External Resource ခွဲဝေ သို့မဟုတ် ရယူပြီးမှု"
    ],
    [
      "Resources accepted against requirements, within agreed lead time",
      "Requirement နှင့် ကိုက်ညီပြီး သဘောတူထားသော Lead Time အတွင်း လက်ခံရရှိမှု"
    ]
  ],
  [
    "Build",
    "3.2.4",
    [
      "Approved solution specifications and available resources",
      "အတည်ပြု Solution Specification နှင့် ရရှိနိုင်သော Resource"
    ],
    [
      "Product engineers, developers, testers and relevant business contributors",
      "Product Engineer၊ Developer၊ Tester နှင့် သက်ဆိုင်ရာ Business Contributor များ"
    ],
    [
      "Integrated and verified solution with necessary support documentation",
      "ပေါင်းစပ်စစ်ဆေးပြီး Solution နှင့် လိုအပ်သော Support Documentation"
    ],
    [
      "Share of required functionality verified by passing evidence",
      "လိုအပ်သော Function အနက် အောင်မြင်သည့် Evidence ဖြင့် အတည်ပြုနိုင်မှုအချိုး"
    ]
  ],
  [
    "Transition",
    "3.2.5",
    [
      "New/changed capability or resources ready to enter or leave operation",
      "Operation သို့ ဝင်ရန် သို့မဟုတ် ထွက်ရန် အသင့်ရှိသော Capability/Resource အသစ် သို့မဟုတ် Change"
    ],
    [
      "Product/operations/supplier/support teams and appropriate change authorities",
      "Product/Operations/Supplier/Support Team နှင့် သင့်တော်သော Change Authority များ"
    ],
    [
      "Operationally ready capability or safely retired resource, with handover evidence",
      "Operation အတွက် အသင့်ဖြစ်သည့် Capability သို့မဟုတ် လုံခြုံစွာ ရပ်နားပြီး Resource နှင့် Handover Evidence"
    ],
    [
      "Change failure rate and verified readiness exceptions",
      "Change Failure Rate နှင့် အတည်ပြုရာတွင် တွေ့ရှိသော Readiness ခြွင်းချက်များ"
    ]
  ],
  [
    "Operate",
    "3.2.6",
    [
      "Live capability and agreed requirements; introduced changes or detected performance signals",
      "လည်ပတ်နေသော Capability၊ သဘောတူ Requirement၊ မိတ်ဆက် Change သို့မဟုတ် တွေ့ရှိသော Performance Signal"
    ],
    [
      "Product and operational engineers, platform/SRE teams as suitable",
      "Product/Operational Engineer နှင့် သင့်တော်သလို Platform/SRE Team"
    ],
    [
      "Maintained live capability, operating and performance evidence",
      "ဆက်လက်ထိန်းသိမ်းထားသော Live Capability နှင့် Operation/Performance Evidence"
    ],
    [
      "Reliability or availability during required service periods",
      "လိုအပ်သော Service Period အတွင်း Reliability သို့မဟုတ် Availability"
    ]
  ],
  [
    "Deliver",
    "3.2.7",
    [
      "Agreed service commitments, normal requests or relevant agreed service events",
      "သဘောတူ Service Commitment၊ ပုံမှန် Request သို့မဟုတ် သက်ဆိုင်သော သဘောတူ Service Event"
    ],
    [
      "Product, service delivery, user support and service desk participants",
      "Product၊ Service Delivery၊ User Support နှင့် Service Desk ဘက်မှ တာဝန်ရှိသူများ"
    ],
    [
      "Agreed goods/access/actions fulfilled with user feedback and quality evidence",
      "သဘောတူ Goods/Access/Action ဖြည့်ဆည်းမှုနှင့် User Feedback/Quality Evidence"
    ],
    [
      "Routine requests fulfilled within agreed time and user satisfaction",
      "သဘောတူအချိန်အတွင်း Routine Request ဖြည့်ဆည်းမှုနှင့် User Satisfaction"
    ]
  ],
  [
    "Support",
    "3.2.8",
    [
      "Detected or reported disruption or disaster",
      "တွေ့ရှိ သို့မဟုတ် တင်ပြလာသော ပြတ်တောက်မှု သို့မဟုတ် Disaster"
    ],
    [
      "Service desk, incident responders, operations/product specialists and recovery teams as suitable",
      "Service Desk၊ Incident Responder၊ Operation/Product Specialist နှင့် သင့်တော်သလို Recovery Team"
    ],
    [
      "Restored service or activated agreed recovery arrangements, with follow-up evidence",
      "ပြန်လည်ရရှိသော Service သို့မဟုတ် သဘောတူ Recovery Arrangement စတင်မှုနှင့် နောက်ဆက်တွဲ Evidence"
    ],
    [
      "Median restoration time and actual consumer/business impact",
      "Service ပြန်ရချိန် Median နှင့် Consumer/Business အမှန်တကယ် ထိခိုက်မှု"
    ]
  ]
];
