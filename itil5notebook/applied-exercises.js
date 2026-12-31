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
      "A regional maintenance service introduces a mobile inspection form. Field staff enter results faster, but a contracted reviewer must retype data into another system before repairs can be approved. Some field staff have poor connectivity. A new record-retention requirement also changes the service's obligations.",
      "ဒေသတွင်း Maintenance Service က Mobile Inspection Form မိတ်ဆက်ပါတယ်။ ကွင်းဆင်းဝန်ထမ်းတွေ Result ဖြည့်ရတာ ပိုမြန်သော်လည်း Repair အတည်မပြုမီ ပြင်ပ Reviewer က Data ကို အခြားစနစ်ထဲ ပြန်ရိုက်ရပါတယ်။ ဝန်ထမ်းအချို့ Internet အားနည်းပါတယ်။ မှတ်တမ်းထိန်းသိမ်းမှု စည်းကမ်းအသစ်က Service တာဝန်များကိုလည်း ပြောင်းလဲစေပါတယ်။"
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
        "Legal is the direct retention requirement factor; technological connectivity conditions may compound it. Assess both across relevant dimensions.",
        "Record Retention စည်းကမ်းက Legal Factor ဖြစ်ပါတယ်။ နည်းပညာဆိုင်ရာ Connectivity အခြေအနေများက ထပ်မံသက်ရောက်နိုင်ပါတယ်။ သက်ဆိုင်ရာ Dimension များတွင် နှစ်မျိုးလုံး သုံးသပ်ပါ။"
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
  }
];
