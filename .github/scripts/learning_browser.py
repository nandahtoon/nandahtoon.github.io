from pathlib import Path
import os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]/"learning"
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(root.parent)))
Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/learning/"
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
        assert page.locator("h1").inner_text().startswith("Small")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert page.locator(".study-ring").count()==1
        assert page.locator(".path-card").count()==4
        page.screenshot(path=f"learning-qa/home-{width}.png",full_page=True)
        page.get_by_role("button",name="Continue learning").click()
        assert page.get_by_role("button",name="Read & continue").count()==1
        page.locator('nav button[data-view=home]').click()
        page.locator('nav button[data-view=learn]').click()
        page.locator('input[type=search]').fill('incident')
        assert page.locator('main article').count()==1
        page.get_by_role("button",name="Study concept").click()
        page.get_by_role("button",name="Mark as read").click()
        assert page.get_by_role("button",name="Read ✓").count()==1
        page.locator('nav button[data-view=home]').click()
        assert "1/20" in page.locator("main").inner_text()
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
        assert "1/20" in page.locator("main").inner_text()
        c.set_offline(True)
        page.reload()
        assert "1/20" in page.locator("main").inner_text()
        assert page.evaluate("document.documentElement.lang")=="my"
        assert page.get_by_role("button",name="ဆက်ဖြေမယ်",exact=True).count()==1
        page.get_by_role("button",name="ဆက်ဖြေမယ်",exact=True).click()
        assert page.locator(".choices button").count()==4
        assert not errors,errors
        print(f"{width}x{height}: learning, rating, quiz, persistence, bilingual overflow PASS")
        c.close()
    b.close()
server.shutdown()
