// Captures only synthetic examples from the local built application, with no network or form submission.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const output=resolve(process.argv[2]||'.tmp/readme-screens');
mkdirSync(output,{recursive:true});
const options={chromiumSandbox:true};
if(!existsSync(chromium.executablePath())&&process.platform==='darwin')options.channel='chrome';
const browser=await chromium.launch(options);
const routes=new Map([['/index.html','dist/index.html'],['/setup-preview.html','dist/setup-preview.html'],['/install.html','dist/install.html'],['/mail-guide.html','dist/mail-guide.html'],['/collection.html','dist/collection.html']]);
try {
 for(const lang of ['en','ja']){
  const ctx=await browser.newContext({viewport:{width:1440,height:960},locale:lang==='ja'?'ja-JP':'en-US',offline:true,serviceWorkers:'block'});
  const page=await ctx.newPage(); const errors=[];let writes=0;
  page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(15000);
  await page.route('**/*',r=>{const u=new URL(r.request().url());if(!['GET','HEAD'].includes(r.request().method())){writes++;return r.abort()};const local=routes.get(u.pathname);return u.origin==='https://demo.invalid'&&local?r.fulfill({contentType:'text/html; charset=utf-8',body:readFileSync(local)}):r.abort()});
  const click=async a=>page.locator(`[data-act="${a}"]:visible`).first().click();
  const snap=async (name,locator)=>{await page.evaluate(()=>document.fonts.ready); const path=resolve(output,`${name}-${lang}.png`);if(locator)await locator.screenshot({path,animations:'disabled'});else await page.screenshot({path,animations:'disabled'});console.log(path)};
  await page.goto(`https://demo.invalid/index.html?ui=${lang}`);await page.locator('#mount .pf-card').waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'),lang);
  const openTemplates=async()=>{await page.locator('#project').click();await page.locator('dialog [data-act=templates]').click();await page.locator('dialog #language').selectOption(lang)};
  const choose=async name=>{await page.locator('#find-template').fill(name);const chosen=page.locator('.template-card:visible button[data-sample]').first();await chosen.waitFor();await chosen.click();await page.locator('#sample-form .pf-card').waitFor();assert.equal(await page.locator('#sample-form .pf-card').evaluate(e=>e.closest('[lang]')?.lang||document.documentElement.lang),lang)};
  await openTemplates();await snap('templates');
  const examples=lang==='en'?['Enterprise','Conference']:['ヘアサロンの予約','温泉旅館の宿泊相談'];
  await choose(examples[0]);
  await page.locator('#return-list').click();await choose(examples[1]);
  await page.locator('#whole').click();await page.locator('#apply-template').click();await page.locator('dialog[open]').waitFor({state:'hidden'});await page.setViewportSize({width:1440,height:960});await snap('editor');
  await click('preview'); await page.setViewportSize({width:390,height:844});await snap('mobile');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.setViewportSize({width:1440,height:960});await click('preview');await click('export');await snap('export');await page.locator('dialog [data-act=close]:visible').click();
  await page.goto(`https://demo.invalid/collection.html?ui=${lang}`);await page.locator('#example .pf-card').waitFor();
  for (const [i,name] of examples.entries()){
   const index=await page.locator('#jump option').evaluateAll((opts,name)=>opts.findIndex(o=>o.textContent.trim().toLowerCase()===name.toLowerCase()),name);assert.ok(index>=0,`Missing ${name}`);await page.locator('#jump').selectOption({index});await snap(`template-${i+1}`,page.locator('#example .pf-card'));
  }
  await page.goto('https://demo.invalid/setup-preview.html');await page.locator('#language').waitFor();if(await page.locator('html').getAttribute('lang')!==lang)await page.locator('#language').selectOption(lang);assert.equal(await page.locator('html').getAttribute('lang'),lang);await page.locator('[value=smtp]').check();await snap('setup');await page.locator('#integration summary').click();await snap('turnstile',page.locator('#integration'));
  await page.goto('https://demo.invalid/install.html?ui='+lang);assert.equal(await page.locator('html').getAttribute('lang'),lang);await snap('install');
  await page.goto('https://demo.invalid/mail-guide.html?ui='+lang);assert.equal(await page.locator('html').getAttribute('lang'),lang);await snap('mail-help');
  assert.deepEqual(errors,[]);assert.equal(writes,0);await ctx.close();
 }
 console.log('README screenshots: 20 authentic local screenshots; no external requests or POSTs.');
} finally {await browser.close()}
