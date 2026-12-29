import { chromium } from "playwright";
import { templates } from "../src/templates.ts";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, extname } from "node:path";
import assert from "node:assert/strict";
import { performance } from "node:perf_hooks";

// Review the independently extracted static ZIPs, not a simulated editor DOM.
// Use --system-chrome for a locally installed Chrome; normal coverage uses pinned Chromium.
const system = process.argv.includes("--system-chrome");
const indexArg=process.argv.indexOf("--index");
const chosen=indexArg<0?null:Number(process.argv[indexArg+1]);
assert.ok(chosen===null || (Number.isInteger(chosen)&&chosen>=0&&chosen<templates.length),"Invalid template index");
const root = ".tmp/templates-static";
assert.ok(existsSync(join(root, "83", "index.html")), "Run the export fixture with PORTABLE_KEEP_TEMPLATE_FIXTURES=1 first.");
const out = chosen===null?".tmp/template-review":".tmp/template-review-single";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch(system ? { channel: "chrome", chromiumSandbox: true } : {});
const result = { browser: browser.version(), systemChrome: system, pages: [] };
const errors = [], failed = [];
try {
  const page = await browser.newPage({ serviceWorkers: "block", offline: true });
  page.setDefaultTimeout(10000);
  page.on("pageerror", error => errors.push(error.message));
  page.on("requestfailed", request => failed.push(new URL(request.url()).pathname));
  const mime = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
  };
  await page.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.origin !== "https://review.invalid") return route.abort();
    const path = url.pathname.match(/^\/(\d{1,2})\/([a-zA-Z0-9_.-]+)$/);
    if (!path || Number(path[1]) >= templates.length || !mime[extname(path[2])]) return route.abort();
    const file = join(root, path[1], path[2]);
    if (!existsSync(file)) return route.fulfill({ status: 404 });
    return route.fulfill({ body: readFileSync(file), contentType: mime[extname(file)] });
  });
  for (const [device, width, height] of [["desktop",1440,960], ["phone",390,844]]) {
    await page.setViewportSize({width,height});
    const folder = join(out, device);
    mkdirSync(folder, {recursive:true});
    for (let i=0;i<templates.length;i++) {
      if(chosen!==null&&i!==chosen)continue;
      const p = templates[i], start = performance.now();
      errors.length=0;
      failed.length=0;
      const response=await page.goto("https://review.invalid/"+i+"/index.html");
      assert.equal(response.status(), 200);
      const card=page.locator(".pf-card");
      await card.waitFor();
      await page.evaluate(async()=>{await document.fonts.ready;await new Promise(requestAnimationFrame);});
      assert.equal(await page.title(),p.title);
      assert.equal(await page.locator(".pf-title").textContent(),p.title);
      assert.equal(await page.locator(".pf-item").count(),p.fields.length);
      const geometry = await card.evaluate(root => {
        const r=root.getBoundingClientRect(), doc=document.documentElement;
        // The honeypot is deliberately outside the card and removed from the tab order.
        const traps=root.querySelectorAll("input[name=website_check]");
        const trapSafe=traps.length===1 && traps[0].getAttribute("aria-hidden")==="true" && traps[0].tabIndex===-1
          && traps[0].getBoundingClientRect().right<r.left;
        const controls=[...root.querySelectorAll("input:not([name=website_check]),select,textarea,button,.pf-title")].filter(el=>!!el.getClientRects().length);
        const outside=controls.filter(el=>{const c=el.getBoundingClientRect(); return c.left<r.left-1 || c.right>r.right+1;}).length;
        const loaded=[...root.querySelectorAll("img")].every(img=>img.complete && img.naturalWidth>0);
        return {width:r.width,height:r.height,rootOverflow:Math.max(0,root.scrollWidth-root.clientWidth),documentOverflow:Math.max(0,doc.scrollWidth-innerWidth),outside,loaded,trapSafe};
      });
      const capture=join(folder,String(i).padStart(2,"0")+".png");
      await card.screenshot({path:capture,animations:"disabled",timeout:10000});
      const ok=geometry.width>0 && geometry.height>0 && geometry.rootOverflow<=1 && geometry.documentOverflow<=1 && geometry.outside===0 && geometry.loaded && geometry.trapSafe && errors.length===0 && failed.length===0;
      result.pages.push({index:i,title:p.title,device,viewport:[width,height],capture:device+"/"+String(i).padStart(2,"0")+".png",elapsedMs:Math.round(performance.now()-start),...geometry,errors:errors.length,failedRequests:failed.length,ok});
      if(!ok) console.error("Check:", i, device, geometry, "page errors",errors.length,"failed requests",failed.length);
      writeFileSync(join(out,"manifest.json"),JSON.stringify(result,null,2)+"\n");
    }
  }
} finally { await browser.close(); }
assert.equal(result.pages.length, (chosen===null?templates.length:1)*2);
const failures=result.pages.filter(page=>!page.ok);
console.log(result.pages.length-failures.length+"/"+result.pages.length,"actual ZIP browser inspections passed");
if(failures.length) process.exitCode=1;
