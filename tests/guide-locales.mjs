import { readFileSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";
import test from "node:test";
import assert from "node:assert/strict";

const locales = ["ja","en","zh-Hans","zh-Hant","ko","es","fr","de","pt-BR"];
const source = readFileSync("src/guide.js", "utf8");
function open(name, suffix = "") {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", e => errors.push(e.message));
  const html = readFileSync("src/" + name + ".html", "utf8")
    .replace('<script src="guide.js"></script>', () => "<script>" + source + "</script>");
  const w = new JSDOM(html, {url:"https://guide.invalid/" + name + ".html" + suffix,runScripts:"dangerously",virtualConsole:vc}).window;
  return {w,d:w.document,errors};
}
const shown = d => [...d.querySelectorAll("article:not([hidden])")];
function switchTo(w, code) {
  const s = w.document.getElementById("guide-locale");
  s.value = code;
  s.dispatchEvent(new w.Event("change"));
  assert.equal(w.document.documentElement.lang,code);
}
for (const code of locales) {
  test("installation guide and API version support " + code, () => {
    const {w,d,errors} = open("install","?ui=" + code + "#where");
    try {
      assert.equal(d.documentElement.lang,code);
      const select = d.getElementById("guide-locale");
      assert.deepEqual([...select.options].map(o=>o.value),locales);
      assert.ok(select.getAttribute("aria-label"));
      const article = shown(d)[0];
      assert.equal(article.querySelectorAll(".check input").length,5);
      article.querySelector(".check input").click();
      assert.equal(article.querySelector("progress").value,1);
      const folder = article.querySelector("input[type=url]");
      folder.value = "https://example.org/demo";
      folder.dispatchEvent(new w.Event("input"));
      assert.match(article.textContent,/https:\/\/example.org\/demo\/setup\.php/);
      assert.match(article.textContent,/https:\/\/example.org\/demo\/index\.html/);
      for (const value of ["http://example.org/","https://example.org/setup.php","https://example.org/form.html","https://example.org/?secret=test","https://u:p@example.org/","https://example.org/#fragment"]) {
        folder.value=value; folder.dispatchEvent(new w.Event("input"));
        assert.equal(article.querySelector("dl[aria-live]").hidden,true,value);
      }
      folder.value = "https://example.org/demo";
      folder.dispatchEvent(new w.Event("input"));
      switchTo(w, code === "ja" ? "fr" : "ja");
      const next = shown(d)[0];
      assert.equal(next.querySelector("progress").value,1);
      assert.equal(next.querySelector("input[type=url]").value,"https://example.org/demo");
      assert.equal(w.localStorage.length,0);
      assert.deepEqual(errors,[]);
    } finally {w.close();}
    const api = open("api-guide","?ui=" + code);
    try {
      assert.equal(api.d.documentElement.lang,code);
      assert.equal(shown(api.d).length,1);
      assert.match(shown(api.d)[0].textContent,/HTTPS/);
      assert.ok(shown(api.d)[0].textContent.length > 100);
      // The API guide can explicitly say setup.php is not needed; it must never link to PHP-only instructions.
      assert.doesNotMatch(shown(api.d)[0].textContent, /mail-guide\.html/);
      assert.equal(shown(api.d)[0].querySelectorAll('a[href*="setup.php"],a[href*="mail-guide.html"]').length, 0);
      assert.deepEqual(api.errors,[]);
    } finally {api.w.close();}
  });
  test("email guide troubleshooting and canned inquiry in " + code, async () => {
    const {w,d,errors} = open("mail-guide","?ui=" + code + "#trouble");
    try {
      assert.equal(d.documentElement.lang,code);
      const article = shown(d)[0];
      const trouble = article.querySelector("#trouble,[data-anchor=trouble]");
      assert.equal(trouble.querySelectorAll("details").length,6);
      const question = article.querySelector("#question,[data-question]");
      let text = "";
      Object.defineProperty(w.navigator,"clipboard",{value:{writeText:async v=>{text=v;}}});
      article.querySelector("#copy,[data-copy]").click();
      await new Promise(resolve=>setTimeout(resolve,0));
      assert.equal(text,question.textContent);
      assert.match(text,/SPF/); assert.match(text,/DKIM/); assert.match(text,/DMARC/);
      assert.ok(!text.includes("@"));
      assert.match(article.textContent,/587/); assert.match(article.textContent,/465/);
      assert.deepEqual(errors,[]);
    } finally {w.close();}
  });
}
test("legacy English deep links and explicit locale precedence",()=>{
  for(const [name,hash,locale] of [["install","#english-api","en"],["mail-guide","#english","en"],["install","#where","ja"],["mail-guide","?ui=ko#english","ko"]]){
    const {w,d,errors}=open(name,hash);
    try{assert.equal(d.documentElement.lang,locale);assert.deepEqual(errors,[]);}
    finally{w.close();}
  }
});
