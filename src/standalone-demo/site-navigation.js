import { languages } from "./site-locales.js";

// The same navigation component is used by the public introduction, manuals,
// demo and interactive guides. Route paths remain relative for GitHub Pages.
const labels = {
  en:["Home","User guide","Templates","Installation","Email setup","Security & privacy","Open builder","Display language"],
  ja:["トップ","使い方","テンプレート","設置手順","メール設定","安全対策","フォームを作る","表示言語"],
  "zh-Hans":["首页","使用指南","模板","安装指南","邮件设置","安全与隐私","打开编辑器","显示语言"],
  "zh-Hant":["首頁","使用指南","範本","安裝指南","郵件設定","安全與隱私","開啟編輯器","顯示語言"],
  ko:["홈","사용 안내","템플릿","설치 안내","메일 설정","보안 및 개인정보","편집기 열기","표시 언어"],
  es:["Inicio","Guía de uso","Plantillas","Instalación","Configurar correo","Seguridad y privacidad","Abrir editor","Idioma"],
  fr:["Accueil","Guide d’utilisation","Modèles","Installation","Configuration e-mail","Sécurité et confidentialité","Ouvrir l’éditeur","Langue"],
  de:["Startseite","Benutzerhandbuch","Vorlagen","Installation","E-Mail-Einstellungen","Sicherheit und Datenschutz","Editor öffnen","Anzeigesprache"],
  "pt-BR":["Início","Guia de uso","Modelos","Instalação","Configurar e-mail","Segurança e privacidade","Abrir editor","Idioma"],
};
const valid=lang=>Object.hasOwn(labels,lang)?lang:"en";
const logo='<svg viewBox="0 0 36 36" aria-hidden="true"><path fill="#1472ff" d="M1 34 8 14 34 2 30 23Z"/><path fill="#002cde" d="M1 34 34 2 20 26Z"/><path fill="#58a4ff" d="M12 24 30 23 19 18Z"/></svg>';
const globe='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>';
const routes=(base,lang)=>[base+'index.html?lang='+lang,base+'guide/'+lang+'.html',base+'templates/'+lang+'.html',base+'install/'+lang+'.html',base+'builder/mail-guide.html?ui='+lang,base+'security/'+lang+'.html',base+'builder/index.html?ui='+lang];
const keys=["home","guide","templates","install","mail","security","builder"];
const source="https://github.com/takumi-dev/portable-form-builder";
function navMarkup(base,page,lang){
  const l=labels[lang];
  return '<a class="pf-site-brand" href="'+routes(base,lang)[0]+'">'+logo+'<span>Portable Form</span></a><nav class="pf-site-links" aria-label="Portable Form"><span class="pf-site-page-links">'+routes(base,lang).slice(0,6).map((href,i)=>'<a href="'+href+'"'+(keys[i]===page?' aria-current="page"':'')+'>'+l[i]+'</a>').join('')+'</span><a class="pf-site-github" href="'+source+'">GitHub</a><a class="pf-site-cta" href="'+routes(base,lang)[6]+'">'+l[6]+'</a><span class="pf-site-language">'+globe+'</span></nav>';
}
export function headerMarkup(base,page,locale){
  const lang=valid(locale);
  return '<header class="pf-site-header" data-site-base="'+base+'" data-page="'+page+'">'+navMarkup(base,page,lang).replace('</span></nav>','<select id="site-language" aria-label="'+labels[lang][7]+'">'+languages.map(([code,name])=>'<option value="'+code+'" lang="'+code+'"'+(code===lang?' selected':'')+'>'+name+'</option>').join('')+'</select></span></nav>')+'</header>';
}

function mount(header){
  const base=header.dataset.siteBase,page=header.dataset.page;
  // The interactive guide already owns this control and its behavior. Preserve it.
  const original=header.querySelector('#guide-locale');
  const select=original || header.querySelector('#site-language') || document.createElement('select');
  if(!original){
    select.id='site-language';
    select.replaceChildren(...languages.map(([code,name])=>{const option=new Option(name,code);option.lang=code;return option;}));
    select.addEventListener('change',()=>{
      const url=new URL(location.href),code=valid(select.value);
      if(['guide','templates','install','security'].includes(page)) url.pathname=url.pathname.replace(/[^/]+\.html$/,code+'.html');
      else url.searchParams.set('lang',code);
      location.href=url.href;
    });
  }
  let rendered;
  const refresh=()=>{
    const lang=valid(document.documentElement.lang);
    if(rendered===lang)return;
    rendered=lang;
    const focused=document.activeElement===select;
    header.innerHTML=navMarkup(base,page==='install-interactive'?'install':page,lang);
    header.querySelector('.pf-site-language').append(select);
    select.value=lang;select.setAttribute('aria-label',labels[lang][7]);select.title=labels[lang][7];
    if(focused)select.focus({preventScroll:true});
  };
  refresh();
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}
if(typeof document!=="undefined"){
  const run=()=>document.querySelectorAll('.pf-site-header[data-site-base]').forEach(mount);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
}
