// Build readable static manual pages, without a runtime or third-party Markdown dependency.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { resolve, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(process.argv[2] || resolve(root, ".tmp/standalone-demo"));
const languages = ["en", "ja", "zh-Hans", "zh-Hant", "ko", "es", "fr", "de", "pt-BR"];
const names = ["English", "日本語", "简体中文", "繁體中文", "한국어", "Español", "Français", "Deutsch", "Português (Brasil)"];
// Home, user guide, install guide, editor, contents, back to top
const labels = [
  ["Home", "User guide", "Installation", "Open builder", "On this page", "Back to top"],
  ["トップ", "使い方", "設置マニュアル", "フォームを作る", "目次", "ページの先頭へ"],
  ["首页", "使用指南", "安装指南", "打开编辑器", "本页目录", "返回顶部"],
  ["首頁", "使用指南", "安裝指南", "開啟編輯器", "本頁目錄", "返回頂端"],
  ["홈", "사용 안내", "설치 안내", "편집기 열기", "목차", "맨 위로"],
  ["Inicio", "Guía de uso", "Instalación", "Abrir el editor", "En esta página", "Volver arriba"],
  ["Accueil", "Guide d’utilisation", "Installation", "Ouvrir l’éditeur", "Sur cette page", "Retour en haut"],
  ["Startseite", "Benutzerhandbuch", "Installation", "Editor öffnen", "Auf dieser Seite", "Nach oben"],
  ["Início", "Guia de uso", "Instalação", "Abrir editor", "Nesta página", "Voltar ao topo"],
];
const securityLabels = ["Security & privacy", "安全対策・個人情報", "安全与隐私", "安全與隱私", "보안 및 개인정보", "Seguridad y privacidad", "Sécurité et confidentialité", "Sicherheit und Datenschutz", "Segurança e privacidade"];
const kinds = { "USER-GUIDE": "guide", INSTALL: "install", SECURITY: "security" };
const project = "https://github.com/takumi-dev/portable-form-builder/blob/main/";
const pages = "https://takumi-dev.github.io/portable-form-builder/";
const standalone = "https://portable-form-builder.pages.dev/builder/";
const githubSite = "https://takumi-dev.github.io/portable-form-builder/site/builder/";
const html = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const documentName = (kind, locale) => (kind === "guide" ? "USER-GUIDE" : kind === "security" ? "SECURITY" : "INSTALL") + (locale === "en" ? "" : "." + locale) + ".md";
const manualHref = (kind, locale) => "/" + kind + "/" + locale + ".html";
const relative = path => path.startsWith("/") ? ".." + path : path;
const ui = (locale, search) => {
  let requested = new URLSearchParams(search).get("ui");
  return "?ui=" + (languages.includes(requested) ? requested : locale);
};

// Redirect internal guides and browser tools to the independent site.
// Other technical Markdown stays on GitHub, where language variants remain accessible.
function href(input, locale) {
  if (input.startsWith("#")) return input;
  const match = /^(?:\.\.\/|docs\/)?(USER-GUIDE|INSTALL|SECURITY)(?:\.([A-Za-z-]+))?\.md(#[\w-]+)?$/.exec(input);
  if (match) {
    const code = match[2] || "en";
    if (!languages.includes(code)) throw Error("Unknown manual locale: " + input);
    return relative(manualHref(kinds[match[1]], code)) + (match[3] || "");
  }
  if (input.startsWith(pages) || input.startsWith(standalone) || input.startsWith(githubSite) || input.startsWith("../src/")) {
    const tail = input.startsWith(githubSite) ? input.slice(githubSite.length) : input.startsWith(standalone) ? input.slice(standalone.length) : input.startsWith(pages) ? input.slice(pages.length) : input.slice(7);
    const url = new URL(tail || ".", pages);
    const path = url.pathname.slice(new URL(pages).pathname.length);
    if (path === "site/embed-demo.html") {
      const q = new URLSearchParams(url.search);
      const lang = languages.includes(q.get("lang")) ? q.get("lang") : locale;
      return "../embed-demo.html?lang=" + lang + (q.get("frame")==="design" ? "&frame=design" : "");
    }
    const mapped = {
      "": "/builder/index.html",
      "index.html": "/builder/index.html",
      "collection.html": "/builder/collection.html",
      "gallery.html": "/builder/gallery.html",
      "mail-guide.html": "/builder/mail-guide.html",
      "install.html": "/builder/install.html",
      "api-guide.html": "/builder/api-guide.html",
    }[path];
    if (mapped) return relative(mapped) + ui(locale, url.search) + url.hash;
  }
  if (/^https:\/\//i.test(input)) return input;
  // Only known relative documentation paths are accepted. No javascript:, data: or raw HTML.
  if (/^(?:\.\.\/)?[A-Za-z0-9_.-]+\.md(?:#[\w-]+)?$/.test(input)) {
    const [path, hash] = input.split("#");
    return project + (path.startsWith("../") ? path.slice(3) : "docs/" + path) + (hash ? "#" + hash : "");
  }
  throw Error("Unsupported link: " + input);
}
const images = new Set();
function picture(input, alt) {
  if (!/^images\/[A-Za-z0-9-]+\.png$/.test(input)) throw Error("Unsupported image: " + input);
  const file = basename(input);
  if (!existsSync(resolve(root,"docs/images",file))) throw Error("Missing image: " + file);
  images.add(file);
  return '<img loading="lazy" decoding="async" src="../manual-images/' + html(file) + '" alt="' + html(alt) + '">';
}

function inline(text, locale) {
  // Trusted project Markdown only; all ordinary text and attribute data are still escaped.
  const tokens = /(!?\[[^\]\n]*\]\([^)\n]*\)|`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;
  let start=0, result="";
  for (const m of text.matchAll(tokens)) {
    result += html(text.slice(start,m.index));
    const token=m[0];
    const link=/^(!?)\[([^\]]*)\]\(([^)]*)\)$/.exec(token);
    if (link) {
      result += link[1] ? picture(link[3],link[2]) : '<a href="' + html(href(link[3],locale)) + '">' + inline(link[2],locale) + "</a>";
    } else if (token[0]==="`") result += "<code>"+html(token.slice(1,-1))+"</code>";
    else if (token.startsWith("**")) result += "<strong>"+inline(token.slice(2,-2),locale)+"</strong>";
    else result += "<em>"+inline(token.slice(1,-1),locale)+"</em>";
    start=m.index+token.length;
  }
  return result+html(text.slice(start));
}

function compile(markdown, locale) {
  const lines = markdown.replaceAll("\r\n","\n").split("\n");
  const title = /^# (.+)$/.exec(lines[0])?.[1];
  if (!title) throw Error("Manual title required");
  const blocks=[], toc=[];
  const isList=s=>/^\s*(?:[-*] |\d+\. )/.test(s);
  const splitRow=s=>s.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim());
  let i=1, anchor=0;
  while(i<lines.length) {
    const line=lines[i++], s=line.trim();
    if (!s) continue;
    // The source's Markdown language bar is replaced by a semantic site navigation.
    if (!toc.length && s.includes(" · ") && /\((?:USER-GUIDE|INSTALL|SECURITY)(?:\.[A-Za-z-]+)?\.md\)/.test(s)) continue;
    const heading=/^(#{2,6})\s+(.+)$/.exec(s);
    if (heading) {
      const level=heading[1].length, id="section-"+(++anchor);
      blocks.push(`<h${level} id="${id}">${inline(heading[2],locale)}</h${level}>`);
      if(level===2) toc.push({id,text:heading[2]});
      continue;
    }
    if (/^```|^~~~/.test(s)) {
      const fence=s.slice(0,3), code=[];
      while(i<lines.length && !lines[i].trim().startsWith(fence)) code.push(lines[i++]);
      if(i===lines.length) throw Error("Unclosed code fence");
      i++;
      blocks.push("<pre><code>"+html(code.join("\n"))+"</code></pre>");
      continue;
    }
    if(s==="<details>" || s==="</details>"){blocks.push(s);continue;}
    if(s.startsWith("<summary>") && s.endsWith("</summary>")){
      blocks.push("<summary>"+inline(s.slice(9,-10),locale)+"</summary>");continue;
    }
    if(s.startsWith("|") && /^\s*\|?\s*:?-{3}/.test(lines[i]||"")){
      const head=splitRow(s);
      i++;
      const rows=[];
      while(i<lines.length && lines[i].trim().startsWith("|"))rows.push(splitRow(lines[i++]));
      blocks.push('<div class="table-wrap"><table><thead><tr>'+head.map(c=>"<th scope=\"col\">"+inline(c,locale)+"</th>").join("")+"</tr></thead><tbody>"+rows.map(r=>"<tr>"+r.map(c=>"<td>"+inline(c,locale)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>");
      continue;
    }
    if(isList(s)){
      const list=[], ordered=/^\d+\. /.test(s);
      const tag=ordered?"ol":"ul";
      const add=text=>{
        const task=/^\[([ xX])\] (.*)$/.exec(text);
        return "<li>"+(task?'<span class="check" aria-hidden="true">'+(task[1]===" "?"☐":"☑")+'</span> '+inline(task[2],locale):inline(text,locale))+"</li>";
      };
      list.push(add(s.replace(/^([-*]|\d+\.) /,"")));
      while(i<lines.length && isList(lines[i]) && /^\d+\. /.test(lines[i].trim())===ordered)list.push(add(lines[i++].trim().replace(/^([-*]|\d+\.) /,"")));
      blocks.push("<"+tag+">"+list.join("")+"</"+tag+">");
      continue;
    }
    if(s.startsWith("> ")){blocks.push("<blockquote>"+inline(s.slice(2),locale)+"</blockquote>");continue;}
    if(s.startsWith("![")){blocks.push("<figure>"+inline(s,locale)+"</figure>");continue;}
    const para=[s];
    while(i<lines.length && lines[i].trim() &&
          !/^(?:#{2,6} |\s*[-*] |\s*\d+\. |\||```|~~~|>|<\/?(?:details|summary)>|!\[)/.test(lines[i]))para.push(lines[i++].trim());
    blocks.push("<p>"+inline(para.join(" "),locale)+"</p>");
  }
  return {title,toc,body:blocks.join("\n")};
}

function page(content,kind,locale){
  const index=languages.indexOf(locale), [home,guide,install,editor,contents,top]=labels[index];
  const nav=(k,label)=>`<a href="${relative(manualHref(k,locale))}"${k===kind?' aria-current="page"':""}>${html(label)}</a>`;
  return `<!doctype html>
<html lang="${locale}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${html(content.title)} | Portable Form Builder</title><link rel="stylesheet" href="../manual.css"></head>
<body id="top"><header class="header"><a class="brand" href="../?lang=${locale}">Portable Form Builder</a><nav class="sections"><a href="../?lang=${locale}">${home}</a>${nav("guide",guide)}${nav("install",install)}${nav("security",securityLabels[index])}<a class="cta" href="../builder/index.html?ui=${locale}">${editor}</a></nav>
<nav class="languages" aria-label="Language">${languages.map((code,i)=>`<a lang="${code}" hreflang="${code}" href="${relative(manualHref(kind,code))}"${code===locale?' aria-current="page"':""}>${html(names[i])}</a>`).join("")}</nav></header>
<main><h1>${html(content.title)}</h1><div class="layout"><aside><nav aria-label="${html(contents)}"><h2>${html(contents)}</h2><ol>${content.toc.map(({id,text})=>`<li><a href="#${id}">${inline(text,locale)}</a></li>`).join("")}</ol></nav></aside><article>${content.body}<div class="end"><a href="#top">${html(top)} ↑</a></div></article></div></main>
<footer><a href="../?lang=${locale}">Portable Form Builder</a> · <a href="https://github.com/takumi-dev/portable-form-builder">GitHub</a></footer></body></html>`;
}

const css = `
:root{color-scheme:light;font-family:system-ui,-apple-system,"Hiragino Sans","Noto Sans",sans-serif;background:#f7f7f2;color:#223b34;scroll-behavior:smooth}
*{box-sizing:border-box}body{margin:0}a{color:#275846;text-underline-offset:.22em;overflow-wrap:anywhere}a:focus-visible,summary:focus-visible{outline:3px solid #b56c2e;outline-offset:4px}.header,main,footer{max-width:1160px;margin:auto;padding:24px clamp(18px,4vw,50px)}.header{display:flex;align-items:center;flex-wrap:wrap;gap:18px;border-bottom:1px solid #d5ded4}.brand{font-size:21px;font-weight:750;text-decoration:none;white-space:nowrap}.sections,.languages{display:flex;flex-wrap:wrap;align-items:center;gap:12px}.sections{margin-left:auto}.languages{flex-basis:100%;font-size:14px;gap:9px 16px}.sections a,.languages a{text-decoration:none;padding:5px 0}.sections [aria-current],.languages [aria-current]{font-weight:700;border-bottom:2px solid #416b5c}.sections .cta{padding:10px 15px;border-radius:8px;background:#416b5c;color:white;font-weight:650}.layout{display:grid;grid-template-columns:minmax(180px,230px) minmax(0,1fr);align-items:start;gap:32px}.layout aside{position:sticky;top:20px;max-height:calc(100vh - 40px);overflow:auto;border-left:2px solid #cad9ce;padding:0 15px 12px;font-size:14px}.layout aside h2{font-size:16px;margin:10px 0}.layout aside ol{list-style:none;padding:0;margin:0}.layout aside li{margin:0 0 9px}.layout aside a{text-decoration:none}.layout aside a:hover{text-decoration:underline}article{min-width:0;background:white;border:1px solid #d5ded4;border-radius:12px;padding:clamp(18px,4vw,40px);line-height:1.8;font-size:16px;overflow-wrap:anywhere}h1{font-size:clamp(31px,5vw,52px);line-height:1.24;margin:20px 0 28px;letter-spacing:-.025em}article h2{font-size:clamp(22px,3vw,30px);line-height:1.35;margin:2em 0 .7em;padding-bottom:10px;border-bottom:1px solid #d5ded4;scroll-margin-top:16px}article h3{font-size:20px;margin:1.5em 0 .5em}article p{margin:1em 0}article li{margin:.45em 0}article li .check{font-size:1.1em}figure{margin:24px 0}figure img{display:block;width:auto;max-width:100%;height:auto;margin:auto;border-radius:8px;border:1px solid #d5ded4;}figure img[src*="mobile-"]{max-width:min(100%,390px)}.table-wrap{overflow-x:auto;margin:20px 0}table{width:100%;border-collapse:collapse;text-align:left}th,td{padding:10px 12px;border:1px solid #d5ded4;vertical-align:top}th{background:#e7eee4}code{background:#edf2eb;border-radius:3px;padding:.1em .25em;font-size:.92em}pre{background:#edf2eb;padding:18px;white-space:pre;overflow-x:auto;border-radius:8px}pre code{padding:0;overflow-wrap:normal}details{border:1px solid #d5ded4;border-radius:8px;padding:14px}summary{cursor:pointer;font-weight:650}blockquote{border-left:4px solid #416b5c;padding:6px 16px;background:#edf2eb;margin:18px 0}.end{border-top:1px solid #d5ded4;margin-top:28px;padding-top:16px}footer{border-top:1px solid #d5ded4;margin-top:24px;font-size:14px}@media(max-width:800px){.layout{grid-template-columns:1fr;gap:20px}.layout aside{position:static;max-height:none}.sections{margin-left:0}.header{gap:12px}article{font-size:16px}h1{margin-top:8px}}@media(prefers-reduced-motion:reduce){:root{scroll-behavior:auto}}
`;
const jobs=[];
for(const locale of languages)for(const kind of ["guide","install","security"]){
  const file=kind==="security" ? resolve(root,documentName(kind,locale)) : resolve(root,"docs",documentName(kind,locale));
  const content=compile(readFileSync(file,"utf8"),locale);
  jobs.push({name:manualHref(kind,locale),html:page(content,kind,locale)});
}
for(const job of jobs){
  const path=resolve(output,"."+job.name);
  mkdirSync(dirname(path),{recursive:true});
  writeFileSync(path,job.html);
}
mkdirSync(resolve(output,"manual-images"),{recursive:true});
for(const file of images)copyFileSync(resolve(root,"docs/images",file),resolve(output,"manual-images",file));
writeFileSync(resolve(output,"manual.css"),css);
console.log(`Generated ${jobs.length} manual pages and copied ${images.size} referenced images into ${output}`);
