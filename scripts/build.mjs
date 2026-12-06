import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const out=path.join(root,'dist');
const read=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8'));
const data=await read('src/site-data.json'),dict=await read('src/translations.json');
const langs=['en','fr','ar'],pages=['','work','services','about','contact','privacy','terms','cookies','service-terms'];
const site=(process.env.SITE_URL||data.siteUrl).replace(/\/$/,'');
if(new URL(site).protocol!=='https:')throw Error('SITE_URL must use HTTPS');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=(lang,p='')=>(lang==='en'?'/':'/'+lang+'/')+(p?p+'/':'');
const asset=p=>'/'+encodeURIComponent(p);
const button=(href,label,primary=false)=>'<a class="button'+(primary?' primary':'')+'" href="'+esc(href)+'">'+esc(label)+'</a>';
const img=(p,alt,priority=false)=>'<img src="'+asset(p.s)+'" width="'+p.w+'" height="'+p.h+'" alt="'+esc(alt)+'" decoding="async" '+(priority?'fetchpriority="high"':'loading="lazy"')+'>';
const cat=(t,k)=>t.cats[data.services.indexOf(k)]||k;
const title=(t,p)=>cat(t,p.k)+' · '+String(p.number).padStart(2,'0');
const card=(l,t,p)=>'<a class="card" data-category="'+esc(p.k)+'" href="'+url(l,'work/'+p.id)+'"><div class="art">'+img(p,title(t,p))+'</div><div class="card-copy"><h3>'+esc(title(t,p))+'</h3><p>'+esc(t.view)+' ↗</p></div></a>';
const section=(content,cls='')=>'<section class="section '+cls+'">'+content+'</section>';
const contact=(l,query='')=>url(l,'contact')+query;
const links=(t)=>'<div class="contact-links"><a href="mailto:'+esc(data.email)+'">'+esc(data.email)+'</a><a href="https://wa.me/'+esc(data.whatsapp)+'">WhatsApp ↗</a><a href="'+esc(data.behance)+'">Behance ↗</a><a href="'+esc(data.instagram)+'">Instagram ↗</a></div>';
const serviceCards=(l,t)=>'<div class="grid">'+data.services.map((k,i)=>'<article class="panel"><p class="number">0'+(i+1)+'</p><h3>'+esc(t.cats[i])+'</h3><p>'+esc(t.desc[i])+'</p>'+button(contact(l,'?service='+encodeURIComponent(k)),t.quote)+'</article>').join('')+'</div>';
const faq=t=>'<div class="faq">'+t.questions.map((q,i)=>'<details><summary>'+esc(q)+'</summary><p>'+esc(t.answers[i])+'</p></details>').join('')+'</div>';
const steps=t=>'<div class="grid">'+t.steps.map((s,i)=>'<article class="panel"><p class="number">0'+(i+1)+'</p><h3>'+esc(s)+'</h3><p>'+esc(t.stepDesc[i])+'</p></article>').join('')+'</div>';
const heading=(h,p='')=>'<h1>'+esc(h)+'</h1>'+(p?'<p class="intro">'+esc(p)+'</p>':'');
const portrait=()=>'<div class="hero-visual"><img src="'+asset(data.portrait)+'" alt="rb1" width="480" height="600" fetchpriority="high" decoding="async"></div>';
const field=(label,content)=>'<label class="field"><span>'+esc(label)+'</span>'+content+'</label>';
const option=(v,t)=>'<option value="'+esc(v)+'">'+esc(t)+'</option>';
function form(l,t){
 const attrs={email:data.email,sending:t.sending,sent:t.sent,error:t.error,fallback:t.fallback,copied:t.copied,'copy-error':t.copyError};
 return '<form id="inquiry" method="post" action="/api/inquiry" class="panel" '+Object.entries(attrs).map(([k,v])=>'data-'+k+'="'+esc(v)+'"').join(' ')+'>'+
 field(t.name,'<input name="name" required maxlength="100" autocomplete="name">')+
 field(t.email,'<input name="email" type="email" required maxlength="254" autocomplete="email">')+
 field(t.service,'<select name="service" required>'+data.services.map((k,i)=>option(k,t.cats[i])).join('')+'</select>')+
 field(t.packages,'<select name="package">'+option('',t.optional)+data.packages.map((p,i)=>option(p.id,t.packageNames[i])).join('')+'</select>')+
 field(t.budget,'<input name="budget" maxlength="100">')+field(t.deadline,'<input name="deadline" type="date">')+
 field(t.reference,'<input name="reference" type="url" maxlength="500">')+
 field(t.message,'<textarea name="message" required maxlength="4000"></textarea>')+
 '<div class="trap" aria-hidden="true">'+field(t.website,'<input name="website" tabindex="-1" autocomplete="off">')+'</div>'+
 '<button class="button primary" type="submit">'+esc(t.send)+'</button><p class="form-status" id="status" role="status" aria-live="polite"></p><div class="actions"><a id="draft" class="button" hidden>'+esc(t.emailDraft)+'</a><button id="copy" class="button" type="button" hidden>'+esc(t.copy)+'</button></div><noscript><a href="mailto:'+esc(data.email)+'">'+esc(t.direct)+'</a></noscript></form>';
}
function render(l,p){
 const t=dict[l];let label='',body='',description=t.meta,project=null;
 if(!p){label=t.nav[0];body=section('<div class="hero"><div><p class="eyebrow">'+esc(t.tag)+'</p>'+heading(t.hero,t.heroSub)+'<div class="actions">'+button(contact(l),t.start,true)+button(url(l,'work'),t.explore)+'</div></div>'+portrait()+'</div>')+
 section('<div class="section-head"><h2>'+esc(t.selected)+'</h2>'+button(url(l,'work'),t.explore)+'</div><div class="grid">'+[3,5,10,15,16,17,23,28,29,40,41,42].map(n=>card(l,t,data.projects[n-1])).join('')+'</div>')+
 section('<h2>'+esc(t.services)+'</h2>'+serviceCards(l,t))+section('<h2>'+esc(t.process)+'</h2>'+steps(t));
 }else if(p==='work'){label=t.gallery;const categories=data.services.filter(k=>data.projects.some(x=>x.k===k));body=section(heading(t.gallery,t.galleryIntro)+'<div class="filters" role="group" aria-label="'+esc(t.gallery)+'">'+['all',...categories].map(k=>'<button class="filter" type="button" data-filter="'+esc(k)+'" aria-pressed="'+(k==='all')+'">'+esc(k==='all'?t.all:cat(t,k))+'</button>').join('')+'</div><div class="grid">'+data.projects.map(x=>card(l,t,x)).join('')+'</div><p><a class="text-link" href="'+esc(data.behance)+'">Behance ↗</a></p>');
 }else if(p.startsWith('work/')){project=data.projects.find(x=>x.id===p.slice(5));if(!project)throw Error('Unknown project');label=title(t,project);description=t.projectText;body=section('<p><a class="text-link" href="'+url(l,'work')+'">← '+esc(t.back)+'</a></p>'+heading(label)+'<div class="project-layout"><div>'+img(project,label,true).replace('<img ','<img class="project-image" ')+'<button class="button" id="open-preview" type="button">'+esc(t.preview)+'</button></div><article class="panel"><h2>'+esc(t.project)+'</h2><p>'+esc(t.projectText)+'</p><p dir="ltr">'+project.w+' × '+project.h+'</p>'+button(contact(l,'?service='+encodeURIComponent(project.k)),t.start,true)+'</article></div><dialog id="preview" aria-label="'+esc(t.preview)+'"><button class="button" id="close-preview" type="button">'+esc(t.close)+'</button>'+img(project,label)+'</dialog>');
 }else if(p==='services'){label=t.services;body=section(heading(t.services,t.serviceIntro)+serviceCards(l,t))+section('<h2>'+esc(t.packages)+'</h2><div class="grid">'+data.packages.map((x,i)=>'<article class="panel"><h3>'+esc(t.packageNames[i])+'</h3><p>'+esc(t.packageDesc[i])+'</p><p class="price">'+esc([x.usd==null?'':x.usd+' USD',x.mad==null?'':x.mad+' MAD'].filter(Boolean).join(' / ')||t.price)+'</p><p>'+esc(t.scope)+'</p>'+button(contact(l,'?package='+x.id),t.quote,true)+'</article>').join('')+'</div>')+section('<h2>'+esc(t.faq)+'</h2>'+faq(t));
 }else if(p==='about'){label=t.nav[3];body=section('<div class="hero">'+portrait()+'<div>'+heading(t.about,t.aboutText)+'<p>'+esc(t.tools)+'</p>'+button(contact(l),t.start,true)+'</div></div>');
 }else if(p==='contact'){label=t.nav[4];body=section('<div class="contact-grid"><div>'+heading(t.contact,t.contactIntro)+'<h2>'+esc(t.direct)+'</h2>'+links(t)+'</div>'+form(l,t)+'</div>')+section('<h2>'+esc(t.faq)+'</h2>'+faq(t));
 }else if(p==='404'){label=t.missing;body=section(heading(t.missing,t.missingText)+button(url(l),t.nav[0],true));
 }else {const key=p==='service-terms'?'serviceTerms':p;label=t[key];body=section('<div class="legal">'+heading(label,t.legalNote)+'<p>'+esc(p==='privacy'?t.privacyText:p==='cookies'?t.cookieText:t.termsText)+'</p>'+button(contact(l),t.direct)+'</div>')}
 const canonical=site+url(l,p),pageTitle=(p?label+' | rb1': 'rb1 | '+t.meta.split('.')[0]);
 const alternates=langs.map(x=>'<link rel="alternate" hreflang="'+x+'" href="'+esc(site+url(x,p==='404'?'':p))+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+esc(site+url('en',p==='404'?'':p))+'">';
 const logo='<a class="logo" href="'+url(l)+'" aria-label="rb1"><img src="'+asset(data.logo)+'" alt="rb1" width="76" height="48"></a>';
 const active=p.startsWith('work/')?'work':p;
 const nav=pages.slice(0,5).map((x,i)=>'<a href="'+url(l,x)+'"'+(active===x?' aria-current="page"':'')+'>'+esc(t.nav[i])+'</a>').join('');
 const languages=langs.map(x=>'<a lang="'+x+'" hreflang="'+x+'" href="'+url(x,p==='404'?'':p)+'"'+(l===x?' aria-current="page"':'')+'>'+({en:'EN',fr:'FR',ar:'العربية'}[x])+'</a>').join('');
 const json=JSON.stringify({'@context':'https://schema.org','@type':'ProfessionalService',name:'rb1',url:site,email:data.email,areaServed:'Morocco',sameAs:[data.behance,data.instagram],image:site+'/og-image.jpg'}).replace(/</g,'\\u003c');
 return '<!doctype html><html lang="'+l+'" dir="'+(l==='ar'?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(pageTitle)+'</title><meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+esc(canonical)+'">'+alternates+'<meta property="og:type" content="website"><meta property="og:title" content="'+esc(pageTitle)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+esc(canonical)+'"><meta property="og:image" content="'+esc(site+(project?asset(project.s):'/og-image.jpg'))+'"><meta property="og:locale" content="'+({en:'en_US',fr:'fr_FR',ar:'ar_MA'}[l])+'"><meta name="twitter:card" content="summary_large_image">'+((p==='404'||(!data.legal.approved&&pages.slice(5).includes(p)))?'<meta name="robots" content="noindex">':'')+'<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="stylesheet" href="/assets/site.css"><script type="application/ld+json">'+json+'</script><script src="/assets/client.js" defer></script></head><body><a class="skip" href="#content">'+esc(t.skip)+'</a><header class="header"><div class="wrap header-inner">'+logo+'<button class="button" id="menu" type="button" aria-expanded="false" aria-controls="nav">'+esc(t.menu)+'</button><nav id="nav" aria-label="'+esc(t.menu)+'">'+nav+'</nav><div class="languages" aria-label="'+esc(t.language)+'">'+languages+'</div></div></header><main id="content" class="wrap">'+body+'</main><footer class="footer wrap"><div class="footer-grid"><div>'+logo+'<p>'+esc(t.footer)+'</p>'+links(t)+'</div><div class="footer-links">'+pages.slice(5).map(x=>'<a href="'+url(l,x)+'">'+esc(t[x==='service-terms'?'serviceTerms':x])+'</a>').join('')+'</div></div></footer><a class="floating" href="https://wa.me/'+esc(data.whatsapp)+'">'+esc(t.whatsapp)+'</a></body></html>';
}
await fs.rm(out,{recursive:true,force:true});await fs.mkdir(path.join(out,'assets'),{recursive:true});
for(const file of ['site.css','client.js'])await fs.copyFile(path.join(root,'src',file),path.join(out,'assets',file));
for(const file of await fs.readdir(root)){if(/\.(png|jpe?g|svg|webp|ico)$/i.test(file))await fs.copyFile(path.join(root,file),path.join(out,file))}
const all=[...pages,...data.projects.map(p=>'work/'+p.id)];
for(const l of langs)for(const p of all){const folder=path.join(out,url(l,p));await fs.mkdir(folder,{recursive:true});await fs.writeFile(path.join(folder,'index.html'),render(l,p))}
await fs.writeFile(path.join(out,'404.html'),render('en','404'));
const indexed=all.filter(p=>data.legal.approved||!pages.slice(5).includes(p));
await fs.writeFile(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+langs.flatMap(l=>indexed.map(p=>'<url><loc>'+esc(site+url(l,p))+'</loc>'+langs.map(x=>'<xhtml:link rel="alternate" hreflang="'+x+'" href="'+esc(site+url(x,p))+'"/>').join('')+'</url>')).join('')+'</urlset>');
await fs.writeFile(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\nSitemap: '+site+'/sitemap.xml\n');
console.log('Generated '+(all.length*langs.length)+' localized pages plus 404.');
