import { chromium } from "playwright";
import { unzipSync } from "../vendor/zip/browser.js";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { extname, join } from "node:path";
const out=".tmp/embed-review", assetRoot=".tmp/embeds";
mkdirSync(out,{recursive:true});mkdirSync(assetRoot,{recursive:true});
const fwRoot=".tmp/frameworks";
const cssPaths={bootstrap:fwRoot+"/node_modules/bootstrap/dist/css/bootstrap.min.css",tailwind:fwRoot+"/tailwind.css"};
for(const f of Object.values(cssPaths))assert.ok(existsSync(f),"Prepare the official framework fixtures first: docs/LOCAL.md.");
const browser=await chromium.launch(process.argv.includes("--system-chrome")?{channel:"chrome",chromiumSandbox:true}:{});
const files={}, snippets={}, errors=[], requests=[];
try{
 const page=await browser.newPage({offline:true,serviceWorkers:"block",viewport:{width:1440,height:960}});
 page.setDefaultTimeout(20000);
 page.on("pageerror",e=>errors.push(e.message));
 const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".jpg":"image/jpeg",".webp":"image/webp",".png":"image/png"};
 let currentHost="";
 await page.route("**/*",route=>{
   const u=new URL(route.request().url());
   if(u.href==="https://editor.invalid/")return route.fulfill({contentType:mime[".html"],body:readFileSync("dist/index.html")});
   if(u.href==="https://example.org/submit"&&route.request().method()==="POST"){
     requests.push({host:currentHost,body:route.request().postData()});
     return route.fulfill({status:200,headers:{"Access-Control-Allow-Origin":"https://embed.invalid"},body:"{}"});
   }
   if(u.origin!=="https://embed.invalid"&&u.origin!=="http://insecure.invalid")return route.abort();
   if(u.pathname==="/host")return route.fulfill({contentType:mime[".html"],body:currentHost});
   if(u.pathname==="/bootstrap.css"||u.pathname==="/tailwind.css")return route.fulfill({contentType:mime[".css"],body:readFileSync(cssPaths[u.pathname.slice(1,-4)])});
   const m=u.pathname.match(/^\/([a-z]+)\/([a-zA-Z0-9_.-]+)$/);
   if(m&&files[m[1]]?.[m[2]]&&mime[extname(m[2])])return route.fulfill({contentType:mime[extname(m[2])],body:Buffer.from(files[m[1]][m[2]])});
   return route.abort();
 });
 for(const mode of ["fields","namespace","inherit","shadow","iframe"]){
   await page.goto("https://editor.invalid/");
   await page.locator('[data-act="export"]:visible').first().click();
   await page.locator("#package").selectOption("api");
   await page.locator("#url").fill("https://example.org/submit");
   await page.locator("#embed-options summary").click();
   await page.locator("#mode").selectOption(mode);
   await page.locator("#path").fill("/"+mode+"/");
   snippets[mode]=await page.locator("#code").inputValue();
   assert.ok(snippets[mode]);
   const [download]=await Promise.all([page.waitForEvent("download"),page.locator('[data-act="zip"]:visible').click()]);
   const bytes=readFileSync(await download.path());
   files[mode]=unzipSync(bytes);
   const dir=join(assetRoot,mode);mkdirSync(dir,{recursive:true});
   for(const [name,value] of Object.entries(files[mode])){
     assert.match(name,/^[a-zA-Z0-9_.-]+$/);writeFileSync(join(dir,name),value);
   }
 }
 // Fields-only is for embedding, not the standalone form page.
 await page.goto("https://embed.invalid/fields/index.html");
 await page.locator(".pf-card .pf-heading").waitFor();
 assert.equal(await page.locator(".pf-embedded-fields").count(),0);
 const results=[];
 for(const framework of ["plain","bootstrap","tailwind"]){
  const cls=framework==="bootstrap"?"container py-4":framework==="tailwind"?"mx-auto max-w-4xl px-4 py-6 text-slate-800 bg-slate-50":"plain";
  const btn=framework==="bootstrap"?"btn btn-primary":framework==="tailwind"?"rounded-xl bg-indigo-700 px-3 py-2 text-white":"native";
  const head=framework==="plain"?"":'<link rel="stylesheet" href="/'+framework+'.css">';
  const hostStyle="<style>body{font-family:Georgia,serif;box-sizing:border-box;margin:0} .plain{max-width:900px;margin:auto;padding:16px} .native{background:#254780;color:white;border:0;padding:8px 14px} .host-copy{margin:8px 0 16px} .host-marker{margin:12px 0}</style>";
  const hostStart='<!doctype html><html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+head+hostStyle+'<main class="'+cls+'"><h1>Existing website</h1><p class="host-copy">Existing page content</p><button id="outside" class="'+btn+'" type="button">Host button</button><div class="host-marker">';
  const sig=()=>page.locator("#outside").evaluate(el=>{const s=getComputedStyle(el);return [s.color,s.backgroundColor,s.fontFamily,s.borderRadius,s.padding,s.display];});
  for(const [device,width,height] of [["desktop",1440,960],["phone",390,844]]){
   await page.setViewportSize({width,height});
   currentHost=hostStart+"</div></main></html>";await page.goto("https://embed.invalid/host");
   const baseline=await sig();
   for(const mode of Object.keys(files)){
    currentHost=hostStart+snippets[mode]+"</div><div class='host-marker'>"+snippets[mode]+"</div></main></html>";
    const start=requests.length;
    await page.goto("https://embed.invalid/host");
    const scopes=mode==="iframe"?[page.frameLocator("iframe").nth(0),page.frameLocator("iframe").nth(1)]:[page.locator(".pf-card").nth(0),page.locator(".pf-card").nth(1)];
    const card=mode==="iframe"?scopes[0].locator(".pf-card"):scopes[0];
    await card.waitFor();await (mode==="iframe"?scopes[1].locator(".pf-card"):scopes[1]).waitFor();
    assert.deepEqual(await sig(),baseline,"Host button style must remain unchanged");
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Host horizontal overflow");
    if(["plain-namespace-desktop","plain-iframe-phone","bootstrap-shadow-phone","tailwind-inherit-desktop"].includes(framework+"-"+mode+"-"+device))
      await page.screenshot({path:join(out,framework+"-"+mode+"-"+device+".png"),fullPage:true,animations:"disabled"});
    let firstId="";
    for(let i=0;i<2;i++){
      const s=scopes[i],root=mode==="iframe"?s.locator(".pf-card"):s;
      const id=await root.getByPlaceholder("Enter your first name").getAttribute("id");
      if(!i)firstId=id;else if(mode!=="iframe")assert.notEqual(id,firstId,"Same-document labels need distinct ids");
      const layout=await root.evaluate(el=>{const r=el.getBoundingClientRect();const input=[...el.querySelectorAll("input:not([name=website_check]),button,textarea")].filter(x=>x.getClientRects().length);return {width:r.width,outside:input.filter(x=>{const t=x.getBoundingClientRect();return t.left<r.left-1||t.right>r.right+1;}).length,font:getComputedStyle(el).fontFamily};});
      assert.ok(layout.width>0&&layout.outside===0,framework+"/"+mode+"/"+device+" field overflow");
      if(mode==="inherit"||mode==="fields")assert.match(layout.font,/Georgia/);
      else if(mode!=="iframe")assert.doesNotMatch(layout.font,/Georgia/);
      if(mode==="fields"){
        const style=await root.evaluate(el=>({border:getComputedStyle(el).borderTopWidth,background:getComputedStyle(el).backgroundColor,shadow:getComputedStyle(el).boxShadow,heading:getComputedStyle(el.querySelector(".pf-heading")).display,padding:getComputedStyle(el.querySelector(".pf-inner")).padding}));
        assert.deepEqual(style,{border:"0px",background:"rgba(0, 0, 0, 0)",shadow:"none",heading:"none",padding:"0px"});
      }
      await root.getByPlaceholder("Enter your first name").fill("Embed "+i);
      await root.getByPlaceholder("Enter your last name").fill("Sample");
      await root.getByPlaceholder("Enter your email address").fill("visitor@example.org");
      await root.locator(".pf-btn").click();
      // A real rendered response panel, using the explicitly mocked HTTPS API.
      if(mode==="iframe")await s.locator(".pf-panel").getByText(/Thank you/).waitFor();
      else await page.getByText(/Thank you/).nth(i).waitFor();
    }
    assert.equal(requests.length-start,2,"Exactly one POST per form");
    assert.ok(requests[start].body.includes("Embed 0")&&requests[start+1].body.includes("Embed 1"));
    const result={framework,mode,device,viewport:[width,height],posts:2,hostStyleUnchanged:true,overflow:false};
    results.push(result);
    console.log(result.framework,result.mode,result.device,"passed");
   }
  }
 }
 const prior=requests.length;
 currentHost='<!doctype html><meta charset="utf-8"><body>'+snippets.namespace+'</body>';
 await page.goto("http://insecure.invalid/host");
 assert.equal(await page.evaluate(()=>window.isSecureContext),false);
 await page.getByRole("alert").waitFor();
 assert.match(await page.getByRole("alert").textContent(),/requires a secure HTTPS page/);
 assert.equal(await page.locator("form").count(),0);
 assert.equal(requests.length,prior);
 assert.deepEqual(errors,[]);
 writeFileSync(join(out,"manifest.json"),JSON.stringify({browser:browser.version(),bootstrap:"5.3.9",tailwind:"4.3.5",insecureHttpBlocked:true,results},null,2)+"\n");
}finally{await browser.close();}
