const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const lang=document.documentElement.lang;
try{const saved=localStorage.getItem('rb1-language');if(location.pathname==='/'&&!location.hash&&['fr','ar'].includes(saved)&&!document.referrer.startsWith(location.origin+'/')){location.replace('/'+saved+'/')}else{localStorage.setItem('rb1-language',lang)}}catch{}
const menu=$('#menu'),nav=$('#nav');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.click();menu.focus()}});
const hashes={home:'',work:'work/',services:'services/',about:'about/',contact:'contact/'};
const hash=location.hash.slice(1);
if(Object.hasOwn(hashes,hash)){const base=lang==='en'?'/':'/'+lang+'/';location.replace(base+hashes[hash])}
const filters=$$('[data-filter]'),cards=$$('[data-category]');
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cards.forEach(c=>c.hidden=b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter)}));
const dialog=$('#preview'),open=$('#open-preview');
open?.addEventListener('click',()=>dialog.showModal());
$('#close-preview')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const form=$('#inquiry');
if(form){
 const q=new URLSearchParams(location.search);
 for(const key of ['service','package']){const field=form.elements.namedItem(key);const value=q.get(key);if(value&&[...field.options].some(o=>o.value===value))field.value=value}
 const status=$('#status'),draft=$('#draft'),copy=$('#copy'),submit=$('button[type=submit]',form);
 let brief='';
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const data=Object.fromEntries(new FormData(form));data.language=lang;
  if(data.website)return;
  brief=['Name: '+data.name,'Email: '+data.email,'Service: '+data.service,'Package: '+data.package,'Budget: '+data.budget,'Deadline: '+data.deadline,'Reference: '+data.reference,'',data.message].join('\n');
  draft.href='mailto:'+form.dataset.email+'?subject='+encodeURIComponent('rb1 project inquiry')+'&body='+encodeURIComponent(brief);
  draft.hidden=true;copy.hidden=true;submit.disabled=true;status.textContent=form.dataset.sending;
  try{
   const response=await fetch('/api/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
   if(response.ok){status.textContent=form.dataset.sent;form.reset();return}
   if(response.status!==503&&response.status!==404&&response.status!==405)throw new Error('Request failed');
   status.textContent=form.dataset.fallback;
  }catch{status.textContent=form.dataset.error}
  finally{submit.disabled=false}
  draft.hidden=false;copy.hidden=false;
 });
 copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(brief);status.textContent=form.dataset.copied}catch{status.textContent=form.dataset.copyError}});
}
