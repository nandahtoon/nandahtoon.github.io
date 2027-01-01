from pathlib import Path
import os
import unicodedata
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
# Simulate a previously installed cache-first release on the same origin and scope.
legacy=False
stale_index=False
stale_launcher=False
network_down=False
previous_release=False
previous45=False
previous_worker45="\"use strict\";\nconst RELEASE=45;\nconst CACHE=\"itil5notebook-shell-v\"+RELEASE;\nconst ROOT=new URL(self.registration.scope);\nconst LAUNCH=\"./?v=\"+RELEASE;\nconst ALIASES=[\"./\",\"./index.html\",LAUNCH];\nconst ASSETS=[\"./notebook.css?v=45\",\"./notebook.js?v=45\",\"./readiness.js?v=45\",\"./next-steps.js?v=45\",\"./concept-map.js?v=45\",\"./value-stream-lab.js?v=45\",\"./precision-clinic.js?v=45\",\"./applied-exercises.js?v=45\",\"./timed-forms.js?v=45\",\"./timed-practice.js?v=45\",\"./objective-questions.js?v=45\",\"./deep-lessons.js?v=45\",\"./glossary.js?v=45\",\"./source-guide.js?v=45\",\"./practice-atlas.js?v=45\",\"./content.js?v=45\",\"./diagram.js?v=45\",\"./exam-focus-category4.js?v=45\",\"./exam-focus-other.js?v=45\",\"./module-recaps.js?v=45\",\"./module-casebook.js?v=45\",\"./module-visuals.js?v=45\",\"./experience-cases.js?v=45\",\"./manifest.webmanifest?v=45\",\"./icon.svg\",\"./icon-192.png\",\"./icon-512.png\"];\nconst releaseOf=html=>Number(html.match(/<meta\\s+name=[\"']notebook-release[\"']\\s+content=[\"'](\\d+)[\"']\\s*\\/?>/i)?.[1]||0);\n// Deployment edges can temporarily serve older HTML at the unversioned path.\n// Fetch one release-qualified launcher and verify it before staging any new shell.\n// All offline aliases use that exact response, rather than independent network copies.\nasync function installShell(){\n  const response=await fetch(new Request(new URL(LAUNCH,ROOT),{cache:\"reload\"}));\n  if(!response.ok||releaseOf(await response.clone().text())!==RELEASE)throw Error(\"Notebook launcher release mismatch\");\n  const cache=await caches.open(CACHE);\n  await cache.addAll(ASSETS.map(path=>new Request(new URL(path,ROOT),{cache:\"reload\"})));\n  await Promise.all(ALIASES.map(path=>cache.put(new URL(path,ROOT),response.clone())));\n  await self.skipWaiting();\n}\nself.addEventListener(\"install\",event=>event.waitUntil(installShell()));\nself.addEventListener(\"activate\",event=>event.waitUntil(\n  caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(\"itil5notebook-shell-\")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())\n));\n// Network first permits a newer release to load, while an outdated or invalid response\n// falls back to the coherent offline shell rather than downgrading the installed notebook.\nasync function navigation(request){\n  const abort=new AbortController();\n  const timer=setTimeout(()=>abort.abort(),2800);\n  try{\n    const response=await fetch(request,{cache:\"no-store\",signal:abort.signal});\n    if(response.ok&&releaseOf(await response.clone().text())>=RELEASE)return response;\n    throw Error(\"Notebook navigation unavailable or stale\");\n  }catch{\n    return (await caches.open(CACHE)).match(new URL(\"./index.html\",ROOT)).then(response=>response||Response.error());\n  }finally{clearTimeout(timer)}\n}\nself.addEventListener(\"fetch\",event=>{\n  if(event.request.method!==\"GET\"||!event.request.url.startsWith(ROOT.href))return;\n  if(event.request.mode===\"navigate\"){event.respondWith(navigation(event.request));return}\n  event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request)).then(response=>response||fetch(event.request)));\n});\nself.addEventListener(\"message\",event=>{if(event.data?.type===\"notebook-version\")event.ports[0]?.postMessage({release:String(RELEASE)})});\n".encode('utf-8')
previous_worker="\"use strict\";\nconst RELEASE=44;\nconst CACHE=\"itil5notebook-shell-v\"+RELEASE;\nconst ROOT=new URL(self.registration.scope);\nconst LAUNCH=\"./?v=\"+RELEASE;\nconst ALIASES=[\"./\",\"./index.html\",LAUNCH];\nconst ASSETS=[\"./notebook.css?v=44\",\"./notebook.js?v=44\",\"./readiness.js?v=44\",\"./next-steps.js?v=44\",\"./concept-map.js?v=44\",\"./value-stream-lab.js?v=44\",\"./precision-clinic.js?v=44\",\"./applied-exercises.js?v=44\",\"./timed-forms.js?v=44\",\"./timed-practice.js?v=44\",\"./objective-questions.js?v=44\",\"./deep-lessons.js?v=44\",\"./glossary.js?v=44\",\"./source-guide.js?v=44\",\"./practice-atlas.js?v=44\",\"./content.js?v=44\",\"./diagram.js?v=44\",\"./exam-focus-category4.js?v=44\",\"./exam-focus-other.js?v=44\",\"./module-recaps.js?v=44\",\"./module-casebook.js?v=44\",\"./module-visuals.js?v=44\",\"./experience-cases.js?v=44\",\"./manifest.webmanifest?v=44\",\"./icon.svg\",\"./icon-192.png\",\"./icon-512.png\"];\nconst releaseOf=html=>Number(html.match(/<meta\\s+name=[\"']notebook-release[\"']\\s+content=[\"'](\\d+)[\"']\\s*\\/?>/i)?.[1]||0);\n// Deployment edges can temporarily serve older HTML at the unversioned path.\n// Fetch one release-qualified launcher and verify it before staging any new shell.\n// All offline aliases use that exact response, rather than independent network copies.\nasync function installShell(){\n  const response=await fetch(new Request(new URL(LAUNCH,ROOT),{cache:\"reload\"}));\n  if(!response.ok||releaseOf(await response.clone().text())!==RELEASE)throw Error(\"Notebook launcher release mismatch\");\n  const cache=await caches.open(CACHE);\n  await cache.addAll(ASSETS.map(path=>new Request(new URL(path,ROOT),{cache:\"reload\"})));\n  await Promise.all(ALIASES.map(path=>cache.put(new URL(path,ROOT),response.clone())));\n  await self.skipWaiting();\n}\nself.addEventListener(\"install\",event=>event.waitUntil(installShell()));\nself.addEventListener(\"activate\",event=>event.waitUntil(\n  caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(\"itil5notebook-shell-\")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())\n));\n// Network first permits a newer release to load, while an outdated or invalid response\n// falls back to the coherent offline shell rather than downgrading the installed notebook.\nasync function navigation(request){\n  const abort=new AbortController();\n  const timer=setTimeout(()=>abort.abort(),2800);\n  try{\n    const response=await fetch(request,{cache:\"no-store\",signal:abort.signal});\n    if(response.ok&&releaseOf(await response.clone().text())>=RELEASE)return response;\n    throw Error(\"Notebook navigation unavailable or stale\");\n  }catch{\n    return (await caches.open(CACHE)).match(new URL(\"./index.html\",ROOT)).then(response=>response||Response.error());\n  }finally{clearTimeout(timer)}\n}\nself.addEventListener(\"fetch\",event=>{\n  if(event.request.method!==\"GET\"||!event.request.url.startsWith(ROOT.href))return;\n  if(event.request.mode===\"navigate\"){event.respondWith(navigation(event.request));return}\n  event.respondWith(caches.open(CACHE).then(cache=>cache.match(event.request)).then(response=>response||fetch(event.request)));\n});\nself.addEventListener(\"message\",event=>{if(event.data?.type===\"notebook-version\")event.ports[0]?.postMessage({release:String(RELEASE)})});\n".encode('utf-8')
stale_index_html=b'<!doctype html><meta name="notebook-release" content="44"><main id="stale-index">STALE EDGE INDEX</main>'
legacy_html=b'<meta charset="utf-8"><link rel="stylesheet" href="notebook.css"><main id="old-shell">OLD NOTEBOOK</main><script src="notebook.js"></script>'
legacy_worker=b"""const CACHE='itil5notebook-shell-v3';self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./notebook.css','./notebook.js'])).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',e=>{if(e.request.url.startsWith(self.registration.scope))e.respondWith(caches.match(e.request,{cacheName:CACHE}).then(x=>x||fetch(e.request)))})"""
class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        # Playwright Chromium offline emulation does not reliably block worker-initiated fetches.
        # An explicit server outage makes the service-worker fallback deterministic.
        if network_down and self.path.startswith("/itil5notebook/"):
            self.send_response(503);self.send_header("Content-Length","0");self.end_headers();return
        if previous45 and self.path in ("/itil5notebook/notebook.js?v=45","/itil5notebook/manifest.webmanifest?v=45"):
            name=self.path.split("/")[-1].split("?")[0]
            body=Path("itil5notebook",name).read_bytes().replace(b"Notebook v46",b"Notebook v45").replace(b"v=46",b"v=45").replace(b"let opened=false;",b"let opened=true;")
            kind="application/javascript" if name.endswith(".js") else "application/manifest+json"
            self.send_response(200);self.send_header("Content-Type",kind);self.send_header("Content-Length",str(len(body)));self.end_headers();self.wfile.write(body);return
        if previous45 and self.path in ("/itil5notebook/","/itil5notebook/index.html","/itil5notebook/?v=45","/itil5notebook/sw.js"):
            if self.path.endswith("sw.js"):
                body,kind=previous_worker45,"application/javascript"
            else:
                body=Path("itil5notebook/index.html").read_bytes().replace(b"v=46",b"v=45").replace(b'content="46"',b'content="45"');kind="text/html"
            self.send_response(200);self.send_header("Content-Type",kind);self.send_header("Content-Length",str(len(body)));self.end_headers();self.wfile.write(body);return
        if previous_release and self.path in ("/itil5notebook/notebook.js?v=44","/itil5notebook/manifest.webmanifest?v=44"):
            name=self.path.split("/")[-1].split("?")[0];body=Path("itil5notebook",name).read_bytes().replace(b"Notebook v46",b"Notebook v44").replace(b"v=46",b"v=44")
            if name=="notebook.js":
                # Restore V44 search behavior in the previous-version fixture.
                body=body.replace(b'value.normalize("NFC").toLocaleLowerCase().normalize("NFC")',b'value.toLocaleLowerCase()')
                body=body.replace(b"let opened=false;",b"let opened=true;")
            kind="application/javascript" if name.endswith(".js") else "application/manifest+json"
            self.send_response(200);self.send_header("Content-Type",kind);self.send_header("Content-Length",str(len(body)));self.end_headers();self.wfile.write(body);return
        if previous_release and self.path in ("/itil5notebook/","/itil5notebook/index.html","/itil5notebook/?v=44","/itil5notebook/sw.js"):
            if self.path.endswith("sw.js"):
                body,kind=previous_worker,"application/javascript"
            else:
                body=Path("itil5notebook/index.html").read_bytes().replace(b"v=46",b"v=44").replace(b'content="46"',b'content="44"');kind="text/html"
            self.send_response(200);self.send_header("Content-Type",kind);self.send_header("Content-Length",str(len(body)));self.end_headers();self.wfile.write(body);return
        if (stale_index and self.path=="/itil5notebook/index.html") or (stale_launcher and self.path=="/itil5notebook/?v=46"):
            self.send_response(200);self.send_header("Content-Type","text/html");self.send_header("Content-Length",str(len(stale_index_html)));self.end_headers();self.wfile.write(stale_index_html);return
        if legacy:
            body_type={
                "/itil5notebook/":(legacy_html,"text/html"),
                "/itil5notebook/index.html":(legacy_html,"text/html"),
                "/itil5notebook/notebook.css":(b"body{background:red}","text/css"),
                "/itil5notebook/notebook.js":(b"navigator.serviceWorker.register('sw.js');","application/javascript"),
                "/itil5notebook/sw.js":(legacy_worker,"application/javascript"),
            }.get(self.path)
            if body_type:
                body,kind=body_type
                self.send_response(200);self.send_header("Content-Type",kind);self.send_header("Content-Length",str(len(body)));self.end_headers();self.wfile.write(body);return
        return super().do_GET()
server=ThreadingHTTPServer(("127.0.0.1",0),Handler)
Thread(target=server.serve_forever,daemon=True).start()
Path("notebook-qa").mkdir(exist_ok=True)
url=f"http://127.0.0.1:{server.server_port}/itil5notebook/"
def resume_reading(page):
    page.locator(".physical-cover").wait_for(state="visible",timeout=10000)
    assert page.locator(".physical-cover").is_visible(),"current release must open the notebook cover"
    assert page.locator(".spread").count()==0
    page.locator(".cover-open").click()
    assert page.locator(".spread").is_visible()

def wait_release_worker(page,release):
    # Await actual cache completion and handling by the current worker, not only registration/update.
    for _ in range(120):
        ready=page.evaluate("""async release=>{const cacheName='itil5notebook-shell-v'+release;if(!(await caches.keys()).includes(cacheName))return false;const c=await caches.open(cacheName);if((await c.keys()).length!==30)return false;const worker=navigator.serviceWorker.controller;if(!worker)return false;return await new Promise(resolve=>{const ch=new MessageChannel(),timer=setTimeout(()=>{ch.port1.close();resolve(false)},250);ch.port1.onmessage=e=>{clearTimeout(timer);ch.port1.close();resolve(e.data.release===String(release))};worker.postMessage({type:'notebook-version'},[ch.port2])})}""",release)
        if ready:return
        page.wait_for_timeout(100)
    raise AssertionError(f"Release {release} cache/controller not ready")

def ensure_toolbar(page):
    if page.locator(".deskbar").get_attribute("data-hidden")=="true":
        page.locator("#reveal-tools").click()

def check_unicode_search(page):
    # Test distinct code-point sequences against the actual bilingual indexes, not fixture strings.
    people=("လူတစ်ဦး","လူတစ်ဦး")
    priority=("ဦးစားပေးခြင်း","ဦးစားပေးခြင်း")
    atlas_priority=("ဦးစားပေး","ဦးစားပေး")
    for a,b in (people,priority,atlas_priority):
        assert a!=b and unicodedata.normalize("NFC",a)==unicodedata.normalize("NFC",b)
    ensure_toolbar(page);page.locator("#tools button").first.click()
    search=page.locator(".toc-search")
    def toc_matches(value):
        search.fill(value);return set(page.locator(".toc-page .toc-id").all_text_contents())
    assert toc_matches(priority[0])==toc_matches(priority[1])=={"4.2.2"}
    assert toc_matches(" PRIORITIZE USEFUL CONSUMER OUTCOMES ")=={"4.2.2"}
    assert toc_matches("4.4.11")=={"4.4.11"}
    search.fill("")
    page.locator(".glossary-access").click()
    search=page.locator(".glossary-search")
    def glossary_matches(value):
        search.fill(value);return set(page.locator(".glossary-card:not([hidden])").evaluate_all("els=>els.map(e=>e.dataset.glossaryId)"))
    for button in page.locator(".glossary-lang").all():
        button.click()
        a=glossary_matches(people[0]);b=glossary_matches(people[1])
        assert a==b and "organization" in a
        assert "organization" in glossary_matches(" ORGANIZATION ")
    search.fill("")
    page.locator(".glossary-atlas").click()
    atlas=page.locator(".module-practice-roster")
    search=atlas.locator(".atlas-search")
    def atlas_matches(value):
        search.fill(value);return set(atlas.locator(".atlas-entry:not([hidden]) .atlas-card").evaluate_all("els=>els.map(e=>e.dataset.practice)"))
    a=atlas_matches(atlas_priority[0]);b=atlas_matches(atlas_priority[1])
    assert a==b and "Continual improvement" in a
    assert "Incident management" in atlas_matches(" INCIDENT MANAGEMENT ")

def assert_paper_surface(surface):
    # Portrait leaves are transparent over the ruled spread. Resolve the theme token
    # independently and compare the actual page surface, not the transparent child.
    diagnostic=surface.evaluate("""el=>{const probe=document.createElement('span');probe.hidden=true;probe.style.backgroundColor='var(--paper)';document.body.append(probe);const paper=getComputedStyle(probe).backgroundColor;probe.remove();return {actual:getComputedStyle(el).backgroundColor,paper,spread:getComputedStyle(document.querySelector('.spread')).backgroundColor,leaf:getComputedStyle(document.querySelector('.leaf')).backgroundColor,scroll:el.scrollWidth,client:el.clientWidth,viewport:innerWidth,theme:document.documentElement.dataset.theme}}""")
    assert diagnostic["actual"]==diagnostic["paper"]==diagnostic["spread"],diagnostic
    assert diagnostic["scroll"]<=diagnostic["client"]+1,diagnostic

def check_reference_page(page,view):
    drawer=page.locator("#toc")
    assert drawer.is_visible() and drawer.get_attribute("data-view")==view
    width,height=page.viewport_size["width"],page.viewport_size["height"]
    bounds=drawer.bounding_box()
    assert abs(bounds["x"])<=1 and abs(bounds["y"])<=1 and abs(bounds["width"]-width)<=1 and abs(bounds["height"]-height)<=1,(view,bounds,width,height)
    assert drawer.locator(".reference-page-head .reference-page-kicker").is_visible()
    assert drawer.locator(".reference-page-head .icon-control").count()==2
    assert_paper_surface(drawer)
    if view in ("glossary","applied","clinic","next-steps","daily-study","readiness"):
        list=drawer.locator(".toc-list")
        expected=2 if width>height and width>=760 else 1
        assert list.evaluate("el=>getComputedStyle(el).display")=="grid"
        assert list.evaluate("el=>getComputedStyle(el).gridTemplateColumns.trim().split(/\\s+/).length")==expected,(view,width,height)
        assert list.evaluate("el=>el.clientHeight>0&&el.scrollWidth<=el.clientWidth+1")
        if view=="glossary":
            assert list.locator(".glossary-atlas").count()==1
            assert drawer.locator(":scope > .glossary-atlas").count()==0
    else:
        spread=drawer.locator(".mind-workspace")
        assert spread.evaluate("el=>getComputedStyle(el).display")==("grid" if width>height and width>=760 and height>=520 else "block")

def check_linked_glossary(page,objective,language):
    check_reference_page(page,"glossary")
    drawer=page.locator("#toc")
    assert drawer.is_visible() and drawer.get_attribute("data-view")=="glossary"
    assert drawer.locator(".glossary-context").get_attribute("data-objective-filter")==objective
    expected=page.evaluate("(id)=>window.NOTEBOOK_GLOSSARY.filter(r=>r.objectives.includes(id))",objective)
    visible=drawer.locator(".glossary-card:not([hidden])")
    assert set(visible.evaluate_all("els=>els.map(e=>e.dataset.glossaryId)"))=={r["id"] for r in expected}
    assert visible.count()==len(expected)>0
    lookup={r["id"]:r for r in expected}
    for i in range(visible.count()):
        card=visible.nth(i);record=lookup[card.get_attribute("data-glossary-id")]
        assert card.locator(".glossary-term").text_content()==record["term"]
        assert card.locator(".glossary-term").get_attribute("lang")=="en"
        assert card.locator(".glossary-definition").text_content()==record["definition"][0 if language=="en" else 1]
        assert card.locator(".glossary-definition").get_attribute("lang")==language
        assert card.locator(".recap-objective-link[aria-current=page]").text_content()==objective
    assert objective in drawer.locator(".glossary-status").inner_text()
    assert drawer.locator(".glossary-context-toggle").evaluate("el=>el.getBoundingClientRect().height>=43.9")
    assert drawer.locator(".glossary-list").evaluate("el=>el.clientHeight>0&&el.scrollWidth<=el.clientWidth+1")
    assert drawer.evaluate("el=>el.scrollWidth<=el.clientWidth+1")

def contents_snapshot(page):
    return page.evaluate("""()=>{const d=document.querySelector('#toc');return {query:d.querySelector('.toc-search').value,filter:d.querySelector('.exam-filter').value,branches:[...d.querySelectorAll('.chapter')].map(c=>[c.querySelector('.chapter-number').textContent,c.open]),about:d.querySelector('.toc-about').open,scroll:Math.round(d.querySelector('.toc-list').scrollTop)}}""")

def check_mind_map(page,expected_id,all_areas=False):
    check_reference_page(page,"mind-map")
    drawer=page.locator("#toc")
    assert drawer.is_visible() and drawer.get_attribute("data-view")=="mind-map"
    assert drawer.locator(".mind-map-node").count()==7
    assert drawer.locator(".mind-hub").count()==1
    assert drawer.locator(".mind-connectors:visible").count()==1
    assert drawer.locator(".mind-connectors:visible path[data-area]").count()==7
    assert drawer.locator(".mind-map-node[aria-pressed=true]").count()==1
    assert drawer.locator(".mind-workspace").evaluate("el=>el.clientHeight>0&&el.scrollWidth<=el.clientWidth+1")
    assert drawer.locator(".mind-map-node").evaluate_all("els=>els.every(e=>e.getBoundingClientRect().height>=43.9)&&els.every((a,i)=>els.slice(i+1).every(b=>{const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();return x.right<=y.left||y.right<=x.left||x.bottom<=y.top||y.bottom<=x.top}))")
    plan=page.evaluate("window.NOTEBOOK_CONTENT.plan")
    selected=next(row[1] for row in plan if row[0]==expected_id)
    assert drawer.locator(".mind-map-node[aria-pressed=true]").get_attribute("data-area")==str(selected)
    assert drawer.locator(".mind-objective[aria-current=page]").get_attribute("data-objective")==expected_id
    expected={row[0] for row in plan if row[1]==selected}
    assert set(drawer.locator(".mind-objective").evaluate_all("els=>els.map(e=>e.dataset.objective)"))==expected
    if all_areas:
        covered=set()
        for area in range(1,8):
            drawer.locator(f'.mind-map-node[data-area="{area}"]').click()
            ids=set(drawer.locator(".mind-objective").evaluate_all("els=>els.map(e=>e.dataset.objective)"))
            assert ids=={row[0] for row in plan if row[1]==area}
            assert not covered.intersection(ids)
            covered.update(ids)
            assert drawer.locator(".mind-map-node[aria-pressed=true]").get_attribute("data-area")==str(area)
        assert covered=={row[0] for row in plan} and len(covered)==95
    assert page.locator(".spread").get_attribute("data-objective")==expected_id

with sync_playwright() as p:
    engine=os.environ.get("NOTEBOOK_BROWSER","chromium")
    browser=getattr(p,engine).launch()
    landing_ctx=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce")
    landing=landing_ctx.new_page()
    for launch in (url,url+"?v=46",url+"?v=45"):
        landing.goto(launch)
        assert landing.locator(".physical-cover").is_visible() and landing.locator(".spread").count()==0
        assert landing.locator('meta[name="notebook-release"]').get_attribute("content")=="46"
        assert landing.locator(".cover-open").is_visible() and landing.locator(".cover-toc").is_visible()
        assert landing.locator(".physical-cover").evaluate("el=>el.scrollWidth<=el.clientWidth+1")
    landing.evaluate("""()=>localStorage.setItem('itil5-notebook-v1',JSON.stringify({id:'1.3.6',lang:'mm',theme:'night'}))""")
    for launch in (url,url+"?v=46",url+"?v=45",url+"index.html"):
        landing.goto(launch)
        assert landing.locator(".physical-cover").get_attribute("data-resume-objective")=="1.3.6"
        assert landing.locator(".cover-position strong").inner_text().startswith("1.3.6")
        assert landing.locator("html").get_attribute("lang")=="my" and landing.locator("html").get_attribute("data-theme")=="night"
        snapshot=landing.evaluate("()=>Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)]))")
        landing.locator(".cover-toc").click()
        assert landing.locator(".toc-page[aria-current=page] .toc-id").inner_text()=="1.3.6"
        landing.locator(".toc-head .icon-control").last.click()
        assert landing.locator(".physical-cover").is_visible()
        assert landing.evaluate("s=>Object.keys(s).every(k=>localStorage.getItem(k)===s[k])",snapshot)
        landing.screenshot(path="notebook-qa/home-mobile-returning.png")
        landing.locator(".cover-open").click()
        assert landing.locator(".spread").get_attribute("data-objective")=="1.3.6"
        assert landing.evaluate("s=>Object.keys(s).every(k=>localStorage.getItem(k)===s[k])",snapshot)
    landing.goto(url);landing.locator(".cover-start").click()
    assert landing.locator(".spread").get_attribute("data-objective")=="1.1.1"
    assert landing.locator("html").get_attribute("lang")=="my" and landing.locator("html").get_attribute("data-theme")=="night"
    landing_ctx.close()
    print(engine,"fresh/returning plain/current/old shared links, explicit resume and start-first PASS",flush=True)

    # Rolling deployment edge fixture: versioned launch and assets are current, but unversioned index is stale.
    # A successful installation must never store an older document as the current offline shell.
    if engine=="chromium":
        stale_index=True
        edge_ctx=browser.new_context(viewport={"width":390,"height":844})
        edge_page=edge_ctx.new_page();edge_page.goto(url+"?v=46");resume_reading(edge_page)
        edge_page.evaluate("navigator.serviceWorker.ready")
        edge_page.wait_for_function("navigator.serviceWorker.controller !== null")
        assert edge_page.locator('meta[name="notebook-release"]').get_attribute("content")=="46"
        # Verify the canonical offline fallback after the worker claims the live page.
        cached_releases=edge_page.evaluate("""async()=>{const cache=await caches.open('itil5notebook-shell-v46');return Promise.all(['./','index.html','?v=46'].map(async alias=>{const r=await cache.match(new URL(alias,location.href));if(!r)return null;const text=await r.text();return (text.match(/name="notebook-release" content="(\d+)"/)||[])[1]||null}))}""")
        print(engine,"rolling edge cache releases",cached_releases,flush=True)
        assert cached_releases==["46","46","46"]
        edge_page.evaluate("""()=>localStorage.setItem('itil5-notebook-v1',JSON.stringify({id:'4.4.11',lang:'mm',theme:'night'}))""")
        # A stale HTTP 200 from the unversioned edge must not downgrade a current worker.
        edge_page.goto(url+"index.html");resume_reading(edge_page)
        assert edge_page.locator('meta[name="notebook-release"]').get_attribute("content")=="46"
        assert edge_page.locator(".spread").get_attribute("data-objective")=="4.4.11"
        network_down=True;edge_ctx.set_offline(True)
        for launch in (url+"?v=46",url,url+"index.html"):
            edge_page.goto(launch);resume_reading(edge_page)
            assert edge_page.locator('meta[name="notebook-release"]').get_attribute("content")=="46"
            assert edge_page.locator(".spread").get_attribute("data-objective")=="4.4.11"
            assert edge_page.locator("html").get_attribute("lang")=="my" and edge_page.locator("html").get_attribute("data-theme")=="night"
        edge_ctx.close();stale_index=False;network_down=False
        print(engine,"rolling edge fresh versioned shell / stale online rejection / all offline launch aliases / reading place, language and theme PASS",flush=True)
        # Install the actual previous V44 worker before rolling V46 onto the same origin.
        previous_release=True
        migrate_ctx=browser.new_context(viewport={"width":390,"height":844})
        mp=migrate_ctx.new_page();mp.goto(url+"?v=44")
        mp.evaluate("navigator.serviceWorker.ready")
        mp.wait_for_function("navigator.serviceWorker.controller !== null")
        assert mp.locator('meta[name="notebook-release"]').get_attribute("content")=="44"
        prev_result={"schema":"itil5-readiness-summary-v1","attempts":[{"id":"synthetic-migration","source":"Synthetic fixture","label":"Migration check","date":"2026-01-01","total":40,"correct":39,"incorrect":1,"skipped":0,"unanswered":0,"minutes":40,"threshold":None,"exposure":"unverified","gaps":[{"id":"4.4.11","reason":"wrong"}]}]}
        assert prev_result['attempts'][0]['correct']+prev_result['attempts'][0]['incorrect']==prev_result['attempts'][0]['total']
        mp.evaluate("""fixture=>{localStorage.setItem('itil5-notebook-v1',JSON.stringify({id:'4.4.11',lang:'en',theme:'night'}));localStorage.setItem('itil5-notebook-external-readiness-v1',JSON.stringify(fixture))}""",prev_result)
        mp.reload()
        ensure_toolbar(mp);mp.locator("#tools button").first.click();mp.locator(".readiness-access").click()
        target=mp.locator(".readiness-targeted")
        assert target.locator(".targeted-body").get_attribute("data-objective")=="4.4.11"
        target.locator(".case-choice").first.click();target.locator(".case-check").click()
        assert "1/1 checked" in target.locator(".targeted-status").inner_text()
        progress=mp.evaluate("localStorage.getItem('itil5-notebook-targeted-drill-v1')")
        imported=mp.evaluate("localStorage.getItem('itil5-notebook-external-readiness-v1')")
        assert progress and imported
        previous_release=False;stale_index=True;stale_launcher=True
        # If even the version-qualified launcher is stale, installation must fail and retain V44.
        rejected=mp.evaluate("""async()=>{const reg=await navigator.serviceWorker.ready;const failed=new Promise(resolve=>{reg.addEventListener('updatefound',()=>{const w=reg.installing;if(!w)return resolve(false);const state=()=>{if(w.state==='redundant')resolve(true);else if(w.state==='activated')resolve(false)};w.addEventListener('statechange',state);state()},{once:true})});await reg.update();return Promise.race([failed,new Promise(resolve=>setTimeout(()=>resolve(false),8000))])}""")
        assert rejected, "Mismatched versioned launcher must reject installation"
        assert mp.evaluate("""async()=>{const ks=await caches.keys();return ks.includes('itil5notebook-shell-v44')&&!ks.includes('itil5notebook-shell-v46')}""")
        network_down=True;migrate_ctx.set_offline(True);mp.goto(url+"?v=44")
        assert mp.locator('meta[name="notebook-release"]').get_attribute("content")=="44"
        assert mp.locator(".spread").get_attribute("data-objective")=="4.4.11"
        network_down=False;migrate_ctx.set_offline(False);stale_launcher=False
        mp.goto(url+"?v=46");resume_reading(mp)
        mp.evaluate("navigator.serviceWorker.ready.then(r=>r.update())")
        mp.wait_for_function("""()=>new Promise(resolve=>{const worker=navigator.serviceWorker.controller;if(!worker){resolve(false);return}const channel=new MessageChannel();const timer=setTimeout(()=>{channel.port1.close();resolve(false)},250);channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();resolve(e.data.release==='46')};worker.postMessage({type:'notebook-version'},[channel.port2])})""")
        assert mp.locator('meta[name="notebook-release"]').get_attribute("content")=="46"
        assert mp.locator(".spread").get_attribute("data-objective")=="4.4.11"
        assert mp.locator("html").get_attribute("data-theme")=="night"
        assert mp.evaluate("localStorage.getItem('itil5-notebook-targeted-drill-v1')")==progress
        assert mp.evaluate("localStorage.getItem('itil5-notebook-external-readiness-v1')")==imported
        wait_release_worker(mp,46)
        network_down=True;migrate_ctx.set_offline(True);mp.goto(url+"?v=46");resume_reading(mp)
        ensure_toolbar(mp);mp.locator("#tools button").first.click();mp.locator(".readiness-access").click()
        assert "1/1 checked" in mp.locator(".targeted-status").inner_text()
        migrate_ctx.close();stale_index=False;network_down=False
        print(engine,"actual V44 worker migration / V46 offline targeted review and imported evidence persistence PASS",flush=True)
        # Install actual V45 service worker bytes with old auto-reader behavior, then request the same shared URL.
        previous45=True
        prior_ctx=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce")
        prior=prior_ctx.new_page();prior.goto(url+"?v=45")
        wait_release_worker(prior,45)
        prior.evaluate("""()=>localStorage.setItem('itil5-notebook-v1',JSON.stringify({id:'1.3.6',lang:'mm',theme:'night'}))""")
        prior.reload()
        assert prior.locator('meta[name="notebook-release"]').get_attribute("content")=="45"
        assert prior.locator(".spread").get_attribute("data-objective")=="1.3.6"
        saved_position=prior.evaluate("localStorage.getItem('itil5-notebook-v1')")
        previous45=False
        prior.goto(url+"?v=45")
        assert prior.locator('meta[name="notebook-release"]').get_attribute("content")=="46"
        assert prior.locator(".physical-cover").get_attribute("data-resume-objective")=="1.3.6"
        assert prior.evaluate("localStorage.getItem('itil5-notebook-v1')")==saved_position
        prior.evaluate("navigator.serviceWorker.ready.then(r=>r.update())")
        wait_release_worker(prior,46)
        network_down=True;prior_ctx.set_offline(True);prior.goto(url+"?v=45")
        assert prior.locator('meta[name="notebook-release"]').get_attribute("content")=="46"
        assert prior.locator(".physical-cover").get_attribute("data-resume-objective")=="1.3.6"
        resume_reading(prior)
        assert prior.locator(".spread").get_attribute("data-objective")=="1.3.6"
        assert prior.evaluate("localStorage.getItem('itil5-notebook-v1')")==saved_position
        prior_ctx.close();network_down=False
        print(engine,"actual V45 worker / old shared link online + offline upgrade + explicit resume PASS",flush=True)
    # Unicode canonical equivalence on actual EN/MM UI, including the same cached app after a server outage.
    unicode_ctx=browser.new_context(viewport={"width":390,"height":844})
    up=unicode_ctx.new_page();up.goto(url+"?v=46");resume_reading(up)
    assert up.locator("html").get_attribute("lang")=="en"
    check_unicode_search(up)
    up.reload();resume_reading(up);ensure_toolbar(up);up.locator("#tools .language").click()
    assert up.locator("html").get_attribute("lang")=="my"
    check_unicode_search(up)
    if engine=="chromium":
        up.evaluate("navigator.serviceWorker.ready");up.wait_for_function("navigator.serviceWorker.controller !== null")
        network_down=True;unicode_ctx.set_offline(True);up.goto(url+"?v=46");resume_reading(up)
        assert up.locator('meta[name="notebook-release"]').get_attribute("content")=="46"
        assert up.locator("html").get_attribute("lang")=="my"
        check_unicode_search(up)
        network_down=False
    unicode_ctx.close()
    print(engine,"NFC Myanmar Contents/Glossary/Atlas EN/MM and English/ID search PASS",flush=True)
    # Single canonical-content audit per browser, separate from viewport interaction checks.
    content_ctx=browser.new_context()
    content_page=content_ctx.new_page()
    content_page.goto(url+"?v=46");resume_reading(content_page)
    # Teaching alignment regressions for standalone objective practice and precise current terms.
    teaching=content_page.evaluate("""()=>{
        const notes=new Map(window.NOTEBOOK_CONTENT.notes.map(r=>[r[0],r]));
        const q=new Map(window.NOTEBOOK_CASEBOOK.flatMap(m=>m.questions).map(r=>[r[0],r]));
        const best=id=>q.get(id)[3][q.get(id)[2]][0];
        const stem=id=>q.get(id)[1][0];
        return {
          eventNotLikelihood:notes.get('1.3.2')[2].includes('possible event')&&notes.get('1.3.2')[2].includes('likelihood')&&best('1.3.2').includes('possible outage'),
          acquireResource:notes.get('3.1.1')[2].includes('Acquire (လိုအပ်တဲ့ အရင်းအမြစ် ရယူ)'),
          vendorOwnsEvolution:stem('1.4.9').includes('digital product vendor')&&best('1.4.9').includes('continually improve'),
          distinctDisaster:stem('4.4.8').includes('disaster')&&best('4.4.8').includes('critical functions')&&window.NOTEBOOK_OBJECTIVE_QUESTIONS.find(r=>r[0]==='4.4.10')[3][1][0]==='Known error',
          noMissingCaseContext:stem('1.3.4').includes('prepare lessons on time')&&stem('4.2.2').includes('secure, productive access')&&stem('4.2.8').includes('duplicate approvals')&&stem('4.4.11').includes('interrupted login')&&stem('4.6.2').includes('not yet been agreed'),
          governanceLabels:notes.get('4.3.2')[6].includes('Engage stakeholders')&&notes.get('4.3.2')[5].includes('need not always follow a fixed order')
        };
    }""")
    assert all(teaching.values()),teaching
    cross_layer=content_page.evaluate("""()=>{
      const visuals=window.NOTEBOOK_CONTENT.visuals,g=window.NOTEBOOK_GLOSSARY,plan=new Set(window.NOTEBOOK_CONTENT.plan.map(r=>r[0])),
        v=id=>visuals.find(r=>r.id===id),term=id=>g.find(r=>r.id===id),forms=window.NOTEBOOK_TIMED_FORMS,
        hash=s=>{let h=2166136261;for(const ch of s)h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h};
      return {
        disasterDuration:v('incident-problem-error').explain[1].includes('အနည်းဆုံးကာလအထိ သို့မဟုတ် ထိုထက်ကြာစွာ')&&v('incident-problem-error').nodes[0][2].includes('အနည်းဆုံးကာလအထိ'),
        governanceNonlinear:v('governance').note[0].includes('not mandatory')&&v('governance').note[1].includes('မဖြစ်မနေ'),
        aiClarification:v('ai-capabilities').example[0].includes('plain language')&&v('ai-capabilities').example[1].includes('နားလည်လွယ်'),
        medianMetric:v('success-factor-metric').answer[1].includes('Median Restoration Time'),
        transitionRetirement:term('transition').definition[0].includes('retire')&&term('transition').definition[1].includes('ရပ်ဆိုင်း'),
        csfCapability:term('critical-success-factor-csf-metric').distinction[0].includes('capability'),
        continuityDuringDisaster:window.NOTEBOOK_PRACTICE_ATLAS.find(r=>r.name==='Service continuity management').purpose[0].includes('during a disaster')&&window.NOTEBOOK_PRACTICE_ATLAS.find(r=>r.name==='Service continuity management').purpose[1].includes('Disaster ဖြစ်ပွားနေစဉ်'),
        timedVersioned:hash(JSON.stringify(forms.A))===3290565183&&hash(JSON.stringify(forms.B))===359912380&&hash(JSON.stringify(forms.C))===4151303328&&hash(JSON.stringify(forms.D))===417561641&&hash(JSON.stringify(forms.A.map(r=>window.NOTEBOOK_TIMED_LEGACY_V40[r.id]||r)))===2424839374&&hash(JSON.stringify(forms.C.map(r=>window.NOTEBOOK_TIMED_LEGACY_V40[r.id]||r)))===139736626,
        timedCorrectedWording:forms.A.find(r=>r.id==="A-25").rationales[0][0].includes("production deployment")&&forms.A.find(r=>r.id==="A-30").stem.includes("monitor and maintain")&&forms.A.find(r=>r.id==="A-34").options[1].includes("actual flow and delays")&&forms.C.find(r=>r.id==="C-02").stem.includes("continual improvement")&&forms.C.find(r=>r.id==="C-03").options[1].includes("retirement")&&forms.C.find(r=>r.id==="C-35").rationales[1][0].includes("ongoing decisions"),
        supportLinks:[...window.NOTEBOOK_PRECISION_CLINIC,...window.NOTEBOOK_APPLIED_EXERCISES].every(r=>r.objectives.every(id=>plan.has(id)))&&window.NOTEBOOK_EXPERIENCE_CASES.every(r=>r.links.every(id=>plan.has(id))),
        practices:window.NOTEBOOK_PRACTICE_ATLAS.length===34&&window.NOTEBOOK_PRACTICE_ATLAS.filter(r=>r.group==='general').length===12&&window.NOTEBOOK_PRACTICE_ATLAS.filter(r=>r.group==='product').length===22
      }
    }""")
    assert all(cross_layer.values()),cross_layer
    scoped=content_page.evaluate("""()=>{const n=new Map(window.NOTEBOOK_CONTENT.notes.map(r=>[r[0],r])),q=new Map(window.NOTEBOOK_OBJECTIVE_QUESTIONS.map(r=>[r[0],r])),v=window.NOTEBOOK_CONTENT.visuals.find(r=>r.id==='ai-lifecycle'),s=window.NOTEBOOK_APPLIED_EXERCISES;return {vendor:n.get('1.4.1')[1].includes('responsible for creating'),mapping:q.get('5.3.1')[1][0].includes('primary purpose')&&n.get('5.3.1')[1].includes('waste visible'),acquire:q.get('6.1.3')[3][0][0].includes('human validation'),complex:q.get('5.1.3')[1][0].includes('description'),ai:v.nodes[2][1].includes('Cognition'),chaotic:s.find(x=>x.id==='S08').scenario[0].includes('rapidly escalating')}}""")
    assert all(scoped.values()),scoped
    print(engine,"V42 scoped content alignment PASS",flush=True)
    print(engine,"cross-layer diagram glossary anchors / timed current and prior fingerprints / support reference links PASS",flush=True)
    print(engine,"teaching consistency / distinct mapped case checks / standalone context / precise current terms PASS",flush=True)
    consistency=content_page.evaluate("""()=>{
 const c=window.NOTEBOOK_CONTENT,plan=new Map(c.plan.map(r=>[r[0],r[2]]));
 const setMatches=ids=>new Set(ids).size===plan.size&&ids.every(id=>plan.has(id));
 const uniqueMatches=ids=>ids.length===plan.size&&setMatches(ids);
 const sequence=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((id,i)=>id===b[i]);
 const focus=[...window.NOTEBOOK_EXAM_CATEGORY4,...window.NOTEBOOK_EXAM_OTHER];
 const recaps=window.NOTEBOOK_MODULE_RECAPS.recaps,overviews=window.NOTEBOOK_MODULE_VISUALS;
 const glossary=window.NOTEBOOK_GLOSSARY,core=glossary.filter(r=>r.scope==="core");
 const casebook=window.NOTEBOOK_CASEBOOK,caseQuestions=casebook.flatMap(m=>m.questions);
 const extraQuestions=window.NOTEBOOK_OBJECTIVE_QUESTIONS;
 return {
  plan:c.plan.length===95&&plan.size===95,
  chapters:c.chapters.length===10&&new Set(c.chapters.map(r=>r[0])).size===10&&uniqueMatches(c.chapters.flatMap(r=>r[3])),
  notes:uniqueMatches(c.notes.map(r=>r[0])),
  deep:uniqueMatches(window.NOTEBOOK_DEEP_LESSONS.map(r=>r[0])),
  focus:uniqueMatches(focus.map(r=>r[0]))&&focus.every(r=>r[1]===plan.get(r[0])),
  recaps:recaps.length===c.chapters.length&&new Set(recaps.map(r=>r[0])).size===c.chapters.length&&c.chapters.every(chapter=>sequence(recaps.find(r=>r[0]===chapter[0])?.[3],chapter[3])),
  overviews:overviews.length===c.chapters.length&&new Set(overviews.map(r=>r.module)).size===c.chapters.length&&c.chapters.every(chapter=>sequence(overviews.find(r=>r.module===chapter[0])?.objectives,chapter[3])),
  objectiveVisuals:c.visuals.length===36&&setMatches(c.visuals.flatMap(r=>r.objectives)),
  glossary:glossary.length===108&&core.length===102&&setMatches(core.flatMap(r=>r.objectives))&&glossary.every(r=>r.objectives.every(id=>plan.has(id))),
  learningChecks:caseQuestions.length===40&&extraQuestions.length===55&&uniqueMatches([...caseQuestions,...extraQuestions].map(q=>q[0]))&&casebook.every(m=>m.questions.every(q=>c.chapters.find(ch=>ch[0]===m.module)?.[3].includes(q[0])))
 };
}""")
    assert consistency and all(consistency.values()),consistency
    print("canonical content consistency PASS: "+", ".join(consistency),flush=True)
    # Provenance remains in repo/data, but is not part of public reader terms.
    assert content_page.evaluate("window.NOTEBOOK_APPLIED_SOURCE.url").startswith("https://www.udemy.com/course/")
    assert "Arno Esterhuizen" in Path("itil5notebook/README.md").read_text(encoding="utf-8")
    ensure_toolbar(content_page)
    content_page.locator("#tools button").first.click()
    content_page.locator(".next-steps-access").click()
    assert content_page.locator(".next-steps-head h2").inner_text()=="Next steps and beyond ITSM"
    assert "26/40 (65%)" in content_page.locator('.next-steps-card[data-section="exam-strategy"]').inner_text()
    content_page.locator(".next-steps-head .icon-control").first.click()
    content_page.locator(".source-access").click()
    assert content_page.locator(".toc-about > summary").inner_text()=="About"
    assert content_page.locator(".toc-about .terms-item").count()==2
    assert content_page.locator(".toc-about a[href*='udemy']").count()==0
    content_ctx.close()
    # Independent synthetic import fixture: never commit personal results or paid assessment content.
    import json
    ready_ctx=browser.new_context(viewport={"width":390,"height":844})
    ready_page=ready_ctx.new_page();ready_page.goto(url+"?v=46");resume_reading(ready_page)
    ensure_toolbar(ready_page);ready_page.locator("#tools button").first.click();ready_page.locator(".readiness-access").click()
    check_reference_page(ready_page,"readiness")
    assert ready_page.locator("#book .readiness-guide").count()==0
    guide=ready_page.locator(".readiness-guide")
    assert guide.count()==1
    guide.locator(":scope > summary").press("Enter")
    assert guide.get_attribute("open") is not None
    count_note=guide.locator("p").first.text_content()
    assert "95/95" in count_note and "95 objective checks in total (40 module casebook questions + 55 supplemental checks)" in count_note and "four separate 40-question" in count_note
    assert guide.locator("a[href*='ITIL-learn']").count()==0
    assert guide.locator(".readiness-guide-timed").inner_text()=="Open Notebook timed practice"
    gap_ids=["1.3.1","1.4.1","1.4.2","1.4.3","1.4.5","1.4.7","3.1.1","3.2.3","3.2.6","3.2.8","4.4.1","5.1.1","5.1.2","5.1.3","6.1.2","6.1.3","7.1.2"]
    def check_gap_block(guide,lang):
        gap=guide.locator(".gap-practice")
        assert gap.count()==1
        gap.locator(":scope > summary").click()
        items=gap.locator(".gap-practice-item")
        assert items.count()==17 and items.evaluate_all("els=>els.map(e=>e.dataset.gapObjective)")==gap_ids
        baseline=ready_page.evaluate("JSON.stringify(localStorage)")
        for i in range(17):
            item=items.nth(i)
            item.locator(":scope > summary").click()
            card=item.locator(".case-question")
            assert card.locator(".case-choice").count()==4
            assert not card.locator(".case-check").is_enabled() and not card.locator(".case-feedback").is_visible()
            card.locator(f'.case-choice[data-choice="{i%4}"]').click()
            card.locator(".case-check").click()
            feedback=card.locator(".case-feedback")
            assert feedback.is_visible()
            assert feedback.locator("strong").first.inner_text()==("Correct" if lang=="en" else "မှန်ပါတယ်")
            item.locator(":scope > summary").click()
        assert ready_page.evaluate("JSON.stringify(localStorage)")==baseline
        gap.locator(":scope > summary").click()
    check_gap_block(guide,"en")
    trainer=guide.locator(".format-trainer")
    assert trainer.count()==1
    trainer.locator(":scope > summary").click()
    cards=trainer.locator(".case-question")
    assert cards.count()==14 and set(cards.evaluate_all("els=>els.map(e=>e.dataset.formatStyle)"))=={"standard","missing-word","list","negative"}
    baseline=ready_page.evaluate("JSON.stringify(localStorage)")
    for i in range(14):
        card=cards.nth(i)
        card.locator(f'.case-choice[data-choice="{i%4}"]').click()
        card.locator(".case-check").click()
        assert card.locator(".case-feedback strong").first.inner_text()=="Correct"
    assert ready_page.evaluate("JSON.stringify(localStorage)")==baseline
    trainer.locator(":scope > summary").click()

    assert guide.locator(".readiness-steps li").count()==3 and guide.locator("[data-recall-objective]").count()==52
    assert set(guide.locator("[data-recall-objective]").evaluate_all("els=>els.map(e=>e.dataset.recallObjective)"))==set(ready_page.evaluate("window.NOTEBOOK_CONTENT.plan.filter(r=>r[2]===1).map(r=>r[0])"))
    assert guide.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
    guide.locator(".readiness-guide-timed").click()
    assert ready_page.locator("#timed-practice").is_visible()
    assert ready_page.locator(".timed-form").count()==4 and ready_page.locator("#timed-practice .gap-practice").count()==0
    ready_page.locator(".timed-close").click()
    ensure_toolbar(ready_page);ready_page.locator("#tools button").first.click();ready_page.locator(".readiness-access").click()
    assert "No completed timed attempts yet" in ready_page.locator(".readiness-native").inner_text()
    assert ready_page.locator(".readiness-area").count()==0
    assert "No eligible mapped gaps yet" in ready_page.locator(".readiness-targeted").inner_text()
    fixture={"schema":"itil5-readiness-summary-v1","attempts":[{"id":"synthetic-a","source":"Synthetic test fixture","label":"Practice Example","date":"2026-01-01","total":40,"correct":34,"incorrect":5,"skipped":1,"unanswered":0,"minutes":41,"threshold":80,"exposure":"previously-opened","gaps":[{"id":"4.2.9","reason":"wrong","note":["Original test note","မြန်မာစမ်းသပ် မှတ်စု"]},{"id":"3.1.1","reason":"skipped"}]},{"id":"synthetic-blank","source":"Synthetic test fixture","label":"Blank example","date":"2026-01-02","total":40,"correct":0,"incorrect":0,"skipped":0,"unanswered":40,"minutes":0,"durationSeconds":4,"threshold":None,"exposure":"unverified","gaps":[]}]}
    def import_fixture(data):
        ready_page.locator(".readiness-import").set_input_files({"name":"fixture.json","mimeType":"application/json","buffer":json.dumps(data).encode("utf8")})
    invalid=json.loads(json.dumps(fixture));invalid["attempts"][0]["correct"]=40
    import_fixture(invalid)
    ready_page.locator(".readiness-import-status").filter(has_text="Not imported").wait_for()
    assert ready_page.evaluate("localStorage.getItem('itil5-notebook-external-readiness-v1')") is None
    import_fixture(fixture)
    ready_page.locator(".readiness-import-status").filter(has_text="Imported 2").wait_for()
    assert ready_page.locator(".readiness-external-attempt").count()==2
    assert ready_page.locator(".readiness-external-attempt").first.get_attribute("data-attempt")=="synthetic-a"
    assert ready_page.locator(".readiness-gap").count()==2
    drill=ready_page.locator(".readiness-targeted")
    assert "0/2 checked" in drill.locator(".targeted-status").inner_text()
    assert drill.locator(".targeted-body").get_attribute("data-objective")=="4.2.9"
    assert drill.locator(".case-choice").count()==4 and not drill.locator(".case-feedback").is_visible()
    assert not drill.locator(".case-check").is_enabled()
    drill.locator(".case-choice").first.click();drill.locator(".case-check").click()
    assert drill.locator(".case-feedback").is_visible() and "1/2 checked" in drill.locator(".targeted-status").inner_text()
    drill.locator(".targeted-nav button").last.click()
    assert drill.locator(".targeted-body").get_attribute("data-objective")=="3.1.1"
    assert not drill.locator(".case-feedback").is_visible()
    blank=ready_page.locator('[data-attempt="synthetic-blank"]')
    blank.locator("summary").click()
    assert "40 unanswered" in blank.inner_text() and "not interpret unanswered" in blank.inner_text()
    assert ready_page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')") is None
    imported=ready_page.evaluate("localStorage.getItem('itil5-notebook-external-readiness-v1')")
    import_fixture(fixture)
    ready_page.locator(".readiness-import-status").filter(has_text="Imported 2").wait_for()
    assert ready_page.locator(".readiness-external-attempt").count()==2 and ready_page.evaluate("localStorage.getItem('itil5-notebook-external-readiness-v1')")==imported
    ready_page.reload();resume_reading(ready_page)
    ensure_toolbar(ready_page);ready_page.locator("#tools .language").click()
    ensure_toolbar(ready_page);ready_page.locator("#tools button").first.click();ready_page.locator(".readiness-access").click()
    assert ready_page.locator(".readiness-head h2").inner_text()=="စာမေးပွဲ အဆင်သင့်ဖြစ်မှု"
    guide=ready_page.locator(".readiness-guide")
    guide.locator(":scope > summary").click()
    count_note=guide.locator("p").first.text_content()
    assert "၉၅/၉၅" in count_note and "Module Casebook မေးခွန်း ၄၀" in count_note and "Objective Check ၅၅" in count_note and "စုစုပေါင်း ၉၅" in count_note and "မေးခွန်း ၄၀ စီပါသော" in count_note
    assert guide.locator(".readiness-steps li").count()==3 and guide.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
    assert guide.locator(".readiness-guide-timed").inner_text()=="Notebook အချိန်သတ်မှတ် လေ့ကျင့်မှု ဖွင့်ရန်" and guide.locator("a[href*='ITIL-learn']").count()==0
    check_gap_block(guide,"my")
    trainer=guide.locator(".format-trainer");trainer.locator(":scope > summary").click()
    assert trainer.locator(".case-question").count()==14
    baseline=ready_page.evaluate("JSON.stringify(localStorage)")
    for i in range(14):
        card=trainer.locator(".case-question").nth(i)
        card.locator(f'.case-choice[data-choice="{i%4}"]').click();card.locator(".case-check").click()
        assert card.locator(".case-feedback strong").first.inner_text()=="မှန်ပါတယ်"
    assert ready_page.evaluate("JSON.stringify(localStorage)")==baseline
    trainer.locator(":scope > summary").click()
    print(engine,"14 bilingual original format trainer checks / zero storage changes PASS",flush=True)

    print(engine,"17 extra timed-gap objective drills / all keyed answers in EN and MM / zero storage changes PASS",flush=True)
    guide.locator(":scope > summary").click()
    print(engine,"readiness study guide belongs only in dedicated reference / 95 checks + 120 timed / bilingual keyboard/mobile PASS",flush=True)
    assert "မြန်မာစမ်းသပ် မှတ်စု" in ready_page.locator(".readiness-gap[data-objective='4.2.9']").inner_text()
    assert "1/2" in ready_page.locator(".targeted-status").inner_text()
    ready_page.locator(".readiness-gap[data-objective='4.2.9'] .readiness-link").click()
    assert ready_page.locator(".spread").get_attribute("data-objective")=="4.2.9"
    ensure_toolbar(ready_page);ready_page.locator("#tools button").first.click();ready_page.locator(".readiness-access").click()
    ready_page.locator('[data-attempt="synthetic-a"] .readiness-remove').click()
    assert ready_page.locator(".readiness-external-attempt").count()==1
    assert ready_page.evaluate("JSON.parse(localStorage.getItem('itil5-notebook-external-readiness-v1')).attempts[0].id")=="synthetic-blank"
    assert ready_page.locator(".targeted-body").count()==0
    partial={"schema":"itil5-readiness-summary-v1","attempts":[{"id":"synthetic-partial","source":"Synthetic","label":"Partial example","date":"2026-01-03","total":40,"correct":1,"incorrect":1,"skipped":0,"unanswered":38,"minutes":2,"threshold":None,"exposure":"unverified","gaps":[{"id":"4.2.3","reason":"wrong"}]}]}
    import_fixture(partial)
    ready_page.locator(".readiness-external-attempt[data-attempt=synthetic-partial]").wait_for()
    assert ready_page.locator(".targeted-body").count()==0
    ready_ctx.close()
    print(engine,"external readiness / empty history / reject invalid / duplicate-safe import / blank distinction / bilingual / resume / linked note / remove PASS",flush=True)
    # Dated recall stays independent of timed scores and preserves legacy ratings.
    recall_ctx=browser.new_context(viewport={"width":390,"height":844})
    recall_page=recall_ctx.new_page()
    recall_page.goto(url+"?v=46");resume_reading(recall_page)
    recall_page.evaluate("""()=>{localStorage.setItem('itil5-notebook-v1',JSON.stringify({id:'1.1.3',lang:'en',theme:'parchment'}));localStorage.setItem('itil5-notebook-exam-focus-v1',JSON.stringify({'1.1.3':'confident','1.1.4':'review','1.1.5':'confident'}));localStorage.setItem('itil5-notebook-recall-v1',JSON.stringify({'1.1.5':{days:99,ratedAt:1,dueAt:9999999999999},'unknown':{days:1,ratedAt:1,dueAt:86400001}}));}""")
    recall_page.reload();resume_reading(recall_page)
    timed_before=recall_page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')")
    ensure_toolbar(recall_page);recall_page.locator("#tools button").first.click()
    recall_page.locator(".exam-filter").select_option("due")
    assert recall_page.locator(".toc-page").count()==3 # legacy+malformed dates are due, never silently confident forever
    recall_page.locator(".toc-page").filter(has_text="1.1.3").click()
    recall_page.locator(".exam-focus summary").first.click()
    recall_page.locator(".exam-rationale summary").click()
    assert recall_page.locator(".exam-recall-status").get_attribute("data-due")=="true"
    recall_page.locator("[data-rating=confident]").click()
    assert recall_page.locator(".exam-recall-status").get_attribute("data-due")=="false"
    first=recall_page.evaluate("JSON.parse(localStorage.getItem('itil5-notebook-recall-v1'))['1.1.3']")
    assert first["days"]==1 and first["dueAt"]-first["ratedAt"]==86400000
    recall_page.locator("[data-rating=confident]").click()
    assert first==recall_page.evaluate("JSON.parse(localStorage.getItem('itil5-notebook-recall-v1'))['1.1.3']")
    recall_page.reload();resume_reading(recall_page)
    ensure_toolbar(recall_page);recall_page.locator("#tools button").first.click()
    recall_page.locator(".exam-filter").select_option("due")
    assert recall_page.locator(".toc-page").count()==2
    recall_page.locator(".exam-filter").select_option("all")
    recall_page.locator(".toc-search").fill("1.1.3");recall_page.locator(".toc-page").click()
    recall_page.locator(".exam-focus summary").first.click();recall_page.locator(".exam-rationale summary").click()
    assert recall_page.locator(".exam-recall-status").get_attribute("data-due")=="false"
    # Move time to the scheduled boundary, then progress the interval only after it is due.
    for days in (3,7,14,14):
        prior=recall_page.evaluate("JSON.parse(localStorage.getItem('itil5-notebook-recall-v1'))['1.1.3']")
        recall_page.evaluate("due=>{Date.now=()=>due}",prior["dueAt"])
        recall_page.locator("[data-rating=confident]").click()
        current=recall_page.evaluate("JSON.parse(localStorage.getItem('itil5-notebook-recall-v1'))['1.1.3']")
        assert current=={"days":days,"ratedAt":prior["dueAt"],"dueAt":prior["dueAt"]+days*86400000}
    recall_page.locator("[data-rating=review]").click()
    assert recall_page.locator(".exam-recall-status").get_attribute("data-due")=="true"
    assert not recall_page.evaluate("Object.hasOwn(JSON.parse(localStorage.getItem('itil5-notebook-recall-v1')),'1.1.3')")
    assert recall_page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')")==timed_before
    ensure_toolbar(recall_page);recall_page.locator("#tools .language").click()
    recall_page.locator(".exam-focus summary").first.click();recall_page.locator(".exam-rationale summary").click()
    assert "ပြန်မှတ်" in recall_page.locator(".exam-recall-status").inner_text()
    ensure_toolbar(recall_page);recall_page.locator("#tools button").first.click()
    recall_page.locator(".exam-filter").select_option("due")
    assert recall_page.locator(".toc-page").count()==3 and "ပြန်မှတ်ရန် (3)" in recall_page.locator(".exam-filter option[value=due]").inner_text()
    recall_ctx.close()
    # A clean browser has no detected exam gaps; it receives sequential, unrated objectives only.
    daily_ctx=browser.new_context(viewport={"width":390,"height":844})
    daily_page=daily_ctx.new_page();daily_page.goto(url+"?v=46");resume_reading(daily_page)
    ensure_toolbar(daily_page);daily_page.locator("#tools button").first.click()
    before_daily=daily_page.evaluate("JSON.stringify(localStorage)")
    daily_page.locator(".daily-access").click();check_reference_page(daily_page,"daily-study")
    assert daily_page.locator(".daily-item").count()==5
    assert daily_page.locator(".daily-item").evaluate_all("els=>els.every(e=>e.dataset.reason==='unrated')")
    assert daily_page.locator(".daily-card").get_attribute("data-objective")=="1.1.1"
    assert daily_page.locator(".daily-answer").get_attribute("open") is None
    assert not daily_page.locator(".daily-rate").first.is_visible()
    assert before_daily==daily_page.evaluate("JSON.stringify(localStorage)")
    daily_page.locator(".daily-note-disclosure > summary").click()
    assert daily_page.locator(".daily-note-disclosure p").is_visible()
    daily_page.locator(".daily-note-disclosure > summary").click()
    daily_page.locator(".daily-answer > summary").click()
    daily_page.locator(".daily-rate[data-rating=confident]").click()
    assert daily_page.locator(".daily-progress").inner_text().startswith("1 / 5")
    assert daily_page.evaluate("JSON.parse(localStorage.getItem('itil5-notebook-exam-focus-v1'))['1.1.1']")=="confident"
    assert daily_page.evaluate("JSON.parse(localStorage.getItem('itil5-notebook-recall-v1'))['1.1.1'].days")==1
    saved_daily=daily_page.evaluate("localStorage.getItem('itil5-notebook-daily-study-v1')")
    assert daily_page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')") is None
    daily_page.reload();resume_reading(daily_page)
    ensure_toolbar(daily_page);daily_page.locator("#tools .language").click()
    ensure_toolbar(daily_page);daily_page.locator("#tools button").first.click();daily_page.locator(".daily-access").click()
    assert daily_page.locator(".daily-head h2").inner_text()=="နေ့စဉ် လေ့လာမှု လမ်းညွှန်"
    assert daily_page.locator(".daily-progress").inner_text().startswith("1 / 5")
    assert daily_page.evaluate("localStorage.getItem('itil5-notebook-daily-study-v1')")==saved_daily
    daily_page.locator(".daily-answer > summary").click();daily_page.locator(".daily-rate[data-rating=review]").click()
    assert daily_page.locator(".daily-progress").inner_text().startswith("2 / 5")
    for _ in range(3):
        daily_page.locator(".daily-answer > summary").click();daily_page.locator(".daily-rate[data-rating=review]").click()
    assert daily_page.locator(".daily-progress").inner_text().startswith("5 / 5")
    assert daily_page.locator(".daily-rate").count()==0
    assert daily_page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')") is None
    assert daily_page.locator(".daily-item[aria-current=step]").count()==0
    daily_page.locator(".daily-head .icon-control").first.click()
    assert "ပြန်မှတ်ရန် (4)" in daily_page.locator(".exam-filter option[value=due]").inner_text()
    daily_page.locator(".exam-filter").select_option("due")
    assert daily_page.locator(".toc-page").count()==4
    daily_ctx.close()
    print(engine,"guided daily study / unrated only / answer reveal / ratings / resume / bilingual / completion / no score PASS",flush=True)
    print(engine,"spaced recall legacy migration / due filter / repeat / 1-3-7-14 / review reset / bilingual / score isolation PASS",flush=True)
    # Regression after live keyboard audit: the hidden handle must transfer focus despite CSS motion.
    # Test both reading languages and representative portrait/landscape widths without reduced motion.
    for vw,vh in ((320,640),(390,844),(844,390)):
        kctx=browser.new_context(viewport={"width":vw,"height":vh},reduced_motion="no-preference")
        kp=kctx.new_page();kp.goto(url+"?v=46")
        kp.locator(".cover-open").focus();kp.keyboard.press("Enter")
        assert kp.locator(".spread").is_visible()
        kp.wait_for_function("document.querySelector('.deskbar').dataset.hidden==='true'",timeout=10000)
        kp.locator("#reveal-tools").focus()
        assert kp.locator("#reveal-tools").evaluate("e=>e===document.activeElement")
        kp.keyboard.press("Enter")
        kp.wait_for_function("document.activeElement===document.querySelector('#tools button')",timeout=2000)
        assert kp.locator(".deskbar").get_attribute("data-hidden")=="false"
        assert kp.locator("#tools button").first.evaluate("e=>e.matches(':focus-visible')")
        # Opening/closing Contents remains reachable by keyboard.
        kp.keyboard.press("Enter")
        assert kp.locator("#toc").is_visible()
        kp.keyboard.press("Escape")
        kp.wait_for_function("!document.querySelector('#toc').open")
        kp.locator("#tools .language").focus();kp.keyboard.press("Enter")
        assert kp.locator("html").get_attribute("lang")=="my"
        assert kp.locator("#tools .language").evaluate("e=>e===document.activeElement")
        kp.keyboard.press("Enter")
        assert kp.locator("html").get_attribute("lang")=="en"
        assert kp.locator("#tools .language").evaluate("e=>e===document.activeElement")
        # Focused toolbar must stay available across the idle delay.
        kp.wait_for_timeout(4450)
        assert kp.locator(".deskbar").get_attribute("data-hidden")=="false"
        assert kp.locator("#tools .language").evaluate("e=>e===document.activeElement")
        kctx.close()
    print(engine,"keyboard reveal / normal motion / language focus retention / idle focus / 320,390,844 widths PASS",flush=True)
    # Diagnostic: text-only enlargement (not physical iPhone pinch zoom) of dense reading and clinic flows.
    # Log measured overflow rather than assume an OS/browser text setting equals viewport scaling.
    for vw,vh in ((390,844),(768,1024),(844,390)):
        zctx=browser.new_context(viewport={"width":vw,"height":vh},reduced_motion="reduce")
        zp=zctx.new_page();zp.goto(url+"?v=46");resume_reading(zp)
        for lang in ("en","my"):
            if zp.locator("html").get_attribute("lang")!=lang:
                ensure_toolbar(zp);zp.locator("#tools .language").click()
            zp.evaluate("document.documentElement.style.fontSize='200%'")
            ensure_toolbar(zp);zp.locator("#tools button").first.click()
            zp.locator(".toc-search").fill("4.4.11");zp.locator(".toc-page").click()
            zp.locator(".exam-focus > summary").click()
            metrics=zp.evaluate("""()=>({root:[document.documentElement.scrollWidth,innerWidth],spread:[document.querySelector('.spread').scrollWidth,document.querySelector('.spread').clientWidth],leaves:[...document.querySelectorAll('.leaf')].map(e=>[e.scrollWidth,e.clientWidth]),font:getComputedStyle(document.querySelector('.explanation')).fontSize})""")
            print(engine,"text-only 200%",vw,vh,lang,metrics,flush=True)
        zctx.close()
    def check_wording_drills(page, full):
        drill=page.locator(".clinic-wording")
        rows=page.evaluate("wordingDrills")
        plan=page.evaluate("Object.fromEntries(window.NOTEBOOK_CONTENT.plan.map(r=>[r[0],r[1]]))")
        assert len(rows)==18 and len({r[5] for r in rows})==18 and {plan[r[5]] for r in rows}==set(range(1,8))
        assert [r[3] for r in rows].count(0)==9 and [r[3] for r in rows].count(1)==9
        assert all(len(r)==6 and len(r[2])==2 and all(r[1][i] and r[1][i] in r[0][i] and r[1][i]!=r[0][i] and r[4][i] for i in range(2)) for r in rows)
        li=1 if page.locator("html").get_attribute("lang")=="my" else 0
        assert drill.is_visible() and drill.locator("mark").count()==0
        drill.locator(":scope > summary").click()
        assert drill.locator(".clinic-wording-card").count()==18
        area=drill.locator(".wording-area-filter")
        for n in range(1,8):
            area.select_option(str(n))
            assert drill.locator(".clinic-wording-card:not([hidden])").count()==sum(plan[r[5]]==n for r in rows)
        area.select_option("all")
        before=page.evaluate("()=>JSON.stringify(localStorage)")
        for i,row in enumerate(rows if full else rows[:1]):
            card=drill.locator(".clinic-wording-card").nth(i)
            assert card.get_attribute("data-wording-objective")==row[5]
            assert card.locator(".clinic-wording-question").inner_text()==row[0][li]
            assert card.locator(".clinic-wording-result").inner_text()=="" and card.locator("mark").count()==0
            assert card.locator(".clinic-wording-choice").all_text_contents()==[o[li] for o in row[2]]
            for choice in ([1-row[3],row[3]] if full else [row[3]]):
                card.locator(".clinic-wording-choice").nth(choice).click()
                assert card.locator(".clinic-wording-key").inner_text()==row[1][li]
                assert row[4][li] in card.locator(".clinic-wording-result").inner_text()
                assert card.locator(".clinic-wording-choice:disabled").count()==2
                assert card.locator(".clinic-wording-choice").nth(choice).get_attribute("data-result")==("correct" if choice==row[3] else "incorrect")
                card.locator(".clinic-wording-reset").click()
                assert card.locator("mark").count()==0 and card.locator(".clinic-wording-result").inner_text()==""
                assert card.locator(".clinic-wording-choice:enabled").count()==2
            assert card.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
        assert before==page.evaluate("()=>JSON.stringify(localStorage)")
        drill.locator(":scope > summary").click()
    wording_ctx=browser.new_context(viewport={"width":390,"height":844})
    wording_page=wording_ctx.new_page();wording_page.goto(url+"?v=46");resume_reading(wording_page)
    ensure_toolbar(wording_page);wording_page.locator("#tools button").first.click();wording_page.locator(".clinic-access").click()
    check_wording_drills(wording_page,True)
    wording_page.locator(".clinic-head .icon-control").last.click()
    ensure_toolbar(wording_page);wording_page.locator("#tools .language").click()
    ensure_toolbar(wording_page);wording_page.locator("#tools button").first.click();wording_page.locator(".clinic-access").click()
    check_wording_drills(wording_page,True)
    wording_ctx.close()
    print(engine,"18 wording mini-drills / seven areas / EN-MM exact highlights / wrong and correct / retry / filter / mobile / storage isolation PASS",flush=True)
    for width,height in [(320,640),(390,844),(768,1024),(844,390),(1024,768),(1366,900)]:
        ctx=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce")
        page=ctx.new_page(); errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(url+"?v=46");resume_reading(page)
        assert page.locator('meta[name="notebook-release"]').get_attribute("content")=="46"
        if engine=="chromium":
            page.evaluate("navigator.serviceWorker.ready")
            page.wait_for_function("navigator.serviceWorker.controller !== null")
        # Existing notebook places and legacy progress must remain intact.
        page.evaluate("""()=>{localStorage.removeItem('itil5-notebook-v1');localStorage.setItem('svc-learning-public-v1',JSON.stringify({bookObjectiveId:'1.1.2',history:[123],exam:{x:1}}))}""")
        page.reload();resume_reading(page)
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.2"
        assert page.locator("#tools > button").count()==2
        assert page.locator(".binding").count()==0
        assert page.locator(".leaf h1").evaluate("el=>parseFloat(getComputedStyle(el).fontSize)")>=20
        assert page.locator(".explanation").evaluate("el=>parseFloat(getComputedStyle(el).fontSize)")>=16
        assert "pinch-zoom" in page.locator(".spread").evaluate("el=>getComputedStyle(el).touchAction")
        assert page.locator(".reader-dock").count()==0
        assert page.locator(".page-nav").evaluate("el=>getComputedStyle(el).position")=="static"
        assert page.evaluate("()=>{const c=window.NOTEBOOK_CONTENT;return c.notes.length===95&&c.chapters.length===10&&c.visuals.length===36&&new Set(c.chapters.flatMap(c=>c[3])).size===95&&new Set(c.visuals.flatMap(s=>s.objectives)).size===95}")
        assert page.evaluate("""()=>{const id='4.4.5',n=window.NOTEBOOK_CONTENT.notes.find(r=>r[0]===id),v=window.NOTEBOOK_CONTENT.visuals.find(r=>r.id==='continuous-delivery'),d=window.NOTEBOOK_DEEP_LESSONS.find(r=>r[0]===id),g=window.NOTEBOOK_GLOSSARY.find(r=>r.id==='continuous-delivery'),rec=window.NOTEBOOK_MODULE_RECAPS.lifecycle.find(r=>r[0]==='6.7'),cue=window.NOTEBOOK_EXAM_CATEGORY4.find(r=>r[0]===id),q=window.NOTEBOOK_CASEBOOK.flatMap(c=>c.questions).find(q=>q[0]===id);return n[1]===v.explain[0]&&n[2]===v.explain[1]&&n[1].includes('deployment decision is made case by case')&&n[1].includes('without additional individual authorization')&&d[1].includes('release makes an identifiable version available')&&g.definition[0].includes('deployment decisions made case by case')&&rec[6].includes('case-by-case deployment decision')&&cue[2].includes('ready for production deploy')&&q[3][2][2].includes('case-by-case decision to deploy')&&n[2].includes('အခြေအနေတစ်ခုချင်းအလိုက်')&&d[2].includes('သီးခြားဆုံးဖြတ်ချက်')&&g.definition[1].includes('အခြေအနေတစ်ခုချင်းအလိုက်')}""")
        bounds=page.locator(".spread").bounding_box()
        assert abs(bounds["width"]-width)<=1 and abs(bounds["height"]-height)<=1, bounds
        assert page.locator(".spread").evaluate("el=>getComputedStyle(el).display")== ("block" if width<height else "grid")
        a,b=page.locator(".lesson").bounding_box(),page.locator(".recall").bounding_box()
        assert (abs(a["x"]-b["x"])<1 and b["y"]>=a["y"]+a["height"]-1) if width<height else (b["x"]>a["x"] and abs(a["y"]-b["y"])<1)
        page.screenshot(path=f"notebook-qa/reader-{width}.png")
        # Reader-linked glossary uses canonical exact-ID membership and current explanation language.
        before_glossary=page.evaluate("()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))")
        assert page.locator(".glossary-reader").evaluate("el=>el.getBoundingClientRect().height>=43.9&&el.getBoundingClientRect().width>=43.9&&!!el.querySelector('svg')")
        page.locator(".glossary-reader").click()
        check_linked_glossary(page,"1.1.2","en")
        assert page.locator(".glossary-card:not([hidden])[open]").count()==1
        page.screenshot(path=f"notebook-qa/linked-glossary-{width}.png")
        page.locator(".glossary-search").fill("zzzz_no_match")
        page.locator(".glossary-filter").select_option("core")
        assert page.locator(".glossary-card:not([hidden])").count()==0
        page.locator(".glossary-context-toggle").click()
        assert page.locator(".glossary-context").get_attribute("data-objective-filter")=="all"
        assert page.locator(".glossary-card:not([hidden])").count()==108
        assert page.locator(".glossary-filter").input_value()=="all" and page.locator(".glossary-search").input_value()==""
        page.locator(".glossary-context-toggle").click()
        check_linked_glossary(page,"1.1.2","en")
        page.locator(".glossary-head .icon-control").first.click()
        assert not page.locator("#toc").is_visible() and page.locator(".glossary-reader").evaluate("el=>el===document.activeElement")
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.2"
        assert page.evaluate("()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))")==before_glossary
        page.locator(".glossary-reader").click()
        product=page.locator('.glossary-card[data-glossary-id="product"]')
        if product.get_attribute("open") is None:product.locator(":scope > summary").click()
        product.locator(".recap-objective-link",has_text="1.1.3").click()
        assert not page.locator("#toc").is_visible() and page.locator(".spread").get_attribute("data-objective")=="1.1.3"
        page.locator(".page-nav button").first.click()
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.2"
        # Concept navigation uses the actual syllabus IDs, not parallel page numbering.
        before_map=page.evaluate("localStorage.getItem('itil5-notebook-v1')")
        page.locator(".mind-map-reader").click()
        check_mind_map(page,"1.1.2")
        page.screenshot(path=f"notebook-qa/mind-map-{width}.png")
        page.locator(".mind-map-back").click()
        assert not page.locator("#toc").is_visible() and page.locator(".mind-map-reader").evaluate("el=>el===document.activeElement")
        page.locator(".mind-map-reader").click()
        if width==320: check_mind_map(page,"1.1.2",True)
        area4=page.locator('.mind-map-node[data-area="4"]')
        area4.click()
        if width<760 or height<520 or width<height:
            assert page.locator(".mind-detail-title").evaluate("el=>el===document.activeElement")
            page.locator(".mind-return").click()
            assert area4.evaluate("el=>el===document.activeElement")
        # Keyboard activation retains the branch focus rather than scrolling the detail away.
        area4.focus();page.keyboard.press("Enter")
        assert area4.evaluate("el=>el===document.activeElement")
        assert area4.get_attribute("aria-pressed")=="true"
        assert page.evaluate("localStorage.getItem('itil5-notebook-v1')")==before_map
        page.locator('.mind-objective[data-objective="4.1.1"]').click()
        assert not page.locator("#toc").is_visible()
        assert page.locator(".spread").get_attribute("data-objective")=="4.1.1"
        page.locator(".mind-map-reader").click()
        check_mind_map(page,"4.1.1")
        page.locator('.mind-map-node[data-area="1"]').click()
        page.locator('.mind-objective[data-objective="1.1.2"]').click()
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.2"
        ensure_toolbar(page)
        page.locator("#tools button").first.click()
        group=page.locator(".toc-reference-index")
        assert group.is_visible() and group.locator(".reference-index-link").count()==8
        assert group.evaluate("el=>el.parentElement.classList.contains('toc-list')&&el===el.parentElement.lastElementChild")
        assert page.locator(".toc-list").evaluate("el=>el.clientHeight")>=100,(width,height,page.locator(".toc-list").evaluate("el=>el.clientHeight"))
        jump=page.locator(".reference-index-jump")
        assert jump.evaluate("el=>el.getBoundingClientRect().height>=43.9&&el.getAttribute('aria-controls')==='reference-index'")
        jump.click()
        assert group.locator(".reference-index-heading").evaluate("el=>{const a=el.getBoundingClientRect(),b=el.closest('.toc-list').getBoundingClientRect();return el===document.activeElement&&a.top>=b.top-1&&a.bottom<=b.bottom+1}")
        assert group.locator(".reference-index-link").evaluate_all("els=>els.every(e=>e.getBoundingClientRect().height>=43.9&&!!e.querySelector('svg')&&e.getAttribute('aria-haspopup')==='dialog'&&e.textContent.trim())")
        assert page.locator(".mind-map-access").count()==1 and page.locator(".next-steps-access").count()==1
        jump=page.locator(".reference-index-jump")
        assert jump.evaluate("el=>el.getBoundingClientRect().height>=43.9&&el.getAttribute('aria-controls')==='reference-index'")
        jump.click()
        assert group.locator(".reference-index-heading").evaluate("el=>{const a=el.getBoundingClientRect(),b=el.closest('.toc-list').getBoundingClientRect();return el===document.activeElement&&a.top>=b.top-1&&a.bottom<=b.bottom+1}")
        assert group.locator(".reference-index-link").evaluate_all("els=>els.every(e=>e.getBoundingClientRect().height>=43.9&&!!e.querySelector('svg')&&e.getAttribute('aria-haspopup')==='dialog'&&e.textContent.trim())")
        assert page.locator(".mind-map-access").count()==1
        if width in (390,844,1366):page.screenshot(path=f"notebook-qa/reference-index-{width}.png")
        page.locator(".timed-access").click()
        timed=page.locator("#timed-practice")
        assert timed.is_visible() and timed.locator(".timed-form").count()==4
        timed_bounds=timed.bounding_box()
        assert abs(timed_bounds["x"])<=1 and abs(timed_bounds["y"])<=1 and abs(timed_bounds["width"]-width)<=1 and abs(timed_bounds["height"]-height)<=1,timed_bounds
        assert_paper_surface(timed)
        assert not page.locator("#toc").is_visible()
        if width in (390,1366):page.screenshot(path=f"notebook-qa/reference-timed-{width}.png")
        timed.locator('[data-form="A"] .timed-form-start').click()
        assert timed.locator(".timed-choice").count()==4
        assert timed.locator(".timed-question").count()==1
        assert timed.locator(".timed-rationale,.timed-score").count()==0
        assert timed.evaluate("el=>el.scrollWidth<=el.clientWidth+1&&el.getBoundingClientRect().height<=innerHeight+1")
        assert timed.locator(".timed-scroll").evaluate("el=>el.clientHeight>0&&el.scrollWidth<=el.clientWidth+1")
        assert timed.locator(".timed-footer button").evaluate_all("els=>els.every(b=>b.getBoundingClientRect().height>=43.9)")
        assert timed.locator(".timed-footer").evaluate("el=>getComputedStyle(el).position==='static'")
        timed.locator(".timed-close").click()
        assert not timed.is_visible()
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.2"
        page.locator(".page-nav button").last.click()
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.3"
        assert page.locator(".exam-focus").count()==1
        page.locator(".exam-focus summary").first.click()
        assert page.locator(".exam-cue p").is_visible() and page.locator(".exam-trap p").is_visible() and page.locator(".exam-check p").is_visible()
        assert not page.locator(".exam-rationale-text").is_visible()
        page.locator(".exam-rationale summary").click()
        assert page.locator(".exam-rationale-text").is_visible()
        page.locator("[data-rating=review]").click()
        assert page.locator("[data-rating=review]").get_attribute("aria-pressed")=="true"
        assert page.evaluate("JSON.parse(localStorage.getItem(\"itil5-notebook-exam-focus-v1\"))[\"1.1.3\"]")== "review"
        page.locator(".answer summary").click();assert page.locator(".answer p").is_visible()
        page.locator(".diagram > summary").click();assert page.locator(".visual-node").count()>0
        ensure_toolbar(page)
        page.locator("#tools .language").click();assert page.locator("html").get_attribute("lang")=="my"
        page.locator(".glossary-reader").click()
        check_linked_glossary(page,"1.1.3","my")
        page.locator(".glossary-head .icon-control").last.click()
        assert not page.locator("#toc").is_visible() and page.locator(".glossary-reader").evaluate("el=>el===document.activeElement")
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.3"
        ensure_toolbar(page)
        page.locator("#tools button").first.click()
        page.locator('[data-theme="night"].paper-tag').click()
        assert page.locator("html").get_attribute("data-theme")=="night"
        assert page.locator('[data-theme="night"].paper-tag').get_attribute("aria-pressed")=="true"
        assert page.locator("#toc").is_visible()
        assert "Notebook v46" in page.locator(".release-label").inner_text()
        assert page.locator(".chapter").count()==10
        # A reference Back returns the exact in-session Contents context, not a reset search/tree.
        page.locator(".exam-filter").select_option("area-1")
        page.locator(".toc-search").fill("1.")
        assert page.locator(".chapter").count()==2
        page.locator(".chapter").last.locator(":scope > summary").click()
        page.locator(".toc-list").evaluate("el=>el.scrollTop=80")
        prior_context=contents_snapshot(page)
        assert prior_context["query"]=="1." and prior_context["filter"]=="area-1"
        assert [x[1] for x in prior_context["branches"]]==[True,False]
        page.locator(".reference-index-jump").click()
        assert page.locator(".reference-index-heading").evaluate("el=>el===document.activeElement")
        for access,back in [(".glossary-access",".glossary-head .icon-control"),(".mind-map-access",".mind-map-back"),(".clinic-access",".clinic-head .icon-control"),(".applied-access",".applied-head .icon-control"),(".next-steps-access",".next-steps-head .icon-control"),(".daily-access",".daily-head .icon-control"),(".readiness-access",".readiness-head .icon-control")]:
            # Scroll the destination into reach before recording the user's actual activation position.
            destination=page.locator(access);destination.scroll_into_view_if_needed()
            activation_context=contents_snapshot(page)
            assert {k:v for k,v in activation_context.items() if k!="scroll"}=={k:v for k,v in prior_context.items() if k!="scroll"}
            if width>height and height<=500:assert activation_context["scroll"]>0,activation_context
            destination.click()
            check_reference_page(page,{".glossary-access":"glossary",".mind-map-access":"mind-map",".clinic-access":"clinic",".applied-access":"applied",".next-steps-access":"next-steps",".daily-access":"daily-study",".readiness-access":"readiness"}[access])
            page.locator(back).first.click()
            assert page.locator("#toc").get_attribute("data-view")=="contents"
            assert contents_snapshot(page)==activation_context,(access,activation_context,contents_snapshot(page))
            assert page.locator(access).evaluate("el=>el===document.activeElement")
        page.locator(".toc-search").fill("")
        page.locator(".exam-filter").select_option("all")
        assert page.locator(".chapter").count()==10
        page.locator(".mind-map-access").click()
        check_mind_map(page,"1.1.3")
        assert page.locator("#toc .mind-detail-title").inner_text()!="Core terms and relationships"
        page.locator(".mind-related-link").first.click()
        assert page.locator(".mind-map-node[aria-pressed=true]").get_attribute("data-area")=="2"
        assert page.locator(".mind-detail-title").inner_text()!="Four dimensions"
        assert page.locator("#toc .mind-objective").count()==5
        page.locator(".mind-map-back").click()
        assert page.locator(".mind-map-access").is_visible() and page.locator(".chapter").count()==10
        assert page.locator(".mind-map-access").evaluate("el=>el===document.activeElement")
        page.locator(".clinic-access").click()
        check_reference_page(page,"clinic")
        if width in (390,1366):page.screenshot(path=f"notebook-qa/reference-clinic-{width}.png")
        clinic_data=page.evaluate("window.NOTEBOOK_PRECISION_CLINIC")
        assert len(clinic_data)==16 and len({r["id"] for r in clinic_data})==len(clinic_data)
        assert page.locator("#toc .clinic-entry").count()==len(clinic_data)
        assert sum(r["scope"]=="core" for r in clinic_data)==13 and sum(r["scope"]=="enrichment" for r in clinic_data)==3
        assert sum(len(r["objectives"]) for r in clinic_data)==70 and len({i for r in clinic_data for i in r["objectives"]})==64
        assert page.evaluate("()=>{const ids=new Set(window.NOTEBOOK_CONTENT.plan.map(r=>r[0]));const links=new Set([...window.NOTEBOOK_APPLIED_EXERCISES,...window.NOTEBOOK_PRECISION_CLINIC].flatMap(r=>r.objectives));return links.size===95&&[...links].every(id=>ids.has(id))}")
        page.locator(".clinic-filter").select_option("core")
        assert page.locator("#toc .clinic-entry:not([hidden])").count()==sum(r["scope"]=="core" for r in clinic_data)
        page.locator(".clinic-filter").select_option("enrichment")
        assert page.locator("#toc .clinic-entry:not([hidden])").count()==sum(r["scope"]=="enrichment" for r in clinic_data)
        page.locator(".clinic-filter").select_option("all")
        check_wording_drills(page, width==390)
        first_clinic=page.locator("#toc .clinic-entry").first
        first_clinic.locator(":scope > summary").click()
        assert first_clinic.locator(".clinic-contrast").is_visible() and not first_clinic.locator(".clinic-answer").is_visible()
        first_clinic.locator(".clinic-reveal > summary").click()
        assert first_clinic.locator(".clinic-answer").is_visible()
        assert page.locator(".clinic-list").evaluate("el=>el.scrollWidth<=el.clientWidth+1")
        page.locator(".clinic-head .icon-control").first.click()
        assert page.locator(".chapter").count()==10
        page.locator(".applied-access").click()
        check_reference_page(page,"applied")
        if width in (390,1366):page.screenshot(path=f"notebook-qa/reference-applied-{width}.png")
        assert page.locator(".applied-exercise").count()==12
        assert page.evaluate("()=>{const e=window.NOTEBOOK_APPLIED_EXERCISES,ids=new Set(window.NOTEBOOK_CONTENT.plan.map(r=>r[0]));return e.length===12&&new Set(e.map(r=>r.id)).size===12&&e.every(r=>r.objectives.length&&r.objectives.every(id=>ids.has(id)))}")
        first_ex=page.locator(".applied-exercise").first
        first_ex.locator(":scope > summary").click()
        assert first_ex.locator(".applied-scenario").is_visible() and not first_ex.locator(".applied-reasoning").is_visible()
        first_ex.locator(".applied-reveal > summary").click()
        assert first_ex.locator(".applied-reasoning").is_visible()
        applied_about=page.locator(".applied-source")
        lang_index=1 if page.locator("html").get_attribute("lang")=="my" else 0
        assert applied_about.locator("p").inner_text()==page.evaluate("window.NOTEBOOK_NEXT_STEPS.terms.exercise")[lang_index]
        assert applied_about.locator("a").count()==0 and "Udemy" not in applied_about.inner_text()
        assert page.locator(".applied-list").evaluate("el=>el.scrollWidth<=el.clientWidth+1")
        assert page.locator("#toc").evaluate("el=>el.scrollWidth<=el.clientWidth+1")
        page.locator(".applied-head .icon-control").first.click()
        assert page.locator(".chapter").count()==10
        old=page.evaluate("localStorage.getItem('itil5-notebook-v1')")
        page.locator(".glossary-access").click()
        check_reference_page(page,"glossary")
        assert page.locator(".glossary-card").count()==108
        assert page.locator('.glossary-card[data-scope="core"]').count()==102
        assert page.locator('.glossary-card[data-scope="enrichment"]').count()==6
        assert page.evaluate("new Set(window.NOTEBOOK_GLOSSARY.filter(x=>x.scope==='core').flatMap(x=>x.objectives)).size===window.NOTEBOOK_CONTENT.plan.length")
        assert page.locator(".glossary-card .glossary-fields dd").count()==216
        assert page.evaluate("()=>{const ids=new Set(window.NOTEBOOK_CONTENT.plan.map(x=>x[0]));return window.NOTEBOOK_GLOSSARY.every(r=>r.objectives.length>0&&r.objectives.every(x=>ids.has(x)))}")
        assert page.locator(".glossary-atlas").is_enabled()
        page.locator(".glossary-search").fill("Utility")
        card=page.locator('.glossary-card[data-glossary-id="utility"]')
        assert card.is_visible()
        card.locator("summary").click()
        assert card.locator(".glossary-term").inner_text()=="Utility"
        page.locator(".glossary-lang").first.click()
        en=card.locator(".glossary-definition").inner_text()
        page.locator(".glossary-lang").last.click()
        mm=card.locator(".glossary-definition").inner_text()
        assert en!=mm and card.locator(".glossary-definition").get_attribute("lang")=="my"
        assert "Utility" in card.locator(".glossary-term").inner_text()
        search_mm=page.evaluate("()=>window.NOTEBOOK_GLOSSARY.find(r=>r.id==='utility').definition[1]")
        page.locator(".glossary-search").fill(search_mm)
        assert card.is_visible()
        assert page.locator(".glossary-list").evaluate("el=>el.scrollWidth<=el.clientWidth+1")
        assert page.evaluate("()=>document.querySelector('#toc').scrollWidth<=document.querySelector('#toc').clientWidth+1")
        page.locator(".glossary-search").fill("zzzzzz_no_match")
        assert page.locator(".glossary-card:not([hidden])").count()==0
        page.locator(".glossary-search").fill("")
        page.locator(".glossary-filter").select_option("enrichment")
        assert page.locator(".glossary-card:not([hidden])").count()==page.locator('.glossary-card[data-scope="enrichment"]').count()
        page.locator(".glossary-head .icon-control").first.click()
        assert page.locator(".chapter").count()==10
        assert old==page.evaluate("localStorage.getItem('itil5-notebook-v1')")
        page.locator(".source-access").click()
        terms=page.locator(".toc-about")
        lang_index=1 if page.locator("html").get_attribute("lang")=="my" else 0
        next_data=page.evaluate("window.NOTEBOOK_NEXT_STEPS")
        assert terms.locator(":scope > summary").inner_text()==next_data["terms"]["title"][lang_index]
        assert terms.locator(".terms-item").all_text_contents()==[pair[lang_index] for pair in next_data["terms"]["items"]]
        assert terms.get_attribute("open") is not None
        assert terms.locator("a[href*='udemy'],.applied-source-entry,.source-entry").count()==0
        assert "Udemy" not in terms.inner_text() and "Arno Esterhuizen" not in terms.inner_text()
        assert terms.locator(".source-link").first.get_attribute("href").startswith("https://www.peoplecert.org/")
        assert terms.locator(".source-link").count()==1 and terms.locator("a[href*='github.com']").count()==0
        before_next=page.evaluate("JSON.stringify(localStorage)")
        page.locator(".next-steps-access").click()
        check_reference_page(page,"next-steps")
        if width in (390,1366):page.screenshot(path=f"notebook-qa/reference-next-steps-{width}.png")
        assert page.locator(".next-steps-head h2").inner_text()==next_data["title"][lang_index]
        assert page.locator(".next-steps-scope").inner_text()==next_data["scope"][lang_index]
        assert page.locator(".next-steps-card").count()==4
        for section in next_data["sections"]:
            card=page.locator(f'.next-steps-card[data-section="{section["id"]}"]')
            assert card.locator("h3").inner_text()==section["title"][lang_index]
            assert card.locator("li").all_text_contents()==[pair[lang_index] for pair in section["points"]]
            assert card.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
        assert page.locator(".next-steps-list").evaluate("el=>el.scrollWidth<=el.clientWidth+1")
        page.locator(".next-steps-head .icon-control").first.click()
        assert page.locator(".next-steps-access").evaluate("el=>el===document.activeElement")
        assert before_next==page.evaluate("JSON.stringify(localStorage)") and page.locator(".chapter").count()==10
        page.locator(".toc-about > summary").click()
        page.locator(".exam-filter").select_option("review")
        assert page.locator(".toc-page").count()==1 and "1.1.3" in page.locator(".toc-page").inner_text()
        page.locator(".exam-filter").select_option("area-4")
        assert page.locator(".toc-page").count()==34
        page.locator(".exam-filter").select_option("area-1")
        assert page.locator(".toc-page").count()==28
        page.locator(".exam-filter").select_option("all")
        page.locator(".toc-search").fill("1.4.2")
        page.locator(".toc-page").click()
        ensure_toolbar(page)
        page.locator("#tools button").first.click()
        assert page.evaluate("document.activeElement.id==='toc-title'")
        assert page.locator(".chapter[open]").count()==1
        assert "1.4.2" in page.locator(".toc-page[aria-current=page]").inner_text()
        assert page.locator(".chapter-summary").count()==10
        assert page.locator(".theme-swatch").count()==2
        assert page.locator(".toc-list").evaluate("el=>el.clientHeight")>=100,(width,height,page.locator(".toc-list").evaluate("el=>el.clientHeight"))
        assert page.evaluate("""()=>{const l=document.querySelector('.toc-list').getBoundingClientRect(),a=document.querySelector('.toc-page[aria-current=page]').getBoundingClientRect();return a.top>=l.top-1&&a.bottom<=l.bottom+1}"""),"current topic does not fit in tree"
        assert page.evaluate("()=>document.querySelector('#toc').scrollWidth<=document.querySelector('#toc').clientWidth+1")
        page.screenshot(path=f"notebook-qa/tree-{width}.png")
        page.locator(".chapter-summary").first.click()
        assert page.locator(".chapter[open]").count()==1
        assert page.locator(".chapter").first.get_attribute("open") is not None
        page.locator(".toc-search").fill("1.1.4");assert page.locator(".toc-page").count()==1
        page.locator(".toc-page").click();assert page.locator(".spread").get_attribute("data-objective")=="1.1.4"
        # Direct language switch replaces the full lesson instead of duplicate translation sections.
        ensure_toolbar(page)
        page.locator("#tools .language").click()
        assert page.locator("html").get_attribute("lang")=="en"
        assert page.locator(".translation").count()==0 and page.locator(".explanation").count()==1
        assert page.locator(".explanation").inner_text()==page.evaluate("window.NOTEBOOK_CONTENT.notes.find(n=>n[0]==='1.1.4')[1]")
        page.locator(".leaf details").evaluate_all("els=>els.forEach(d=>d.open=true)")
        if width<height:
            assert page.evaluate("""()=>{const q=s=>document.querySelector(s).getBoundingClientRect();return q('.lesson').bottom<=q('.recall').top+1&&[...document.querySelector('.lesson').children].filter(x=>x.getClientRects().length).at(-1).getBoundingClientRect().bottom<=q('.recall h2').top+1}"""),"lesson overlaps recall"
        page.screenshot(path=f"notebook-qa/expanded-english-{width}.png")
        ensure_toolbar(page)
        page.locator("#tools .language").click()
        assert page.locator("html").get_attribute("lang")=="my"
        assert page.locator(".translation").count()==0 and page.locator(".explanation").count()==1
        assert page.locator(".explanation").inner_text()==page.evaluate("window.NOTEBOOK_CONTENT.notes.find(n=>n[0]==='1.1.4')[2]")
        page.set_viewport_size({"width":height,"height":width})
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.4"
        assert page.locator(".spread").evaluate("el=>getComputedStyle(el).display")== ("block" if height<width else "grid")
        page.set_viewport_size({"width":width,"height":height})
        dimensions=page.evaluate("()=>({width:innerWidth,height:innerHeight,scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight})")
        assert dimensions["scrollWidth"]<=width and dimensions["scrollHeight"]<=height,dimensions
        assert page.evaluate("()=>[...document.querySelectorAll('button:not([disabled])')].filter(b=>b.getClientRects().length).every(b=>b.getBoundingClientRect().height>=43.9)")
        # Drawer remains the place to access the optional physical cover.
        ensure_toolbar(page)
        page.locator("#tools button").first.click()
        page.locator(".drawer-action").first.click()
        assert page.locator(".physical-cover").is_visible()
        page.locator(".cover-open").click()
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.4"
        # Chromium verifies install/offline. WebKit verifies rendering and persistence in its engine.
        if engine=="chromium":
            page.evaluate("navigator.serviceWorker.ready")
            page.wait_for_function("navigator.serviceWorker.controller !== null")
            assert page.evaluate("async()=>{const c=await caches.open('itil5notebook-shell-v46');return (await c.keys()).length===30}")
            ctx.set_offline(True)
        page.reload();resume_reading(page)
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.4"
        assert page.locator("html").get_attribute("data-theme")=="night"
        assert page.locator("html").get_attribute("lang")=="my"
        assert page.evaluate("JSON.parse(localStorage.getItem('svc-learning-public-v1')).history[0]")==123
        assert page.evaluate("JSON.parse(localStorage.getItem('itil5-notebook-exam-focus-v1'))['1.1.3']")== "review"
        assert set(page.evaluate("Object.keys(JSON.parse(localStorage.getItem('itil5-notebook-v1')))"))=={"id","lang","theme"}
        page.locator(".mind-map-reader").click()
        check_mind_map(page,"1.1.4")
        page.locator(".mind-map-close").click()
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.4"
        page.locator(".glossary-reader").click()
        check_linked_glossary(page,"1.1.4","my")
        page.locator(".glossary-head .icon-control").first.click()
        assert not page.locator("#toc").is_visible() and page.locator(".spread").get_attribute("data-objective")=="1.1.4"
        ensure_toolbar(page)
        page.locator("#tools button").first.click()
        page.locator(".toc-search").fill("5.3.1")
        page.locator(".toc-page").click()
        lab=page.locator(".value-stream-lab")
        assert lab.count()==1 and lab.get_attribute("open") is None
        lab.locator(":scope > summary").click()
        assert lab.locator(".lab-flow").count()==2 and lab.locator(".lab-number").count()==16
        assert lab.locator(".lab-number").evaluate_all("els=>els.every(e=>e.getAttribute('aria-label')&&e.getBoundingClientRect().height>=43.9)")
        assert lab.evaluate("el=>el.scrollWidth<=el.clientWidth+1") and lab.locator(".lab-flows").evaluate("el=>el.scrollWidth<=el.clientWidth+1")
        current=lab.locator('[data-lab-flow="current"]')
        proposed=lab.locator('[data-lab-flow="proposed"]')
        def metric(card,name):return card.locator(f'[data-metric="{name}"]').inner_text()
        assert [metric(current,k) for k in ("active","wait","lead","share")]==["35","180","215","16.28%"]
        assert [metric(proposed,k) for k in ("active","wait","lead","share")]==["35","50","85","41.18%"]
        assert "90" in metric(current,"biggest") and "25" in metric(proposed,"biggest")
        before=page.evaluate("JSON.stringify(localStorage)")
        proposed.locator('.lab-number[data-step="0"][data-kind="wait"]').fill("20")
        assert metric(proposed,"lead")=="95" and "120" in lab.locator(".lab-comparison").inner_text()
        for number in current.locator(".lab-number").all():number.fill("0")
        assert metric(current,"lead")=="0" and "%" not in metric(current,"share")
        current.locator(".lab-number").first.fill("-1")
        assert current.locator(".lab-number").first.get_attribute("aria-invalid")=="true"
        assert lab.locator(".lab-validation").is_visible() and metric(current,"lead")!="0"
        current.locator(".lab-number").first.fill("")
        assert current.locator(".lab-number").first.get_attribute("aria-invalid")=="true"
        assert lab.locator(".lab-validation").is_visible()
        lab.locator(".lab-reset").click()
        assert metric(current,"lead")=="215" and metric(proposed,"lead")=="85"
        current.locator('.lab-number[data-step="0"][data-kind="wait"]').fill("90")
        assert " / " in metric(current,"biggest") and "90" in metric(current,"biggest")
        lab.locator(".lab-reset").click()
        assert not lab.locator(".lab-reveal p").is_visible()
        lab.locator(".lab-reveal > summary").click()
        assert lab.locator(".lab-reveal p").is_visible()
        assert before==page.evaluate("JSON.stringify(localStorage)")
        proposed.locator('.lab-number[data-step="0"][data-kind="wait"]').fill("20.5")
        ensure_toolbar(page);page.locator("#tools .language").click()
        assert page.locator("html").get_attribute("lang")=="en"
        lab=page.locator(".value-stream-lab");lab.locator(":scope > summary").click()
        proposed=lab.locator('[data-lab-flow="proposed"]')
        assert metric(proposed,"lead")=="95.5" and "Equipment booking for a community theater" in lab.locator(".lab-intro h3").inner_text()
        page.reload();resume_reading(page)
        lab=page.locator(".value-stream-lab");lab.locator(":scope > summary").click()
        assert metric(lab.locator('[data-lab-flow="proposed"]'),"lead")=="85"
        assert not errors,errors
        ctx.close();print(engine,width,height,"PASS including value-stream lab",flush=True)
    # All ten module recap entry points, both languages and no interference with objective search.
    ctx=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce",has_touch=True)
    page=ctx.new_page();page.goto(url+"?v=46");resume_reading(page)
    assert page.evaluate("""()=>{const c=window.NOTEBOOK_CASEBOOK,plan=window.NOTEBOOK_CONTENT.plan,by=new Map(plan.map(p=>[p[0],p[1]])),qs=c.flatMap(x=>x.questions),w=[12,4,4,16,2,1,1];return c.length===10&&qs.length===40&&w.every((n,i)=>qs.filter(q=>by.get(q[0])===i+1).length===n)&&new Set(qs.map(q=>q[1][0])).size===40}""")
    assert page.evaluate("""()=>{const r=window.NOTEBOOK_MODULE_RECAPS;return r.recaps.length===10&&r.recaps.reduce((n,x)=>n+x[4].length,0)===25&&new Set(r.recaps.flatMap(x=>x[3])).size===95&&r.enrichment.length===9&&r.lifecycle.length===10&&r.practice.reduce((n,x)=>n+x[2].length,0)===34&&r.activities.length===2}""")
    assert page.evaluate("""()=>{const c=window.NOTEBOOK_CASEBOOK;return c.length===10&&c.reduce((n,r)=>n+r.questions.length,0)===40}""")
    assert page.evaluate("""()=>window.NOTEBOOK_MODULE_VISUALS.length===10&&new Set(window.NOTEBOOK_MODULE_VISUALS.map(s=>s.module)).size===10&&window.NOTEBOOK_CONTENT.visuals.length===36""")
    assert page.evaluate("""()=>{const c=window.NOTEBOOK_EXPERIENCE_CASES;return c.length===10&&new Set(c.map(r=>r.module)).size===10&&c.every(r=>r.links.every(id=>window.NOTEBOOK_CONTENT.plan.some(p=>p[0]===id)))}""")
    practice_orders={}
    for language in ["en","my"]:
        if page.locator("html").get_attribute("lang")!=language:
            ensure_toolbar(page);page.locator("#tools .language").click()
        cue_ids=[];presentation_ids=[]
        for module in range(1,11):
            ensure_toolbar(page);page.locator("#tools button").first.click()
            assert page.locator(".toc-recap").count()==10
            chapter=page.locator(".chapter").nth(module-1)
            if chapter.get_attribute("open") is None:chapter.locator(":scope > summary").click()
            assert chapter.locator(":scope > :nth-child(2)").get_attribute("class")=="toc-recap"
            chapter.locator(".toc-page").first.click()
            assert page.locator(".module-klps").get_attribute("data-klp-module")==str(module)
            assert page.locator(".module-klps li").first.is_visible()
            assert page.locator("#book .readiness-guide").count()==0
            assert page.locator(".module-recap-access:not(.atlas-access)").is_visible()
            presentation=page.locator(".module-presentation")
            assert presentation.is_visible() and presentation.get_attribute("data-presentation-module")==str(module)
            expected_slides=page.evaluate("(m)=>[window.NOTEBOOK_MODULE_VISUALS.find(s=>s.module===m),...window.NOTEBOOK_CONTENT.visuals.filter(s=>s.module===m)]",module)
            assert int(presentation.get_attribute("data-presentation-size"))==len(expected_slides)
            controls=presentation.locator(".presentation-nav button")
            assert controls.count()==2 and controls.first.is_disabled()
            old_progress=page.evaluate("JSON.stringify(localStorage.getItem('itil5-notebook-v1'))")
            for i,slide in enumerate(expected_slides):
                assert presentation.get_attribute("data-slide-id")==slide["id"]
                assert presentation.get_attribute("data-slide-index")==str(i)
                assert presentation.locator(".presentation-progress").inner_text()==f"{i+1} / {len(expected_slides)}"
                assert presentation.locator(".presentation-slide h3").first.inner_text()==slide["title"][0 if language=="en" else 1]
                assert presentation.locator(".visual-figure").count()==1
                assert presentation.locator(".visual-node").count()==len(slide["nodes"])
                assert presentation.locator(".visual-node svg path").count()==len(slide["nodes"])
                assert presentation.evaluate("el=>el.scrollWidth<=el.clientWidth+1&&[...el.querySelectorAll('button')].every(b=>b.getBoundingClientRect().height>=43.9)")
                board=presentation.locator(".visual-board")
                assert board.count()==1 and board.locator(".visual-node").count()==len(slide["nodes"])
                kind=board.get_attribute("data-board-kind")
                expected_edges=len(slide["nodes"])-1 if kind=="flow" else len(slide["nodes"]) if kind=="feedback" else len(slide["nodes"])-(1 if slide["id"] in ("module-overview-6","module-overview-9") else 0) if kind in ("map","branch") else 3 if kind=="parallel" else 0
                page.wait_for_function("""([id,n])=>{const p=[...document.querySelectorAll('.module-presentation')].find(x=>x.dataset.slideId===id);return p&&p.querySelector('.visual-board').dataset.columns&&p.querySelectorAll('.board-connector').length===n}""",arg=[slide["id"],expected_edges])
                assert board.evaluate("el=>el.scrollWidth<=el.clientWidth+1&&[...el.querySelectorAll('.visual-node')].every(n=>n.getBoundingClientRect().width>30&&parseFloat(getComputedStyle(n.querySelector('.visual-term')).fontSize)>=13)")
                if kind=="feedback":assert board.locator(".board-feedback-path").count()==1
                if kind in ("map","branch"):assert board.locator(".board-hub").count()==1
                if slide["id"] in ("module-overview-6","module-overview-9"):assert board.locator(".board-annotation").count()==1 and board.locator(".board-connector").count()==4
                if kind=="parallel":assert board.locator(".board-connector[marker-end]").count()==3
                if kind=="matrix":assert board.get_attribute("data-columns")=="2"
                assert presentation.locator(".visual-legend").get_attribute("open") is None
                assert presentation.locator(".board-legend dd").all_text_contents()==[node[1 if language=="en" else 2] for node in slide["nodes"]]
                assert not presentation.locator(".board-legend dd").first.is_visible()
                if i==0:
                    presentation.locator(".visual-legend > summary").click()
                    assert presentation.locator(".board-legend dd").first.is_visible()
                    presentation.locator(".visual-legend > summary").click()
                if i==0:
                    if module in (3,4,6,8,9):board.screenshot(path=f"notebook-qa/whiteboard-{language}-m{module}-phone.png")
                    page.set_viewport_size({"width":1366,"height":900})
                    assert presentation.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
                    if module in (3,6):board.screenshot(path=f"notebook-qa/whiteboard-{language}-m{module}-desktop.png")
                    page.set_viewport_size({"width":390,"height":844})
                presentation_ids.append(slide["id"])
                if i+1<len(expected_slides):controls.last.click()
            assert controls.last.is_disabled()
            if len(expected_slides)>1:
                controls.first.click()
                assert presentation.get_attribute("data-slide-id")==expected_slides[-2]["id"]
            assert page.evaluate("JSON.stringify(localStorage.getItem('itil5-notebook-v1'))")==old_progress
            assert page.locator(".experience-teaser").is_visible()
            data=page.evaluate("(m)=>window.NOTEBOOK_EXPERIENCE_CASES.find(c=>c.module===m)",module)
            page.locator(".experience-open").click()
            experience=page.locator(".module-experience")
            assert experience.get_attribute("data-experience-module")==str(module) and experience.get_attribute("open") is not None
            assert experience.locator(".experience-context").inner_text()==data["context"][0 if language=="en" else 1]
            assert experience.locator(".experience-actions li").count()==len(data["actions"])
            assert experience.locator(".experience-evidence li").count()==len(data["evidence"])
            assert experience.locator(".experience-answer").get_attribute("open") is None
            experience.locator(".experience-answer > summary").click()
            assert experience.locator(".experience-answer p").inner_text()==data["answer"][0 if language=="en" else 1]
            assert experience.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
            assert experience.locator(".recap-objective-link").all_text_contents()==list(dict.fromkeys(data["links"]))
            experience.locator(".recap-objective-link").first.click()
            assert page.locator(".spread").get_attribute("data-objective")==data["links"][0]
            page.evaluate("(n)=>openPage(pages.findIndex(p=>p.row[0]===content.chapters.find(c=>c[0]===n)[3][0]))",module)
            page.locator(".module-recap-access:not(.atlas-access)").click()
            recap=page.locator(".module-recap")
            assert recap.get_attribute("data-recap-module")==str(module) and recap.get_attribute("open") is not None
            assert page.evaluate("(n)=>document.querySelector('.spread').dataset.objective===window.NOTEBOOK_CONTENT.chapters.find(c=>c[0]===n)[3].at(-1)",module)
            assert recap.locator(".module-recap-points li").count()>0
            assert recap.locator(".module-recap-check p").first.is_visible()
            applied_rows=page.evaluate("(n)=>{const ids=window.NOTEBOOK_CONTENT.chapters.find(c=>c[0]===n)[3];return window.NOTEBOOK_APPLIED_EXERCISES.filter(r=>r.objectives.some(id=>ids.includes(id)))}",module)
            assert recap.locator(".module-applied-access").count()==(1 if applied_rows else 0)
            if applied_rows:
                old_state=page.evaluate("()=>Object.fromEntries(['itil5-notebook-v1','itil5-notebook-exam-focus-v1','itil5-notebook-timed-v1','svc-learning-public-v1'].map(k=>[k,localStorage.getItem(k)]))")
                recap.locator(".module-applied-access").click()
                assert page.locator(".applied-exercise").count()==len(applied_rows)
                lang_index=0 if language=="en" else 1
                for row in applied_rows:
                    card=page.locator(f'.applied-exercise[data-exercise-id="{row["id"]}"]')
                    assert card.locator(":scope > summary").inner_text()==row["title"][lang_index]
                    card.locator(":scope > summary").click()
                    assert card.locator(".applied-scenario").inner_text()==row["scenario"][lang_index]
                    assert card.locator(".applied-task").inner_text()==row["task"][lang_index]
                    assert not card.locator(".applied-reasoning").is_visible()
                    card.locator(".applied-reveal > summary").click()
                    assert card.locator(".applied-reasoning li").all_text_contents()==[x[lang_index] for x in row["reasoning"]]
                    assert card.locator(".applied-takeaway").inner_text()==row["takeaway"][lang_index]
                    assert card.locator(".recap-objective-link").all_text_contents()==row["objectives"]
                    assert card.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
                page.locator(".applied-all").click()
                assert page.locator(".applied-exercise").count()==12
                page.locator(".applied-head .icon-control").last.click()
                assert recap.locator(".module-applied-access").evaluate("el=>el===document.activeElement")
                assert old_state==page.evaluate("()=>Object.fromEntries(['itil5-notebook-v1','itil5-notebook-exam-focus-v1','itil5-notebook-timed-v1','svc-learning-public-v1'].map(k=>[k,localStorage.getItem(k)]))")
            assert recap.locator(".module-all-cues").get_attribute("open") is None
            recap.locator(".module-all-cues > summary").click()
            expected=page.evaluate("(n)=>window.NOTEBOOK_CONTENT.chapters.find(c=>c[0]===n)[3]",module)
            found=recap.locator(".module-objective-cue").evaluate_all("els=>els.map(e=>e.dataset.cueObjective)")
            assert found==expected
            cue_ids.extend(found)
            assert recap.locator(".module-objective-cue p").first.is_visible()
            if module==6:
                assert recap.locator(".module-lifecycle-part").count()==10
                matrix=recap.locator(".lifecycle-context")
                assert matrix.count()==1 and matrix.get_attribute("open") is None
                matrix.locator(":scope > summary").click()
                rows=page.evaluate("window.NOTEBOOK_LIFECYCLE_CONTEXT")
                assert len(rows)==8 and [r[1] for r in rows]==["3.2."+str(i) for i in range(1,9)]
                assert matrix.locator(".context-row").count()==8
                assert matrix.locator(".context-cell").count()==32
                index=0 if language=="en" else 1
                for row in rows:
                    card=matrix.locator(f'.context-row[data-context-objective="{row[1]}"]')
                    assert card.locator(".context-row-head h3").inner_text()==row[0]
                    assert card.locator(".context-cell dd").all_text_contents()==[x[index] for x in row[2:]]
                    assert card.locator(".recap-objective-link").inner_text()==row[1]
                    assert card.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
                matrix.locator(":scope > summary").click()
                recap.locator(".module-lifecycle-part").first.locator("summary").first.click()
                assert recap.locator(".module-lifecycle-part").first.locator("p").first.is_visible()
                recap.locator(".module-practice-roster > summary").click()
                assert recap.locator('[data-practice-count="12"] li').count()==12
                assert recap.locator('[data-practice-count="22"] li').count()==22
                atlas=recap.locator(".module-practice-roster")
                assert atlas.locator(".atlas-card").count()==34
                assert atlas.locator('[data-practice-group="general"]').count()==12
                assert atlas.locator('[data-practice-group="product"]').count()==22
                assert atlas.locator(".atlas-fields dd").count()==170
                for card in atlas.locator(".atlas-card").all():
                    card.locator("summary").click()
                    assert card.locator(".atlas-fields dd").first.is_visible()
                    assert card.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
                    card.locator("summary").click()
                atlas.locator(".atlas-search").fill("Incident management")
                assert atlas.locator('.atlas-card[data-practice="Incident management"]').is_visible()
                assert atlas.locator(".atlas-entry:not([hidden])").count()<34
                atlas.locator(".atlas-search").fill("zzzzzz_no_match")
                assert atlas.locator(".atlas-entry:not([hidden])").count()==0
                atlas.locator(".atlas-search").fill("")
                assert atlas.locator(".atlas-entry:not([hidden])").count()==34
                assert atlas.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
            if module in (1,8):
                recap.locator(".module-learning-activity > summary").click()
                recap.locator(".module-activity-example > summary").click()
                assert recap.locator(".module-activity-step").count()==(4 if module==1 else 7)
            else:assert recap.locator(".module-learning-activity").count()==0
            visual_foldout=recap.locator(".module-presentation-foldout")
            assert visual_foldout.get_attribute("open") is None
            visual_foldout.locator(":scope > summary").click()
            assert visual_foldout.locator(".module-presentation").get_attribute("data-slide-id")==expected_slides[0]["id"]
            assert visual_foldout.locator(".presentation-slide").is_visible()
            practice=recap.locator(".module-casebook")
            assert practice.get_attribute("open") is None
            practice.locator(":scope > summary").click()
            expected_questions=page.evaluate("(m)=>window.NOTEBOOK_CASEBOOK.find(c=>c.module===m).questions.length",module)
            assert practice.locator(".case-question").count()==expected_questions
            for j in range(expected_questions):
                question=practice.locator(".case-question").nth(j)
                q=page.evaluate("([m,j])=>window.NOTEBOOK_CASEBOOK.find(c=>c.module===m).questions[j]",[module,j])
                correct=q[2];answers=q[3];lang_index=0 if language=="en" else 1
                choice=question.locator(".case-choice")
                order=choice.evaluate_all("els=>els.map(e=>Number(e.dataset.choice))")
                ids=choice.evaluate_all("els=>els.map(e=>e.dataset.choiceId)")
                assert sorted(order)==[0,1,2,3] and len(set(ids))==4
                assert choice.evaluate_all("els=>els.map(e=>e.dataset.choiceLetter)")==list("ABCD")
                assert choice.all_text_contents()==[chr(65+k)+". "+answers[src][lang_index] for k,src in enumerate(order)]
                if language=="en":practice_orders[(module,j)]=(order,ids)
                else:assert practice_orders[(module,j)]==(order,ids)
                assert choice.count()==4 and question.locator(".case-check").is_disabled()
                assert not question.locator(".case-feedback").is_visible()
                wrong=(correct+1)%4
                wrong_letter=chr(65+order.index(wrong));correct_letter=chr(65+order.index(correct))
                question.locator(f'.case-choice[data-choice="{wrong}"]').click()
                assert not question.locator(".case-feedback").is_visible()
                question.locator(".case-check").click()
                assert question.locator(".case-feedback > p").count()==2
                assert question.locator(".case-choice-reason").count()==4
                assert question.locator(".case-all-reasoning").get_attribute("open") is None
                assert wrong_letter+" · "+answers[wrong][lang_index+2] in question.locator(".case-feedback > p").first.text_content()
                assert correct_letter+" · "+answers[correct][lang_index]+" — "+answers[correct][lang_index+2] in question.locator(".case-feedback > p").last.text_content()
                assert question.locator(".case-choice-reason").evaluate_all("els=>els.map(e=>Number(e.dataset.choice))")==order
                assert question.locator(".case-choice-reason p").all_text_contents()==[answers[src][lang_index+2] for src in order]
                assert question.locator(".case-choice-reason strong").all_text_contents()==[chr(65+k)+". "+answers[src][lang_index]+((" · Best answer" if language=="en" else " · အကောင်းဆုံးအဖြေ") if src==correct else "") for k,src in enumerate(order)]
                question.locator(".case-all-reasoning > summary").click()
                assert question.locator(".case-choice-reason p").first.is_visible()
                question.locator(f'.case-choice[data-choice="{correct}"]').click()
                assert not question.locator(".case-feedback").is_visible()
                question.locator(".case-check").click()
                assert question.locator(".case-feedback > p").count()==1
                assert question.locator(".case-feedback").is_visible()
                assert correct_letter+" · "+answers[correct][lang_index+2] in question.locator(".case-feedback > p").first.text_content()
            # Navigating directly to the final objective must expose the recap without extra disclosure.
            page.evaluate("(n)=>openPage(pages.findIndex(p=>p.row[0]===content.chapters.find(c=>c[0]===n)[3].at(-1)))",module)
            assert page.locator(".module-recap").get_attribute("open") is not None
            assert not page.locator(".case-feedback").first.is_visible()
        assert len(cue_ids)==95 and len(set(cue_ids))==95
        assert len(presentation_ids)==46 and len(set(presentation_ids))==46
        print(engine,language,"visible KLPs, 46 original marker boards, 10 anonymized workplace reflections, first drawer recaps, all 95 memory cues and 40 original practice interactions PASS",flush=True)
    assert len(practice_orders)==40
    # A fresh order changes only presentation preference; reopening and reload preserve it.
    page.evaluate("openModuleRecap(6)")
    practice=page.locator(".module-casebook");practice.locator(":scope > summary").click()
    before=practice.locator(".case-choice").evaluate_all("els=>els.map(e=>e.dataset.choiceId)")
    original_state=page.evaluate("localStorage.getItem('itil5-notebook-v1')")
    original_exam=page.evaluate("localStorage.getItem('itil5-notebook-exam-focus-v1')")
    practice.locator(".case-shuffle").click()
    after=practice.locator(".case-choice").evaluate_all("els=>els.map(e=>e.dataset.choiceId)")
    assert before!=after and sorted(before)==sorted(after)
    assert page.evaluate("localStorage.getItem('itil5-notebook-v1')")==original_state
    assert page.evaluate("localStorage.getItem('itil5-notebook-exam-focus-v1')")==original_exam
    assert practice.locator(".case-feedback:visible").count()==0
    page.reload();resume_reading(page);practice.locator(":scope > summary").click()
    assert practice.locator(".case-choice").evaluate_all("els=>els.map(e=>e.dataset.choiceId)")==after
    ensure_toolbar(page);page.locator("#tools .language").click()
    practice.locator(":scope > summary").click()
    assert practice.locator(".case-choice").evaluate_all("els=>els.map(e=>e.dataset.choiceId)")==after
    print(engine,"stable shuffled choices, refresh, language switch and new-order isolation PASS",flush=True)
    ensure_toolbar(page);page.locator("#tools button").first.click()
    page.locator(".toc-search").fill("1.1.4")
    assert page.locator(".toc-recap").count()==0 and page.locator(".toc-page").count()==1
    page.locator(".toc-search").fill("")
    page.locator(".exam-filter").select_option("area-4")
    assert page.locator(".toc-recap").count()==0 and page.locator(".toc-page").count()==34
    ctx.close()
    # Actual idle auto-hide and reveal control; keep keyboard and pointer entry available.
    ctx=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce",has_touch=True)
    page=ctx.new_page();page.goto(url+"?v=46");resume_reading(page)
    page.wait_for_function("document.querySelector('.deskbar').dataset.hidden==='true'",timeout=10000)
    assert page.locator("#reveal-tools").is_visible()
    assert not page.locator(".deskbar").is_visible()
    page.locator("#reveal-tools").tap()
    assert page.locator(".deskbar").is_visible()
    assert page.locator("#tools > button").count()==2
    assert not page.locator("#reveal-tools").is_visible()
    page.wait_for_function("document.querySelector('.deskbar').dataset.hidden==='true'",timeout=10000)
    page.locator(".leaf h1").tap()
    assert page.locator(".deskbar").is_visible()
    ctx.close()
    print(engine,"idle toolbar / tap reveal PASS",flush=True)
    # Exhaustive portrait expansion: check every objective in each language at 390px.
    ctx=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce",has_touch=True)
    page=ctx.new_page();page.goto(url);resume_reading(page)
    ids=page.evaluate("window.NOTEBOOK_CONTENT.chapters.flatMap(c=>c[3])")
    deep_ids=page.evaluate("window.NOTEBOOK_DEEP_LESSONS.map(r=>r[0])")
    category4=page.evaluate("window.NOTEBOOK_CONTENT.plan.filter(r=>r[1]===4).map(r=>r[0])")
    assert len(category4)==34 and set(category4).issubset(deep_ids)
    assert len(deep_ids)==95 and len(set(deep_ids))==95 and set(deep_ids)==set(ids)
    original_q=page.evaluate("window.NOTEBOOK_CASEBOOK.flatMap(c=>c.questions)")
    extra_q=page.evaluate("window.NOTEBOOK_OBJECTIVE_QUESTIONS")
    questions={q[0]:q for q in original_q+extra_q}
    assert len(original_q)==40 and len(extra_q)==55 and len(questions)==95 and set(questions)==set(ids)
    assert not set(q[0] for q in original_q).intersection(q[0] for q in extra_q)
    stable_orders={}
    clinic_rows=page.evaluate("window.NOTEBOOK_PRECISION_CLINIC")
    assert len(clinic_rows)==16 and len({r["id"] for r in clinic_rows})==len(clinic_rows)
    assert all(set(r["objectives"]).issubset(ids) and r["scope"] in ["core","enrichment"] for r in clinic_rows)
    for language in ["en","my"]:
        ensure_toolbar(page)
        page.locator("#tools button").first.click()
        page.locator(".toc-search").fill(ids[0])
        page.locator(".toc-page").click()
        if page.locator("html").get_attribute("lang")!=language:
            ensure_toolbar(page)
            page.locator("#tools .language").click()
        for j,objective in enumerate(ids):
            assert page.locator(".spread").get_attribute("data-objective")==objective
            assert page.locator(".exam-focus").get_attribute("data-exam-objective")==objective
            assert page.locator(".exam-area-note").text_content().strip()
            assert page.locator(".exam-cue p").text_content().strip() and page.locator(".exam-trap p").text_content().strip() and page.locator(".exam-check p").text_content().strip() and page.locator(".exam-rationale-text").text_content().strip()
            deep=page.locator(".deep-lesson")
            assert deep.count()==(1 if objective in deep_ids else 0)
            if objective in deep_ids:
                assert deep.get_attribute("data-deep-objective")==objective
                assert deep.get_attribute("open") is None
                assert not deep.locator(".deep-lesson-body").is_visible()
                assert deep.locator(":scope > summary").evaluate("el=>el.getBoundingClientRect().height>=43.9")
                deep.locator(":scope > summary").click()
                assert deep.locator(".deep-lesson-body").is_visible()
                expected=page.evaluate("(id)=>window.NOTEBOOK_DEEP_LESSONS.find(r=>r[0]===id)",objective)
                assert [x.strip() for x in deep.locator(".deep-lesson-body > section p").all_text_contents()]==expected[(1 if language=="en" else 2)::2]
                if objective=="4.4.11":
                    metrics=deep.locator(".activity-success-metrics")
                    metrics.locator(":scope > summary").click()
                    assert metrics.locator(".activity-success-row").count()==8 and metrics.locator(".activity-success-row").evaluate_all("els=>els.map(e=>e.dataset.activity)")==["Discover","Design","Acquire","Build","Transition","Operate","Deliver","Support"]
                    metrics.locator(":scope > summary").click()
                assert deep.evaluate("""el=>{let next=el.nextElementSibling;while(next&&!next.getClientRects().length)next=next.nextElementSibling;const boundary=next||document.querySelector('.recall');return el.scrollWidth<=el.clientWidth+1&&el.getBoundingClientRect().bottom<=boundary.getBoundingClientRect().top+1}""")
            clinic=page.locator(".precision-clinic")
            relevant=[r for r in clinic_rows if objective in r["objectives"]]
            assert clinic.count()==bool(relevant)
            if relevant:
                assert clinic.get_attribute("data-clinic-objective")==objective
                assert clinic.get_attribute("open") is None
                before_clinic=page.evaluate("()=>Object.fromEntries(['itil5-notebook-v1','itil5-notebook-exam-focus-v1','itil5-notebook-timed-v1','svc-learning-public-v1'].map(k=>[k,localStorage.getItem(k)]))")
                clinic.locator(":scope > summary").click()
                assert clinic.locator(".clinic-entry").count()==len(relevant)
                li=0 if language=="en" else 1
                for row in relevant:
                    entry=clinic.locator(f'.clinic-entry[data-clinic-id="{row["id"]}"]')
                    assert entry.get_attribute("data-scope")==row["scope"]
                    assert entry.locator(":scope > summary").inner_text()==row["title"][li]
                    entry.locator(":scope > summary").click()
                    assert entry.locator(".clinic-contrast li").all_text_contents()==[p[li] for p in row["contrast"]]
                    assert entry.locator(".clinic-prompt").inner_text()==row["prompt"][li]
                    assert not entry.locator(".clinic-answer").is_visible()
                    entry.locator(".clinic-reveal > summary").click()
                    assert entry.locator(".clinic-answer").inner_text()==row["answer"][li]
                    assert entry.locator(".recap-objective-link").all_text_contents()==row["objectives"]
                    assert entry.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
                assert before_clinic==page.evaluate("()=>Object.fromEntries(['itil5-notebook-v1','itil5-notebook-exam-focus-v1','itil5-notebook-timed-v1','svc-learning-public-v1'].map(k=>[k,localStorage.getItem(k)]))")
            lab=page.locator(".value-stream-lab")
            assert lab.count()==(1 if objective in ["5.3.1","5.3.2","5.3.3"] else 0)
            if lab.count():
                assert lab.get_attribute("data-lab-objective")==objective and lab.get_attribute("open") is None
            practice=page.locator(".objective-practice")
            assert practice.count()==1 and practice.get_attribute("data-practice-objective")==objective
            assert practice.get_attribute("open") is None
            practice.locator("summary").click()
            question=practice.locator(".case-question")
            _,stem,correct,answers=questions[objective]
            lang_index=0 if language=="en" else 1
            assert page.locator(".translation").count()==0 and page.locator(".explanation").count()==1
            assert page.locator(".explanation").inner_text()==page.evaluate("([id,i])=>window.NOTEBOOK_CONTENT.notes.find(n=>n[0]===id)[i+1]",[objective,lang_index])
            assert question.locator(".case-stem").inner_text()==stem[lang_index]
            choice=question.locator(".case-choice")
            order=choice.evaluate_all("els=>els.map(e=>Number(e.dataset.choice))")
            ids_order=choice.evaluate_all("els=>els.map(e=>e.dataset.choiceId)")
            assert sorted(order)==[0,1,2,3]
            if language=="en":stable_orders[objective]=ids_order
            else:assert ids_order==stable_orders[objective]
            assert choice.all_text_contents()==[chr(65+k)+". "+answers[src][lang_index] for k,src in enumerate(order)]
            assert question.locator(".case-options").get_attribute("role")=="group"
            assert question.locator(".case-feedback").get_attribute("role")=="status"
            assert question.locator(".case-check").is_disabled()
            assert not question.locator(".case-feedback").is_visible()
            state_before=page.evaluate("()=>Object.fromEntries(['itil5-notebook-v1','itil5-notebook-exam-focus-v1','svc-learning-public-v1'].map(k=>[k,localStorage.getItem(k)]))")
            wrong=next(k for k in order if k!=correct)
            question.locator(f'.case-choice[data-choice="{wrong}"]').click()
            assert not question.locator(".case-feedback").is_visible()
            question.locator(".case-check").click()
            correct_letter=chr(65+order.index(correct));wrong_letter=chr(65+order.index(wrong))
            assert wrong_letter+" · "+answers[wrong][lang_index+2] in question.locator(".case-feedback > p").first.text_content()
            assert correct_letter+" · "+answers[correct][lang_index]+" — "+answers[correct][lang_index+2] in question.locator(".case-feedback > p").last.text_content()
            assert question.locator(".case-choice-reason p").all_text_contents()==[answers[src][lang_index+2] for src in order]
            question.locator(".case-all-reasoning > summary").click()
            assert question.locator(".case-choice-reason p").first.is_visible()
            question.locator(f'.case-choice[data-choice="{correct}"]').click()
            assert not question.locator(".case-feedback").is_visible()
            question.locator(".case-check").click()
            assert question.locator(".case-feedback > p").count()==1
            assert correct_letter+" · "+answers[correct][lang_index+2] in question.locator(".case-feedback > p").first.text_content()
            assert practice.evaluate("el=>el.scrollWidth<=el.clientWidth+1&&[...el.querySelectorAll('button')].every(b=>b.getBoundingClientRect().height>=43.9)")
            assert state_before==page.evaluate("()=>Object.fromEntries(['itil5-notebook-v1','itil5-notebook-exam-focus-v1','svc-learning-public-v1'].map(k=>[k,localStorage.getItem(k)]))")
            geometry=page.evaluate("""()=>{document.querySelectorAll('.leaf details').forEach(d=>d.open=true);const rect=s=>document.querySelector(s).getBoundingClientRect();const spread=document.querySelector('.spread');const lesson=rect('.lesson'),recall=rect('.recall'),answer=rect('.answer'),nav=rect('.page-nav');return {lessonToRecall:recall.top-lesson.bottom,lastLessonContentToRecall:recall.top-[...document.querySelector('.lesson').children].filter(x=>x.getClientRects().length).at(-1).getBoundingClientRect().bottom,answerToNav:nav.top-answer.bottom,inside:spread.scrollHeight-(recall.bottom-spread.getBoundingClientRect().top+spread.scrollTop),width:spread.scrollWidth-spread.clientWidth}}""")
            assert all(geometry[k]>=-1 for k in ("lessonToRecall","lastLessonContentToRecall","answerToNav","inside")) and geometry["width"]<=1,(engine,language,objective,geometry)
            if j+1<len(ids):page.locator(".page-nav button").last.click()
        print(engine,language,len(ids),"expanded portrait pages / keyed objective MCQs PASS",flush=True)
    ctx.close()

    # Independent timed engine: all 80 data rows; real UI starts, reload, result and wall-clock expiry.
    ctx=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce",has_touch=True)
    page=ctx.new_page();page.goto(url+"?v=46");resume_reading(page)
    forms=page.evaluate("window.NOTEBOOK_TIMED_FORMS")
    plan=page.evaluate("window.NOTEBOOK_CONTENT.plan")
    lookup={r[0]:r for r in plan}
    assert set(forms)=={"A","B","C","D"}
    assert page.evaluate("""()=>{const hash=s=>{let h=2166136261;for(const ch of s)h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h};return hash(JSON.stringify(window.NOTEBOOK_TIMED_FORMS.A))===3290565183&&hash(JSON.stringify(window.NOTEBOOK_TIMED_FORMS.B))===359912380&&hash(JSON.stringify(window.NOTEBOOK_TIMED_FORMS.C))===4151303328}""")
    assert all([sum(q["correct"]==i for q in rows) for i in range(4)]==[10,10,10,10] for rows in forms.values())
    assert len({q["objective"] for f in ["A","B","C"] for q in forms[f]})==78
    assert set(q["style"] for q in forms["D"])=={"standard","missing-word","list","negative"}
    assert len({q["objective"] for rows in forms.values() for q in rows})==93
    assert [q["id"] for q in forms["C"]]==["C-"+str(i).zfill(2) for i in range(1,41)]
    assert len({q["id"] for form in forms.values() for q in form})==160
    assert len({q["stem"].strip().lower() for form in forms.values() for q in form})==160
    for form,qs in forms.items():
        assert len(qs)==40 and len({q["objective"] for q in qs})==40
        assert [sum(lookup[q["objective"]][1]==i for q in qs) for i in range(1,8)]==[12,4,4,16,2,1,1]
        assert [sum(q["bl"]==i for q in qs) for i in [1,2]]==[16,24]
        assert all(q["bl"]==lookup[q["objective"]][2] and len(q["options"])==4 and len(set(q["options"]))==4 and q["correct"] in range(4) and len(q["rationales"])==4 and all(len(x)==2 and all(y.strip() for y in x) for x in q["rationales"]) for q in qs)
    def open_timed():
        ensure_toolbar(page)
        page.locator("#tools button").first.click()
        page.locator(".timed-access").click()
        return page.locator("#timed-practice")
    def saved_timed():return page.evaluate("JSON.parse(localStorage.getItem('itil5-notebook-timed-v1'))")
    ensure_toolbar(page);page.locator("#tools .language").click()
    assert page.locator("html").get_attribute("lang")=="my"
    timed=open_timed()
    study=timed.locator(".timed-study-session")
    assert study.get_attribute("data-plan-basis")=="general" and study.get_attribute("open") is None
    study.locator(":scope > summary").click()
    assert study.locator(".timed-study-item").count()==5
    assert study.locator(".timed-study-item").evaluate_all("els=>els.map(e=>e.dataset.objective)")==["4.1.1","4.2.2","4.4.11","1.3.3","1.4.11"]
    assert study.locator(".timed-study-link").first.inner_text()=="4.1.1 · "+lookup["4.1.1"][4]
    assert page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')") is None
    timed.locator(".timed-close").click()
    ensure_toolbar(page);page.locator("#tools .language").click()
    assert page.locator("html").get_attribute("lang")=="en"
    original_reader=page.evaluate("()=>Object.fromEntries(['itil5-notebook-v1','itil5-notebook-exam-focus-v1','svc-learning-public-v1'].map(k=>[k,localStorage.getItem(k)]))")
    timed=open_timed()
    study=timed.locator(".timed-study-session")
    assert study.get_attribute("data-plan-basis")=="general"
    # The disclosure intentionally retains its prior open state when the timed dialog is rebuilt.
    if study.get_attribute("open") is None:study.locator(":scope > summary").click()
    assert study.get_attribute("open") is not None and study.locator(".timed-study-link").first.is_visible()
    actual=study.locator(".timed-study-link").first.inner_text()
    assert actual=="4.1.1 · "+lookup["4.1.1"][3],(actual,lookup["4.1.1"][3],page.locator("html").get_attribute("lang"))
    assert study.locator('.timed-study-item[data-plan-evidence="suggestion"]').count()==5
    timed.locator('[data-form="A"] .timed-form-start').click()
    assert saved_timed()["counts"]["A"]=={"started":1,"completed":0}
    first=timed.locator(".timed-question").get_attribute("data-question-id")
    choices=timed.locator(".timed-choice").evaluate_all("els=>els.map(x=>x.dataset.choiceId)")
    deadline=saved_timed()["session"]["deadline"]
    assert deadline-saved_timed()["session"]["startedAt"]==3600000
    assert not saved_timed()["session"]["previouslyExposed"]
    timed.locator(".timed-choice").first.click()
    timed.locator(".timed-flag").click()
    assert timed.locator(".timed-flag").get_attribute("aria-pressed")=="true"
    timed.locator(".timed-next").click()
    second=timed.locator(".timed-question").get_attribute("data-question-id")
    assert first!=second
    timed.locator(".timed-close").click()
    # Simulate an active V24 A/B-only store, preserving its real active answers/deadline.
    old_ab=saved_timed()
    page.evaluate("""()=>{const k='itil5-notebook-timed-v1',r=JSON.parse(localStorage.getItem(k));delete r.counts.C;localStorage.setItem(k,JSON.stringify(r))}""")
    active_raw=page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')")
    page.reload()
    assert page.locator(".physical-cover").is_visible() and page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')")==active_raw
    resume_reading(page)
    timed=open_timed()
    assert timed.locator(".timed-question").get_attribute("data-question-id")==second
    assert saved_timed()["session"]==old_ab["session"]
    assert saved_timed()["session"]["deadline"]==deadline
    timed.locator(".timed-nav > summary").click()
    timed.locator('.timed-jump[data-index="0"]').click()
    assert timed.locator(".timed-choice").evaluate_all("els=>els.map(x=>x.dataset.choiceId)")==choices
    assert timed.locator(".timed-choice[aria-pressed=true]").count()==1
    assert timed.locator(".timed-flag").get_attribute("aria-pressed")=="true"
    assert saved_timed()["counts"]["C"]=={"started":0,"completed":0} and saved_timed()["counts"]["D"]=={"started":0,"completed":0}
    # Wrong first, correct questions 2–39, last skipped; correct answer also flagged once.
    amap={q["id"]:q for q in forms["A"]}
    expected={}
    for i in range(40):
        qid=timed.locator(".timed-question").get_attribute("data-question-id")
        q=amap[qid]
        assert timed.locator(".timed-stem").inner_text()==q["stem"]
        order=timed.locator(".timed-choice").evaluate_all("els=>els.map(x=>Number(x.dataset.choice))")
        assert sorted(order)==[0,1,2,3]
        assert timed.locator(".timed-choice").all_text_contents()==[chr(65+j)+". "+q["options"][src] for j,src in enumerate(order)]
        expected[qid]=(q,order)
        if i<39:
            answer=(q["correct"]+1)%4 if i==0 else q["correct"]
            timed.locator(f'.timed-choice[data-choice="{answer}"]').click()
        if i==1:timed.locator(".timed-flag").click()
        assert timed.locator(".timed-learning,.timed-rationale,.timed-score,.timed-review-item").count()==0
        if i<39:timed.locator(".timed-next").click()
    assert len(expected)==40
    timed.locator(".timed-submit").click()
    assert timed.locator(".timed-confirm-action").inner_text()=="Submit now"
    timed.locator(".timed-cancel").click()
    assert saved_timed()["session"]["status"]=="active"
    timed.locator(".timed-submit").click();timed.locator(".timed-confirm-action").click()
    assert saved_timed()["session"]["status"]=="submitted"
    assert saved_timed()["counts"]["A"]=={"started":1,"completed":1}
    assert timed.locator(".timed-score").inner_text()=="38/40"
    h=saved_timed()["history"]
    assert len(h)==1 and h[0]["session"]==saved_timed()["session"]
    assert h[0]["summary"]["overall"]=={"total":40,"correct":38,"wrong":1,"skipped":1,"flagged":2,"correctFlagged":1}
    assert len(h[0]["evidence"])==40 and len({x["id"] for x in h[0]["evidence"]})==40
    assert sum(x["correct"] for x in h[0]["summary"]["categories"])==38
    assert [x["total"] for x in h[0]["summary"]["bloom"]]==[16,24]
    # Mix two actual due recalls, two latest completed gaps and one unrated topic.
    gap_ids={e["objective"] for e in h[0]["evidence"] if e["selected"]!=e["correct"] or e["flagged"]}
    due_ids=[row[0] for row in lookup.values() if row[0] not in gap_ids][:2]
    mixed_ctx=browser.new_context(viewport={"width":844,"height":390})
    mixed_page=mixed_ctx.new_page();mixed_page.goto(url+"?v=46");resume_reading(mixed_page)
    mixed_page.evaluate("""([r,ids])=>{localStorage.setItem('itil5-notebook-timed-v1',JSON.stringify(r));localStorage.setItem('itil5-notebook-exam-focus-v1',JSON.stringify(Object.fromEntries(ids.map(id=>[id,'review']))));}""",[saved_timed(),due_ids])
    mixed_page.reload();resume_reading(mixed_page)
    before_mixed=mixed_page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')")
    ensure_toolbar(mixed_page);mixed_page.locator("#tools button").first.click();mixed_page.locator(".daily-access").click()
    check_reference_page(mixed_page,"daily-study")
    entries=mixed_page.locator(".daily-item").evaluate_all("els=>els.map(e=>[e.dataset.objective,e.dataset.reason])")
    assert len(entries)==5 and len({x[0] for x in entries})==5
    assert {x[0] for x in entries if x[1]=="recall"}==set(due_ids)
    assert {x[0] for x in entries if x[1] in ("wrong","skipped","uncertain")}.issubset(gap_ids)
    assert sorted(x[1] for x in entries)==["recall","recall","skipped","unrated","wrong"]
    mixed_page.locator(".daily-answer > summary").click();mixed_page.locator(".daily-rate[data-rating=review]").click()
    assert before_mixed==mixed_page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')")
    mixed_page.locator(".daily-head .icon-control").first.click()
    mixed_page.locator(".readiness-access").click();check_reference_page(mixed_page,"readiness")
    assert mixed_page.locator(".readiness-score").inner_text()=="38/40"
    assert mixed_page.locator(".readiness-area").count()==7
    assert mixed_page.locator(".readiness-native .readiness-gap").count()==3
    assert set(mixed_page.locator(".readiness-native .readiness-gap").evaluate_all("els=>els.map(e=>e.dataset.objective)"))==gap_ids
    assert mixed_page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')")==before_mixed
    drill=mixed_page.locator(".readiness-targeted")
    actual=set()
    for i in range(3):
        actual.add(drill.locator(".targeted-body").get_attribute("data-objective"))
        if i<2: drill.locator(".targeted-nav button").last.click()
    assert actual==gap_ids
    drill.locator(".case-choice").first.click();drill.locator(".case-check").click()
    assert "1/3 checked" in drill.locator(".targeted-status").inner_text()
    assert mixed_page.evaluate("localStorage.getItem('itil5-notebook-timed-v1')")==before_mixed
    mixed_ctx.close()
    print(engine,"native readiness / seven areas / genuine completed outcomes / score isolation PASS",flush=True)
    print(engine,"guided daily study mixed sources / actual completed attempt / distinct and score isolation PASS",flush=True)
    assert timed.locator(".timed-bloom-row").count()==2
    timed.locator(".timed-area-evidence > summary").click()
    assert timed.locator(".timed-evidence-area").count()==7
    assert timed.locator(".timed-review-next").count()==1
    study=timed.locator(".timed-study-session")
    assert study.get_attribute("data-plan-basis")=="completed-attempt"
    study.locator(":scope > summary").click()
    assert study.locator(".timed-study-item").count()==3
    assert sorted(study.locator(".timed-study-item").evaluate_all("els=>els.map(e=>e.dataset.planEvidence)"))==["correct-flagged","skipped","wrong"]
    area_weights=[12,4,4,16,2,1,1]
    cats=h[0]["summary"]["categories"]
    rank=sorted(range(7),key=lambda i:(-(cats[i]["wrong"]+cats[i]["skipped"]+cats[i]["correctFlagged"]),-area_weights[i],i))
    ranks={i+1:j for j,i in enumerate(rank)}
    gaps=sorted([e for e in h[0]["evidence"] if e["selected"]!=e["correct"] or e["flagged"]],key=lambda e:(ranks[e["category"]],e["selected"]==e["correct"],e["objective"]))
    study_ids=[e["objective"] for e in gaps]
    assert study.locator(".timed-study-item").evaluate_all("els=>els.map(e=>e.dataset.objective)")==study_ids
    assert study.locator(".timed-study-link").all_text_contents()==[i+" · "+lookup[i][3] for i in study_ids]
    assert study.evaluate("el=>el.scrollWidth<=el.clientWidth+1&&[...el.querySelectorAll('button')].every(b=>b.getBoundingClientRect().height>=43.9)")
    planner_before=saved_timed()
    assert timed.locator(".timed-area").count()==7
    assert sum(int(x.split("/")[0]) for x in timed.locator(".timed-area strong").all_text_contents())==38
    assert timed.locator(".timed-review-item").count()==3
    timed.locator(".timed-review-filter").select_option("all")
    assert timed.locator(".timed-review-item").count()==40
    item=timed.locator(f'.timed-review-item[data-question-id="{first}"]')
    item.locator(":scope > summary").click()
    q,order=expected[first]
    assert item.locator(".timed-rationale").all_text_contents()==[q["rationales"][src][0] for src in order]
    assert item.locator(".timed-review-option").evaluate_all("els=>els.map(x=>Number(x.dataset.choice))")==order
    repair=item.locator(".timed-learning")
    assert repair.get_attribute("data-objective")==q["objective"]
    assert repair.locator(".case-question").count()==0
    repair.locator(":scope > summary").click()
    repair.locator(".case-question").wait_for(state="visible")
    assert repair.locator(".case-question").get_attribute("data-case-objective")==q["objective"]
    assert repair.locator(".case-feedback").is_hidden()
    repair.locator(".timed-learning-note summary").click()
    assert repair.locator(".timed-learning-note p").is_visible()
    repair.locator(".case-choice").first.click()
    repair.locator(".case-check").click()
    assert repair.locator(".case-feedback").is_visible()
    assert repair.evaluate("el=>el.scrollWidth<=el.clientWidth+1&&[...el.querySelectorAll('button')].every(b=>b.getBoundingClientRect().height>=43.9)")
    assert saved_timed()==planner_before
    timed.locator(".timed-review-lang").last.click()
    assert item.get_attribute("open") is not None
    repair=item.locator(".timed-learning")
    assert repair.get_attribute("lang")=="my"
    repair.locator(":scope > summary").click()
    repair.locator(".case-question").wait_for(state="visible")
    assert repair.locator(".timed-learning-body").get_attribute("lang")=="my"
    assert repair.locator(".case-check").inner_text()=="အဖြေစစ်ပါ"
    repair.locator(".case-choice").first.click()
    repair.locator(".case-check").click()
    assert repair.locator(".case-feedback").is_visible()
    assert saved_timed()==planner_before
    print(engine,"post-submit inline bilingual concept repair / timed history unchanged PASS",flush=True)
    assert item.locator(".timed-rationale").all_text_contents()==[q["rationales"][src][1] for src in order]
    assert item.locator(".timed-rationale").first.get_attribute("lang")=="my"
    assert study.get_attribute("open") is not None
    assert study.locator(".timed-study-link").all_text_contents()==[i+" · "+lookup[i][4] for i in study_ids]
    assert saved_timed()==planner_before
    # Simulate only the V18 storage shape in this isolated browser test using the real completed UI attempt.
    timed.locator(".timed-close").click()
    page.evaluate("""()=>{const k='itil5-notebook-timed-v1',r=JSON.parse(localStorage.getItem(k));delete r.history;delete r.counts.C;r.revision=1;localStorage.setItem(k,JSON.stringify(r))}""")
    page.reload();resume_reading(page);timed=open_timed()
    assert timed.locator(".timed-score").inner_text()=="38/40"
    migrated=saved_timed()
    assert migrated["revision"]==2 and len(migrated["history"])==1 and migrated["counts"]["A"]=={"started":1,"completed":1}
    assert migrated["history"][0]["session"]==migrated["session"] and migrated["counts"]["C"]=={"started":0,"completed":0}
    timed.locator(".timed-close").click();page.reload();resume_reading(page);timed=open_timed()
    assert len(saved_timed()["history"])==1 and saved_timed()["counts"]==migrated["counts"]
    timed.locator(".timed-history-access").click()
    assert timed.locator(".timed-history-entry").count()==1
    assert timed.locator(".timed-form-scorecard").count()==4
    timed.locator(".timed-history-review").click()
    assert timed.locator(".timed-score").inner_text()=="38/40"
    timed.locator(".timed-another").click()
    timed.locator('[data-form="A"] .timed-form-start').click()
    assert saved_timed()["session"]["previouslyExposed"] and saved_timed()["session"]["priorCompleted"]==1
    assert timed.locator(".timed-history-access,.timed-history-entry,.timed-rationale,.timed-mastery,.timed-study-session").count()==0
    timed.locator(".timed-discard").click();timed.locator(".timed-cancel").click()
    assert saved_timed()["session"]["status"]=="active"
    timed.locator(".timed-discard").click();timed.locator(".timed-confirm-action").click()
    assert saved_timed()["session"] is None and saved_timed()["counts"]["A"]=={"started":2,"completed":1}
    assert len(saved_timed()["history"])==1
    # A repeat completion is recorded only by the real submission flow, not a synthetic result.
    timed.locator('[data-form="A"] .timed-form-start').click()
    qid=timed.locator(".timed-question").get_attribute("data-question-id")
    correct=amap[qid]["correct"]
    timed.locator(f'.timed-choice[data-choice="{correct}"]').click()
    timed.locator(".timed-flag").click()
    timed.locator(".timed-submit").click();timed.locator(".timed-confirm-action").click()
    assert timed.locator(".timed-score").inner_text()=="1/40"
    assert saved_timed()["counts"]["A"]=={"started":3,"completed":2}
    assert len(saved_timed()["history"])==2 and saved_timed()["history"][0]["session"]["priorCompleted"]==1
    assert saved_timed()["history"][0]["summary"]["overall"]["correctFlagged"]==1
    timed.locator(".timed-another").click()
    timed.locator('[data-form="B"] .timed-form-start').click()
    assert saved_timed()["counts"]["B"]=={"started":1,"completed":0}
    # Move the persisted wall-clock deadline into the past, preserving the original 60-minute duration.
    timed.locator(".timed-close").click()
    page.evaluate("""()=>{const k='itil5-notebook-timed-v1',r=JSON.parse(localStorage.getItem(k));r.session.startedAt=Date.now()-3601000;r.session.deadline=r.session.startedAt+3600000;localStorage.setItem(k,JSON.stringify(r))}""")
    page.reload();resume_reading(page);timed=open_timed()
    assert saved_timed()["session"]["reason"]=="expired"
    assert saved_timed()["counts"]["B"]=={"started":1,"completed":1}
    assert timed.locator(".timed-score").inner_text()=="0/40"
    study=timed.locator(".timed-study-session");study.locator(":scope > summary").click()
    assert study.locator(".timed-study-item").count()==5
    assert study.locator('.timed-study-item[data-plan-evidence="skipped"]').count()==5
    assert all(lookup[x][1]==4 for x in study.locator(".timed-study-item").evaluate_all("els=>els.map(e=>e.dataset.objective)"))
    assert len(saved_timed()["history"])==3
    assert [x["session"]["form"] for x in saved_timed()["history"]]==["B","A","A"]
    timed.locator(".timed-history-access").click()
    assert timed.locator(".timed-history-entry").count()==3
    assert timed.locator(".timed-history-entry").nth(1).inner_text().find("Repeat completion")>=0
    assert timed.locator(".timed-history-entry").nth(2).inner_text().find("First completion")>=0
    timed.locator(".timed-history-review").nth(2).click()
    assert timed.locator(".timed-score").inner_text()=="38/40"
    review_id=timed.locator(".timed-review-next").get_attribute("data-objective")
    timed.locator(".timed-close").click()
    assert original_reader==page.evaluate("()=>Object.fromEntries(['itil5-notebook-v1','itil5-notebook-exam-focus-v1','svc-learning-public-v1'].map(k=>[k,localStorage.getItem(k)]))")
    timed=open_timed()
    timed.locator(".timed-history-access").click();timed.locator(".timed-history-review").nth(2).click()
    plan=timed.locator(".timed-study-session")
    if plan.get_attribute("open") is None:plan.locator(":scope > summary").click()
    target=plan.locator(".timed-study-link").first.get_attribute("data-objective")
    plan.locator(".timed-study-link").first.click()
    assert not timed.is_visible() and page.locator(".spread").get_attribute("data-objective")==target and target==review_id
    # Bound history using completed submissions in this disposable browser, never fabricated user results.
    timed=open_timed()
    timed.locator(".timed-another").click()
    for k in range(10):
        timed.locator('[data-form="B"] .timed-form-start').click()
        timed.locator(".timed-submit").click();timed.locator(".timed-confirm-action").click()
        if k<9:timed.locator(".timed-another").click()
    retained=saved_timed()
    assert len(retained["history"])==12 and len({x["session"]["token"] for x in retained["history"]})==12
    assert retained["counts"]["B"]=={"started":11,"completed":11}
    timed.locator(".timed-history-access").click()
    assert timed.locator(".timed-history-entry").count()==12
    timed.locator(".timed-close").click()
    # Third form: preserve retained A/B evidence, validate shuffled C picks and rationales.
    before_c=saved_timed()
    timed=open_timed();timed.locator(".timed-another").click()
    assert timed.locator('[data-form="C"] .timed-form-start').is_visible()
    timed.locator('[data-form="C"] .timed-form-start').click()
    assert saved_timed()["counts"]["C"]=={"started":1,"completed":0}
    assert not saved_timed()["session"]["previouslyExposed"]
    cmap={q["id"]:q for q in forms["C"]}
    expected_c={}
    for i in range(40):
        qid=timed.locator(".timed-question").get_attribute("data-question-id")
        q=cmap[qid];order=timed.locator(".timed-choice").evaluate_all("els=>els.map(x=>Number(x.dataset.choice))")
        assert sorted(order)==[0,1,2,3] and timed.locator(".timed-stem").inner_text()==q["stem"]
        assert timed.locator(".timed-choice").all_text_contents()==[chr(65+j)+". "+q["options"][src] for j,src in enumerate(order)]
        expected_c[qid]=(q,order)
        timed.locator(f'.timed-choice[data-choice="{q["correct"]}"]').click()
        if i==0:
            first_c=qid
            timed.locator(".timed-flag").click()
            c_state=saved_timed()["session"]
            timed.locator(".timed-close").click();page.reload();resume_reading(page);timed=open_timed()
            assert saved_timed()["session"]==c_state
            assert timed.locator(".timed-choice").evaluate_all("els=>els.map(x=>Number(x.dataset.choice))")==order
            assert timed.locator(".timed-choice[aria-pressed=true]").count()==1 and timed.locator(".timed-flag").get_attribute("aria-pressed")=="true"
        assert timed.locator(".timed-learning,.timed-rationale,.timed-score,.timed-review-item,.timed-study-session,.timed-history-access").count()==0
        if i<39:timed.locator(".timed-next").click()
    assert len(expected_c)==40
    timed.locator(".timed-submit").click();timed.locator(".timed-confirm-action").click()
    assert timed.locator(".timed-score").inner_text()=="40/40"
    assert timed.locator(".timed-results").inner_text().find("Target not reached")>=0
    finished_c=saved_timed()
    assert finished_c["counts"]["C"]=={"started":1,"completed":1}
    assert finished_c["counts"]["A"]==before_c["counts"]["A"] and finished_c["counts"]["B"]==before_c["counts"]["B"]
    assert finished_c["history"][1:]==before_c["history"][:11]
    assert finished_c["history"][0]["summary"]["overall"]["correctFlagged"]==1
    assert timed.locator(".timed-review-item").count()==1
    item=timed.locator(f'.timed-review-item[data-question-id="{first_c}"]')
    item.locator(":scope > summary").click()
    q,order=expected_c[first_c]
    assert item.locator(".timed-rationale").all_text_contents()==[q["rationales"][src][0] for src in order]
    timed.locator(".timed-review-lang").last.click()
    assert item.locator(".timed-rationale").all_text_contents()==[q["rationales"][src][1] for src in order]
    study=timed.locator(".timed-study-session")
    if study.get_attribute("open") is None:study.locator(":scope > summary").click()
    assert study.locator('.timed-study-item[data-plan-evidence="correct-flagged"]').count()==1
    assert study.locator(".timed-study-item").count()==1
    timed.locator(".timed-history-access").click()
    assert timed.locator(".timed-form-scorecard").count()==4 and timed.locator(".timed-history-entry").count()==12
    timed.locator(".timed-close").click()
    print(engine,"120 timed questions / active A/B migration / Form C 40 keyed answers / reload / submit / history / bilingual review / repeat / discard / expiry / bounded history PASS",flush=True)
    # D is independently opened; prior A-C evidence must not be relabelled or rescored.
    timed=open_timed()
    timed.locator(".timed-another").click()
    prior_d=saved_timed()
    assert prior_d["counts"]["D"]=={"started":0,"completed":0}
    timed.locator('[data-form="D"] .timed-form-start').click()
    dmap={q["id"]:q for q in forms["D"]}
    styles=set()
    for i in range(40):
        qid=timed.locator(".timed-question").get_attribute("data-question-id")
        dquestion=dmap[qid]
        styles.add(dquestion["style"])
        assert timed.locator(".timed-question").get_attribute("data-question-style")==dquestion["style"]
        assert timed.locator(".timed-stem").is_visible() and timed.locator(".timed-stem").text_content().strip()==dquestion["stem"].strip()
        if dquestion["style"]=="list":assert timed.locator(".timed-stem").evaluate("el=>getComputedStyle(el).whiteSpace")== "pre-line"
        assert timed.locator(".timed-choice").count()==4
        assert timed.locator(".timed-rationale,.timed-learning,.format-trainer").count()==0
        timed.locator(f'.timed-choice[data-choice="{dquestion["correct"]}"]').click()
        if i<39:timed.locator(".timed-next").click()
    assert styles=={"standard","missing-word","list","negative"}
    assert saved_timed()["session"]["previouslyExposed"]==False
    timed.locator(".timed-submit").click();timed.locator(".timed-confirm-action").click()
    assert timed.locator(".timed-score").inner_text()=="40/40"
    new_d=saved_timed()
    assert new_d["history"][1:]==prior_d["history"][:11]
    assert all(new_d["counts"][f]==prior_d["counts"][f] for f in ["A","B","C"])
    timed.locator(".timed-another").click();timed.locator('[data-form="D"] .timed-form-start').click()
    assert saved_timed()["session"]["previouslyExposed"] and saved_timed()["counts"]["D"]=={"started":2,"completed":1}
    timed.locator(".timed-close").click()
    print(engine,"Form D 40 keyed answers across four formats / A-C history immutable / D exposure repeat PASS",flush=True)

    ctx.close()
    # Existing prior wording is reconstructed from verified V40 fingerprints; no answers or exposure reset.
    for form,objective_key,old_hash in (("A","A-30",2424839374),("C","C-03",139736626)):
        compat_ctx=browser.new_context(viewport={"width":390,"height":844})
        page=compat_ctx.new_page();page.goto(url+"?v=46");resume_reading(page)
        timed=open_timed()
        timed.locator(f'[data-form="{form}"] .timed-form-start').click()
        for _ in range(40):
            if timed.locator(".timed-question").get_attribute("data-question-id")==objective_key:break
            timed.locator(".timed-next").click()
        assert timed.locator(".timed-question").get_attribute("data-question-id")==objective_key
        current_q=next(q for q in forms[form] if q["id"]==objective_key)
        original_q=page.evaluate("(id)=>window.NOTEBOOK_TIMED_LEGACY_V40[id]",objective_key)
        timed.locator(f'.timed-choice[data-choice="{current_q["correct"]}"]').click()
        timed.locator(".timed-flag").click()
        timed.locator(".timed-close").click()
        # Seed only the existing active record with the exact earlier source fingerprint, retaining its real UI choices and deadline.
        page.evaluate("""fp=>{const k='itil5-notebook-timed-v1',r=JSON.parse(localStorage.getItem(k));r.session.fingerprint=fp;localStorage.setItem(k,JSON.stringify(r))}""",old_hash)
        prior_active=saved_timed()["session"]
        page.reload();resume_reading(page);timed=open_timed()
        assert saved_timed()["session"]==prior_active and timed.locator(".timed-stem").inner_text()==original_q["stem"]
        assert timed.locator(".timed-choice[aria-pressed=true]").get_attribute("data-choice")==str(current_q["correct"])
        assert timed.locator(".timed-flag").get_attribute("aria-pressed")=="true"
        order=timed.locator(".timed-choice").evaluate_all("els=>els.map(x=>Number(x.dataset.choice))")
        assert timed.locator(".timed-choice").all_text_contents()==[chr(65+j)+". "+original_q["options"][src] for j,src in enumerate(order)]
        assert "Continuing your previous version" in timed.inner_text()
        timed.locator(".timed-submit").click();timed.locator(".timed-confirm-action").click()
        assert timed.locator(".timed-score").inner_text()=="1/40" and timed.locator(".timed-prior-edition").is_visible()
        original_result=saved_timed()["history"][0]
        assert original_result["session"]["fingerprint"]==old_hash
        timed.locator(".timed-close").click()
        page.reload();resume_reading(page);timed=open_timed()
        assert timed.locator(".timed-score").inner_text()=="1/40" and saved_timed()["history"][0]==original_result
        old_item=timed.locator(f'.timed-review-item[data-question-id="{objective_key}"]')
        old_item.locator(":scope > summary").click()
        assert old_item.locator(".timed-stem").inner_text()==original_q["stem"]
        assert old_item.locator(".timed-rationale").all_text_contents()==[original_q["rationales"][src][0] for src in order]
        timed.locator(".timed-close").click()
        ensure_toolbar(page);page.locator("#tools button").first.click();page.locator(".readiness-access").click()
        assert page.locator(".readiness-score").inner_text()=="1/40" and "Earlier wording" in page.locator(".readiness-native").inner_text()
        assert page.locator(".targeted-body").count()==0
        page.locator(".readiness-action").click()
        timed=page.locator("#timed-practice")
        timed.locator(".timed-another").click()
        timed.locator(f'[data-form="{form}"] .timed-form-start').click()
        assert saved_timed()["session"]["previouslyExposed"] and saved_timed()["counts"][form]=={"started":2,"completed":1}
        assert saved_timed()["session"]["fingerprint"]!=old_hash and saved_timed()["history"][0]==original_result
        compat_ctx.close()
    print(engine,"V40 A/C active resume with original wording / immutable historical score and rationale / readiness separation / V41 repeat exposure PASS",flush=True)
    if engine=="chromium":
        legacy=True
        ctx=browser.new_context(viewport={"width":390,"height":844})
        page=ctx.new_page();page.goto(url)
        assert page.locator("#old-shell").is_visible()
        page.evaluate("navigator.serviceWorker.ready")
        page.wait_for_function("navigator.serviceWorker.controller !== null")
        page.evaluate("""()=>localStorage.setItem('itil5-notebook-v1',JSON.stringify({id:'1.1.4',lang:'en',theme:'night'}))""")
        page.reload();assert page.locator("#old-shell").is_visible()
        legacy=False
        # This query must bypass the old cached index and versioned JS/CSS must bypass old assets.
        page.goto(url+"?v=46");resume_reading(page)
        page.wait_for_function("""async()=>{const keys=await caches.keys();return keys.includes('itil5notebook-shell-v46')&&!keys.includes('itil5notebook-shell-v3')}""")
        # Cache deletion precedes clients.claim; wait for the actual controlling worker's response.
        page.wait_for_function("""()=>new Promise(resolve=>{const worker=navigator.serviceWorker.controller;if(!worker){resolve(false);return}const channel=new MessageChannel();const timer=setTimeout(()=>{channel.port1.close();resolve(false)},250);channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();resolve(e.data.release==='46')};worker.postMessage({type:'notebook-version'},[channel.port2])})""")
        page.wait_for_load_state("load")
        assert page.locator('meta[name="notebook-release"]').get_attribute("content")=="46"
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.4"
        assert page.locator("html").get_attribute("data-theme")=="night"
        assert page.locator(".reader-dock,.binding").count()==0
        assert page.locator(".leaf").first.evaluate("el=>getComputedStyle(el).fontFamily").lower().find("system-ui")>=0
        page.goto(url);resume_reading(page);assert page.locator(".spread").get_attribute("data-objective")=="1.1.4"
        network_down=True;ctx.set_offline(True);page.goto(url+"?v=46");resume_reading(page)
        assert page.locator(".spread").get_attribute("data-objective")=="1.1.4"
        ensure_toolbar(page)
        page.locator("#tools button").first.click();page.locator(".glossary-access").click()
        assert page.locator(".glossary-card").count()==108
        page.locator(".glossary-search").fill("Utility")
        card=page.locator('.glossary-card[data-glossary-id="utility"]')
        card.locator("summary").click()
        target=card.locator(".recap-objective-link").first.inner_text()
        card.locator(".recap-objective-link").first.click()
        assert page.locator(".spread").get_attribute("data-objective")==target
        assert not page.locator("#toc").is_visible()
        ensure_toolbar(page);page.locator("#tools button").first.click();page.locator(".glossary-access").click()
        page.locator(".glossary-atlas").click()
        assert page.locator(".module-practice-roster").get_attribute("open") is not None
        assert page.locator(".atlas-card").count()==34
        ensure_toolbar(page)
        page.locator("#tools button").first.click()
        deep_id=page.evaluate("window.NOTEBOOK_DEEP_LESSONS[0][0]")
        page.locator(".toc-search").fill(deep_id)
        page.locator(".toc-page").click()
        page.locator(".deep-lesson > summary").click()
        assert page.locator(".deep-lesson-body > section p").count()==3
        assert page.locator(".deep-explanation p").is_visible()
        page.locator(".objective-practice > summary").click()
        question=page.locator(".objective-practice .case-question")
        assert question.locator(".case-choice").count()==4
        question.locator(".case-choice").first.click()
        question.locator(".case-check").click()
        assert question.locator(".case-feedback").is_visible()
        timed=open_timed()
        timed.locator('[data-form="B"] .timed-form-start').click()
        assert timed.locator(".timed-choice").count()==4
        timed.locator(".timed-choice").first.click()
        assert saved_timed()["session"]["status"]=="active"
        timed.locator(".timed-close").click()
        page.reload();resume_reading(page);timed=open_timed()
        assert timed.locator(".timed-choice[aria-pressed=true]").count()==1
        assert timed.locator(".timed-rationale").count()==0
        timed.locator(".timed-close").click()
        timed=open_timed()
        timed.locator(".timed-submit").click();timed.locator(".timed-confirm-action").click()
        timed.locator(".timed-history-access").click()
        assert timed.locator(".timed-history-entry").count()==1
        timed.locator(".timed-history-review").click()
        assert timed.locator(".timed-score").is_visible()
        study=timed.locator(".timed-study-session")
        if study.get_attribute("open") is None:study.locator(":scope > summary").click()
        assert study.locator(".timed-study-item").count()==5
        assert study.get_attribute("data-plan-basis")=="completed-attempt"
        timed.locator(".timed-close").click()
        timed=open_timed();timed.locator(".timed-another").click();timed.locator('[data-form="C"] .timed-form-start').click()
        assert timed.locator(".timed-question").get_attribute("data-question-id").startswith("C-")
        timed.locator(".timed-choice").first.click();timed.locator(".timed-close").click()
        page.reload();resume_reading(page);timed=open_timed()
        assert timed.locator(".timed-choice[aria-pressed=true]").count()==1 and timed.locator(".timed-rationale").count()==0
        timed.locator(".timed-close").click()
        ensure_toolbar(page);page.locator("#tools button").first.click();page.locator(".applied-access").click()
        assert page.locator(".applied-exercise").count()==12
        matrix=page.locator("#toc .lifecycle-context")
        assert matrix.count()==1
        matrix.locator(":scope > summary").click()
        assert matrix.locator(".context-row").count()==8 and matrix.locator(".context-cell dd").count()==32
        assert matrix.locator(".context-row").first.is_visible()
        matrix.locator(":scope > summary").click()
        first_ex=page.locator(".applied-exercise").first
        first_ex.locator(":scope > summary").click();first_ex.locator(".applied-reveal > summary").click()
        assert first_ex.locator(".applied-reasoning").is_visible()
        target=first_ex.locator(".recap-objective-link").first.inner_text()
        first_ex.locator(".recap-objective-link").first.click()
        assert page.locator(".spread").get_attribute("data-objective")==target
        ensure_toolbar(page);page.locator("#tools button").first.click();page.locator(".clinic-access").click()
        assert page.locator("#toc .clinic-entry").count()==16
        first_clinic=page.locator("#toc .clinic-entry").first
        first_clinic.locator(":scope > summary").click();first_clinic.locator(".clinic-reveal > summary").click()
        assert first_clinic.locator(".clinic-answer").is_visible()
        target=first_clinic.locator(".recap-objective-link").first.inner_text()
        first_clinic.locator(".recap-objective-link").first.click()
        assert page.locator(".spread").get_attribute("data-objective")==target and page.locator(".precision-clinic").count()==1
        ensure_toolbar(page);page.locator("#tools button").first.click();page.locator(".next-steps-access").click()
        assert page.locator(".next-steps-card").count()==4
        assert page.locator("#toc").get_attribute("data-view")=="next-steps"
        page.locator(".next-steps-head .icon-control").last.click()
        ensure_toolbar(page);page.locator("#tools button").first.click();page.locator(".daily-access").click()
        assert page.locator(".daily-item").count()>0 and page.locator(".daily-card").is_visible()
        page.locator(".daily-head .icon-control").last.click()
        ensure_toolbar(page);page.locator("#tools button").first.click();page.locator(".readiness-access").click()
        assert page.locator(".readiness-native").is_visible() and page.locator(".readiness-external").is_visible()
        page.locator(".readiness-head .icon-control").last.click()
        print("chromium stale v3 install → versioned v46 → offline glossary + atlas + deep lesson + objective practice + timed history + applied exercises + precision clinic PASS",flush=True)
        ctx.close();network_down=False
    browser.close()
server.shutdown()
