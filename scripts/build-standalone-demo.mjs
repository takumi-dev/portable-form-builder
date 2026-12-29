import { build } from "esbuild";
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { parse, theme } from "../src/model.ts";
import { styles } from "../src/style.ts";
import { languages,strings } from "../src/standalone-demo/site-locales.js";

const dest = ".tmp/standalone-demo";
const base = "src/standalone-demo";
const builder = join(dest, "builder");
mkdirSync(builder, { recursive: true });
for (const name of ["index.html", "collection.html", "gallery.html", "install.html", "mail-guide.html", "setup-preview.html", "template-example.json", "THIRD-PARTY.txt", "template-agent.md", ...["ja","zh-Hans","zh-Hant","ko","es","fr","de","pt-BR"].map(code => `template-agent-${code}.md`)]) {
  copyFileSync(join("dist", name), join(builder, name));
}
// Apply the common online chrome without changing the offline ZIP or exported forms.
const guideHeader = '<body><main>\n<header><b>Portable Form</b><a id="language" href="#english" lang="en">English</a></header>';
function onlineGuide(name, destDir, prefix){
  const raw=readFileSync(join("dist",name),"utf8");
  if (!raw.includes(guideHeader) || !/<style>[\s\S]*?<\/style>/.test(raw) || !raw.includes("</main>")) throw Error("Interactive guide markup changed: "+name);
  const page=name==="mail-guide.html"?"mail":"install-interactive";
  writeFileSync(join(destDir,name),raw
    .replace(/<style>[\s\S]*?<\/style>/, `<link rel="stylesheet" href="${prefix}manual.css"><link rel="stylesheet" href="${prefix}mail-guide-site.css"><link rel="stylesheet" href="${prefix}site-navigation.css"><script src="${prefix}site-navigation.js" type="module"></script><script src="${prefix}interactive-guide.js" type="module"></script>`)
    .replace(guideHeader, `<body class="mail-guide-page"><header class="pf-site-header" data-site-base="${prefix}" data-page="${page}"><b>Portable Form</b><a id="language" href="#english" lang="en">English</a></header>\n<main><div class="layout interactive-layout"><aside class="interactive-toc" hidden></aside><div class="interactive-content">`)
    .replace(/(<footer>[\s\S]*?<\/footer>)\s*<\/main>/, '</main>\n$1')
    .replace('</main>', '</div></div></main>'));
}
for(const name of ["mail-guide.html","install.html"]){
  onlineGuide(name,builder,"../");
  if(process.argv.includes("--public-root")) onlineGuide(name,".tmp/public-site","site/");
}
copyFileSync(join(base,"mail-guide-site.css"),join(dest,"mail-guide-site.css"));
copyFileSync("LICENSE", join(builder,"LICENSE"));
for (const name of ["index.html", "embed-demo.html", "site.css", "site.js", "site-locales.js", "site-navigation.js", "site-navigation.css", "interactive-guide.js"])
  copyFileSync(join(base, name), join(dest,name));

const runtime = (await build({entryPoints:["src/embed.ts"],bundle:true,write:false,format:"iife",target:"es2022",minify:true})).outputFiles[0].text;
const field = (id,type,label,hint="",extra={})=>({id,type,label,hint,desktop:{width:12},...extra});
for (const [lang] of languages) {
  const a = strings(lang);
  const screen=(title,body)=>({title,body,color:"#161922",bg:"#ffffff"});
  const p=parse(JSON.stringify({
    version:1, name:"Mori workshop demo",lang,
    title:a[21],
    intro:a[22],
    button:a[23],
    confirm:true,draft:false,
    fields:[
      field("fworkshop","select",a[24],"",{required:true,options:[a[25],a[26]]}),
      field("fguest","text",a[27],a[28],{required:true}),
      field("fdate","date",a[29],"",{required:true}),
      field("fcount","number",a[30],"",{required:true,min:1,max:8}),
      field("ftotal","calc",a[31],"",{source:"fcount",factor:3500}),
      field("fnote","textarea",a[32],a[33]),
    ],
    theme:{...theme,image:"",logo:"",accent:"#1244fa",focus:"#1244fa",hover:"#103dd9",ink:"#161922",bg:"#ffffff",field:"#f8faff",line:"#dee2ea",art:"none",width:620,padding:24,radius:14,shadow:0,border:1,size:30},
    review:screen(a[34],a[35]),
    success:screen(a[36],a[37]),
    error:screen(a[38],""),
    replyDesign:screen("",""),reply:"",mail:"",subject:"",addresses:"",start:"",end:"",limit:0
  }));
  const key="pfembedded"+lang.replaceAll("-","");
  const dir=join(dest,"example",lang);
  mkdirSync(dir,{recursive:true});
  writeFileSync(join(dir,"form.js"),"(()=>{const CONFIG="+JSON.stringify({project:p,scope:key,api:null,mode:"shadow",preview:true})+";"+runtime+"})();");
  writeFileSync(join(dir,"form.css"),styles(p,key,""));
}
console.log("Standalone demonstration:",dest);
