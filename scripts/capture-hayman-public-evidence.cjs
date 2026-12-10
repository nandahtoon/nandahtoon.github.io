const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
(async()=>{
  const out='hayman-public-evidence';
  fs.mkdirSync(out,{recursive:true});
  const results=[];
  const browser=await chromium.launch({headless:true});
  try{
    for(const [name,url,phrase] of [
      ['musoni-client-app','https://musonisystem.com/hayman-microfinance-launch-client-mobile-banking-app-on-musoni-apis/','Nanda Htoon'],
      ['musoni-dfa-rollout','https://musonisystem.com/hayman-commence-musoni-dfa-rollout/','Hayman'],
      ['hayman-citizens-pay','https://hayman-capital.com.mm/blog/hayman-microfinance-partners-up-with-citizens-pay','Citizens'],
      ['ongo-partnership','https://www.findevgateway.org/news/myanmar-hayman-microfinance-ongo-launch-digital-loan-repayment-service','Hayman'],
      ['wave-repayment','https://www.wavemoney.com.mm/mm/promotion/wave_mfi_july_sept_2026/','Hayman']
    ]){
      const page=await browser.newPage({viewport:{width:1365,height:1000},deviceScaleFactor:1});
      try{
        const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
        if(!response||!response.ok())throw Error('HTTP '+response?.status());
        await page.locator('body').waitFor({state:'visible'});
        const body=await page.locator('body').innerText();
        if(!body.toLowerCase().includes(phrase.toLowerCase()))throw Error('expected source text not found');
        await page.screenshot({path:path.join(out,name+'.png'),fullPage:true,timeout:20000});
        results.push({name,url,finalUrl:page.url(),capturedAt:new Date().toISOString(),status:'captured',visualReview:'pending'});
      }catch(e){results.push({name,url,status:'not captured',reason:e.message});}
      finally{await page.close();}
    }
  }finally{await browser.close();}
  fs.writeFileSync(path.join(out,'web-capture-manifest.json'),JSON.stringify(results,null,2));
  for(const r of results)console.log(r.name+': '+r.status+(r.reason?' — '+r.reason:''));
})().catch(e=>{console.error(e);process.exitCode=1;});
