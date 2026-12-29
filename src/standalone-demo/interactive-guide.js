// Online-only table of contents for both interactive guides. Keep the original
// self-contained guides, their language control and every form helper intact.
const titles={en:"On this page",ja:"目次","zh-Hans":"本页目录","zh-Hant":"本頁目錄",ko:"목차",es:"En esta página",fr:"Sur cette page",de:"Auf dieser Seite","pt-BR":"Nesta página"};
const toc=document.querySelector('.interactive-toc');
function refresh(){
  const lang=document.documentElement.lang;
  const article=document.querySelector('article:not([hidden])');
  if(!toc||!article)return;
  const title=titles[lang]||titles.en;
  const nav=document.createElement('nav');nav.setAttribute('aria-label',title);
  const heading=document.createElement('h2');heading.textContent=title;
  const list=document.createElement('ol');
  for(const [i,h] of [...article.querySelectorAll('section > h2')].entries()){
    // Preserve existing deep links and avoid collisions with the hidden locale.
    if(!h.id)h.id='guide-toc-'+lang+'-'+(i+1);
    const item=document.createElement('li'), link=document.createElement('a');
    link.href='#'+encodeURIComponent(h.id);
    const plain=h.cloneNode(true), number=plain.querySelector('.n');
    const prefix=number?number.textContent.trim()+'. ':'';number?.remove();
    link.textContent=prefix+plain.textContent.trim();
    item.append(link);list.append(item);
  }
  nav.append(heading,list);toc.replaceChildren(nav);
  toc.hidden=!list.children.length;
}
refresh();
new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
