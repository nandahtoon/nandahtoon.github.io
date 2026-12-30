"use strict";
/* Application composition: navigation and one render entry point. */
const LEARNING_DETAIL_VIEWS = ["memory", "syllabus", "topics", "examfocus", "recap", "visual", "visual-index", "book"];
let view = "home";
quiz = restoreQuiz();

function heading() {
  document.body.dataset.view = view;
  document.documentElement.lang = state.language === "mm" ? "my" : "en";
  setActionIcon($("#language"), "globe", t("Switch language to Myanmar", "English ဘာသာသို့ ပြောင်းရန်"), t("EN","MM"));
  if (typeof updatePwaUI === "function") updatePwaUI();
  if (typeof updateAppearanceLabels === "function") updateAppearanceLabels();
  const activeNav = view === "exam" ? "quiz" : LEARNING_DETAIL_VIEWS.includes(view) ? "learn" : view;
  document.querySelectorAll("nav button").forEach((b, i) => {
    setActionIcon(b,b.dataset.view,t(...labels[i]));
    if (b.dataset.view === activeNav) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  $("#nav-course-label").textContent = t("MY COURSE", "သင်တန်း");
  $("#nav-course-method").textContent = t("Study • Recall • Practice", "လေ့လာ • ပြန်မှတ် • ဖြေဆို");
  const reviewed = Object.values(state.syllabusRecall).filter(v => v === 1 || v === 2).length;
  $("#nav-course-progress").replaceChildren(
    node("span", "nav-course-kicker", t("YOUR COURSE", "သင်ယူမှု")),
    node("strong", "", reviewed + "/95"),
    node("small", "nav-progress-label", t("objectives reviewed", "သင်ရိုးအချက် ပြန်လည်စစ်ဆေးပြီး")),
    bar(reviewed, 95),
    node("small", "", t("Your progress stays on this device.", "မှတ်တမ်း ဒီစက်တွင်သာ ရှိပါသည်။"))
  );
}

function go(requestedView) {
  let next = requestedView;
  if (state.exam && ["learn", "review", ...LEARNING_DETAIL_VIEWS].includes(next)) next = "exam";
  if (next === "topics" || next === "examfocus") {
    state.learningMode = next === "topics" ? "topic" : "exam";
    save();
  }
  view = next;
  activeLesson = null;
  if (next !== "review") {
    cardQueue = [];
    cardPos = 0;
    revealed = false;
  }
  render();
  window.scrollTo(0, 0);
  main.focus({preventScroll: true});
}

function render() {
  if(view==='book'&&location.hash!=='#notebook')history.replaceState(null,'','#notebook');
  else if(view!=='book'&&location.hash==='#notebook')history.replaceState(null,'',location.pathname+location.search);
  syncVisualFocus();
  heading();
  main.replaceChildren();
  switch (view) {
    case "home": home(); break;
    case "learn": activeLesson ? learn() : learnHub(); break;
    case "topics": learn(); break;
    case "examfocus": examFocusPage(); break;
    case "review": review(); break;
    case "quiz": practice(); break;
    case "exam": examPage(); break;
    case "memory": memoryPage(); break;
    case "syllabus": syllabusPage(); break;
    case "recap": recapPage(); break;
    case "visual": visualPage(); break;
    case "visual-index": visualLibraryPage(); break;
    case "book": notebookPage(); break;
    default: progress();
  }
  if (!persist) main.append(node("p", "feedback bad", t(
    "Browser storage unavailable. Progress will not survive closing this page.",
    "Browser မှတ်ဉာဏ် မရနိုင်ပါ။ စာမျက်နှာပိတ်လျှင် တိုးတက်မှု မသိမ်းနိုင်ပါ။"
  )));
  armTimer();
}

document.querySelectorAll("nav button").forEach(b => {
  b.onclick = () => go(b.dataset.view);
});
$("#language").onclick = () => {
  state.language = t("mm", "en");
  save();
  render();
};
window.addEventListener('hashchange',()=>{if(location.hash==='#notebook'&&view!=='book')openNotebook()});
if(location.hash==='#notebook')openNotebook();else render();
