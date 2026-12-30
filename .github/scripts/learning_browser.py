from pathlib import Path
import json
import os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]/"ITIL-learn"
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(root.parent)))
Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/ITIL-learn/"
Path("learning-qa").mkdir(exist_ok=True)
with sync_playwright() as p:
    kwargs={"headless":True,"args":["--no-sandbox"]}
    if os.getenv("CHROMIUM_PATH"):kwargs["executable_path"]=os.environ["CHROMIUM_PATH"]
    b=p.chromium.launch(**kwargs)
    for width,height in [(320,700),(390,844),(1366,900)]:
        c=b.new_context(viewport={"width":width,"height":height})
        page=c.new_page()
        errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url)
        page.evaluate("navigator.serviceWorker.ready")
        assert page.locator("h1").inner_text()=="ITIL Foundation 5"
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert page.locator(".study-ring").count()==1
        assert page.locator(".path-card").count()==4
        assert page.locator(".mode-tile").count()==3
        assert page.locator(".roadmap-item").count()==7
        assert page.locator(".course-dashboard").count()==1
        page.screenshot(path=f"learning-qa/home-{width}.png",full_page=True)
        page.get_by_role("button",name="Continue learning").click()
        assert page.locator(".mode-tile").count()==3
        page.get_by_role("button",name="Learn with Topic").click()
        page.get_by_role("button",name="Study concept").first.click()
        assert page.get_by_role("button",name="Read & continue").count()==1
        page.locator('nav button[data-view=home]').click()
        page.locator('nav button[data-view=learn]').click()
        page.get_by_role("button",name="Learn with Topic").click()
        page.locator('input[type=search]').fill('When work is interrupted, restore an acceptable service quickly')
        assert page.locator('main article').count()==1
        page.get_by_role("button",name="Study concept").click()
        page.get_by_role("button",name="Mark as read").click()
        assert page.get_by_role("button",name="Read ✓").count()==1
        page.locator('nav button[data-view=home]').click()
        assert "1/98" in page.locator("main").inner_text()
        page.locator('nav button[data-view=review]').click()
        page.get_by_role("button",name="Review due cards").click()
        for i in range(5):
            page.get_by_role("button",name="Reveal answer").click()
            page.get_by_role("button",name="Correct",exact=True).click()
        assert "Session complete" in page.locator("main").inner_text()
        page.locator('nav button[data-view=quiz]').click()
        page.get_by_role("button",name="10 questions").click()
        ids=set()
        for i in range(10):
            question=page.locator("main article h2").inner_text()
            assert question not in ids
            ids.add(question)
            if i==0:
                correct=page.evaluate("q=>window.LESSONS.find(x=>x[6]===q)[8][window.LESSONS.find(x=>x[6]===q)[9]]",question)
                option=next(b for b in page.locator(".choices button").all() if b.inner_text()[3:]!=correct)
                option.click()
                page.reload()
                page.get_by_role("button",name="Resume practice",exact=True).click()
                assert page.locator("main article h2").inner_text()==question
                assert page.locator(".feedback.bad").count()==1
            else:
                page.locator(".choices button").first.click()
            assert page.locator(".choices button:disabled").count()==4
            page.get_by_role("button",name="Next question" if i<9 else "See results").click()
        assert page.get_by_text("Practice complete",exact=True).is_visible()
        assert page.locator("main article h2").first.inner_text().endswith(" / 10")
        assert page.get_by_role("button",name="Retry missed").is_visible()
        page.get_by_role("button",name="Start another session").click()
        assert page.get_by_text("Target your last mistakes",exact=True).is_visible()
        page.locator('nav button[data-view=home]').click()
        page.get_by_role("button",name="Take 10-question practice").click()
        assert page.locator(".choices button").count()==4
        page.locator('nav button[data-view=progress]').click()
        assert "Recent practice" in page.locator("main").inner_text()
        page.locator("#language").click()
        assert page.evaluate("document.documentElement.lang")=="my"
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.reload()
        assert page.evaluate("document.documentElement.lang")=="my"
        assert "1/98" in page.locator("main").inner_text()
        c.set_offline(True)
        page.reload()
        assert "1/98" in page.locator("main").inner_text()
        assert page.evaluate("document.documentElement.lang")=="my"
        assert page.get_by_role("button",name="ဆက်ဖြေမယ်",exact=True).count()==1
        page.get_by_role("button",name="ဆက်ဖြေမယ်",exact=True).click()
        assert page.locator(".choices button").count()==4
        assert not errors,errors
        print(f"{width}x{height}: learning, rating, quiz, persistence, bilingual overflow PASS")
        c.close()
    # The exam timer/flags/answer secrecy and memory features are exercised separately.
    for width,height in [(390,844),(1366,900)]:
        c=b.new_context(viewport={"width":width,"height":height})
        page=c.new_page()
        errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url)
        page.evaluate("navigator.serviceWorker.ready")
        page.get_by_role("button",name="Open memory lab").click()
        assert page.get_by_role("button",name="Reveal memory cue").count()==12
        page.get_by_role("button",name="Reveal memory cue").first.click()
        assert page.get_by_text("What job does it do? Can it do that job reliably?",exact=True).is_visible()
        page.get_by_role("searchbox",name="Search glossary").fill("Utility and warranty")
        assert page.locator(".glossary-entry").count()==1
        page.locator('nav button[data-view=home]').click()
        page.get_by_role("button",name="Start 40-question timed practice").click()
        assert page.locator(".question-grid button").count()==40
        assert page.locator("#exam-clock").is_visible()
        # Simulate an activation requested before a timed exam began. Do not reload the exam.
        page.evaluate("""()=>{window.examActivationMarker=true;requestReload=true;navigator.serviceWorker.dispatchEvent(new Event("controllerchange"))}""")
        page.wait_for_timeout(150)
        assert page.evaluate("window.examActivationMarker===true&&!requestReload&&!!state.exam")
        assert page.locator("#exam-clock").is_visible()
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        exam=page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).exam")
        assert len(set(i["id"] for i in exam["items"]))==40
        assert exam["deadline"]-exam["started"]==3600000
        allocation=page.evaluate("ids=>{const m=window.QUESTION_META;return {cats:[1,2,3,4,5,6,7].map(c=>ids.filter(id=>m[id].cat===c).length),bl:[1,2].map(b=>ids.filter(id=>m[id].bl===b).length)}}",[i["id"] for i in exam["items"]])
        assert allocation=={"cats":[12,4,4,16,2,1,1],"bl":[16,24]},allocation
        for n in range(2):
            q=page.locator("main article h2").first.inner_text()
            answer=page.evaluate("q=>{let r=window.LESSONS.find(x=>x[6]===q);return r[8][r[9]]}",q)
            next(b for b in page.locator(".choices button").all() if b.inner_text()[3:]==answer).click()
            assert page.locator(".selected-answer").count()==1
            assert page.locator(".choices .correct,.choices .wrong,.feedback").count()==0
            if n==0:
                page.get_by_role("button",name="Flag / not sure").click()
                page.get_by_role("button",name="Next question").click()
                page.reload()
                page.get_by_role("button",name="Resume timed practice").click()
                assert page.locator(".question-grid .answered").count()==1
                new_exam=page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).exam")
                assert new_exam["deadline"]==exam["deadline"]
                assert len(new_exam["flags"])==1
        page.screenshot(path=f"learning-qa/exam-{width}.png",full_page=True)
        page.once("dialog",lambda d:d.accept())
        page.get_by_role("button",name="Submit timed practice").click()
        assert page.locator(".result-score").inner_text()=="2 / 40"
        assert page.get_by_role("button",name="Drill missed & uncertain").is_visible()
        history=page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).examHistory")
        assert len(history)==1 and history[0]["score"]==2 and len(history[0]["flags"])==1
        page.locator('nav button[data-view=home]').click()
        page.get_by_role("button",name="Start 40-question timed practice").click()
        # Force a consistent expired deadline in test storage only; reload must score once.
        page.evaluate("""()=>{const k='svc-learning-public-v1',s=JSON.parse(localStorage.getItem(k));s.exam.started=Date.now()-3601000;s.exam.deadline=s.exam.started+3600000;localStorage.setItem(k,JSON.stringify(s))}""")
        page.reload()
        page.wait_for_function("JSON.parse(localStorage.getItem('svc-learning-public-v1')).exam===null")
        assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).examHistory.length") == 2
        assert not errors,errors
        print(f"{width}x{height}: memory glossary, 40 unique items, timer, flag, resume, withheld answers, score and expiry PASS")
        c.close()
    # Module digest, recall tracking, checkpoint and persisted return.
    c=b.new_context(viewport={"width":390,"height":844})
    page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(url)
    page.get_by_role("button",name="Learn with Module").click()
    assert page.locator(".module-tab").count()==7
    assert page.locator(".syllabus-card").count()==28
    page.locator(".module-tab").nth(6).click()
    assert page.locator(".syllabus-card").count()==4
    page.get_by_role("button",name="Reveal study notes").first.click()
    page.get_by_role("button",name="Open full concept").first.click()
    page.get_by_role("button",name="Back to module").click()
    page.get_by_role("button",name="Reveal study notes").first.click()
    page.get_by_role("button",name="Remembered",exact=True).first.click()
    assert page.locator(".rating.good").count()==1
    page.reload()
    page.get_by_role("button",name="Learn with Module").click()
    assert page.locator(".syllabus-card").count()==4
    assert page.locator(".rating.good").count()==1
    page.screenshot(path="learning-qa/module-390.png",full_page=True)
    page.get_by_role("button",name="Module checkpoint").first.click()
    for n in range(2):
        q=page.locator("main article h2").first.inner_text()
        correct=page.evaluate("q=>{let r=window.LESSONS.find(x=>x[6]===q);return r[8][r[9]]}",q)
        next(btn for btn in page.locator(".choices button").all() if btn.inner_text()[3:]!=correct).click()
        page.get_by_role("button",name="Next question" if n==0 else "See results").click()
    assert page.locator("main article h2").first.inner_text().endswith(" / 2")
    page.get_by_role("button",name="Retry missed").click()
    assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).activeQuiz.module")==7
    for n in range(2):
        page.locator(".choices button").first.click()
        page.get_by_role("button",name="Next question" if n==0 else "See results").click()
    page.get_by_role("button",name="Return to module").click()
    assert page.get_by_text("Latest module checkpoint:",exact=False).is_visible()
    assert not errors,errors
    print("Syllabus: seven modules, objective notes, linked concept return, recall persistence and module checkpoint PASS")
    c.close()
    # Path choices, bounded topic/module sequences, and exam-focus adaptive drill.
    c=b.new_context(viewport={"width":390,"height":844})
    page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(url)
    page.locator('nav button[data-view=learn]').click()
    assert page.locator(".mode-tile").count()==3
    page.get_by_role("button",name="Learn with Topic").click()
    page.locator("input[type=search]").fill("When work is interrupted, restore an acceptable service quickly")
    assert page.locator(".lesson-row").count()==1
    page.get_by_role("button",name="Study concept").click()
    page.get_by_role("button",name="Next lesson").click()
    assert page.locator(".lesson-row").count()==1
    page.locator('nav button[data-view=learn]').click()
    page.get_by_role("button",name="Learn with Module").click()
    page.locator(".module-tab").nth(6).click()
    page.get_by_role("button",name="Reveal study notes").first.click()
    page.get_by_role("button",name="Open full concept").first.click()
    page.get_by_role("button",name="Next lesson").click()
    assert page.get_by_role("button",name="Back to module").count()==1
    assert page.locator("main article h2").inner_text()=="Operate, deliver and support"
    page.get_by_role("button",name="Back to module").click()
    page.locator('nav button[data-view=learn]').click()
    page.get_by_role("button",name="Learn with Exam Focus").click()
    assert page.get_by_text("Focus on the 28/40 mark areas",exact=True).is_visible()
    page.screenshot(path="learning-qa/focus-390.png",full_page=True)
    page.get_by_role("button",name="Start focused lesson").click()
    page.get_by_role("button",name="Read & continue").click()
    assert page.get_by_role("button",name="Back to Exam Focus").is_visible()
    page.get_by_role("button",name="Back to Exam Focus").click()
    page.get_by_role("button",name="Priority practice · 10").click()
    session=page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).activeQuiz")
    mix=page.evaluate("ids=>[1,4].map(c=>ids.filter(id=>window.QUESTION_META[id].cat===c).length)",[i["id"] for i in session["items"]])
    assert mix==[4,6]
    for n in range(10):
        q=page.locator("main article h2").first.inner_text()
        correct=page.evaluate("q=>{let r=window.LESSONS.find(x=>x[6]===q);return r[8][r[9]]}",q)
        next(btn for btn in page.locator(".choices button").all() if btn.inner_text()[3:]!=correct).click()
        page.get_by_role("button",name="Next question" if n<9 else "See results").click()
    page.reload()
    page.get_by_role("button",name="Continue learning").click()
    assert page.get_by_role("button",name="Drill weak concepts").is_visible()
    page.get_by_role("button",name="Drill weak concepts").click()
    retry=page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).activeQuiz")
    assert set(i["id"] for i in retry["items"])==set(i["id"] for i in session["items"])
    assert not errors,errors
    print("Three modes: topic and module bounded paths, focus study, 4/6 priority mix, persisted weak-concept drill PASS")
    c.close()
    # Canonical-case URL, previous-link redirect and same-origin V5 state/cache migration.
    c=b.new_context(viewport={"width":390,"height":844})
    page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(url)
    page.evaluate("navigator.serviceWorker.ready")
    page.evaluate("""async()=>{let k='svc-learning-public-v1',s=JSON.parse(localStorage.getItem(k)||'{}');s.read=['value'];s.language='en';s.learningMode='topic';localStorage.setItem(k,JSON.stringify(s));let old=await caches.open('public-learning-v5');await old.put('/learning/',new Response('legacy shell'));await navigator.serviceWorker.register('/learning/sw.js',{scope:'/learning/'});}""")
    page.wait_for_function("async()=>!(await caches.keys()).includes('public-learning-v5')")
    assert page.evaluate("async()=> (await caches.keys()).includes('itil-learn-shell-v21')")
    assert page.evaluate("""async()=>{const cache=await caches.open('itil-learn-shell-v21'),assets=[...document.querySelectorAll('script[src]')].map(s=>s.src).concat([...document.querySelectorAll('link[rel=stylesheet]')].map(l=>l.href));return (await Promise.all(assets.map(src=>cache.match(src)))).every(Boolean)}"""), "Every loaded module must be available offline"
    page.goto(url.replace("/ITIL-learn/","/learning/")+"?from=legacy#main")
    page.wait_for_url(url+"?from=legacy#main")
    assert page.get_by_text("1/98",exact=True).is_visible()
    assert page.get_by_role("button",name="Learn with Topic").is_visible()
    assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).learningMode")=="topic"
    assert page.evaluate("async()=> (await navigator.serviceWorker.ready).scope.endsWith('/ITIL-learn/')")
    c.set_offline(True);page.reload()
    assert page.get_by_text("1/98",exact=True).is_visible()
    assert not errors,errors
    print("Canonical ITIL-learn route, legacy redirect, old-cache retirement, prior progress and offline reload PASS")
    c.close()
    # Installability assets, offline readiness and guided lesson resume.
    c=b.new_context(viewport={"width":320,"height":700})
    page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(url)
    page.evaluate("navigator.serviceWorker.ready")
    page.wait_for_function("document.querySelector('#offline-status').textContent.includes('Offline ready')")
    manifest=page.evaluate("fetch('./manifest.webmanifest').then(r=>r.json())")
    assert manifest["id"]=="./" and manifest["start_url"]=="./" and manifest["scope"]=="./" and manifest["display"]=="standalone"
    for src,size in [("icon-192.png",192),("icon-512.png",512)]:
        assert page.evaluate("""async ({src,size})=>{const img=new Image();img.src=src;await img.decode();return img.naturalWidth===size&&img.naturalHeight===size}""",{"src":src,"size":size})
    page.evaluate("installEvent=null")
    page.get_by_role("button",name="Install app",exact=True).click()
    assert page.locator("#install-help").is_visible()
    assert page.get_by_text("iPhone / iPad:",exact=False).is_visible()
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    page.get_by_role("button",name="Close",exact=True).click()
    page.get_by_role("button",name="Learn with Topic").click()
    page.get_by_role("searchbox",name="Search concepts").fill("When work is interrupted, restore an acceptable service quickly")
    page.get_by_role("button",name="Study concept").click()
    assert page.locator(".guided-lesson").is_visible()
    assert page.locator(".lesson-journey span").count()==3
    page.get_by_text("Reveal best answer & explanation",exact=True).click()
    assert page.locator(".answer-key").is_visible()
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    page.screenshot(path="learning-qa/guided-lesson-320.png",full_page=True)
    page.reload()
    page.get_by_role("button",name="Resume lesson",exact=True).click()
    assert page.locator(".guided-lesson h2").inner_text()=="Incident management"
    page.get_by_role("button",name="Read & continue").click()
    assert page.locator(".lesson-row").count()==1
    c.set_offline(True)
    page.reload()
    # The offline badge is computed asynchronously after reload by checking the scoped cache.
    page.get_by_text("Offline · learning available",exact=True).wait_for(state="visible",timeout=15000)
    assert page.get_by_text("Offline · learning available",exact=True).is_visible()
    assert page.get_by_text("1/98",exact=True).is_visible()
    page.get_by_role("button",name="Learn with Module").click()
    assert page.locator(".module-tab").count()==7
    assert not errors,errors
    print("PWA: manifest, 192/512px icons, installation guide, cache ready, guided recall, exact resume, offline module flow PASS")
    c.close()
    # Course-first dashboard and objective queue: direct module entry, filtering and live progress.
    for width,height in [(320,700),(1366,900)]:
        c=b.new_context(viewport={"width":width,"height":height})
        page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url)
        assert page.locator(".roadmap-item").count()==7
        page.get_by_role("button",name="Open module 7: Complementary frameworks",exact=True).click()
        assert page.locator(".syllabus-card").count()==4
        assert page.locator(".module-tab.chosen").inner_text().lower().startswith("module 7")
        page.get_by_role("button",name="Remembered only · 0").click()
        assert page.locator(".syllabus-card").count()==0
        assert page.get_by_text("No objectives marked remembered yet.",exact=False).is_visible()
        page.get_by_role("button",name="Study next objective").click()
        assert page.locator(".syllabus-card").count()==4
        assert page.locator(".cue-note").count()>=1
        assert page.evaluate("document.activeElement.classList.contains('syllabus-card')")
        page.get_by_role("button",name="Remembered",exact=True).first.click()
        assert page.locator(".syllabus-card").count()==3
        assert page.evaluate("document.activeElement.classList.contains('syllabus-card')")
        page.get_by_role("button",name="Remembered only · 1").click()
        assert page.locator(".syllabus-card").count()==1
        page.get_by_role("button",name="All · 4").click()
        assert page.locator(".syllabus-card").count()==4
        assert page.locator(".rating.good").count()==1
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.screenshot(path=f"learning-qa/course-module-{width}.png",full_page=True)
        page.locator('nav button[data-view=home]').click()
        assert "1/4" in page.locator(".roadmap-item").nth(6).inner_text()
        page.reload()
        assert "1/4" in page.locator(".roadmap-item").nth(6).inner_text()
        assert "1/95" in page.locator("#nav-course-progress").text_content()
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.screenshot(path=f"learning-qa/course-dashboard-{width}.png",full_page=True)
        assert not errors,errors
        print(f"{width}: course roadmap, direct module, review queue, next objective and persistent progress PASS")
        c.close()
    # Every objective has an original bilingual teaching note and recall check.
    c=b.new_context(viewport={"width":390,"height":844})
    page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(url)
    page.evaluate("navigator.serviceWorker.ready")
    page.locator('nav button[data-view=learn]').click()
    assert page.locator(".coverage-stat strong").all_text_contents()==["95/95","95/95","52 / 43"]
    assert page.locator(".coverage-module").count()==7
    expected=[28,5,11,34,8,5,4]
    ids=[]
    for cat,total in enumerate(expected,1):
        if cat==1: page.get_by_role("button",name="View content for module 1",exact=True).click()
        else: page.locator(".module-tab").nth(cat-1).click()
        assert page.locator(".syllabus-card").count()==total
        page.get_by_role("button",name="Study next objective").click()
        guide=page.locator(".objective-guide").first
        assert guide.is_visible() and len(guide.locator(".objective-explain").inner_text())>35
        assert guide.locator(".objective-answer").get_attribute("open") is None
        guide.get_by_text("Reveal recall answer",exact=True).click()
        assert guide.locator(".objective-answer p").first.is_visible()
        # Expand all notes via app state in this isolated test only; don't record learner ratings.
        page.evaluate("""()=>{moduleOpen=new Set(window.SYLLABUS_PLAN.filter(x=>x[1]===moduleSelected).map(x=>x[0]));render()}""")
        guides=page.locator(".objective-guide")
        assert guides.count()==total
        ids.extend(guides.evaluate_all("(items)=>items.map(el=>el.dataset.noteId)"))
        assert page.locator(".objective-recall").count()==total
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if cat==4:
            page.screenshot(path="learning-qa/expanded-course-notes-390.png",full_page=True)
            page.locator("#language").click()
            assert page.evaluate("document.documentElement.lang")== "my"
            assert any("\u1000" <= ch <= "\u109f" for ch in page.locator(".objective-explain").first.inner_text())
            assert any("\u1000" <= ch <= "\u109f" for ch in page.locator(".objective-recall").first.inner_text())
            page.locator(".objective-language summary").first.click()
            assert page.locator(".objective-language p").first.is_visible()
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            page.locator("#language").click()
    assert len(ids)==95 and len(set(ids))==95
    page.locator('nav button[data-view=learn]').click()
    c.set_offline(True)
    page.reload()
    page.locator('nav button[data-view=learn]').click()
    assert page.locator(".coverage-stat strong").all_text_contents()==["95/95","95/95","52 / 43"]
    assert not errors,errors
    print("Full course coverage: 95 original explanations, 95 recall checks, all seven module flows, bilingual and offline PASS")
    c.close()
    # Legacy recent gaps migrate to an honest outstanding review queue. 
    # Only confirmed later completed practice on the exact ID clears an item.
    c=b.new_context(viewport={"width":390,"height":844})
    page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(url);page.evaluate("navigator.serviceWorker.ready")
    expected=page.evaluate("""()=>{const k='svc-learning-public-v1',s=JSON.parse(localStorage.getItem(k)||'{}'),ids=drawExam().map(i=>i.id),ans=ids.map(id=>rows.find(r=>r.id===id).correct),now=Date.now(),extra=rows.find(r=>window.QUESTION_META[r.id].cat>0&&!ids.includes(r.id)).id;ans[0]=(ans[0]+1)%4;ans[1]=null;ans[3]=(ans[3]+1)%4;s.examHistory=[{ids,answers:ans,flags:[ids[0],ids[2]],time:now-1000,elapsed:1200,score:37}];s.history=[{score:3,total:5,time:now,missed:[ids[3],extra],module:null}];delete s.reviewGaps;s.learningMode='exam';localStorage.setItem(k,JSON.stringify(s));return {ids:[...ids.slice(0,4),extra],persistedExam:s.examHistory[0]}}""")
    page.reload();page.get_by_role("button",name="Learn with Exam Focus").click()
    assert page.locator(".gap-row").count()==5
    assert page.get_by_role("heading",name="5 concepts to review",exact=True).is_visible()
    reasons=page.locator(".gap-reason").all_text_contents()
    assert any("Unanswered" in x for x in reasons) and any("Flagged" in x for x in reasons) and any("Incorrect" in x for x in reasons)
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    page.screenshot(path="learning-qa/exam-focus-review-queue-390.png",full_page=True)
    # A completed unrelated practice must not make old unresolved IDs disappear.
    page.evaluate("""()=>{const pool=rows.filter(r=>!weakestIds().includes(r.id)&&window.QUESTION_META[r.id].cat>0).slice(0,1);quiz=null;stashQuiz();go('quiz');startQuiz(1,pool)}""")
    q=page.locator("main article h2").first.inner_text()
    correct=page.evaluate("q=>{let r=window.LESSONS.find(x=>x[6]===q);return r[8][r[9]]}",q)
    next(btn for btn in page.locator(".choices button").all() if btn.inner_text()[3:]==correct).click()
    page.get_by_role("button",name="See results").click()
    page.get_by_role("button",name="Return to Exam Focus").click()
    assert page.locator(".gap-row").count()==5
    page.get_by_role("button",name="Drill weak concepts").click()
    active=page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).activeQuiz")
    assert set(i["id"] for i in active["items"])==set(expected["ids"])
    for i in range(5):
        q=page.locator("main article h2").first.inner_text()
        correct=page.evaluate("q=>{let r=window.LESSONS.find(x=>x[6]===q);return r[8][r[9]]}",q)
        next(btn for btn in page.locator(".choices button").all() if (btn.inner_text()[3:]==correct)==(i!=0)).click()
        page.get_by_role("button",name="Next question" if i<4 else "See results").click()
    page.get_by_role("button",name="Return to Exam Focus").click()
    assert page.locator(".gap-row").count()==1
    page.reload();page.get_by_role("button",name="Learn with Exam Focus").click()
    assert page.locator(".gap-row").count()==1
    page.get_by_role("button",name="Drill weak concepts").click()
    q=page.locator("main article h2").first.inner_text()
    correct=page.evaluate("q=>{let r=window.LESSONS.find(x=>x[6]===q);return r[8][r[9]]}",q)
    next(btn for btn in page.locator(".choices button").all() if btn.inner_text()[3:]==correct).click()
    page.get_by_role("button",name="See results").click()
    page.get_by_role("button",name="Return to Exam Focus").click()
    assert page.locator(".gap-row").count()==0
    assert page.get_by_role("heading",name="No open review gaps",exact=True).is_visible()
    assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).examHistory[0]")==expected["persistedExam"]
    assert page.evaluate("Object.keys(JSON.parse(localStorage.getItem('svc-learning-public-v1')).reviewGaps).length")==0
    # A larger queue retains every untested item when completing a 10-question drill.
    page.evaluate("""()=>{quiz=null;stashQuiz();const ids=rows.filter(r=>window.QUESTION_META[r.id].cat>0).slice(0,13).map(r=>r.id);for(const id of ids)recordReviewEvidence(state.reviewGaps,id,'flagged','timed',Date.now(),true);save();go('examfocus')}""")
    assert page.locator(".gap-row").count()==13
    page.get_by_role("button",name="Drill weak concepts").click()
    assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).activeQuiz.items.length")==10
    for i in range(10):
        q=page.locator("main article h2").first.inner_text()
        correct=page.evaluate("q=>{let r=window.LESSONS.find(x=>x[6]===q);return r[8][r[9]]}",q)
        next(btn for btn in page.locator(".choices button").all() if btn.inner_text()[3:]==correct).click()
        page.get_by_role("button",name="Next question" if i<9 else "See results").click()
    page.get_by_role("button",name="Return to Exam Focus").click()
    assert page.locator(".gap-row").count()==3
    # New flags reopen the corresponding item; a later unflagged correct timed answer resolves it.
    page.evaluate("""()=>{const id=weakestIds()[0],row=rows.find(r=>r.id===id);recordReviewEvidence(state.reviewGaps,id,'correct','short',Date.now());applyTimedEvidence(state.reviewGaps,{ids:[id],answers:[row.correct],flags:[id],time:Date.now()});save();render()}""")
    assert page.locator(".gap-row").count()==3
    page.evaluate("""()=>{const id=weakestIds()[0],row=rows.find(r=>r.id===id);applyTimedEvidence(state.reviewGaps,{ids:[id],answers:[row.correct],flags:[],time:Date.now()});save();render()}""")
    assert page.locator(".gap-row").count()==2
    c.set_offline(True);page.reload();page.get_by_role("button",name="Learn with Exam Focus").click()
    assert page.locator(".gap-row").count()==2
    assert not errors,errors
    print("Exam Focus gap queue: legacy five-item migration, exact targeted retry, unrelated attempt, persistence, 10-item cap, flags reopening and resolution PASS")
    c.close()
    # Editorial themes are device preferences; system follows OS, manual persists,
    # and theme changes must not affect learner state or active exam deadline.
    for width,height in [(320,700),(390,844),(1366,900)]:
        c=b.new_context(viewport={"width":width,"height":height},color_scheme="dark")
        page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url)
        page.evaluate("navigator.serviceWorker.ready")
        assert page.evaluate("document.documentElement.dataset.theme")== "dark"
        assert page.evaluate("document.documentElement.dataset.themeChoice")== "system"
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.get_by_role("button",name="Appearance",exact=True).click()
        assert page.locator("#appearance-dialog").is_visible()
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        for choice in ["light","paper","dark"]:
            page.locator('[data-theme-option="'+choice+'"]').click()
            assert page.evaluate("document.documentElement.dataset.theme")==choice
            assert page.locator('[data-theme-option="'+choice+'"]').get_attribute("aria-pressed")=="true"
            failed=page.evaluate("""()=>{const css=getComputedStyle(document.documentElement),pairs=[['--ink','--paper'],['--ink','--canvas'],['--muted','--paper'],['--muted','--canvas'],['--accent-text','--tint'],['--accent-text','--paper'],['--on-accent','--accent'],['--on-accent','--accent-hover'],['--success-ink','--success-bg'],['--error-ink','--error-bg'],['--warn-ink','--warn-bg'],['--blue-ink','--blue-bg'],['--purple-ink','--purple-bg']];function luminance(name){const h=css.getPropertyValue(name).trim().slice(1);const v=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return v[0]*.2126+v[1]*.7152+v[2]*.0722}return pairs.map(([f,b])=>{let x=luminance(f),y=luminance(b);return {f,b,ratio:(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}}).filter(x=>!Number.isFinite(x.ratio)||x.ratio<4.5)}""")
            assert not failed,(choice,failed)
        page.get_by_role("button",name="Done",exact=True).click()
        assert not page.locator("#appearance-dialog").is_visible()
        page.screenshot(path=f"learning-qa/theme-dark-{width}.png",full_page=True)
        page.get_by_role("button",name="Learn with Topic").click()
        page.get_by_role("searchbox",name="Search concepts").fill("When work is interrupted, restore an acceptable service quickly")
        page.get_by_role("button",name="Study concept").click()
        page.get_by_role("button",name="Mark as read").click()
        page.reload()
        assert page.evaluate("document.documentElement.dataset.theme")== "dark"
        assert page.get_by_text("1/98",exact=True).is_visible()
        page.get_by_role("button",name="Appearance",exact=True).click()
        page.locator('[data-theme-option="paper"]').click()
        page.get_by_role("button",name="Done",exact=True).click()
        page.screenshot(path=f"learning-qa/theme-paper-{width}.png",full_page=True)
        page.get_by_role("button",name="Learn with Module").click()
        page.get_by_role("button",name="Study next objective").click()
        assert page.locator(".objective-guide").is_visible()
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.locator("#language").click()
        assert page.evaluate("document.documentElement.lang")=="my"
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.screenshot(path=f"learning-qa/theme-paper-burmese-{width}.png",full_page=True)
        page.locator("#language").click()
        page.locator('nav button[data-view=home]').click()
        page.get_by_role("button",name="Start 40-question timed practice").click()
        deadline=page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).exam.deadline")
        page.get_by_role("button",name="Appearance",exact=True).click()
        page.locator('[data-theme-option="system"]').click()
        page.get_by_role("button",name="Done",exact=True).click()
        assert page.evaluate("document.documentElement.dataset.theme")=="dark"
        assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).exam.deadline")==deadline
        page.emulate_media(color_scheme="light")
        page.wait_for_function("document.documentElement.dataset.theme==='light'")
        assert page.locator("#exam-clock").is_visible()
        assert page.locator(".choices .correct,.choices .wrong,.feedback").count()==0
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        c.set_offline(True);page.reload()
        assert page.evaluate("document.documentElement.dataset.theme")=="light"
        assert page.get_by_role("button",name="Resume timed practice").is_visible()
        assert not errors,errors
        print(f"{width}: all appearance choices, contrast >=4.5, saved progress, Burmese, offline and active-exam theme safety PASS")
        c.close()
    # Training recap route: distinct from the seven exam categories and no mastery auto-credit.
    for width in (320, 1366):
        c=b.new_context(viewport={"width":width,"height":900})
        page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url);page.evaluate("navigator.serviceWorker.ready")
        page.locator('nav button[data-view=learn]').click()
        page.get_by_role("button",name="Open course recaps",exact=True).click()
        assert page.locator(".recap-unit").count()==10
        assert page.locator(".recap-activity").count()==2
        assert page.locator(".recap-unit[open], .recap-answer[open], .recap-activity-answer[open]").count()==0
        page.locator('.recap-unit[data-recap="6"] > summary').click()
        assert page.locator('.recap-unit[data-recap="6"] .recap-points').is_visible()
        page.locator('.recap-unit[data-recap="6"] > .recap-body > .recap-selfcheck .recap-answer summary').click()
        assert page.locator('.recap-unit[data-recap="6"] > .recap-body > .recap-selfcheck .recap-answer p').is_visible()
        assert page.locator(".lifecycle-subunit").count()==10
        page.locator('.lifecycle-subunit[data-part="6.10"] > summary').click()
        assert "restored" in page.locator('.lifecycle-subunit[data-part="6.10"] p').first.inner_text().lower()
        page.locator(".practice-reference > summary").click()
        assert page.locator(".practice-roster").nth(0).locator("li").count()==12
        assert page.locator(".practice-roster").nth(1).locator("li").count()==22
        assert page.evaluate("new Set(window.TRAINING_RECAPS.flatMap(r=>r[3])).size") == 95
        page.locator('.recap-activity-answer summary').last.click()
        assert page.locator(".recap-steps").last.locator("li").count()==7
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.screenshot(path=f"learning-qa/course-recap-{width}.png",full_page=True)
        page.locator("#language").click()
        assert page.evaluate("document.documentElement.lang")=="my"
        page.locator('.recap-unit[data-recap="9"] > summary').click()
        assert any("\u1000" <= ch <= "\u109f" for ch in page.locator('.recap-unit[data-recap="9"] .recap-points').inner_text())
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.locator('.recap-unit[data-recap="9"] .recap-links button').first.click()
        assert page.locator('[data-objective-id="2.1.1"] .objective-guide').is_visible()
        assert page.evaluate("Object.keys(JSON.parse(localStorage.getItem('svc-learning-public-v1')).syllabusRecall).length")==0
        c.set_offline(True);page.reload()
        page.locator('nav button[data-view=learn]').click()
        page.locator(".recap-entry button").click()
        assert page.locator(".recap-unit").count()==10
        assert page.locator(".recap-activity").count()==2
        page.locator("#language").click()
        page.locator('nav button[data-view=home]').click()
        page.get_by_role("button",name="Start 40-question timed practice").click()
        page.evaluate("go('recap')")
        assert page.locator("#exam-clock").is_visible() and page.locator(".recap-unit").count()==0
        assert not errors,errors
        print(f"{width}: original bilingual recaps, reveal, mapping, no mastery credit, and offline PASS")
        c.close()
    # Training-module practice is not a weighted syllabus checkpoint, and local evidence survives offline.
    c=b.new_context(viewport={"width":390,"height":844})
    page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.goto(url);page.evaluate("navigator.serviceWorker.ready")
    assert page.evaluate("window.TRAINING_RECAPS.every(x=>trainingQuestionIds(x[0]).length>0)")
    page.get_by_role("button",name="Open course recaps",exact=True).click()
    page.locator('.recap-unit[data-recap="4"] > summary').click()
    section=page.locator('.recap-unit[data-recap="4"] .training-checkpoint')
    assert section.locator(".training-stat strong").all_text_contents()==["0/2","0/2","0/2"]
    section.get_by_role("button",name="Start module practice · 2",exact=True).click()
    assert page.locator(".training-session-label").is_visible()
    assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).activeQuiz.trainingModule")==4
    assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).activeQuiz.module") is None
    # Deliberately miss the first question; use a synthetic isolated test session, never learner data.
    wrong=page.evaluate("quiz.items[0].opts.findIndex(o=>o.index!==quiz.items[0].r.correct)")
    page.locator(".choices button").nth(wrong).click()
    page.get_by_role("button",name="Next question",exact=True).click()
    c.set_offline(True);page.reload()
    page.get_by_role("button",name="Open course recaps",exact=True).click()
    page.locator('.recap-unit[data-recap="4"] > summary').click()
    page.get_by_role("button",name="Resume training checkpoint",exact=True).click()
    assert page.evaluate("quiz.pos")==1 and page.evaluate("quiz.trainingModule")==4
    correct=page.evaluate("quiz.items[1].opts.findIndex(o=>o.index===quiz.items[1].r.correct)")
    page.locator(".choices button").nth(correct).click()
    page.get_by_role("button",name="See results",exact=True).click()
    assert page.evaluate("state.history.at(-1).score")==1 and page.evaluate("state.history.at(-1).trainingModule")==4
    assert page.evaluate("Object.keys(state.syllabusRecall).length")==0
    assert page.evaluate("state.history.at(-1).module") is None
    page.get_by_role("button",name="Return to training module",exact=True).click()
    assert page.locator('.recap-unit[data-recap="4"]').get_attribute("open") is not None
    assert section.locator(".training-stat strong").all_text_contents()==["0/2","0/2","2/2"]
    assert "1/2" in section.locator(".training-latest").inner_text()
    section.get_by_role("button",name="Retry last missed",exact=True).click()
    assert page.evaluate("quiz.items.length===1 && quiz.trainingModule===4")
    correct=page.evaluate("quiz.items[0].opts.findIndex(o=>o.index===quiz.items[0].r.correct)")
    page.locator(".choices button").nth(correct).click()
    page.get_by_role("button",name="See results",exact=True).click()
    assert page.evaluate("state.history.at(-1).score===1 && state.history.at(-1).trainingModule===4")
    assert page.evaluate("Object.keys(state.syllabusRecall).length===0")
    page.get_by_role("button",name="Return to training module",exact=True).click()
    page.locator("#language").click()
    page.locator('.recap-unit[data-recap="4"] > summary').click()
    assert page.locator('.recap-unit[data-recap="4"] .training-checkpoint').is_visible()
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    assert not errors,errors
    # Cumulative coverage survives history eviction and migrates trustworthy legacy evidence only.
    assert page.evaluate("state.answeredIds.length===2")
    assert page.evaluate("""()=>{const first=state.answeredIds[0],other=state.answeredIds[1];state.history=Array.from({length:50},()=>({score:1,total:1,time:Date.now(),missed:[],attempted:[other],module:null}));save();return first!==other}""")
    page.reload()
    assert page.evaluate("state.answeredIds.length===2 && state.history.every(h=>h.attempted.length===1)")
    assert page.evaluate("""()=>{const existing=state.answeredIds,seen=new Set(existing),unseen=rows.filter(r=>!seen.has(r.id)),ordered=coverageOrder(rows);return ordered.slice(0,unseen.length).every(r=>!seen.has(r.id))&&new Set(ordered.map(r=>r.id)).size===rows.length}""")
    assert page.evaluate("""()=>{const ids=rows.slice(0,3).map(r=>r.id),s=clean({history:[{score:0,total:1,time:1,missed:[ids[0]]},{score:1,total:1,time:2,missed:[],attempted:[ids[1]]}],answeredIds:[ids[2],ids[2],'invalid']});return s.answeredIds.length===3&&ids.every(id=>s.answeredIds.includes(id))}""")
    assert page.evaluate("""()=>{const ids=drawExam().map(i=>i.id),answers=Array(40).fill(null);answers[0]=0;const s=clean({examHistory:[{ids,answers,flags:[ids[1]],time:1,elapsed:10}]});return s.answeredIds.length===1&&s.answeredIds[0]===ids[0]}""")
    assert page.evaluate("blank().answeredIds.length===0")
    print("Training checkpoint: separate tag, offline resume, retry, durable distinct coverage, unseen-first, migration, no mastery credit, Myanmar PASS")
    c.close()
    # Geometry tests catch cards with a collapsed text track even if document overflow is zero.
    for width,height in [(320,640),(390,844),(768,700),(1024,600),(1366,900)]:
        c=b.new_context(viewport={"width":width,"height":height})
        page=c.new_page()
        errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url)
        page.evaluate("navigator.serviceWorker.ready")
        for lang in ["en","my"]:
            if page.evaluate("document.documentElement.lang")!=lang: page.locator("#language").click()
            for mode in ["home","learn","quiz"]:
                # Isolated synthetic history only; never writes a learner's real record.
                if mode=="quiz": page.evaluate("state.history=[{score:0,total:1,time:1,missed:[rows[0].id],attempted:[rows[0].id],module:null}];quiz=null")
                page.locator('nav button[data-view='+mode+']').click()
                dimensions=page.evaluate("""()=>[...document.querySelectorAll('.next-card')].map(card=>{const rect=card.getBoundingClientRect(),copy=card.querySelector('.next-copy').getBoundingClientRect(),action=card.querySelector('button').getBoundingClientRect();return {width:rect.width,copy:copy.width,actionInside:action.left>=rect.left-1&&action.right<=rect.right+1,overlap:Math.min(copy.right,action.right)>Math.max(copy.left,action.left)+1&&Math.min(copy.bottom,action.bottom)>Math.max(copy.top,action.top)+1}})""")
                assert dimensions and all(d["copy"]>=100 and d["copy"]>=d["width"]*.35 and d["actionInside"] and not d["overlap"] for d in dimensions),(width,lang,mode,dimensions)
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(width,lang,mode)
                if width>=721:
                    assert page.evaluate("document.querySelector('nav').getBoundingClientRect().height <= innerHeight-90"),(width,lang)
                if mode=="learn":page.screenshot(path=f"learning-qa/layout-{width}-{lang}.png",full_page=True)
            assert not errors,errors
        print(f"{width}x{height}: EN/MM Home, Learn, Quiz card geometry and navigation PASS")
        c.close()
    # Visual presentations: every slide, both languages, five widths and no scoring.
    for width,height in [(320,640),(390,844),(768,700),(1024,600),(1366,900)]:
        c=b.new_context(viewport={"width":width,"height":height})
        page=c.new_page()
        errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url);page.evaluate("navigator.serviceWorker.ready")
        page.get_by_role("button",name="Open visual presentations",exact=True).click()
        assert page.locator("#main .visual-slide").count()==1
        assert page.locator(".visual-picker option").count()==36
        assert page.get_by_role("button",name="Previous slide",exact=True).is_disabled()
        assert page.locator('nav button[data-view=learn]').get_attribute("aria-current")=="page"
        page.get_by_role("button",name="Next slide",exact=True).click()
        assert page.locator(".visual-picker").input_value()=="1"
        page.locator(".visual-footer-nav button[data-action-icon=next]").click()
        assert page.locator(".visual-picker").input_value()=="2"
        page.locator(".visual-footer-nav button[data-action-icon=prev]").click()
        assert page.locator(".visual-picker").input_value()=="1"
        for lang in ["en","my"]:
            if page.evaluate("document.documentElement.lang")!=lang: page.locator("#language").click()
            for i in range(36):
                page.locator(".visual-picker").select_option(str(i))
                assert page.evaluate("i=>document.querySelector('.visual-slide h2').textContent===window.VISUAL_SLIDES[i].title[document.documentElement.lang==='my'?1:0]",i)
                assert page.evaluate("i=>document.querySelectorAll('.visual-node').length===window.VISUAL_SLIDES[i].nodes.length",i)
                assert page.evaluate("i=>[...document.querySelectorAll('.visual-node')].every(n=>n.querySelector('svg path')?.getAttribute('d'))&&document.querySelectorAll('.visual-node-symbol').length===window.VISUAL_SLIDES[i].nodes.length",i)
                assert page.evaluate("document.querySelector('.visual-progress').value")==i+1
                assert page.evaluate("i=>[...document.querySelectorAll('.visual-objective-links button')].map(b=>b.innerText).join(',')===window.VISUAL_SLIDES[i].objectives.join(',')",i)
                assert page.evaluate("""()=>[...document.querySelectorAll('.visual-controls button,.visual-objective-links button,.visual-footer-nav button')].every(b=>{const r=b.getBoundingClientRect();return r.height>=43.9&&r.width>=43.9&&b.getAttribute('aria-label')})"""),(width,lang,i)
                assert page.evaluate("i=>window.VISUAL_SLIDES[i].nodes.every(n=>Boolean(VISUAL_TERM_SYMBOLS[n[0]]&&VISUAL_SYMBOLS[VISUAL_TERM_SYMBOLS[n[0]]]))",i)
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(width,lang,i)
                assert page.locator(".visual-answer").get_attribute("open") is None
                assert page.locator(".visual-example").is_visible()
                assert page.evaluate("""()=>{const main=document.querySelector('main').getBoundingClientRect();return [...document.querySelectorAll('.visual-controls button,.visual-node,.visual-explanation')].every(e=>{const r=e.getBoundingClientRect();return r.left>=main.left-1&&r.right<=main.right+1&&r.width>0})}"""),(width,lang,i)
            assert page.locator(".visual-controls button").last.is_disabled()
            page.locator(".visual-answer summary").click()
            assert page.locator(".visual-answer").get_attribute("open") is not None
            page.locator(".visual-picker").select_option(str(page.evaluate("window.VISUAL_SLIDES.findIndex(s=>s.id==='lifecycle-activities')")))
            page.screenshot(path=f"learning-qa/visual-{width}-{lang}.png",full_page=True)
        # Focus and keyboard navigation are transient and never score learning.
        page.locator(".visual-picker").select_option("0")
        page.locator(".visual-focus-toggle").click()
        assert page.locator("body").evaluate("el=>el.classList.contains('presentation-focus')")
        assert page.locator(".visual-focus-toggle").get_attribute("aria-pressed")=="true"
        assert not page.locator("header").is_visible() and not page.locator('nav[aria-label="Study modes"]').is_visible()
        assert page.evaluate("getComputedStyle(document.querySelector('.visual-flow .visual-node'),'::after').content")!="none"
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.locator("main").focus();page.keyboard.press("ArrowRight")
        assert page.locator(".visual-picker").input_value()=="1"
        page.locator("main").focus();page.keyboard.press("ArrowLeft")
        assert page.locator(".visual-picker").input_value()=="0"
        page.keyboard.press("Escape")
        assert not page.locator("body").evaluate("el=>el.classList.contains('presentation-focus')")
        assert page.locator("header").is_visible()
        page.locator(".visual-picker").select_option(str(page.evaluate("window.VISUAL_SLIDES.findIndex(s=>s.id==='lifecycle-activities')")))
        page.locator(".visual-focus-toggle").click()
        page.screenshot(path=f"learning-qa/visual-focus-{width}.png",full_page=True)
        assert page.evaluate("Object.keys(state.syllabusRecall).length===0 && state.answeredIds.length===0 && state.history.length===0")
        page.locator(".visual-recall .actions button").first.click()
        assert page.locator('.recap-unit[data-recap="6"]').get_attribute("open") is not None
        assert not page.locator("body").evaluate("el=>el.classList.contains('presentation-focus')")
        page.locator('.recap-unit[data-recap="6"] .recap-body > button').click()
        assert page.evaluate("state.visualSlideId==='lifecycle-activities'")
        page.locator(".visual-browse").click()
        assert page.locator(".visual-library-card").count()==36
        assert page.locator(".visual-library-group").count()==10
        assert page.locator(".visual-coverage-strip").get_attribute("data-mapped")=="95"
        assert page.locator(".visual-coverage-strip").get_attribute("data-total")=="95"
        page.locator("#visual-module-filter").select_option("6")
        assert page.locator(".visual-library-card").count()==12 and page.locator(".visual-library-group").count()==1
        assert page.locator(".visual-library-group").get_attribute("data-visual-module")=="6"
        page.locator("#visual-module-filter").select_option("0")
        page.locator("#visual-search").fill("1.4.1")
        assert page.locator(".visual-library-card").count()==1
        assert page.locator(".visual-library-card").get_attribute("data-slide-id")=="service-roles"
        page.locator(".visual-library-card").click()
        assert page.evaluate("state.visualSlideId==='service-roles'")
        page.locator(".visual-objective-links button").filter(has_text="1.4.1",has_not_text="1.4.10").first.click()
        assert page.locator('[data-objective-id="1.4.1"] .objective-guide').is_visible()
        assert page.evaluate("Object.keys(state.syllabusRecall).length===0 && state.answeredIds.length===0 && state.history.length===0")
        page.evaluate("go('visual-index')")
        page.locator(".visual-filter-clear").click()
        assert page.locator(".visual-library-card").count()==36
        page.screenshot(path=f"learning-qa/visual-library-{width}.png",full_page=True)
        assert page.evaluate("""()=>[...document.querySelectorAll('.visual-library-grid')].filter(g=>g.children.length===1).every(g=>Math.abs(g.getBoundingClientRect().width-g.firstElementChild.getBoundingClientRect().width)<2)"""), "Single-slide module cards must use the available row width"
        assert page.locator('nav button[data-view=learn]').get_attribute("aria-current")=="page"
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),width
        page.locator("#visual-search").fill("Curation")
        assert page.locator(".visual-library-card[data-slide-id='ai-capabilities']").count()==1
        page.locator("#visual-search").fill("unmatched-term-xyz")
        assert page.locator(".visual-library-card").count()==0
        page.locator("#visual-search").fill("Curation")
        page.locator(".visual-library-card[data-slide-id='ai-capabilities']").click()
        assert page.evaluate("state.visualSlideId==='ai-capabilities'")
        assert page.evaluate("state.visualSlideId==='ai-capabilities'")
        c.set_offline(True);page.reload()
        page.locator("#language").click()
        page.get_by_role("button",name="Open visual presentations",exact=True).click()
        assert page.locator(".visual-picker option").count()==36
        assert page.evaluate("state.visualSlideId==='ai-capabilities'") and page.locator(".visual-node").count()==6
        page.evaluate("startExam()")
        page.evaluate("go('visual')")
        assert page.locator("#exam-clock").is_visible()
        page.evaluate("go('visual-index')")
        assert page.locator("#exam-clock").is_visible() and page.locator(".visual-library-card").count()==0
        assert page.locator(".visual-slide").count()==0
        page.keyboard.press("ArrowRight")
        assert page.locator("#exam-clock").is_visible() and not page.locator("body").evaluate("el=>el.classList.contains('presentation-focus')")
        assert not errors,errors
        print(f"{width}x{height}: 36 visual slides, 95 objective links, library/search, exact offline resume, EN/MM, focus, no overflow and exam guard PASS")
        c.close()
    # Real local backup/reset/import with isolated synthetic learner state.
    c=b.new_context(viewport={"width":390,"height":844},accept_downloads=True)
    page=c.new_page();page.goto(url);page.evaluate("navigator.serviceWorker.ready")
    page.get_by_role("button",name="Open visual presentations",exact=True).click()
    page.locator(".visual-picker").select_option(str(page.evaluate("window.VISUAL_SLIDES.findIndex(s=>s.id==='ai-capabilities')")))
    assert page.evaluate("clean({}).visualSlideId===null && clean({visualSlideId:'invalid'}).visualSlideId===null && clean({visualSlideId:'ai-capabilities'}).visualSlideId==='ai-capabilities'")
    page.locator('nav button[data-view=progress]').click()
    with page.expect_download() as capture:
        page.get_by_role("button",name="Export backup",exact=True).click()
    backup=capture.value.path()
    snapshot=json.loads(Path(backup).read_text())
    assert snapshot["format"]=="learning-lab-public-v1" and snapshot["progress"]["visualSlideId"]=="ai-capabilities"
    page.once("dialog",lambda d:d.accept())
    page.get_by_role("button",name="Reset progress",exact=True).click()
    assert page.evaluate("state.visualSlideId===null")
    page.once("dialog",lambda d:d.accept())
    page.locator('input[type=file]').set_input_files(backup)
    page.wait_for_function("state.visualSlideId==='ai-capabilities'")
    page.locator('nav button[data-view=home]').click()
    page.get_by_role("button",name="Open visual presentations",exact=True).click()
    assert page.evaluate("state.visualSlideId==='ai-capabilities'")
    assert page.evaluate("Object.keys(state.syllabusRecall).length===0 && state.answeredIds.length===0 && state.history.length===0")
    print("Presentation bookmark: stable ID validation, real export/import, reset and exact resume PASS")
    c.close()
    # Icon actions: exact accessible names remain testable without visible word labels.
    for width,height in [(320,640),(390,844),(768,700),(1024,600),(1366,900)]:
        c=b.new_context(viewport={"width":width,"height":height})
        page=c.new_page();page.goto(url);page.evaluate("navigator.serviceWorker.ready")
        for lang in ["en","my"]:
            if page.evaluate("document.documentElement.lang")!=lang: page.locator("#language").click()
            for mode in ["home","learn","review","quiz","progress"]:
                page.locator('nav button[data-view='+mode+']').click()
                assert page.locator("nav button.icon-action").count()==5
                assert page.locator("header button.icon-action").count()==3
                assert page.evaluate("""()=>[...document.querySelectorAll('button.icon-action')].filter(b=>b.getClientRects().length).every(b=>{
                    const r=b.getBoundingClientRect();return r.width>=43.9&&r.height>=43.9&&b.title===b.getAttribute('aria-label')&&b.title.trim().length>0&&b.querySelector('svg.icon[aria-hidden=true] path')&&(!b.textContent.trim()||b.id==='language')})"""),(width,lang,mode)
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(width,lang,mode)
            page.locator('nav button[data-view=home]').click()
            page.get_by_role("button",name="Open visual presentations" if lang=="en" else "ပုံဖြင့် သင်ခန်းစာ ဖွင့်ရန်",exact=True).click()
            assert page.locator(".visual-controls button.icon-action").count()==3
            assert page.locator(".visual-browse.icon-action").count()==1
            page.locator(".visual-picker").select_option("0")
            page.locator(".visual-controls button.icon-action[data-action-icon=next]").click()
            assert page.locator(".visual-picker").input_value()=="1"
            page.locator('nav button[data-view=quiz]').click()
            page.evaluate("startExam()")
            assert page.locator(".choices button").first.inner_text().startswith("A. ")
            assert page.locator(".question-grid button").count()==40
            assert page.locator("button[data-action-icon=flag]").count()==1
            assert page.get_by_role("button",name="Submit timed practice" if lang=="en" else "Timed practice တင်မယ်",exact=True).inner_text().strip()
            page.once("dialog",lambda d:d.accept())
            page.get_by_role("button",name="Discard attempt" if lang=="en" else "ဒီအကြိမ် ဖျက်မယ်",exact=True).click()
            page.locator('nav button[data-view=home]').click()
            page.screenshot(path=f"learning-qa/icons-{width}-{lang}.png",full_page=True)
        c.close()
        print(f"{width}x{height}: EN/MM icon-only actions, SVG, accessible names, touch targets, choices and exam safety PASS")
    # Notebook: all 95 objectives in both languages at narrow phone and desktop widths.
    for width,height in [(320,640),(390,844),(768,700),(1024,768),(1366,900)]:
        c=b.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
        page=c.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url);page.evaluate("navigator.serviceWorker.ready")
        assert page.locator("main").evaluate("el=>el.firstElementChild.classList.contains('notebook-entry')")
        assert page.locator(".notebook-cover-art").is_visible()
        page.get_by_role("button",name="Open study notebook",exact=True).click()
        assert page.evaluate("location.hash==='#notebook'")
        assert page.locator(".notebook-binding .notebook-loop").count()==8
        assert page.locator("#notebook-picker option").count()==95
        assert page.locator("#notebook-picker optgroup").count()==10
        ids=page.locator("#notebook-picker option").evaluate_all("els=>els.map(e=>e.value)")
        assert len(set(ids))==95
        assert page.locator(".notebook-spread").get_attribute("data-book-objective")==ids[0]
        assert page.evaluate("""()=>{const a=document.querySelector('.notebook-main').getBoundingClientRect(),b=document.querySelector('.notebook-notes').getBoundingClientRect();return innerWidth>1000?Math.abs(a.top-b.top)<2&&b.left>=a.right-2:b.top>=a.bottom-2&&Math.abs(a.left-b.left)<2}""")
        assert page.locator(".notebook-nav button[data-action-icon=prev]").is_disabled()
        page.locator(".notebook-nav button[data-action-icon=next]").click()
        assert page.locator(".notebook-spread").get_attribute("data-book-objective")==ids[1]
        assert page.locator(".notebook-main").evaluate("e=>getComputedStyle(e).animationName")=="none"
        for lang in ["en","my"]:
            if page.evaluate("document.documentElement.lang")!=lang:page.locator("#language").click()
            for id in (ids if width in [390,1366] else [ids[0],ids[17],ids[59],ids[-1]]):
                page.locator("#notebook-picker").select_option(id)
                assert page.locator(".notebook-spread").get_attribute("data-book-objective")==id
                assert page.locator(".notebook-explanation").inner_text().strip()
                assert page.locator(".notebook-translation p").get_attribute("lang")==("my" if lang=="en" else "en")
                assert page.locator(".notebook-question").inner_text().strip()
                assert page.locator(".notebook-recall summary").count()==1
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(width,lang,id)
                assert page.evaluate("""()=>[...document.querySelectorAll('.notebook-spread,.notebook-leaf,.notebook-picker')].every(e=>e.scrollWidth<=e.clientWidth+2)"""),(width,lang,id)
            page.locator(".notebook-recall summary").click()
            assert page.locator(".notebook-recall").get_attribute("open") is not None
            assert page.locator(".notebook-nav button[data-action-icon=next]").is_disabled()
            page.screenshot(path=f"learning-qa/notebook-{width}-{lang}.png",full_page=True)
        assert page.evaluate("state.read.length===0&&Object.keys(state.syllabusRecall).length===0&&state.answeredIds.length===0&&state.history.length===0&&state.examHistory.length===0")
        c.set_offline(True);page.reload()
        assert page.locator("#notebook-picker").input_value()==ids[-1]
        page.evaluate("startExam()");page.evaluate("go('book')")
        assert page.locator("#exam-clock").is_visible() and page.locator(".notebook-spread").count()==0
        assert not errors,errors
        c.close()
        print(f"{width}px notebook: bilingual pages, stable IDs, reduced motion, mobile layout, offline resume and exam guard PASS")
    # Actual animation names and scoped keyboard navigation with normal motion.
    for width,height in [(390,844),(1366,900)]:
        c=b.new_context(viewport={"width":width,"height":height},reduced_motion="no-preference")
        page=c.new_page();page.goto(url);page.get_by_role("button",name="Open study notebook",exact=True).click()
        page.keyboard.press("ArrowRight")
        assert page.locator(".notebook-spread").get_attribute("class").endswith("notebook-forward")
        assert page.locator(".notebook-main").evaluate("e=>getComputedStyle(e).animationName")==("notebook-mobile-turn" if width<=1000 else "notebook-forward")
        page.keyboard.press("ArrowLeft")
        assert page.locator(".notebook-spread").get_attribute("class").endswith("notebook-backward")
        assert page.locator(".notebook-main" if width<=1000 else ".notebook-notes").evaluate("e=>getComputedStyle(e).animationName")==("notebook-mobile-back" if width<=1000 else "notebook-backward")
        c.close()
    # Link opens the notebook directly; swipes change pages, not vertical gestures.
    c=b.new_context(viewport={"width":390,"height":844},has_touch=True)
    page=c.new_page();page.goto(url+"#notebook")
    assert page.locator(".notebook-spread").is_visible()
    assert "pinch-zoom" in page.locator(".notebook-spread").evaluate("e=>getComputedStyle(e).touchAction")
    first=page.locator("#notebook-picker").input_value()
    page.evaluate("""()=>{const el=document.querySelector('.notebook-spread');for(const [type,x,y] of [['pointerdown',300,200],['pointerup',120,207]]) el.dispatchEvent(new PointerEvent(type,{pointerType:'touch',isPrimary:true,pointerId:42,bubbles:true,clientX:x,clientY:y}))}""")
    second=page.locator("#notebook-picker").input_value()
    assert first!=second
    page.evaluate("""()=>{const el=document.querySelector('.notebook-spread');for(const [type,x,y] of [['pointerdown',250,200],['pointerup',220,430]]) el.dispatchEvent(new PointerEvent(type,{pointerType:'touch',isPrimary:true,pointerId:43,bubbles:true,clientX:x,clientY:y}))}""")
    assert page.locator("#notebook-picker").input_value()==second
    page.locator('nav button[data-view=learn]').click()
    assert page.evaluate("location.hash===''")
    page.evaluate("location.hash='notebook'")
    page.wait_for_selector(".notebook-spread")
    page.locator('nav button[data-view=learn]').click()
    page.evaluate("startExam()")
    page.goto(url+"#notebook");page.wait_for_selector("#exam-clock")
    assert page.locator(".notebook-spread").count()==0 and page.evaluate("location.hash!=='#notebook'")
    # A fresh document with explicit deep-link must also resume the timed attempt.
    page.goto(url+"?reader-check=1#notebook");page.wait_for_selector("#exam-clock")
    assert page.locator(".notebook-spread").count()==0 and page.evaluate("location.hash!=='#notebook'")
    c.close()
    print("Notebook deep link, visible front cover, horizontal touch vs scroll and timed guard PASS")
    # Real backup, reset and import preserve the notebook bookmark only.
    c=b.new_context(viewport={"width":390,"height":844},accept_downloads=True)
    page=c.new_page();page.goto(url)
    page.get_by_role("button",name="Open study notebook",exact=True).click()
    page.locator("#notebook-picker").select_option("4.4.11")
    assert page.evaluate("clean({}).bookObjectiveId===null && clean({bookObjectiveId:'bogus'}).bookObjectiveId===null && clean({bookObjectiveId:'4.4.11'}).bookObjectiveId==='4.4.11'")
    page.locator('nav button[data-view=progress]').click()
    with page.expect_download() as capture:
        page.get_by_role("button",name="Export backup",exact=True).click()
    backup=capture.value.path()
    assert json.loads(Path(backup).read_text())["progress"]["bookObjectiveId"]=="4.4.11"
    page.once("dialog",lambda d:d.accept());page.get_by_role("button",name="Reset progress",exact=True).click()
    assert page.evaluate("state.bookObjectiveId===null")
    page.once("dialog",lambda d:d.accept());page.locator('input[type=file]').set_input_files(backup)
    page.wait_for_function("state.bookObjectiveId==='4.4.11'")
    page.locator('nav button[data-view=home]').click();page.get_by_role("button",name="Open study notebook",exact=True).click()
    assert page.locator("#notebook-picker").input_value()=="4.4.11"
    page.get_by_role("button",name="Open related visual presentation",exact=True).click()
    assert page.locator(".visual-slide").is_visible()
    page.locator('nav button[data-view=learn]').click();page.get_by_role("button",name="Open study notebook",exact=True).click()
    page.get_by_role("button",name="Open full syllabus objective",exact=True).click()
    assert page.locator('[data-objective-id="4.4.11"] .objective-guide').is_visible()
    assert page.evaluate("Object.keys(state.syllabusRecall).length===0 && state.answeredIds.length===0 && state.history.length===0")
    c.close()
    print("Notebook backup, reset/import, visual and full lesson links PASS")
    b.close()
server.shutdown()
