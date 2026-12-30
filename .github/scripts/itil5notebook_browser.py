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
    for width,height in [(320,640),(390,844),(768,1024),(844,390),(1024,768),(1366,900)]:
        ctx=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
        page=ctx.new_page(); errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url)
        # Existing notebook places and legacy progress must remain intact.
        page.evaluate("""()=>{localStorage.removeItem('itil5-notebook-v1');localStorage.setItem('svc-learning-public-v1',JSON.stringify({bookObjectiveId:'1.1.2',history:[123],exam:{x:1}}))}""")
        page.reload()
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.2"
        assert page.locator("#tools > button").count()==2
        assert page.locator(".binding i").count()==9
        assert "pinch-zoom" in page.locator(".spread").evaluate("el=>getComputedStyle(el).touchAction")
        assert page.evaluate("()=>{const c=window.NOTEBOOK_CONTENT;return c.notes.length===95&&c.chapters.length===10&&c.visuals.length===36&&new Set(c.chapters.flatMap(c=>c[3])).size===95&&new Set(c.visuals.flatMap(s=>s.objectives)).size===95}")
        bounds=page.locator(".spread").bounding_box()
        assert abs(bounds["width"]-width)<=1 and abs(bounds["height"]-height)<=1, bounds
        assert page.locator(".spread").evaluate("el=>getComputedStyle(el).gridTemplateColumns.split(' ').length")== (1 if width<height else 2)
        a,b=page.locator(".lesson").bounding_box(),page.locator(".recall").bounding_box()
        assert (abs(a["x"]-b["x"])<1 and b["y"]>=a["y"]+a["height"]-1) if width<height else (b["x"]>a["x"] and abs(a["y"]-b["y"])<1)
        page.screenshot(path=f"notebook-qa/reader-{width}.png")
        page.locator(".page-nav button").last.click()
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.3"
        page.locator(".answer summary").click();assert page.locator(".answer p").is_visible()
        page.locator(".diagram summary").click();assert page.locator(".visual-node").count()>0
        page.locator("#tools .language").click();assert page.locator("html").get_attribute("lang")=="my"
        page.locator('[data-theme="night"].paper-tag').click()
        assert page.locator("html").get_attribute("data-theme")=="night"
        assert page.locator('[data-theme="night"].paper-tag').get_attribute("aria-pressed")=="true"
        page.screenshot(path=f"notebook-qa/night-myanmar-{width}.png")
        page.locator("#tools button").first.click();assert page.locator("dialog").is_visible()
        assert page.locator(".chapter").count()==10
        page.screenshot(path=f"notebook-qa/tree-{width}.png")
        page.locator(".toc-search").fill("1.4.1");assert page.locator(".toc-page").count()==1
        page.locator(".toc-page").click();assert page.locator(".spread").get_attribute("data-objective")=="1.4.1"
        page.set_viewport_size({"width":height,"height":width})
        assert page.locator(".spread").get_attribute("data-objective")=="1.4.1"
        assert page.locator(".spread").evaluate("el=>getComputedStyle(el).gridTemplateColumns.split(' ').length")== (1 if height<width else 2)
        page.set_viewport_size({"width":width,"height":height})
        dimensions=page.evaluate("()=>({width:innerWidth,height:innerHeight,scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight})")
        assert dimensions["scrollWidth"]<=width and dimensions["scrollHeight"]<=height,dimensions
        assert page.evaluate("()=>[...document.querySelectorAll('button:not([disabled])')].filter(b=>b.getClientRects().length).every(b=>b.getBoundingClientRect().height>=43.9)")
        # Drawer remains the place to access the optional physical cover.
        page.locator("#tools button").first.click()
        page.locator(".drawer-action").first.click()
        assert page.locator(".physical-cover").is_visible()
        page.locator(".cover-open").click()
        assert page.locator(".spread").get_attribute("data-objective")=="1.4.1"
        page.evaluate("navigator.serviceWorker.ready")
        page.wait_for_function("navigator.serviceWorker.controller !== null")
        assert page.evaluate("async()=>{const c=await caches.open('itil5notebook-shell-v2');return (await c.keys()).length===10}")
        ctx.set_offline(True);page.reload()
        assert page.locator(".spread").get_attribute("data-objective")=="1.4.1"
        assert page.locator("html").get_attribute("data-theme")=="night"
        assert page.locator("html").get_attribute("lang")=="my"
        assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).history[0]")==123
        assert set(page.evaluate("Object.keys(JSON.parse(localStorage.getItem('itil5-notebook-v1')))"))=={"id","lang","theme"}
        assert not errors,errors
        ctx.close();print(width,height,"PASS")
    browser.close()
server.shutdown()
