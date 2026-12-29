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
// The online mail guide shares the public manuals' visual language. Leave the
// self-contained builder/downloaded HTML untouched (it must work offline).
const mailPath = join(builder,"mail-guide.html");
const mail = readFileSync(mailPath,"utf8");
const mailHeader = '<body><main>\n<header><b>Portable Form</b><a id="language" href="#english" lang="en">English</a></header>';
if (!mail.includes(mailHeader) || !/<style>[\s\S]*?<\/style>/.test(mail) || !/<\/footer>\s*<\/main>/.test(mail)) throw Error("Mail guide presentation markup changed");
writeFileSync(mailPath,mail
  .replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="../manual.css"><link rel="stylesheet" href="../mail-guide-site.css">')
  .replace(mailHeader, '<body class="mail-guide-page"><header class="header"><b class="brand">Portable Form Builder</b><a id="language" href="#english" lang="en">English</a></header>\n<main>')
  .replace(/(<footer>[\s\S]*?<\/footer>)\s*<\/main>/, '</main>\n$1'));
copyFileSync(join(base,"mail-guide-site.css"),join(dest,"mail-guide-site.css"));
copyFileSync("LICENSE", join(builder,"LICENSE"));
for (const name of ["index.html", "embed-demo.html", "site.css", "site.js", "site-locales.js"])
  copyFileSync(join(base, name), join(dest,name));

const runtime = (await build({entryPoints:["src/embed.ts"],bundle:true,write:false,format:"iife",target:"es2022",minify:true})).outputFiles[0].text;
const field = (id,type,label,hint="",extra={})=>({id,type,label,hint,desktop:{width:12},...extra});
for (const [lang] of languages) {
  const a = strings(lang);
  const screen=(title,body)=>({title,body,color:"#173934",bg:"#ffffff"});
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
    theme:{...theme,image:"",logo:"",accent:"#416b5c",focus:"#416b5c",hover:"#254b40",ink:"#183a32",bg:"#ffffff",field:"#faf9f6",line:"#c3ccc3",art:"none",width:620,padding:24,radius:14,shadow:0,border:1,size:30},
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
