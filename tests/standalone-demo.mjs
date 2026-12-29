import { chromium } from "playwright";
import { strings,languages,landing } from "../src/standalone-demo/site-locales.js";
import { readFileSync } from "node:fs";
import { extname } from "node:path";
import assert from "node:assert/strict";
const base=".tmp/standalone-demo/";
const browser=await chromium.launch(process.argv.includes("--system-chrome")?{channel:"chrome",chromiumSandbox:true}:{});
try{
 const page=await browser.newPage({offline:true,serviceWorkers:"block",viewport:{width:1280,height:900}});
 const unexpected=[],errors=[];
 let requests=[];
 page.on("pageerror",error=>errors.push(error.message));
 page.on("request",request=>requests.push(request));
 await page.route("**/*",route=>{
  const u=new URL(route.request().url());
  if(u.origin!=="https://demo.invalid"||route.request().method()!=="GET"){unexpected.push(u.href);return route.abort();}
  const path=u.pathname.slice(1);
  const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".png":"image/png"};
  if(!mime[extname(path)]||!/^([a-zA-Z0-9_.-]+\/)*[a-zA-Z0-9_.-]+$/.test(path)){unexpected.push(u.href);return route.abort();}
  return route.fulfill({contentType:mime[extname(path)],body:readFileSync(base+path)});
 });
 const checkNavigation=async(lang)=>{
  const header=page.locator(".pf-site-header");
  await header.locator(".pf-site-github").waitFor();
  assert.equal(await header.locator(".pf-site-brand svg").count(),1);
  assert.equal(await header.locator(".pf-site-page-links a").count(),6);
  assert.equal(await header.locator("select option").count(),9);
  assert.equal(await header.locator("select").inputValue(),lang);
  assert.equal(await header.locator(".pf-site-github").getAttribute("href"),"https://github.com/takumi-dev/portable-form-builder");
  assert.equal(await header.locator(".pf-site-cta").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(18, 68, 250)");
  assert.equal(await header.locator('a[href*="templates/"]').evaluate(el=>new URL(el.href).pathname),"/templates/"+lang+".html");
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 };
 for(const [lang] of languages){
  const a=strings(lang);assert.equal(a.length,42);
  await page.goto("https://demo.invalid/index.html?lang="+lang);
  await page.locator("nav select").waitFor();
  assert.equal(await page.locator("html").getAttribute("lang"),lang);
  assert.equal(await page.locator("nav select").locator("option").count(),9);
  await checkNavigation(lang);
  assert.equal(await page.locator(".hero h1").textContent(),landing[lang][1]);
  assert.equal(await page.locator(".manual-link").getAttribute("href"),"guide/"+lang+".html");
  assert.equal(await page.locator(".preview-editor img").getAttribute("src"),"manual-images/editor-"+(lang==="ja"?"ja":"en")+".png");
  assert.match(await page.locator(".builder-link").getAttribute("href"),new RegExp("ui="+lang+"$"));
  await page.locator(".demo-link").click();
  const card=page.locator(".pf-card");await card.waitFor();
  assert.equal(await page.locator("#embedded").evaluate(el=>[...el.children].some(child=>!!child.shadowRoot)),true);
  const frameProperties = () => card.evaluate(el=>({border:getComputedStyle(el).borderTopWidth,background:getComputedStyle(el).backgroundColor,heading:getComputedStyle(el.querySelector(".pf-heading")).display}));
  assert.deepEqual(await frameProperties(),{border:"0px",background:"rgba(0, 0, 0, 0)",heading:"none"});
  assert.equal(await page.locator(".pf-btn").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(18, 68, 250)");
  await page.locator(".embed-choices a").nth(1).click();
  await card.waitFor();
  assert.notEqual((await frameProperties()).background,"rgba(0, 0, 0, 0)");
  assert.notEqual((await frameProperties()).heading,"none");
  await page.locator(".embed-choices a").first().click();
  await card.waitFor();
  assert.deepEqual(await frameProperties(),{border:"0px",background:"rgba(0, 0, 0, 0)",heading:"none"});
  assert.equal(await page.locator(".pf-btn").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(18, 68, 250)");
  await page.locator("[name=fworkshop]").selectOption({label:a[25]});
  await page.locator("[name=fguest]").fill("Test Visitor");
  await page.locator("[name=fdate]").fill("2027-02-01");
  await page.locator("[name=fcount]").fill("2");
  await page.locator("[name=fnote]").fill("Fictional sample");
  assert.match(await page.locator("[name=ftotal]").inputValue(),/7000/);
  const prior=requests.length;
  await page.locator(".pf-btn").click();
  await page.getByText(a[34],{exact:true}).waitFor();
  await page.locator(".pf-btn").click();
  await page.getByText(a[36],{exact:true}).waitFor();
  assert.equal(requests.length,prior,"No request during review or completion");
  assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  // The interactive mail guide must use the same theme as the public manuals,
  // while keeping the translated troubleshooting controls functional.
  for(const kind of ["guide","install","security","templates"]){
    await page.goto("https://demo.invalid/"+kind+"/"+lang+".html");
    await checkNavigation(lang);
    assert.equal(await page.locator("article:visible").count(),1);
    if(kind==="templates")assert.ok(await page.locator("article img").count()>=5);
    await page.setViewportSize({width:375,height:812});
    await checkNavigation(lang);
    await page.setViewportSize({width:1280,height:900});
  }
  await page.goto("https://demo.invalid/guide/"+lang+".html");
  const manualTheme=await page.locator("html").evaluate(el=>({background:getComputedStyle(el).backgroundColor,color:getComputedStyle(el).color}));
  await page.goto("https://demo.invalid/builder/mail-guide.html?ui="+lang);
  await page.locator("#guide-locale").waitFor();
  assert.equal(await page.locator("html").getAttribute("lang"),lang);
  assert.equal(await page.locator("article:visible").count(),1);
  assert.deepEqual(await page.locator("html").evaluate(el=>({background:getComputedStyle(el).backgroundColor,color:getComputedStyle(el).color})),manualTheme);
  assert.equal(await page.locator('link[href="../manual.css"]').count(),1);
  assert.equal(await page.locator(".pf-site-brand").textContent(),"Portable Form");
  await checkNavigation(lang);
  const trouble=page.locator("article:visible").locator("#trouble,[data-anchor=trouble]");
  assert.equal(await trouble.locator("details").count(),6);
  const toc=page.locator(".interactive-toc");await toc.waitFor();
  assert.ok(await toc.locator("a").count()>=5);
  const firstLink=toc.locator("a").first();
  const id=decodeURIComponent((await firstLink.getAttribute("href")).slice(1));
  await firstLink.click();
  assert.equal(await page.evaluate(()=>decodeURIComponent(location.hash.slice(1))),id);
  assert.equal(await page.locator("article:visible").locator("h2[id=\""+id+"\"]").count(),1);

  await trouble.locator("summary").first().click();
  assert.equal(await trouble.locator("details").first().evaluate(el=>el.open),true);
  await page.setViewportSize({width:375,height:812});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  const next=lang==="ja"?"en":"ja";
  await page.locator("#guide-locale").selectOption(next);
  assert.equal(await page.locator("html").getAttribute("lang"),next);
  assert.equal(await page.locator("article:visible").count(),1);
  assert.ok(await toc.locator("a").count()>=5);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  await page.setViewportSize({width:1280,height:900});
  await page.goto("https://demo.invalid/builder/install.html?ui="+lang);
  await checkNavigation(lang);
  const check=page.locator("article:visible .check input").first();
  await check.click();
  assert.equal(await page.locator("article:visible progress").evaluate(el=>el.value),1);
  await page.locator("#guide-locale").selectOption(next);
  assert.equal(await page.locator("article:visible progress").evaluate(el=>el.value),1);
  await checkNavigation(next);
  await page.setViewportSize({width:375,height:812});
  await checkNavigation(next);
  await page.setViewportSize({width:1280,height:900});
  console.log(lang,"all guides, navigation, desktop/mobile, and interactive workflow passed");
 }
 for(const lang of ["ja","en"]){
  await page.setViewportSize({width:375,height:812});
  await page.goto("https://demo.invalid/embed-demo.html?lang="+lang);
  await page.locator(".pf-card").waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  await page.locator("nav select").selectOption(lang==="ja"?"en":"ja");
  await page.waitForURL("**/embed-demo.html?lang="+(lang==="ja"?"en":"ja"));
  await page.goto("https://demo.invalid/templates/"+lang+".html");
  await page.locator("#site-language").selectOption(lang==="ja"?"en":"ja");
  await page.waitForURL("**/templates/"+(lang==="ja"?"en":"ja")+".html");
  console.log(lang,"mobile layout and language switch passed");
 }
 assert.deepEqual(unexpected,[]);assert.deepEqual(errors,[]);
} finally { await browser.close(); }
