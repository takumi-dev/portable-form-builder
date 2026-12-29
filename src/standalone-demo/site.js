import {languages,strings,landing,embedPresentation} from "./site-locales.js";
const params = new URLSearchParams(location.search);
const requested = params.get("lang");
const fullDesign = params.get("frame") === "design";
const pick = code => languages.find(([key])=>key.toLowerCase()===code?.toLowerCase())?.[0];
const browserLang=navigator.language;
const lang = pick(requested) || pick(browserLang) || (/^zh-(TW|HK|MO)/i.test(browserLang)?"zh-Hant":browserLang.startsWith("zh")?"zh-Hans":browserLang.startsWith("pt")?"pt-BR":pick(browserLang.split("-")[0])) || "en";
const a=strings(lang);
document.documentElement.lang=lang;
const nav=document.querySelector("nav");
const chooser=document.createElement("select");
chooser.setAttribute("aria-label",a[41]);
for(const [code,name] of languages){
  const option=new Option(name,code,code===lang,code===lang);option.lang=code;chooser.add(option);
}
chooser.addEventListener("change",()=>{location.search="?lang="+encodeURIComponent(chooser.value)+(fullDesign?"&frame=design":"")});
const github=document.createElement("a");
github.href="https://github.com/takumi-dev/portable-form-builder";
github.textContent="GitHub";
github.setAttribute("aria-label",landing[lang][18]);
nav.replaceChildren(github,chooser);
const home=document.querySelector("a.brand");
home.href="index.html?lang="+lang;
const footer=document.querySelector("footer");
const manual=document.createElement("a");
manual.href="guide/"+lang+".html";
manual.textContent=({en:"User manual",ja:"操作マニュアル","zh-Hans":"使用手册","zh-Hant":"使用手冊",ko:"사용 설명서",es:"Manual de usuario",fr:"Manuel utilisateur",de:"Benutzerhandbuch","pt-BR":"Manual do usuário"})[lang];
footer.append(" · ",manual);
const safety=document.createElement("a");
safety.href="security/"+lang+".html";
safety.textContent=({en:"Safety and privacy",ja:"安全性・個人情報","zh-Hans":"安全与隐私","zh-Hant":"安全與隱私",ko:"안전 및 개인정보",es:"Seguridad y privacidad",fr:"Sécurité et confidentialité",de:"Sicherheit und Datenschutz","pt-BR":"Segurança e privacidade"})[lang];
footer.append(" · ",safety);
const source=document.createElement("a");
source.textContent=a[40];
source.href="https://github.com/takumi-dev/portable-form-builder";
footer.append(" · ",source);
const localLink=(path)=>"builder/"+path+"?ui="+encodeURIComponent(lang);
const set=(el,values)=>{[...el].forEach((node,i)=>{if(i<values.length) node.textContent=values[i]})};
const mount=document.querySelector("#embedded");
for(const el of document.querySelectorAll("main [lang=ja]")) el.remove();
for(const el of document.querySelectorAll("main [lang=en]")) el.removeAttribute("lang");
if(mount){
  const hero=document.querySelector(".shop-hero"),copy=document.querySelector(".shop-copy");
  set(hero.children,a.slice(14,17));
  set(copy.children,[...a.slice(17,20),a[20]+" →"]);
  copy.querySelector("a").href=localLink("index.html");
  mount.setAttribute("aria-label",a[39]);
  document.title=a[39]+" · Portable Form";
  const script=document.createElement("script");
  script.src="example/"+lang+"/form.js";
  const presentation = embedPresentation[lang];
  const switcher = document.createElement("div");
  switcher.className = "embed-presentation";
  const choices = document.createElement("div");
  choices.className = "embed-choices";
  for (const [i,title] of presentation.slice(0,2).entries()) {
    const link = document.createElement("a");
    link.href = "?lang=" + encodeURIComponent(lang) + (i ? "&frame=design" : "");
    link.textContent = title;
    link.setAttribute("aria-current", Boolean(i) === fullDesign ? "page" : "false");
    choices.append(link);
  }
  const description = document.createElement("p");
  description.textContent = presentation[2];
  switcher.append(choices,description);
  mount.before(switcher);
  // The switcher and embedded form remain in the same grid column.
  const column = document.createElement("div");
  column.className = "embed-column";
  switcher.before(column);
  column.append(switcher,mount);
  script.dataset.mode=fullDesign?"shadow":"fields";
  mount.append(script);
}else{
  const hero=document.querySelector(".hero");
  const b=landing[lang];
  set(hero.children,b.slice(0,3));
  hero.querySelector("h1").style.whiteSpace="pre-line";
  hero.querySelector(".builder-link").textContent=b[3];
  hero.querySelector(".builder-link").href=localLink("index.html");
  hero.querySelector(".manual-link").textContent=b[4];
  hero.querySelector(".manual-link").href="guide/"+lang+".html";
  hero.querySelector(".demo-link").textContent=b[5];
  hero.querySelector(".demo-link").href="embed-demo.html?lang="+encodeURIComponent(lang);
  document.querySelector(".product-preview h2").textContent=b[15];
  const imageLang=lang==="ja"?"ja":"en";
  for(const [i,name] of ["editor","templates"].entries()){
    const card=document.querySelector(".preview-"+name);
    card.href=localLink(i?"collection.html":"index.html");
    card.querySelector("img").src="manual-images/"+name+"-"+imageLang+".png";
    card.querySelector("img").alt=b[16+i];
    card.nextElementSibling.textContent=b[16+i];
  }
  document.querySelectorAll(".features article").forEach((el,i)=>{
    set(el.children,[b[6+i*3],b[7+i*3],b[8+i*3]+" →"]);
    el.querySelector("a").href=i===1?"install/"+lang+".html":localLink(["collection.html","install.html","mail-guide.html"][i]);
  });
}
