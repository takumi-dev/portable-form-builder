// Reproduce the public guide screenshots without any real responses or external requests.
import { chromium } from "playwright";
import { readFileSync,mkdirSync } from "node:fs";
import { resolve,extname } from "node:path";
import assert from "node:assert/strict";
const target=resolve(process.argv[2]||"docs/images");
mkdirSync(target,{recursive:true});
const browser=await chromium.launch(process.argv.includes("--system-chrome")?{channel:"chrome",chromiumSandbox:true}:{});
try{
 for(const lang of ["ja","en"]){
  const page=await browser.newPage({offline:true,serviceWorkers:"block",viewport:{width:1280,height:1050}});
  const errors=[],external=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",r=>{
   const u=new URL(r.request().url());
   if(u.origin!=="https://demo.invalid"||r.request().method()!=="GET"){external.push(u.href);return r.abort();}
   const file=u.pathname==="/editor.html"?"dist/index.html":".tmp/standalone-demo"+u.pathname;
   const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".png":"image/png"};
   return r.fulfill({contentType:mime[extname(file)],body:readFileSync(file)});
  });
  for(const kind of ["fields","design"]){
    await page.goto("https://demo.invalid/embed-demo.html?lang="+lang+(kind==="design"?"&frame=design":""));
    await page.locator(".pf-card").waitFor();
    await page.evaluate(()=>document.fonts.ready);
    await page.locator(".shop-grid").screenshot({path:resolve(target,"embedded-"+kind+"-"+lang+".png"),animations:"disabled"});
  }
  await page.goto("https://demo.invalid/editor.html?ui="+lang);
  await page.locator('[data-act="export"]:visible').first().click();
  await page.locator("#embed-options summary").click();
  await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator("#mode").inputValue(),"fields");
  await page.locator("#embed-options").screenshot({path:resolve(target,"embed-settings-"+lang+".png"),animations:"disabled"});
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  await page.close();
 }
 console.log("Six public-guide screenshots, no POSTs or external requests.");
}finally{await browser.close()}
