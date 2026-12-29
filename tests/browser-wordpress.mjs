import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";

const url=process.env.PORTABLE_WP_PAGE;
assert.match(url||"",/^https:\/\/wordpress\.test\/\?page_id=\d+$/);
const browser=await chromium.launch(process.argv.includes("--system-chrome")?{channel:"chrome",chromiumSandbox:true}:{});
const dir=".tmp/wordpress-review";mkdirSync(dir,{recursive:true});
const cache=new Map(),results=[],posts=[],errors=[];
const bridge=spawn("docker",["compose","-f","compose.wordpress-test.yaml","exec","-T","wordpress","php","/lab/wordpress-fetch.php","--stream"],{stdio:["pipe","pipe","inherit"]});
const pending=[];
createInterface({input:bridge.stdout}).on("line",line=>{const item=pending.shift();if(item){try{item.resolve(JSON.parse(line));}catch(e){item.reject(e);}}});
bridge.on("exit",()=>{for(const item of pending.splice(0))item.reject(new Error("Local bridge stopped"));});
function fetchLocal(path){
 return new Promise((resolve,reject)=>{pending.push({resolve,reject});bridge.stdin.write(JSON.stringify(path)+"\n");});
}
try{
 const page=await browser.newPage({offline:true,serviceWorkers:"block"});page.setDefaultTimeout(60000);
 page.on("pageerror",e=>errors.push(e.message));
 await page.route("**/*",async route=>{
  const u=new URL(route.request().url());
  if(u.href==="https://example.org/submit"&&route.request().method()==="POST"){
    posts.push(route.request().postData());
    return route.fulfill({status:200,headers:{"Access-Control-Allow-Origin":"https://wordpress.test"},body:"{}"});
  }
  if(u.origin!=="https://wordpress.test")return route.abort();
  const path=u.pathname+u.search;
  if(!cache.has(path)){
    const reply=await fetchLocal(path);
    assert.equal(reply.status,200,"Actual WordPress request "+path);
    cache.set(path,{status:reply.status,contentType:reply.type||"application/octet-stream",body:Buffer.from(reply.body,"base64")});
  }
  return route.fulfill(cache.get(path));
 });
 for(const [device,width,height] of [["desktop",1440,960],["phone",390,844]]){
  await page.setViewportSize({width,height});await page.goto(url);
  await page.getByText("Existing WordPress content before the portable form.").waitFor();
  await page.getByText("Existing WordPress content after the portable form.").waitFor();
  try { await page.locator(".pf-card").nth(2).waitFor(); } catch(e) { console.error("Rendered cards",await page.locator(".pf-card").count(),"page errors",errors); throw e; }await page.frameLocator("iframe").locator(".pf-card").waitFor();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"WordPress page overflow");
  await page.screenshot({path:join(dir,device+".png"),fullPage:true,animations:"disabled"});
  const before=posts.length;
  for(let i=0;i<4;i++){
    const scope=i===3?page.frameLocator("iframe").locator(".pf-card"):page.locator(".pf-card").nth(i);
    const layout=await scope.evaluate(el=>{const r=el.getBoundingClientRect();return {width:r.width,outside:[...el.querySelectorAll("input:not([name=website_check]),button,textarea")].filter(x=>x.getClientRects().length).filter(x=>{const t=x.getBoundingClientRect();return t.left<r.left-1||t.right>r.right+1;}).length};});
    assert.ok(layout.width>0&&layout.outside===0,device+" WordPress control overflow");
    await scope.getByPlaceholder("Enter your first name").fill("WP "+i);
    await scope.getByPlaceholder("Enter your last name").fill("Sample");
    await scope.getByPlaceholder("Enter your email address").fill("visitor@example.org");
    await scope.locator(".pf-btn").click();
    if(i===3)await page.frameLocator("iframe").locator(".pf-panel").getByText(/Thank you/).waitFor();
    else await page.getByText(/Thank you/).nth(i).waitFor();
  }
  assert.equal(posts.length-before,4);
  results.push({device,viewport:[width,height],modes:4,posts:4,overflow:false});
 }
 assert.deepEqual(errors,[]);
 writeFileSync(join(dir,"manifest.json"),JSON.stringify({browser:browser.version(),wordpressResources:cache.size,results},null,2)+"\n");
 console.log("Actual WordPress pages: 2 widths, 4 modes, 8 mocked API posts passed.");
}finally{await browser.close();bridge.stdin.end();}
