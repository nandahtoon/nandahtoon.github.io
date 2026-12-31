"use strict";
/* Anonymous composite enterprise IT learning examples inspired by practical infrastructure/service operations patterns. No actual employer or personal outcomes are asserted. */
window.NOTEBOOK_EXPERIENCE_CASES = [
  {
    "module": 1,
    "title": [
      "Distributed branch IT: technology versus service value",
      "ဘဏ်ခွဲ/ရုံးခွဲ IT: နည်းပညာနှင့် ဝန်ဆောင်မှုတန်ဖိုး"
    ],
    "context": [
      "Composite scenario inspired by multi-site infrastructure work: a financial-services organization operates central identity, server and network platforms for branch offices. Staff need to access applications reliably, not merely receive equipment.",
      "ရုံးခွဲများစွာ Infrastructure လုပ်ငန်းပုံစံကို အခြေခံထားတဲ့ သင်ယူရေးဥပမာပါ။ ဘဏ္ဍာရေးဝန်ဆောင်မှုအဖွဲ့တစ်ခုက ရုံးခွဲတွေအတွက် Central Identity၊ Server၊ Network Platform တွေ လည်ပတ်စေတယ်။ Staff တွေက ပစ္စည်းရရုံမဟုတ်ဘဲ Application ကို ယုံကြည်ရစွာ သုံးချင်တယ်။"
    ],
    "links": [
      "1.1.2",
      "1.1.7",
      "1.2.2",
      "1.3.4",
      "1.3.6"
    ],
    "actions": [
      [
        "Treat the private-data-center and network capabilities as products/resources enabling distinct consumer services: sign-in, connectivity and application access.",
        "Private Data Center / Network Capability ကို Product/Resource အဖြစ်ခွဲပါ။ Consumer Service က Sign-in၊ Connectivity နဲ့ Application Access ရလဒ်တွေ ရစေပါတယ်။"
      ],
      [
        "Describe the offering: access to shared infrastructure, support actions, and ownership transfer only when goods are actually transferred.",
        "Offering ကို ခွဲပါ။ Shared Infrastructure အသုံးပြုခွင့်၊ Support လုပ်ဆောင်မှု၊ ပစ္စည်းပိုင်ဆိုင်မှု တကယ်လွှဲမှ Goods ဖြစ်ပါတယ်။"
      ],
      [
        "Discuss the outcome with branch teams: staff can perform their work and serve customers; compare availability, functional fit and cost/risk.",
        "ရုံးခွဲ Team နဲ့ Outcome ညှိပါ။ Staff အလုပ်လုပ်၊ Customer ဝန်ဆောင်မှုပေးနိုင်မှုကို Availability၊ Function၊ Cost/Risk နှင့်အတူ စစ်ပါ။"
      ]
    ],
    "evidence": [
      [
        "Sample measures: successful login/access rate, time lost to connectivity interruptions, ability to complete agreed work.",
        "တိုင်းတာချက်နမူနာ: Login/Access အောင်မြင်မှုနှုန်း၊ Connectivity ပြတ်၍ အလုပ်ဆုံးရှုံးချိန်၊ သဘောတူအလုပ် ပြီးမြောက်နိုင်မှု။"
      ],
      [
        "Record costs and risks removed or retained by the service arrangement, not just equipment counts.",
        "ပစ္စည်းအရေအတွက်သာ မဟုတ်ဘဲ Service Arrangement ကြောင့် လျော့သွား သို့မဟုတ် ကျန်နေသော Cost/Risk မှတ်ပါ။"
      ]
    ],
    "reflection": [
      "If the new infrastructure is delivered on time but branch employees still cannot complete their work, is it successful value co-creation?",
      "Infrastructure အချိန်မီ ပေးပြီး Branch Staff တွေ အလုပ်မပြီးနိုင်သေးရင် Value Co-creation အောင်မြင်ပြီလား။"
    ],
    "answer": [
      "Delivery is an output. Investigate the missing user outcome with branch staff, identify impediments, and adapt supporting services before claiming value.",
      "Delivery က Output ပါ။ Branch Staff နဲ့ Outcome မရတဲ့အကြောင်း ရှာ၊ အတားအဆီးပြင်ပြီးမှ တန်ဖိုးရမှု သုံးသပ်ပါ။"
    ]
  },
  {
    "module": 2,
    "title": [
      "Support multiple branches through service relationships",
      "ရုံးခွဲများကို Service Relationship ဖြင့် ပံ့ပိုးခြင်း"
    ],
    "context": [
      "An internal infrastructure team coordinates branch users, a business service owner, budget approval and external connectivity suppliers. Separate roles and agreements prevent assumptions when service issues occur.",
      "Internal Infrastructure Team က Branch User၊ Business Service Owner၊ စရိတ်အတည်ပြုသူနဲ့ External Connectivity Supplier တို့ ညှိနှိုင်းတယ်။ Service ပြဿနာဖြစ်ရင် တာဝန်/သဘောတူချက် ရှင်းထားမှ ယူဆချက်မှားမှုနည်းမယ်။"
    ],
    "links": [
      "1.4.1",
      "1.4.2",
      "1.4.4",
      "1.4.5",
      "1.4.6",
      "1.4.9",
      "1.4.11"
    ],
    "actions": [
      [
        "Identify the provider, consumer and supplier for each relationship. The same organization can consume an ISP service and provide a branch service. A digital product vendor creates and evolves its product; the service provider coordinates downstream service impact.",
        "Relationship တစ်ခုစီအတွက် Provider၊ Consumer၊ Supplier ကို ခွဲပါ။ Organization တစ်ခုက ISP Service Consumer ဖြစ်ပြီး Branch Service Provider လည်း ဖြစ်နိုင်ပါတယ်။ Digital Product Vendor က Product တည်ဆောက်/တိုးတက်စေပြီး Provider က User-facing Service သက်ရောက်မှု ညှိပါတယ်။"
      ],
      [
        "Agree who owns requirements, who uses the service and who approves spending. Define incident reporting, escalation and supplier boundaries.",
        "လိုအပ်ချက်တာဝန်ယူသူ၊ User၊ စရိတ်အတည်ပြုသူ သတ်မှတ်ပြီး Incident Report၊ Escalation၊ Supplier Boundary ညှိပါ။"
      ],
      [
        "Choose appropriate relationship depth: standard supply terms versus joint problem-solving for recurring service needs.",
        "Service လိုအပ်ချက်အလိုက် Standard Supply Terms သို့မဟုတ် ပူးပေါင်း Problem-solving Relationship ရွေးပါ။"
      ]
    ],
    "evidence": [
      [
        "Service level measures can include branch service availability and restoration; user feedback and accessibility matter too.",
        "Service Level တိုင်းတာချက်မှာ Branch Availability၊ Restoration နဲ့ User Feedback၊ Accessibility လည်း အရေးကြီးပါတယ်။"
      ],
      [
        "Review agreement scope, contact points, retained responsibilities and evidence, not uptime alone.",
        "Uptime တစ်ခုသာ မဟုတ်ဘဲ Agreement Scope၊ ဆက်သွယ်ရာ၊ ကျန်တာဝန်နဲ့ Evidence စစ်ပါ။"
      ]
    ],
    "reflection": [
      "An ISP meets its circuit target but a branch application is not usable. What is the provider's next step?",
      "ISP က Circuit Target ပြည့်ပေမယ့် Branch App သုံးမရရင် Provider ဘာဆက်လုပ်မလဲ။"
    ],
    "answer": [
      "Coordinate end-to-end investigation with users and relevant suppliers, separating underlying component measures from the consumer-facing service outcome.",
      "User နဲ့ Supplier တွေ ပူးပေါင်း အစအဆုံးစုံစမ်းပါ။ Component Metric နဲ့ Consumer-facing Outcome ကို ခွဲပါ။"
    ]
  },
  {
    "module": 3,
    "title": [
      "Data center operations as a connected value system",
      "Data Center Operation ကို ချိတ်ဆက်ထားသော Value System အဖြစ်"
    ],
    "context": [
      "In a distributed enterprise, central servers, virtual infrastructure, storage and branch networks need coordinated decisions. Demand comes from business teams; an opportunity may be improved resilience or simpler access.",
      "ရုံးခွဲများတဲ့ Enterprise မှာ Central Server၊ Virtual Infrastructure၊ Storage နှင့် Branch Network ကို ချိတ်ဆက်ဆုံးဖြတ်ရတယ်။ Business Team က Demand ပေးပြီး Resilience ပိုကောင်းစေခြင်း သို့ Access ရိုးရှင်းခြင်းက Opportunity ဖြစ်နိုင်ပါတယ်။"
    ],
    "links": [
      "4.1.1",
      "4.1.2"
    ],
    "actions": [
      [
        "Use guiding principles to choose value-focused improvements; governance provides direction and accountability.",
        "Guiding Principle နဲ့ Value ကို ဦးစားပေး Improvement ရွေးပါ။ Governance က ဦးတည်ချက်နဲ့ တာဝန်ခံမှု ရှင်းစေပါတယ်။"
      ],
      [
        "Combine value-chain activity categories with capabilities from practices such as infrastructure/platform management, incident management and service continuity.",
        "Value Chain Activity အမျိုးအစားတွေကို Infrastructure/Platform၊ Incident၊ Service Continuity Practice စွမ်းရည်နဲ့ ချိတ်ပါ။"
      ],
      [
        "Make continual improvement part of operation, instead of treating delivery of new servers as the end of the work.",
        "Server အသစ်တင်ပြီး အလုပ်ပြီးလို့ မယူဘဲ Operation တစ်လျှောက် Continual Improvement လုပ်ပါ။"
      ]
    ],
    "evidence": [
      [
        "Check application availability and branch work outcomes, as well as capacity, incident trends and recovery test evidence.",
        "Application Availability၊ Branch အလုပ်ရလဒ်၊ Capacity၊ Incident Trend နဲ့ Recovery Test Evidence စစ်ပါ။"
      ],
      [
        "Use priorities, responsibilities and measured outcomes in the same review; do not confuse a service dashboard with the entire VS.",
        "Priority၊ Responsibility နဲ့ Outcome တို့ကို တစ်နေရာတည်း ပြန်သုံးသပ်ပါ။ Dashboard တစ်ခုကို VS အားလုံးလို့ မယူပါနှင့်။"
      ]
    ],
    "reflection": [
      "Why is buying a resilient infrastructure platform not the same as achieving the ITIL Value System's purpose?",
      "Resilient Infrastructure Platform ဝယ်တာနဲ့ ITIL Value System ရဲ့ရည်ရွယ်ချက် ရရှိတာ ဘာကြောင့် မတူသလဲ။"
    ],
    "answer": [
      "Resources enable the work but are not the resulting value. Value depends on aligned governance, guidance, work, capabilities and improvement enabling actual outcomes with stakeholders.",
      "Resource က အလုပ်ကို ပံ့ပိုးတာ ဖြစ်ပြီး ရရှိလာတဲ့ တန်ဖိုးကိုယ်တိုင် မဟုတ်ပါ။ Governance၊ Guiding Principle၊ Work၊ Capability၊ Improvement တို့ချိတ်ဆက်ပြီး Stakeholder Outcome တကယ်ရမှ Value ဖြစ်ပါတယ်။"
    ]
  },
  {
    "module": 4,
    "title": [
      "Digital technology governance and risk decisions",
      "Digital Technology Governance နှင့် Risk ဆုံးဖြတ်ချက်"
    ],
    "context": [
      "A senior group must decide acceptable technology risk and recovery expectations for critical financial and enterprise services. Technical teams supply evidence and implement agreed controls. This scenario illustrates board oversight without assuming an actual board decision.",
      "တာဝန်ရှိအဖွဲ့က အရေးကြီး Financial/Enterprise Service တွေရဲ့ လက်ခံနိုင်တဲ့ Technology Risk နဲ့ Recovery မျှော်လင့်ချက် ဆုံးဖြတ်ရတယ်။ Technical Team က Evidence ပေး၊ သဘောတူ Control လုပ်တယ်။ ဥပမာက Board ကြီးကြပ်မှုသဘောသာ ဖြစ်ပြီး တကယ်ဆုံးဖြတ်ခဲ့တယ်လို့ မဆိုလိုပါ။"
    ],
    "links": [
      "4.3.1",
      "4.3.2"
    ],
    "actions": [
      [
        "Engage stakeholders to understand business impact, accountabilities and expectations.",
        "Stakeholder များနဲ့ Engage လုပ်ပြီး Business Impact၊ တာဝန်ခံမှု၊ မျှော်လင့်ချက် နားလည်ပါ။"
      ],
      [
        "Evaluate evidence from recovery tests, risk reports and supplier dependencies; distinguish options from approved decisions.",
        "Recovery Test၊ Risk Report၊ Supplier Dependency Evidence ကို Evaluate လုပ်ပါ။ ရွေးချယ်စရာနဲ့ အတည်ပြုဆုံးဖြတ်ချက် ခွဲပါ။"
      ],
      [
        "Direct acceptable policy and priorities, while IT management implements controls. Monitor compliance and performance and adjust direction as needed.",
        "Direct မှာ လက်ခံနိုင်တဲ့ Policy/Priority ချ၊ IT Management က Control လုပ်ပါ။ Monitor မှာ Compliance/Performance စစ်၊ လိုအပ်သလို ပြန်ညှိပါ။"
      ]
    ],
    "evidence": [
      [
        "Document policy authority, agreed risk tolerance, responsibilities and changes; track evidence against approved expectations.",
        "Policy Authority၊ သဘောတူ Risk Tolerance၊ Responsibility၊ Change မှတ်ပြီး Approved Expectation နဲ့ သက်သေတွေ တိုက်ပါ။"
      ],
      [
        "Separate a governing body's oversight review from tasks such as scheduling backup jobs or troubleshooting.",
        "Governing Body Oversight Review ကို Backup Job ဇယားဆွဲ/ပြဿနာဖြေရှင်းမှုကဲ့သို့ Operation Task နဲ့ ခွဲပါ။"
      ]
    ],
    "reflection": [
      "A risk report is presented, leaders approve a new requirement, and operations tests it. Identify the governance and management distinctions.",
      "Risk Report တင်၊ ခေါင်းဆောင်တွေ Requirement အသစ် အတည်ပြု၊ Operation က စမ်းသပ်ရင် Governance/Management ဘယ်လိုခွဲမလဲ။"
    ],
    "answer": [
      "Evaluate weighs evidence, Direct approves the requirement, management implements/tests it, and Monitor checks results against the agreed direction.",
      "Evaluate က Evidence ချိန်ဆ၊ Direct Requirement အတည်ပြု၊ Management လက်တွေ့လုပ်/စမ်း၊ Monitor က သဘောတူ Direction နဲ့ ရလဒ်တိုက်ပါတယ်။"
    ]
  },
  {
    "module": 5,
    "title": [
      "Device rollout and imaging pilot: apply the guiding principles",
      "Device Rollout နှင့် Imaging Pilot: Guiding Principles လက်တွေ့သုံးခြင်း"
    ],
    "context": [
      "A distributed IT support team plans standardized desktop provisioning and endpoint management. Branch conditions vary, so a small pilot can reveal network, policy and training issues before scaling.",
      "ရုံးခွဲများကို ပံ့ပိုးတဲ့ IT Team က Standard Desktop Provisioning နဲ့ Endpoint Management စီစဉ်တယ်။ Branch အခြေအနေကွဲလို့ Pilot အသေးတစ်ခုက Network၊ Policy၊ Training ပြဿနာကို Rollout မချဲ့ခင် သိစေနိုင်ပါတယ်။"
    ],
    "links": [
      "4.2.2",
      "4.2.3",
      "4.2.4",
      "4.2.5",
      "4.2.6",
      "4.2.7",
      "4.2.8",
      "4.2.9"
    ],
    "actions": [
      [
        "Focus on value: define a securely usable workstation, not only imaging speed. Start where you are: inspect existing images, inventory, policies and support evidence.",
        "Focus on Value: Imaging မြန်မှုမဟုတ်ဘဲ လုံခြုံစွာ သုံးနိုင်တဲ့ Workstation ရည်ရွယ်ပါ။ Start where you are: လက်ရှိ Image၊ Inventory၊ Policy နဲ့ Support Evidence စစ်ပါ။"
      ],
      [
        "Progress iteratively with feedback: test a few suitable devices/sites, ask users and support staff, make issues visible, and adjust before wider rollout.",
        "Progress iteratively with feedback: သင့်တော်တဲ့ စက်/ရုံးခွဲအနည်းငယ် စမ်း၊ User/Support Feedback ယူ၊ ပြဿနာမြင်သာစေပြီး Rollout မချဲ့မီ ပြန်ညှိပါ။"
      ],
      [
        "Think and work holistically: include identity, applications, suppliers, connectivity, security and handoff. Remove duplicate effort, preserve controls, and optimize before automating.",
        "Think/work holistically: Identity၊ App၊ Supplier၊ Network၊ Security၊ Handoff တွေ ထည့်စဉ်းစားပါ။ အပိုအလုပ်ဖယ်၊ Control ထား၊ Optimize ပြီးမှ Automation လုပ်ပါ။"
      ]
    ],
    "evidence": [
      [
        "Track time to ready-to-use device, configuration accuracy, failed deployments, support requests and staff feedback; no invented historical KPI.",
        "Ready-to-use Device ရချိန်၊ Configuration တိကျမှု၊ Deploy Failure၊ Support Request နဲ့ Staff Feedback တိုင်းပါ။"
      ],
      [
        "Record pilot learning and rollout decisions with relevant teams; protect sensitive information when promoting visibility.",
        "Pilot သင်ယူမှု နဲ့ Rollout Decision ကို သက်ဆိုင် Team တွေနဲ့ မှတ်ပါ။ မြင်သာစေချိန် Sensitive Data ကာကွယ်ပါ။"
      ]
    ],
    "reflection": [
      "Should an organization automate imaging immediately before examining existing device differences and necessary controls?",
      "လက်ရှိ Device ကွာခြားမှုနဲ့ Control မစစ်ဘဲ Imaging ချက်ချင်း Automation လုပ်သင့်လား။"
    ],
    "answer": [
      "No. Understand the existing setup, pilot and use feedback, simplify responsibly, then optimize and automate suitable repeated steps.",
      "မသင့်ပါ။ လက်ရှိ Setup နားလည်၊ Pilot/Feedback ယူ၊ Control ထားပြီး ရိုးရှင်းစေ၊ Optimize ပြီးမှ ထပ်တလဲလဲအဆင့်တွေ Automation လုပ်ပါ။"
    ]
  },
  {
    "module": 6,
    "title": [
      "Field application and connectivity lifecycle",
      "Field App နှင့် Connectivity Lifecycle"
    ],
    "context": [
      "In a composite multi-office digital rollout, field staff need a mobile data-entry application and reliable secure connectivity. The team pilots devices, an application interface, controlled data exchange and support arrangements. This is a learning scenario, not an account of a specific employer.",
      "ရုံးခွဲများစွာ Digital Rollout လေ့လာရေးဥပမာမှာ Field Staff တွေ Mobile Data Entry App နဲ့ ယုံကြည်ရသော Secure Connectivity လိုတယ်။ Device၊ Application Interface၊ Controlled Data Exchange နဲ့ Support Arrangement ကို Pilot စမ်းတယ်။ အလုပ်ရှင်တစ်ဦးဦးရဲ့ တကယ့်ဖြစ်ရပ်အဖြစ် မဖော်ပြပါ။"
    ],
    "links": [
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
      "4.4.4",
      "4.4.7",
      "4.4.10",
      "4.4.11",
      "4.5.2",
      "4.5.3"
    ],
    "actions": [
      [
        "Discover: confirm field needs, data quality concerns and desired work outcome. Design: plan the app, controls, offline/connection behavior, user experience and support model.",
        "Discover: Field လိုအပ်ချက်၊ Data Quality နဲ့ Outcome စစ်ပါ။ Design: App၊ Control၊ Offline/Connection Behavior၊ User Experience နဲ့ Support Model စီစဉ်ပါ။"
      ],
      [
        "Acquire: obtain suitable devices, connectivity and support agreements. Build: configure, integrate and test data exchange, device management and validation.",
        "Acquire: Device၊ Connectivity၊ Support Agreement ရယူပါ။ Build: Data Exchange၊ Device Management နဲ့ Validation Configure/Integrate/Test လုပ်ပါ။"
      ],
      [
        "Transition: select pilot sites, check tested change, training, rollback, supplier and support readiness. Deployment places components; release makes capability available.",
        "Transition: Pilot Site ရွေး၊ Tested Change၊ Training၊ Rollback၊ Supplier/Support Readiness စစ်ပါ။ Deployment က Component တင်၊ Release က သုံးခွင့်ပေးတာပါ။"
      ],
      [
        "Operate: monitor the live service and backups. Deliver: fulfil approved account/device requests. Support: restore unexpected failure and investigate recurring causes.",
        "Operate: Live Service၊ Backup Monitor လုပ်ပါ။ Deliver: Approved Account/Device Request ဖြည့်ပါ။ Support: မမျှော်လင့် Failure ပြန်ရစေ၊ ထပ်ဖြစ်အကြောင်းရင်း စုံစမ်းပါ။"
      ],
      [
        "Use practices across activities: change enablement, information security, service configuration, supplier management, monitoring/event, incident and request management as appropriate.",
        "Activity အများမှာ သက်ဆိုင် Practice တွေ ပေါင်းသုံးပါ။ Change Enablement၊ Information Security၊ Service Configuration၊ Supplier Management၊ Monitoring/Event၊ Incident၊ Request Management တို့ပါ။"
      ]
    ],
    "evidence": [
      [
        "Discover/Design examples: validated field needs and prototype success; Acquire: lead time; Build: verified test and data-transfer accuracy; Transition: rollout readiness and change failures.",
        "Discover/Design: အတည်ပြု Field Need နှင့် Prototype Success၊ Acquire: Lead Time၊ Build: Test နဲ့ Data Transfer Accuracy၊ Transition: Rollout Ready နှင့် Change Failure တိုင်းပါ။"
      ],
      [
        "Operate: reliability and backup evidence; Deliver: approved fulfilment time; Support: restoration time and recurring disruptions. These are suggested measures, not actual historical figures.",
        "Operate: Reliability/Backup Evidence၊ Deliver: Approved Fulfilment Time၊ Support: Restoration Time နှင့် ထပ်ဖြစ်ပြတ်တောက်မှု တိုင်းပါ။ နမူနာတိုင်းတာချက်သာ ဖြစ်ပါတယ်။"
      ]
    ],
    "reflection": [
      "A pilot device is deployed but cannot sync reliably in one area. How should the team apply the lifecycle and distinguish delivery from support?",
      "Pilot Device တင်ပြီးနေရာတစ်ခုမှာ Sync မယုံကြည်ရရင် Lifecycle နဲ့ Deliver/Support ဘယ်လိုအသုံးချခွဲမလဲ။"
    ],
    "answer": [
      "Investigate the interruption through Support; use evidence to return to Discover/Design/Build as needed and validate a safer Transition. Normal approved provisioning remains Deliver. Do not force a waterfall or claim a release merely because software was deployed.",
      "Support နဲ့ ပြတ်တောက်မှု စုံစမ်း၊ Evidence အရ Discover/Design/Build ပြန်လုပ်၊ Transition လုံခြုံစွာ ထပ်စစ်ပါ။ Approved ပုံမှန် Provisioning က Deliver ပါ။ Waterfall အတင်းအစဉ် မသုံး၊ Deploy ရုံ Release လို့ မယူပါနှင့်။"
    ]
  },
  {
    "module": 7,
    "title": [
      "Field data exchange and real work flow",
      "Field Data Exchange နှင့် လက်တွေ့အလုပ်စီးဆင်းမှု"
    ],
    "context": [
      "An organization collects field information, validates it, transfers files and imports records into a central system. Some steps involve manual checks and handoffs. The outcome is trustworthy, timely data for operations rather than the number of files uploaded.",
      "Organization က Field Information စု၊ Validate လုပ်၊ File လွှဲ၊ Central System ထဲ Import တယ်။ Manual Check နဲ့ Handoff ရှိပါတယ်။ Outcome က Upload File အရေအတွက်မဟုတ်ဘဲ Operation အတွက် မှန်ကန်အချိန်မီ Data ရခြင်းပါ။"
    ],
    "links": [
      "5.1.1",
      "5.1.2",
      "5.1.4",
      "5.2.1",
      "5.3.1",
      "5.3.2",
      "5.3.3"
    ],
    "actions": [
      [
        "Map actual steps: collection → validation → transfer → import → resolution/reporting. Show owners, decision points, queues and rework.",
        "လက်တွေ့ Step တွေ ဆွဲပါ: Collection → Validation → Transfer → Import → Resolution/Reporting။ Owner၊ Decision၊ Queue နဲ့ Rework ပြပါ။"
      ],
      [
        "Distinguish the core business outcome from supporting IT/data capabilities by the organization’s purpose; do not infer importance from the stream label.",
        "Organization Purpose အလိုက် Core Business Outcome နဲ့ Supporting IT/Data Capability ခွဲပါ။ Stream နာမည်နဲ့ အရေးကြီးမှု မဆုံးဖြတ်ပါနှင့်။"
      ],
      [
        "Find the longest waiting or repeated rework; experiment with a controlled validation or transfer improvement, compare end-to-end outcomes and adapt.",
        "အကြာဆုံးစောင့်ချိန်/ထပ်လုပ်ရတာ ရှာ၊ Controlled Validation/Transfer Improvement စမ်း၊ End-to-end Outcome နှိုင်းပြီး ပြန်ညှိပါ။"
      ]
    ],
    "evidence": [
      [
        "Measure elapsed time versus processing time, queue age, validation rejection, rework and timely successful import.",
        "Elapsed Time နှင့် Processing Time၊ Queue Age၊ Validation Reject၊ Rework၊ အချိန်မီ Import Success တိုင်းပါ။"
      ],
      [
        "Use an approved privacy/security review when changing transfer methods; improvement does not require removing necessary controls.",
        "Transfer Method ပြောင်းရင် Privacy/Security Review လုပ်ပါ။ Improvement အတွက် လိုအပ် Control ဖယ်စရာမလိုပါ။"
      ]
    ],
    "reflection": [
      "The field app captures data faster, but records still wait for manual approval. Has the entire stream been optimized?",
      "Field App Data ပိုမြန်စုနိုင်ပေမယ့် Manual Approval စောင့်ရသေးရင် Stream တစ်ခုလုံး Optimize ဖြစ်ပြီလား။"
    ],
    "answer": [
      "Not necessarily. Map the handoff and actual waiting, coordinate changes across the teams and measure the end-to-end trusted-data outcome.",
      "မသေချာပါ။ Handoff/စောင့်ချိန် Map ဆွဲ၊ Team တွေကြား Change ညှိပြီး အစအဆုံး ယုံကြည်ရတဲ့ Data Outcome တိုင်းပါ။"
    ]
  },
  {
    "module": 8,
    "title": [
      "Backup and recovery pilot as continual improvement",
      "Backup/Recovery Pilot ကို Continual Improvement အဖြစ်"
    ],
    "context": [
      "A virtualization and storage environment has a backup process, but the team wants to validate recovery against business needs. A controlled recovery pilot can establish evidence rather than assuming that a successful backup implies a successful restore.",
      "Virtualization/Storage Environment မှာ Backup Process ရှိပေမယ့် Business Need အရ Recovery စစ်ချင်တယ်။ Controlled Recovery Pilot က Backup Success ရုံ Restore Success လို့ မယူဘဲ Evidence ထုတ်နိုင်ပါတယ်။"
    ],
    "links": [
      "4.6.1",
      "4.6.2",
      "4.6.3"
    ],
    "actions": [
      [
        "Define the vision: recover critical services within agreed expectations. Establish current state with safe restore-test evidence before selecting a target.",
        "Vision သတ်မှတ်ပါ: အရေးကြီး Service တွေ သဘောတူမျှော်လင့်ချက်အတွင်း ပြန်ရစေဖို့။ Target မရွေးခင် Safe Restore Test နဲ့ လက်ရှိအခြေအနေ အတည်ပြုပါ။"
      ],
      [
        "Agree a measurable target with service owners, plan a controlled pilot, test recovery steps and document dependencies and errors.",
        "Service Owner နဲ့ တိုင်းနိုင်တဲ့ Target ညှိ၊ Controlled Pilot စီစဉ်၊ Recovery Steps စမ်း၊ Dependency/Error မှတ်ပါ။"
      ],
      [
        "Compare results to the target, improve runbooks or technical gaps, and keep testing and ownership relevant as systems change.",
        "Result ကို Target နဲ့နှိုင်း၊ Runbook/Technical Gap ပြင်ပြီး System ပြောင်းရင် Testing/Ownership ဆက်အသုံးဝင်အောင် ထိန်းပါ။"
      ]
    ],
    "evidence": [
      [
        "Example evidence: restore-test success, recovered data integrity, actual restore duration, acceptable data loss against agreed recovery objectives.",
        "Evidence ဥပမာ: Restore Test Success၊ Recovered Data Integrity၊ လက်တွေ့ Restore Time၊ သဘောတူ Recovery Objective နှင့်ကိုက်သော Data Loss။"
      ],
      [
        "A backup-job success indicator is necessary context but does not alone establish recoverability.",
        "Backup Job Success Indicator က Evidence တစ်ခုသာ ဖြစ်ပြီး တကယ်ပြန်ရနိုင်ကြောင်း တစ်ခုတည်းနဲ့ မသေချာပါ။"
      ]
    ],
    "reflection": [
      "A backup system reports successful jobs every night. Which improvement step should the team take before declaring recovery capability?",
      "Backup Job ညတိုင်း Success ပြပေမယ့် Recovery Capability ရှိပြီလို့ မဆိုမီ ဘာလုပ်သင့်လဲ။"
    ],
    "answer": [
      "Assess the current state using controlled restore tests against business needs, agree the target and continue the improvement cycle. Do not infer recoverability from the job status alone.",
      "Controlled Restore Test နဲ့ Business Need ကိုက် လက်ရှိအခြေအနေစစ်၊ Target ညှိ၊ Improvement Cycle ဆက်လုပ်ပါ။ Job Status ရုံနဲ့ Recoverability မယူပါနှင့်။"
    ]
  },
  {
    "module": 9,
    "title": [
      "Resilient multi-site service and responsible AI enhancement",
      "ရုံးခွဲများစွာ Resilient Service နှင့် တာဝန်ယူသော AI အဆင့်မြှင့်မှု"
    ],
    "context": [
      "A distributed enterprise service relies on network connectivity, central identity, supplier agreements and local support. A hypothetical future assistant could help triage sanitized tickets; the example does not claim actual prior use of AI.",
      "ရုံးခွဲများတဲ့ Enterprise Service က Network၊ Central Identity၊ Supplier Agreement နဲ့ Local Support အပေါ် မှီခိုတယ်။ သန့်စင်ထားတဲ့ Ticket ကို AI Assistant နဲ့ Triage ကူနိုင်မယ့် အနာဂတ်ဥပမာဖြစ်ပြီး အရင်က တကယ် AI သုံးခဲ့တယ်လို့ မဆိုလိုပါ။"
    ],
    "links": [
      "2.1.1",
      "2.1.2",
      "2.1.3",
      "2.2.1",
      "2.2.2",
      "6.1.1",
      "6.1.2",
      "6.1.3",
      "6.2.1",
      "6.2.2"
    ],
    "actions": [
      [
        "Organizations & people: clarify escalation and authority; train local and central support. Partners & suppliers: coordinate redundancy and service commitments.",
        "Organizations & People: Escalation/Authority ရှင်း၊ Local/Central Support သင်ကြားပါ။ Partners & Suppliers: Redundancy နဲ့ Service Commitment ညှိပါ။"
      ],
      [
        "Information & technology: maintain secure identity, network capability and accurate configuration records. Value streams/processes: map requests, incidents and supplier handoffs.",
        "Information & Technology: Secure Identity၊ Network Capability နဲ့ Config Record မှန်အောင် ထိန်းပါ။ Value Streams/Processes: Request၊ Incident၊ Supplier Handoff Map ဆွဲပါ။"
      ],
      [
        "Scan external legal, economic and technology changes; validate their effects on all four dimensions, not just connectivity hardware.",
        "ပြင်ပ Legal၊ Economic၊ Technology အပြောင်းအလဲတွေ စစ်၊ Connectivity Hardware တစ်ခုမဟုတ်ဘဲ Dimension ၄ ခုလုံး သက်ရောက်မှုစစ်ပါ။"
      ],
      [
        "Hypothetical AI assistance: Curation selects relevant articles, Clarification explains them, Cognition identifies patterns, and Coordination organizes approved follow-up; Creation and Communication may also assist. Keep accountable human decisions.",
        "AI ကူညီနိုင်မည့် ဥပမာ: Curation ဆိုင်ရာ Article ရွေး၊ Clarification ရှင်း၊ Cognition Pattern သုံးသပ်၊ Coordination Approved Follow-up စီပါ။ Creation/Communication လည်း ကူနိုင်၊ လူ့တာဝန်ခံဆုံးဖြတ်ချက် ထားပါ။"
      ]
    ],
    "evidence": [
      [
        "Check successful branch access, supplier incidents, handoff delays, configuration quality and control compliance together.",
        "Branch Access Success၊ Supplier Incident၊ Handoff Delay၊ Configuration Quality နဲ့ Control Compliance ကို အတူစစ်ပါ။"
      ],
      [
        "For AI testing use approved sanitized or synthetic data, measure classification quality, and require human validation for security-sensitive changes.",
        "AI Test အတွက် ခွင့်ပြုသန့်စင်/Synthetic Data သုံး၊ Classification Quality တိုင်း၊ Security-sensitive Change မှာ လူအတည်ပြုလိုပါတယ်။"
      ]
    ],
    "reflection": [
      "A second connectivity line is added, but users still experience access issues because roles and handoffs are unclear. Which lenses should be reviewed?",
      "Connectivity Line ဒုတိယတိုးပေမယ့် Role/Handoff မရှင်းလို့ Access ပြဿနာရှိရင် ဘယ် Dimension စစ်မလဲ။"
    ],
    "answer": [
      "Review all four dimensions: responsibility and competence, supplier arrangements, identity/network data and tools, and the real escalation workflow. Local resilience alone may not establish service value.",
      "Dimension ၄ ခုလုံးစစ်ပါ: တာဝန်/စွမ်းရည်၊ Supplier Arrangement၊ Identity/Network Data/Tool၊ လက်တွေ့ Escalation Workflow။ Network Resilience တစ်ခုတည်းနဲ့ Value မသေချာပါ။"
    ]
  },
  {
    "module": 10,
    "title": [
      "Core system or ERP transition: project output to sustained service",
      "Core System သို့ ERP Transition: Project Output မှ ရေရှည် Service ဆီ"
    ],
    "context": [
      "A distributed business implements a central transactional or enterprise system. The temporary project coordinates requirements, migration, testing, training and cutover. After handover, the service must remain reliable and useful across sites. DevOps is included as a complementary illustrative approach, not a claim of a particular past implementation.",
      "ရုံးခွဲများတဲ့ Business တစ်ခုက Central Transaction/Enterprise System တပ်ဆင်တယ်။ ယာယီ Project က Requirement၊ Migration၊ Testing၊ Training၊ Cutover ညှိတယ်။ Handover နောက်ပိုင်း Site အားလုံးမှာ Service ယုံကြည်ရ၊ အသုံးဝင်ရမယ်။ DevOps ကို ဖြည့်စွက်နည်းလမ်း ဥပမာအဖြစ်သာ ထည့်ထားပါသည်။"
    ],
    "links": [
      "7.1.1",
      "7.1.2",
      "7.2.1",
      "7.2.2"
    ],
    "actions": [
      [
        "Use project governance to establish responsibilities, decisions, delivery constraints, assurance and project outputs; PRINCE2 provides a structured project lens.",
        "Project Governance နဲ့ Responsibility၊ Decision၊ Delivery Constraint၊ Assurance၊ Output သတ်မှတ်ပါ။ PRINCE2 က စနစ်ကျ Project Lens ပေးပါတယ်။"
      ],
      [
        "The ITIL lifecycle connects migrated data and software outputs to operational readiness: service ownership, support, monitoring, recovery, training and outcomes after go-live.",
        "ITIL Lifecycle က Migrated Data/Software Output ကို Operational Readiness နဲ့ ချိတ်ပါတယ်။ Service Ownership၊ Support၊ Monitoring၊ Recovery၊ Training၊ Go-live နောက် Outcome ပါ။"
      ],
      [
        "Where development and operations collaborate, DevOps techniques can shorten feedback loops and support safer iterative changes with appropriate governance.",
        "Development/Ops ပူးပေါင်းရာမှာ DevOps နည်းလမ်းက Feedback Loop တိုစေပြီး သင့်တော် Governance နဲ့ လုံခြုံတဲ့ Iterative Change ပံ့ပိုးနိုင်ပါတယ်။"
      ]
    ],
    "evidence": [
      [
        "Project evidence: migration reconciliation, acceptance tests, training readiness, cutover decision and handover records.",
        "Project Evidence: Migration Reconciliation၊ Acceptance Test၊ Training Ready၊ Cutover Decision နဲ့ Handover Record။"
      ],
      [
        "Service evidence after launch: transaction success, reliability, support demand, consumer outcomes and improvement actions. These are example measures, not actual results.",
        "Launch နောက် Service Evidence: Transaction Success၊ Reliability၊ Support Demand၊ Consumer Outcome၊ Improvement Action တို့ကို ဥပမာတိုင်းတာပါ။"
      ]
    ],
    "reflection": [
      "A core system project finishes on schedule with accepted outputs, but branch users still need support and process adjustments. Is the overall work complete?",
      "Core System Project အချိန်မီ Output အတည်ပြုပြီး Branch User တွေ Support/Process ပြင်ဖို့လိုသေးရင် အလုပ်အကုန်ပြီးပြီလား။"
    ],
    "answer": [
      "The temporary project may be complete, but ongoing service management is not. Connect project outputs to ITIL service readiness, operation, support, user outcomes and continual improvement; use DevOps-style feedback where appropriate.",
      "ယာယီ Project ပြီးနိုင်ပေမယ့် Service Management မပြီးသေးပါ။ Project Output ကို ITIL Service Readiness၊ Operation၊ Support၊ User Outcome၊ Continual Improvement နှင့်ချိတ်ပြီး သင့်တော်လျှင် DevOps Feedback သုံးပါ။"
    ]
  }
];
