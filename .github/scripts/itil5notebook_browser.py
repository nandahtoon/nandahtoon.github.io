from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
server=ThreadingHTTPServer(("127.0.0.1",0),SimpleHTTPRequestHandler)
Thread(target=server.serve_forever,daemon=True).start()
Path("notebook-qa").mkdir(exist_ok=True)
url=f"http://127.0.0.1:{server.server_port}/itil5notebook/"
with sync_playwright() as p:
    browser=p.chromium.launch()
    for width,height in [(320,640),(390,844),(768,1024),(1366,900)]:
        ctx=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
        page=ctx.new_page(); errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url)
        assert page.locator(".physical-cover").is_visible()
        page.screenshot(path=f"notebook-qa/cover-{width}.png",full_page=True)
        page.evaluate("""()=>localStorage.setItem('svc-learning-public-v1',JSON.stringify({bookObjectiveId:'1.1.2',history:[123],exam:{x:1}}))""")
        page.reload();page.locator(".cover-open").click()
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.2"
        assert page.locator(".binding i").count()==9
        assert "pinch-zoom" in page.locator(".spread").evaluate("el=>getComputedStyle(el).touchAction")
        page.screenshot(path=f"notebook-qa/reader-{width}.png",full_page=True)
        assert page.evaluate("()=>{const c=window.NOTEBOOK_CONTENT;return c.notes.length===95&&c.chapters.length===10&&c.visuals.length===36&&new Set(c.chapters.flatMap(c=>c[3])).size===95&&new Set(c.visuals.flatMap(s=>s.objectives)).size===95}")
        assert page.locator(".spread").evaluate("el=>getComputedStyle(el).gridTemplateColumns.split(' ').length")== (1 if width<=740 else 2)
        page.locator(".top-nav button").last.click()
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.3"
        page.locator(".answer summary").click();assert page.locator(".answer p").is_visible()
        page.locator(".diagram summary").click();assert page.locator(".visual-node").count()>0
        page.locator("#tools .language").click();assert page.locator("html").get_attribute("lang")=="my"
        page.screenshot(path=f"notebook-qa/myanmar-{width}.png",full_page=True)
        page.locator(".theme").select_option("night")
        page.locator("#tools button").nth(1).click();assert page.locator("dialog").is_visible()
        page.locator(".toc-search").fill("1.4.1");assert page.locator(".toc-page").count()==1
        page.locator(".toc-page").click();assert page.locator(".spread").get_attribute("data-objective")=="1.4.1"
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),width
        assert page.evaluate("()=>[...document.querySelectorAll('button:not([disabled])')].filter(b=>b.getClientRects().length).every(b=>b.getBoundingClientRect().height>=43.9)")
        page.evaluate("navigator.serviceWorker.ready")
        page.wait_for_function("navigator.serviceWorker.controller !== null")
        assert page.evaluate("async()=>{const c=await caches.open('itil5notebook-shell-v1');return (await c.keys()).length===10}")
        ctx.set_offline(True);page.reload();page.locator(".cover-open").click()
        assert page.locator(".spread").get_attribute("data-objective")=="1.4.1"
        assert page.locator("html").get_attribute("data-theme")=="night"
        assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).history[0]")==123
        assert set(page.evaluate("Object.keys(JSON.parse(localStorage.getItem('itil5-notebook-v1')))"))=={"id","lang","theme"}
        assert not errors,errors
        ctx.close();print(width,"PASS")
    browser.close()
server.shutdown()
