const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const root = process.cwd();
const names = ['enterprise-infrastructure','nationwide-ipvpn','squid-digital-field','pgmf-core-banking','windows-endpoint-management','pgmf-inhouse-applications','pgmf-it-governance','pgmf-digital-transformation','core-banking','digital-payments'];
const expected = [1,4,1,1,1,0,0,0,0,0];
const out = path.resolve(process.env.QA_OUTPUT || 'qa-artifacts');
fs.mkdirSync(out,{recursive:true});
const mime = {'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.pdf':'application/pdf'};
const server = http.createServer((req,res)=>{
  const p = path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  const f = p===root ? path.join(root,'index.html') : p;
  if (!f.startsWith(root+path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) {res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(f)] || 'application/octet-stream'});
  fs.createReadStream(f).pipe(res);
});
(async()=>{
  let browser;
  try {
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const origin='http://127.0.0.1:'+server.address().port;
    browser=await chromium.launch({headless:true});
    const issues=[], report=[];
    for (const [i,name] of names.entries()) {
      const rel='projects/'+name+'.html';
      assert.equal(fs.readFileSync(rel,'utf8'),fs.readFileSync('portfolio-src/'+rel,'utf8'),name+' source parity');
      for (const [width,height] of [[1440,900],[390,844],[320,760]]) {
        const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
        page.on('pageerror',e=>issues.push(name+' '+width+' JS: '+e.message));
        const response=await page.goto(origin+'/'+rel,{waitUntil:'load'});
        assert.equal(response.status(),200);
        await page.evaluate(()=>document.fonts.ready);
        const result=await page.evaluate(()=>{
          const bad=[];
          if(document.documentElement.scrollWidth>innerWidth+2)bad.push('document horizontal overflow');
          const svgs=[...document.querySelectorAll('svg.technical-svg')];
          const details=[...document.querySelectorAll('.text-diagram')];
          for(const [i,svg] of svgs.entries()){
            const vb=svg.viewBox.baseVal;
            const rect=svg.getBoundingClientRect();
            if(rect.width<=0||rect.height<=0)bad.push('SVG '+i+' invisible');
            const wrapper=svg.closest('.technical-visual');
            if(!wrapper||wrapper.tabIndex!==0)bad.push('SVG '+i+' missing accessible scroll');
            if(wrapper&&wrapper.scrollWidth>wrapper.clientWidth+2)bad.push('SVG '+i+' default overview clipped');
            const toggle=wrapper?.previousElementSibling?.previousElementSibling;
            if(!toggle||toggle.type!=='checkbox'||toggle.checked)bad.push('SVG '+i+' missing unchecked zoom toggle');
            if(toggle&&innerWidth<=650){
              toggle.click();
              if(wrapper.scrollWidth<=wrapper.clientWidth+2)bad.push('SVG '+i+' full-size mode did not expand');
              wrapper.scrollLeft=wrapper.scrollWidth;
              if(wrapper.scrollLeft<=0)bad.push('SVG '+i+' full-size mode not scrollable');
              toggle.click();wrapper.scrollLeft=0;
              if(wrapper.scrollWidth>wrapper.clientWidth+2)bad.push('SVG '+i+' overview not restored');
            }
            for(const t of svg.querySelectorAll('text')){
              const b=t.getBBox();
              if(b.x<vb.x-1||b.y<vb.y-1||b.x+b.width>vb.x+vb.width+1||b.y+b.height>vb.y+vb.height+1)bad.push('SVG '+i+' clipped label: '+t.textContent);
            }
            const labels=[...svg.querySelectorAll('text')].map(t=>({text:t.textContent,b:t.getBBox()}));
            for(let a=0;a<labels.length;a++)for(let b=a+1;b<labels.length;b++){
              const x=labels[a].b,y=labels[b].b;
              if(Math.min(x.x+x.width,y.x+y.width)-Math.max(x.x,y.x)>3 && Math.min(x.y+x.height,y.y+y.height)-Math.max(x.y,y.y)>3)bad.push('SVG '+i+' label overlap: '+labels[a].text+' / '+labels[b].text);
            }
            for(const marker of svg.querySelectorAll('[marker-end]')){
              const ref=marker.getAttribute('marker-end').match(/^url\(#(.+)\)$/);
              if(!ref||!document.getElementById(ref[1]))bad.push('SVG '+i+' unresolved marker');
            }
          }
          return {count:svgs.length,details:details.length,bad};
        });
        if(result.count!==expected[i])issues.push(name+' '+width+' diagram count '+result.count);
        issues.push(...result.bad.map(s=>name+' '+width+' '+s));
        if(expected[i]>0){
          if(result.details<1)issues.push(name+' missing text fallback');
          const disclosure=page.locator('.text-diagram summary').first();await disclosure.click();assert.equal(await disclosure.locator('..').getAttribute('open'),'');
          await disclosure.click();
        }else if(name==='pgmf-inhouse-applications'){
          assert.equal(await page.locator('.scope-grid > div').count(),2);
          const stacks=await page.locator('.scope-grid .app-stack').allTextContents();
          assert.equal(stacks.length,2);
          assert.ok(stacks[0].includes('C# · .NET · ASP.NET · JavaScript · Microsoft SQL Server'));
          assert.ok(stacks[1].includes('PHP · JavaScript · MySQL'));
          assert.equal(await page.locator('.lifecycle > div').count(),4);
          assert.equal(await page.locator('.ppi-flow .arch-node').count(),4);
          assert.ok((await page.locator('.ppi-flow').textContent()).includes('Field loan officers & MIS officers'));
          assert.ok((await page.locator('.ppi-flow').textContent()).includes('Reporting and analysis'));
          assert.ok((await page.locator('article.detail').textContent()).includes('developed specifically for PGMF'));
          assert.ok((await page.locator('article.detail').textContent()).includes('Related program context — LIFT and MARC'));
          assert.ok((await page.locator('article.detail').textContent()).includes('not evidence that MARC or its partner institutions used my particular application'));
          assert.ok((await page.locator('article.detail').textContent()).includes('subsequent adoption after my departure is unknown'));
          assert.equal(await page.locator('table[aria-label="Confirmed asset management record categories"] tbody tr').count(),5);
          assert.ok((await page.locator('table[aria-label="Confirmed asset management record categories"]').textContent()).includes('Budget used to purchase each asset'));
          assert.ok((await page.locator('.scope-grid').textContent()).includes('IT Asset & Equipment Lifecycle Management'));
          assert.ok((await page.locator('article.detail').textContent()).includes('hosted centrally and used by the entire IT team'));
          const visible=await page.locator('.scope-grid').isVisible();if(!visible)issues.push(name+' missing application scope');
          const home=await page.request.get(origin+'/index.html');assert.ok(home.ok());
          assert.ok((await home.text()).includes('href="projects/pgmf-inhouse-applications.html"'),'homepage case study link');
        }else if(name==='pgmf-it-governance'){
          assert.equal(await page.locator('.scope-metrics > div').count(),4);
          assert.deepEqual(await page.locator('.scope-metrics strong').allTextContents(),['4,500+','116','13','4']);
          assert.equal(await page.locator('.governance-grid:not(.support-model) > div').count(),6);
          assert.equal(await page.locator('.support-model > div').count(),3);
          assert.equal(await page.locator('.support-model .arch-row .arch-node').count(),2);
          assert.ok((await page.locator('.support-model').textContent()).includes('nine field IT officers in total'));
          assert.ok((await page.locator('article.detail').textContent()).includes('email, telephone and group communications'));
          assert.equal(await page.locator('table[aria-label="Documented policy and standardization deliverables"] tbody tr').count(),3);
          assert.equal(await page.locator('.related a').count(),6);
          assert.ok(await page.locator('.governance-grid:not(.support-model)').isVisible());
          assert.ok(await page.locator('.support-model').isVisible());
          assert.ok((await page.locator('article.detail').textContent()).includes('Evaluated Spiceworks and Jira for ticketing'));
          const controls=page.locator('table[aria-label="Regional IT operations controls"]');
          assert.equal(await controls.locator('tbody tr').count(),5);
          assert.deepEqual(await controls.locator('tbody th').allTextContents(),['Weekly reports','Monthly reports','Site visit plans','Preventive maintenance schedules','Standard operating procedures (SOPs)']);
          assert.ok(await controls.isVisible());
          const financial=page.locator('table[aria-label="IT financial planning and procurement responsibilities"]');
          assert.equal(await financial.locator('tbody tr').count(),4);
          assert.deepEqual(await financial.locator('tbody th').allTextContents(),['Annual IT budget','CAPEX planning','OPEX planning','Procurement technical evaluation']);
          assert.ok(await financial.isVisible());
          const risk=page.locator('table[aria-label="Technology risk management responsibilities"]');
          assert.equal(await risk.locator('tbody tr').count(),4);
          assert.deepEqual(await risk.locator('tbody th').allTextContents(),['IT risk register','Risk assessment','Mitigation planning','Risk Management Committee']);
          assert.ok(await risk.isVisible());
          const continuity=page.locator('table[aria-label="Business continuity and disaster recovery responsibilities"]');
          assert.equal(await continuity.locator('tbody tr').count(),2);
          assert.deepEqual(await continuity.locator('tbody th').allTextContents(),['Disaster Recovery Plan (DRP)','Business Continuity Plan (BCP)']);
          assert.ok(await continuity.isVisible());
          const home=await page.request.get(origin+'/index.html');assert.ok(home.ok());
          assert.ok((await home.text()).includes('href="projects/pgmf-it-governance.html"'),'homepage governance link');
        }
        if(name==='pgmf-digital-transformation'){
          assert.equal(await page.locator('.program-workstreams > article').count(),7);
          assert.equal(await page.locator('.scope-metrics > div').count(),4);
          assert.equal(await page.locator('.program-outcomes > div').count(),4);
          assert.deepEqual(await page.locator('.program-workstreams a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),names.slice(0,7).map(n=>n+'.html'));
          const home=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
          await home.goto(origin+'/index.html',{waitUntil:'load'});
          assert.ok(await home.locator('.program-overview').isVisible());
          assert.equal(await home.locator('.program-overview a').getAttribute('href'),'projects/pgmf-digital-transformation.html');
          if(await home.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))issues.push('homepage '+width+' horizontal overflow');
          await home.screenshot({path:path.join(out,'homepage-'+width+'.png'),fullPage:true});
          await home.close();
        }else if(name==='core-banking'){
          assert.equal(await page.locator('.project-facts dd').first().textContent(),'IT Manager (2019–2020)');
          assert.ok((await page.locator('article.detail').textContent()).includes('existing core banking platform during my tenure was Temenos T24'));
          assert.ok((await page.locator('article.detail').textContent()).includes('target product name and final migration outcome remain unverified'));
          assert.equal(await page.locator('.governance-grid > div').count(),6);
          assert.equal(await page.locator('table[aria-label="Fullerton data and continuity scope"] tbody tr').count(),5);
          assert.ok((await page.locator('article.detail').textContent()).includes('My primary responsibilities were IT operations, MIS support, data migration and project implementation'));
          assert.ok(!(await page.locator('article.detail').textContent()).includes('direct development of ETL'));
          assert.ok(await page.locator('figure[aria-label="Fullerton functional responsibility model"]').isVisible());
          const home=await page.request.get(origin+'/index.html');
          assert.ok((await home.text()).includes('href="projects/core-banking.html"'));
        }else if(name==='digital-payments'){
          assert.equal(await page.locator('.project-facts dd').first().textContent(),'Head of IT & MIS (2020–2022)');
          assert.equal(await page.locator('.governance-grid > div').count(),6);
          assert.equal(await page.locator('table[aria-label="Hayman IT and MIS governance responsibilities"] tbody tr').count(),5);
          assert.ok(await page.locator('figure[aria-label="Hayman digital capability model"]').isVisible());
          assert.ok((await page.locator('article.detail').textContent()).includes('did not progress beyond the internal demo stage'));
          const vpn=page.locator('figure[aria-label="Hayman private APN and VPN connectivity model"]');
          assert.ok(await vpn.isVisible());
          assert.ok((await vpn.textContent()).includes('FortiGate 30E-3G4G-INTL'));
          assert.ok((await vpn.textContent()).includes('LTE router / firewall'));
          assert.ok((await page.locator('article.detail').textContent()).includes('The head office firewall was Fortinet FortiGate 200E'));
          assert.ok((await vpn.textContent()).includes('Head office · FortiGate 200E'));
          for(const term of ['MikroTik Cloud Core Router (CCR)','MPT internet','Telenor internet','Central VPN & internet gateway'])assert.ok((await vpn.textContent()).includes(term));
          assert.equal(await page.locator('table[aria-label="Hayman network continuity measures"] tbody tr').count(),5);
          assert.ok((await page.locator('article.detail').textContent()).includes('Synology network-attached storage (NAS) services were available'));
          const nas=page.locator('figure[aria-label="Hayman local storage and backup responsibilities"]');
          assert.ok(await nas.isVisible());
          for(const term of ['File sharing','Centralized backup','Musoni cloud CBS','Offline CBS database copies'])assert.ok((await nas.textContent()).includes(term));
          assert.ok((await page.locator('article.detail').textContent()).includes('higher-tier model than the CCR1036'));
          assert.ok((await page.locator('article.detail').textContent()).includes('not an assertion of installed equipment'));
          assert.ok(!(await vpn.textContent()).includes('Teltonika RUT950'));
          assert.ok(!(await page.locator('article.detail').textContent()).includes('FortiGate 40F-3G4G'));
          assert.ok((await page.locator('article.detail').textContent()).includes('Hardware model confirmed by firsthand implementation experience'));
          assert.ok((await vpn.textContent()).includes('Telenor private APN SIM'));
          assert.ok((await page.locator('article.detail').textContent()).includes('not independently verified live integrations with all five providers'));
          assert.ok((await page.locator('article.detail').textContent()).includes('Wave Money integration was implemented during my tenure'));
          const providers=page.locator('table[aria-label="Hayman payment evidence and attribution"]');
          assert.deepEqual(await providers.locator('tbody th').allTextContents(),['Wave Money','Ongo','KBZPay','Citizens Pay','AYA Pay']);
          assert.equal(await providers.locator('tbody tr').count(),5);
          assert.ok(await providers.locator('tbody tr').evaluateAll(rows=>rows.every(r=>r.querySelector('a[href^="https://"]'))));
          assert.equal(await page.locator('.scope-metrics > div').count(),4);
          const home=await page.request.get(origin+'/index.html');assert.ok((await home.text()).includes('href="projects/digital-payments.html"'));
        }else{
          assert.equal(await page.locator('a[aria-label="View PGMF program overview"]').getAttribute('href'),'pgmf-digital-transformation.html');
        }
        const links=await page.locator('a[href]').evaluateAll(as=>as.map(a=>a.href).filter(u=>u.startsWith(location.origin)));
        for(const url of new Set(links)){if(!(await fetch(url)).ok)issues.push('broken local link '+url);}
        await page.screenshot({path:path.join(out,name+'-'+width+'.png'),fullPage:true});
        for(const [j,svg] of (await page.locator('svg.technical-svg').all()).entries())if(width===1440)await svg.screenshot({path:path.join(out,name+'-diagram-'+(j+1)+'.png')});
        report.push({name,width,diagrams:result.count,issues:result.bad});await page.close();
      }
    }
    fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({report,issues},null,2));
    console.log(JSON.stringify({pages:report.length,diagramChecks:report.reduce((n,r)=>n+r.diagrams,0),issues},null,2));
    assert.equal(issues.length,0,issues.join('\n'));
  }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
