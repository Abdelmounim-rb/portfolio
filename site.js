
// Add verified rb1 contact details here. Instagram: username only. WhatsApp: international digits, no + or spaces.
var CFG={email:"abdelmounimerabaa99@gmail.com",instagram:"rb1.creative",whatsapp:"212621400691"};
var K="#0A0A0A",R="#EF1C25";
var KINDS={"YouTube":["YouTube Thumbnail","16/9"],"Music Covers":["Music Cover Art","1/1"],"Brand Identity":["Brand Identity","4/3"],"Social Media":["Social Media Design","9/16"],"Advertising":["Advertising Design","1/1"],"Motion Graphics":["Motion Graphics","16/9"]};
var KEYS=Object.keys(KINDS);
var PROJECT_DESC={"YouTube":["Make the idea impossible to scroll past. A bold visual direction gives this video a clear focal point and a stronger first impression.","Turn a video topic into an instant visual hook. This thumbnail concept is designed to communicate quickly and earn a closer look.","Give your next upload a recognisable look. Strong composition and focused visual hierarchy help the subject stand out at a glance.","Create curiosity before the play button. This thumbnail direction puts the main message front and centre without visual clutter.","Help your content compete in a crowded feed. A high-impact thumbnail gives viewers a clear reason to pause and explore.","Make the first impression count. This design approach combines a clear focal point with attention-grabbing visual contrast.","Let the thumbnail tell the story fast. A direct, memorable composition helps viewers understand the video at a glance.","Bring more personality to your channel. A distinctive thumbnail style helps each upload feel intentional and recognisable.","Turn attention into interest. This concept uses visual emphasis to make the video idea easy to notice and understand.","Give your content a stronger visual identity. A purposeful layout helps the subject take centre stage in the feed.","Make every pixel work harder. This thumbnail is designed for clarity, impact and a polished creator presence."],"Social Media":["Build a feed people remember. A clear visual direction helps your content feel consistent, polished and recognisable.","Make your message stand out in the scroll. Strong hierarchy gives the key information the attention it deserves.","Give your brand a more confident social presence with a visual that feels considered from the first glance.","Turn a simple post into a stronger brand touchpoint through purposeful layout, contrast and visual rhythm.","Keep your audience focused on what matters. This social design puts the message first and the details in their place.","Create a consistent look across your content. A cohesive visual style helps your brand show up with confidence.","Make your next announcement feel like an event with a social visual built to catch attention and communicate clearly.","Bring clarity and character to your social content with a design that balances personality and readability.","Give your campaign a polished presence across the feed with a visual made to be noticed and remembered."],"Advertising":["Put your offer in the spotlight. A focused promotional visual helps the message land quickly and clearly.","Make the value easy to see. This advertising direction gives the main message a strong presence and a polished finish.","Give your campaign a visual people notice. Clear hierarchy and confident styling help the offer stand out.","Turn a product message into a compelling first impression with a purposeful, attention-led advertising layout.","Make your promotion look as strong as the offer itself. A clean visual direction supports clarity and brand confidence.","Help your campaign cut through the noise with a striking composition and a message that stays front and centre.","Present your business with more impact through promotional design that feels intentional, clear and professional.","Give your marketing a recognisable visual voice with a design that brings the message and brand together.","Make the next launch, offer or announcement harder to overlook with a bold promotional visual."],"Music Covers":["Give a release a visual identity before the first note. Distinctive cover artwork helps set the mood and make it memorable.","Make the artwork part of the artist's story. A strong cover concept gives the release a more recognisable presence.","Set the tone before listeners press play with cover art built around mood, personality and visual impact.","Help your next release stand out on streaming platforms with artwork that feels deliberate and artist-led.","Turn the sound and attitude of a release into a memorable visual first impression.","Build a bold visual world for the track, translating its energy into artwork fans can recognise instantly."]};
function projectDescription(p){var a=PROJECT_DESC[p.k]||[];var i=p.k==="YouTube"?p.id:p.k==="Social Media"?p.id-11:p.k==="Advertising"?p.id-20:p.k==="Music Covers"?PROJ.filter(function(x){return x.k==="Music Covers"}).indexOf(p):p.id-29;return a[i]||"A carefully considered visual concept designed to give your content a distinctive, professional presence.";}
var PROJ=[{"k":"YouTube","s":"youtube-01.jpg","w":1280,"h":720},{"k":"YouTube","s":"youtube-02.jpg","w":1280,"h":720},{"k":"YouTube","s":"youtube-03.jpg","w":1280,"h":720},{"k":"YouTube","s":"youtube-04.jpg","w":1280,"h":720},{"k":"YouTube","s":"youtube-05.jpg","w":1280,"h":720},{"k":"YouTube","s":"youtube-06.jpg","w":1280,"h":720},{"k":"YouTube","s":"youtube-07.jpg","w":1280,"h":720},{"k":"YouTube","s":"youtube-08.jpg","w":1280,"h":720},{"k":"YouTube","s":"youtube-09.jpg","w":1280,"h":720},{"k":"YouTube","s":"youtube-10.jpg","w":1280,"h":720},{"k":"YouTube","s":"youtube-11.jpg","w":1280,"h":720},{"k":"Social Media","s":"social-media-01.jpg","w":720,"h":1277},{"k":"Social Media","s":"social-media-02.jpg","w":720,"h":1280},{"k":"Social Media","s":"social-media-03.jpg","w":720,"h":1280},{"k":"Social Media","s":"social-media-04.jpg","w":720,"h":1280},{"k":"Social Media","s":"social-media-05.jpg","w":720,"h":1280},{"k":"Social Media","s":"social-media-06.jpg","w":720,"h":1280},{"k":"Social Media","s":"social-media-07.jpg","w":720,"h":1280},{"k":"Social Media","s":"social-media-08.jpg","w":720,"h":1280},{"k":"Social Media","s":"social-media-09.jpg","w":720,"h":1280},{"k":"Advertising","s":"adv1.jpeg","w":1000,"h":1000},{"k":"Advertising","s":"adv2.jpeg","w":1000,"h":1000},{"k":"Advertising","s":"adv3.jpeg","w":1000,"h":1000},{"k":"Advertising","s":"adv4.jpeg","w":1000,"h":1000},{"k":"Advertising","s":"adv5.jpeg","w":1000,"h":1000},{"k":"Advertising","s":"adv6.jpeg","w":1000,"h":1000},{"k":"Advertising","s":"adv7.jpeg","w":1000,"h":1000},{"k":"Advertising","s":"adv8.jpeg","w":1000,"h":1000},{"k":"Advertising","s":"advertising-01.jpg","w":1000,"h":1000},{"k":"Advertising","s":"advertising-02.jpg","w":1000,"h":1000},{"k":"Advertising","s":"advertising-03.jpg","w":1000,"h":1000},{"k":"Advertising","s":"advertising-04.jpg","w":1000,"h":1000},{"k":"Advertising","s":"advertising-05.jpg","w":1000,"h":1000},{"k":"Advertising","s":"advertising-06.jpg","w":1000,"h":1000},{"k":"Advertising","s":"advertising-07.jpg","w":1000,"h":1000},{"k":"Advertising","s":"advertising-08.jpg","w":1000,"h":1000},{"k":"Advertising","s":"advertising-09.jpg","w":1000,"h":1000},{"k":"Music Covers","s":"music-covers-01.jpg","w":1000,"h":1000},{"k":"Music Covers","s":"music-covers-02.jpg","w":1000,"h":1000},{"k":"Music Covers","s":"music-covers-03.jpg","w":1000,"h":1000},{"k":"Music Covers","s":"music-covers-04.jpg","w":1000,"h":1000},{"k":"Music Covers","s":"music-covers-05.jpg","w":1000,"h":1000},{"k":"YouTube","s":"cover1.jpeg","w":1280,"h":720},{"k":"Social Media","s":"social media 1.jpeg","w":720,"h":1280},{"k":"Social Media","s":"social media 2.jpeg","w":720,"h":1280},{"k":"Social Media","s":"social media 4.jpeg","w":720,"h":1280},{"k":"Music Covers","s":"music cover 1.jpeg","w":1000,"h":1000}].map(function(p,i){p.id=i;return p});
function art(i,ratio){var v=i%5,a=[
'<div style="inset:0;background:repeating-linear-gradient(90deg,transparent 0 40px,rgba(255,255,255,.25) 40px 44px)"></div><div style="width:46%;aspect-ratio:1;border-radius:50%;background:'+R+';left:12%;top:20%;border:2px solid #fff"></div>',
'<div style="inset:0;background:radial-gradient('+K+' 3px,transparent 4px) 0 0/28px 28px"></div><div style="width:50%;aspect-ratio:1;border-radius:0 0 0 100%;background:'+R+';right:0;top:0;border-left:2px solid '+K+';border-bottom:2px solid '+K+'"></div>',
'<div style="inset:0;background:repeating-radial-gradient(circle at 70% 60%,#fff 0 6px,'+K+' 6px 28px)"></div>',
'<div style="width:56%;aspect-ratio:2/1;border-radius:999px 999px 0 0;background:'+K+';left:8%;bottom:0"></div><div style="width:28%;aspect-ratio:1;background:#fff;clip-path:polygon(50% 0,100% 100%,0 100%);right:10%;top:15%"></div>',
'<div style="width:38%;aspect-ratio:1;border:26px solid #fff;border-radius:50%;left:8%;top:10%"></div><div style="width:30%;aspect-ratio:1;background:'+K+';right:10%;bottom:10%;transform:rotate(14deg)"></div>'][v];
return '<div class="art" style="aspect-ratio:'+ratio+';background:'+[K,"#fff",K,R,R][v]+'">'+a+'</div>'}
function media(p,preview){var m=KINDS[p.k];return '<div class="art" style="aspect-ratio:'+p.w+'/'+p.h+'"><img class="'+(p.s==="adv2.jpeg"?"adv2-fill":"")+'" src="'+(preview||encodeURI(p.s))+'" width="'+p.w+'" height="'+p.h+'" alt="'+m[0]+' design by rb1" loading="lazy" decoding="async"></div>'}
function card(p,n,preview){var m=KINDS[p.k];return '<button type="button" class="card" data-i="'+p.id+'" aria-haspopup="dialog">'+media(p,preview)+'<p class="cap"><b>'+String(n).padStart(2,"0")+'</b> — '+m[0]+'</p><p class="project-desc">'+projectDescription(p)+'</p></button>'}
var SV=[["YouTube Thumbnails","Eye-catching thumbnails that attract attention and communicate the essence of your video.","Main service"],["Social Media Design","Creative posts, covers, carousels, and promotional visuals."],["Music Cover Art","Unique cover artwork for artists and releases, including Moroccan rap."],["Brand Identity","Logo design and visual identity elements for a consistent, recognizable image."],["Advertising Design","Promotional graphics for campaigns, products, and businesses."],["Motion Graphics","Animated logos, intros, titles and short motion visuals for videos and social media."]];
function rows(list){return list.map(function(s,i){return '<a class="row" href="#contact"><b>'+String(i+1).padStart(2,"0")+'</b><span class="d" style="font-size:clamp(24px,3vw,34px)">'+s[0]+(s[2]?'<span class="tag">'+s[2]+'</span>':'')+'</span><span>'+s[1]+'</span><span aria-hidden="true">→</span></a>'}).join("")}
var SELECTED_PROJECTS=[3,5,10,15,16,17,21,23,24,32,33,34];
function drawSelectedProjects(){
 var groups=[
  {name:"YouTube Thumbnails",kind:"YouTube",ids:[3,5,10]},
  {name:"Social Media Design",kind:"Social Media",ids:[15,16,17]},
  {name:"Advertising Design",kind:"Advertising",ids:[23,28,29]},
  {name:"Music Cover Art",kind:"Music Covers",ids:[40,41,42]}
 ];
 document.getElementById("selected-home").innerHTML=groups.map(function(g,i){
  var items=g.ids.map(function(n){return card(PROJ[n-1],n,"/shots/"+n+".webp")}).join("");
  return '<section class="selected-group"><div class="selected-group-head"><span class="selected-group-no">0'+(i+1)+'</span><h3 class="d">'+g.name+'</h3><span class="selected-group-count">'+String(g.ids.length).padStart(2,"0")+' PROJECTS</span></div><div class="grid selected-grid">'+items+'</div></section>';
 }).join("");
}
drawSelectedProjects();
document.getElementById("svc-home").innerHTML=rows(SV.slice(0,5));
document.getElementById("svc-all").innerHTML=rows(SV);
document.getElementById("extra").innerHTML=["Instagram reel covers","Instagram carousels","Video covers","Photo editing","Background design","Business cards","T-shirt design","Print design"].map(function(t){return '<span class="pill">'+t+'</span>'}).join("");
document.getElementById("aud").innerHTML=["YouTubers","Rap artists","Influencers","Small businesses","Startups","Entrepreneurs"].map(function(t){return '<span class="pill">'+t+'</span>'}).join("");
var processSteps=[
 {name:"Brief",lead:"Every strong visual starts with the right question.",detail:"First, we get to the heart of your project: what are you promoting, who needs to notice it, and what should they feel or do next? We define the audience, message, format and goal before opening the design tools.",output:"A clear creative brief",tag:"01 / DISCOVER",symbol:"↗"},
 {name:"Creative Direction",lead:"Define the visual world before the design begins.",detail:"I build the visual language around your goal: references, mood, colour palette, typography, composition and image style. Every choice supports one clear concept and gives the project a recognisable personality.",output:"A clear art direction and visual concept",tag:"02 / ART DIRECTION",symbol:"◌"},
 {name:"Design",lead:"Make the idea impossible to scroll past.",detail:"The concept becomes a polished design. I build the composition, refine image treatment, balance typography and colour, and adjust the details until every element has a purpose and the message reads clearly.",output:"The final designed visual",tag:"03 / CREATE",symbol:"✳"},
 {name:"Delivery",lead:"Ready to publish. Ready to make an impact.",detail:"I prepare the approved design in the right dimensions and export format for your platform. Files are organised and checked so you can use them straight away without extra setup.",output:"Organised, platform-ready files",tag:"04 / DELIVER",symbol:"↓"}
];
document.getElementById("proc").innerHTML=processSteps.map(function(step,i){return '<button class="step process-step" type="button" aria-expanded="false" aria-controls="process-detail-'+i+'" data-process="'+i+'"><span class="step-top"><i>0'+(i+1)+'</i><span class="step-symbol" aria-hidden="true">'+step.symbol+'</span></span><span class="process-tag">'+step.tag+'</span><span class="d process-name">'+step.name+'</span><span class="process-lead">'+step.lead+'</span><span class="process-open">Explore step <b aria-hidden="true">＋</b></span><span class="process-detail" id="process-detail-'+i+'" hidden><span>'+step.detail+'</span><strong>THE OUTPUT</strong><em>'+step.output+'</em></span></button>'}).join("");
document.getElementById("proc").addEventListener("click",function(event){var button=event.target.closest(".process-step");if(!button)return;var wasOpen=button.getAttribute("aria-expanded")==="true";this.querySelectorAll(".process-step").forEach(function(item){item.setAttribute("aria-expanded","false");var detail=item.querySelector(".process-detail");if(detail)detail.hidden=true;var plus=item.querySelector(".process-open b");if(plus)plus.textContent="＋"});if(!wasOpen){button.setAttribute("aria-expanded","true");var detail=button.querySelector(".process-detail");if(detail)detail.hidden=false;var plus=button.querySelector(".process-open b");if(plus)plus.textContent="－"}});

function categoryCover(k,i){
 var items=PROJ.filter(function(p){return p.k===k}),m=items.slice(0,3),count=items.length;
 var pics=m.map(function(p,j){return '<img class="cover-img '+['one','two','three'][j]+'" src="'+encodeURI(p.s)+'" alt="" loading="lazy" decoding="async">' }).join("");
 var names={"YouTube":"YouTube<br>Thumbnails","Social Media":"Social Media<br>Design","Advertising":"Advertising<br>Creatives","Music Covers":"Music<br>Cover Art"};
 return '<button class="category-cover" type="button" data-category="'+k+'" aria-label="View all '+k+' designs">'+pics+'<span class="cover-copy"><span class="cover-kicker">rb1 / selected work</span><span class="cover-title">'+(names[k]||k)+'</span><span class="cover-count">'+count+' PROJECTS · EXPLORE CATEGORY</span></span><span class="cover-arrow" aria-hidden="true">↗</span></button>';
}
function drawCovers(){
 var order=["YouTube","Social Media","Advertising","Music Covers"];var cats=order.filter(function(k){return PROJ.some(function(p){return p.k===k})});
 document.getElementById("category-covers").innerHTML=cats.map(categoryCover).join("");
}

/* RB1 cinematic word reveal — progressive enhancement, semantic text stays selectable */
var rb1CinematicObserver=null;
function rb1WrapWords(node){
 if(node.nodeType===Node.TEXT_NODE){
  var value=node.nodeValue;
  if(!value||!value.trim())return;
  var frag=document.createDocumentFragment();
  value.split(/(\s+)/).forEach(function(part){
   if(!part)return;
   if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part));return;}
   var mask=document.createElement("span"),word=document.createElement("span");
   mask.className="rb1-word-mask";word.className="rb1-word";
   word.textContent=part;mask.appendChild(word);frag.appendChild(mask);
  });
  node.parentNode.replaceChild(frag,node);
  return;
 }
 if(node.nodeType!==Node.ELEMENT_NODE)return;
 if(/^(SCRIPT|STYLE|SVG|BUTTON|INPUT|TEXTAREA|SELECT)$/.test(node.tagName)||node.classList.contains("rb1-word-mask"))return;
 Array.from(node.childNodes).forEach(rb1WrapWords);
}
function rb1PrepareCinematic(root){
 if(!root)return;
 var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced)return;
 var selectors=[
  "#v-home .hero h1","#v-work h1","#v-services h1","#v-about .hero h1","#v-contact .hero h1",
  "#v-home .head h2","#v-home .sec > h2","#v-home .blkbox h2",
  "#v-about h2","#v-contact h2","#v-work h2","#v-services h2",
  "#v-home .hero .lead","#v-work > .w > .lead","#v-about .hero > div > div p",
  "#v-contact .hero > div > .lead",".cta h2",".cta .lead",
  "#v-services .row .d","#v-home .selected-group-head h3"
 ].join(",");
 var nodes=root.querySelectorAll(selectors);
 if(root.id==="v-home"){var cta=document.querySelector(".cta");if(cta)nodes=Array.prototype.slice.call(nodes).concat(Array.from(cta.querySelectorAll("h2,.lead")));}
 nodes.forEach(function(el){
  if(el.dataset.rb1Cinematic==="1")return;
  el.dataset.rb1Cinematic="1";
  var hero=el.matches("#v-home .hero h1");
  var copy=el.matches("p,.lead");
  var cta=el.closest(".cta");
  el.classList.add("rb1-cine",hero?"rb1-cine-hero":copy?"rb1-cine-copy":cta?"rb1-cine-cta":"rb1-cine-heading");
  rb1WrapWords(el);
  var words=el.querySelectorAll(".rb1-word");
  words.forEach(function(word,i){word.style.setProperty("--rb1-word-delay",Math.min(i,hero?12:10)*(hero?72:48)+"ms")});
 });
 if(!("IntersectionObserver" in window)){
  nodes.forEach(function(el){el.classList.add("rb1-cine-visible")});
  return;
 }
 if(!rb1CinematicObserver){
  rb1CinematicObserver=new IntersectionObserver(function(entries){
   entries.forEach(function(entry){
    if(entry.isIntersecting){
     entry.target.classList.add("rb1-cine-visible");
     rb1CinematicObserver.unobserve(entry.target);
    }
   });
  },{threshold:.12,rootMargin:"0px 0px -7% 0px"});
 }
 nodes.forEach(function(el){
  if(el.classList.contains("rb1-cine-visible"))return;
  if(el.matches("#v-home .hero h1")){
   requestAnimationFrame(function(){el.classList.add("rb1-cine-visible")});
  }else rb1CinematicObserver.observe(el);
 });
}

var rb1RevealObserver=null;
function revealVisible(){
 var root=document.getElementById("v-"+(rb1CurrentRoute||"home"));
 if(!root)return;
 rb1PrepareCinematic(root);
 var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 var selector=".sec,.head,.selected-group-head,.card,.step,.row,.category-cover,.contact-panel,#v-contact form,.cta .w > *,footer .w > *,.chips > *,.contact-links a";
 var els=root.querySelectorAll(selector);
 if(reduce||!("IntersectionObserver" in window)){
  els.forEach(function(el){el.classList.remove("reveal");el.classList.add("is-visible")});
  return;
 }
 els.forEach(function(el,i){
  if(!el.classList.contains("is-visible")){
   el.classList.add("reveal");
   el.style.setProperty("--reveal-delay",Math.min(i%5,4)*65+"ms");
  }
 });
 if(!rb1RevealObserver){
  rb1RevealObserver=new IntersectionObserver(function(entries){
   entries.forEach(function(entry){
    if(entry.isIntersecting){
     entry.target.classList.add("is-visible");
     rb1RevealObserver.unobserve(entry.target);
    }
   });
  },{threshold:.04,rootMargin:"0px 0px -24px 0px"});
 }
 els.forEach(function(el){if(el.classList.contains("reveal")&&!el.classList.contains("is-visible"))rb1RevealObserver.observe(el)});
}
var cur="All";function drawWork(){if(rb1RevealObserver)document.querySelectorAll("#g-work .reveal").forEach(function(el){rb1RevealObserver.unobserve(el)});var list=PROJ.filter(function(p){return cur=="All"||p.k==cur});document.getElementById("g-work").innerHTML=list.map(function(p,i){return card(p,i+1)}).join("");
document.getElementById("filters").innerHTML=["All"].concat(KEYS.filter(function(k){return PROJ.some(function(p){return p.k==k})})).map(function(k){return '<button class="pill'+(k==cur?" on":"")+'" data-f="'+k+'" aria-pressed="'+(k==cur)+'">'+k+'</button>'}).join("")}
var workInitialized=false;
function ensureWork(){if(workInitialized)return;workInitialized=true;drawWork();drawCovers();}
document.getElementById("category-covers").addEventListener("click",function(e){var b=e.target.closest("[data-category]");if(!b)return;cur=b.dataset.category;drawWork();revealVisible();document.getElementById("filters").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});});
document.getElementById("filters").addEventListener("click",function(e){var b=e.target.closest("[data-f]");if(b){cur=b.dataset.f;drawWork();revealVisible()}});
var dlg=document.getElementById("dlg");
document.addEventListener("click",function(e){var c=e.target.closest(".card");if(!c)return;e.preventDefault();var p=PROJ[c.dataset.i];if(!p)return;var m=KINDS[p.k],clickX=e.clientX,clickY=e.clientY;
document.getElementById("da").innerHTML=media(p).replace('loading="lazy"','loading="eager"');document.getElementById("dt").textContent=m[0];document.getElementById("dm").textContent="rb1 · Photoshop, Illustrator";document.getElementById("dd").textContent=projectDescription(p);
if(!dlg.open)dlg.showModal();
dlg.style.visibility="hidden";dlg.style.left="16px";dlg.style.top="16px";
requestAnimationFrame(function(){
 var w=dlg.offsetWidth,h=dlg.offsetHeight,gap=18;
 var left=clickX+gap,top=clickY+gap;
 if(left+w>window.innerWidth-16)left=clickX-w-gap;
 if(top+h>window.innerHeight-16)top=clickY-h-gap;
 left=Math.max(16,Math.min(left,window.innerWidth-w-16));
 top=Math.max(16,Math.min(top,window.innerHeight-h-16));
 if(!dlg.open)return;dlg.style.left=left+"px";dlg.style.top=top+"px";dlg.style.visibility="visible";document.getElementById("dx").focus({preventScroll:true});
});
});
dlg.addEventListener("close",function(){dlg.style.left="";dlg.style.top="";dlg.style.visibility="";document.getElementById("da").replaceChildren()});
document.getElementById("dx").onclick=function(){dlg.close();dlg.style.left="";dlg.style.top="";dlg.style.visibility=""};
document.getElementById("dgo").onclick=function(){dlg.close();location.hash="contact"};
dlg.addEventListener("click",function(e){if(e.target===dlg){dlg.close();dlg.style.left="";dlg.style.top="";dlg.style.visibility=""}});
var d=[];
d.push('<a class="primary" href="https://www.behance.net/080264b1" target="_blank" rel="noopener"><span>Behance portfolio</span><span aria-hidden="true">↗</span></a>');
if(CFG.whatsapp)d.push('<a href="https://wa.me/'+CFG.whatsapp+'" target="_blank" rel="noopener"><span>WhatsApp</span><span aria-hidden="true">↗</span></a>');
if(CFG.email)d.push('<a href="mailto:'+CFG.email+'"><span>Email · '+CFG.email+'</span><span aria-hidden="true">↗</span></a>');
if(CFG.instagram)d.push('<a href="https://instagram.com/'+CFG.instagram.replace(/^@/,"") +'" target="_blank" rel="noopener"><span>Instagram · @'+CFG.instagram.replace(/^@/,"") +'</span><span aria-hidden="true">↗</span></a>');
document.getElementById("direct").innerHTML=d.join("");
if(CFG.instagram)document.getElementById("fl").innerHTML+=' · <a href="https://instagram.com/'+CFG.instagram.replace(/^@/,"")+'" target="_blank" rel="noopener">Instagram</a>';
document.getElementById("f").addEventListener("submit",function(e){e.preventDefault();
var fn=document.getElementById("fn"),fe=document.getElementById("fe"),ft=document.getElementById("ft"),fm=document.getElementById("fm");
var t="Name: "+fn.value+"\nEmail: "+fe.value+"\nService: "+ft.value+"\n\n"+fm.value,s=document.getElementById("fs");
if(CFG.email){location.href="mailto:"+CFG.email+"?subject="+encodeURIComponent("rb1 project: "+ft.value)+"&body="+encodeURIComponent(t);s.textContent="Opening your email app…"}
else{if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){s.textContent="Your brief has been copied. Open the Behance portfolio link above and send it as a message."},function(){s.textContent="Please contact rb1 through the Behance portfolio link above."});else s.textContent="Please contact rb1 through the Behance portfolio link above."}});
var menu=document.getElementById("menu"),nav=document.getElementById("nav");
menu.onclick=function(){var o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o)};
var V=["home","work","services","about","contact"],rb1CurrentRoute=null;
var rb1TransitionLayer=document.getElementById("rb1-page-transition");
function route(){var h=(location.hash||"#home").slice(1);if(V.indexOf(h)<0)h="home";
 if(rb1RevealObserver)rb1RevealObserver.disconnect();if(rb1CinematicObserver)rb1CinematicObserver.disconnect();
 rb1CurrentRoute=h;if(h==="work")ensureWork();
 V.forEach(function(v){document.getElementById("v-"+v).classList.toggle("show",v==h)});
 nav.classList.remove("open");menu.setAttribute("aria-expanded","false");window.scrollTo(0,0);
 nav.querySelectorAll("a").forEach(function(a){if(a.hash==="#"+h)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 requestAnimationFrame(revealVisible);
 document.title=(h=="home"?"rb1 website":h[0].toUpperCase()+h.slice(1)+" — rb1 website")}
addEventListener("hashchange",route);route();


/* RB1 3D tilt — delegated so every dynamically rendered project card is covered */
(function(){
  var media=window.matchMedia("(max-width:900px),(hover:none),(pointer:coarse),(prefers-reduced-motion:reduce)");
  if(media.matches)return;
  var active=null,px=0,py=0,rx=0,ry=0,frame=0;
  function cardFrom(node){return node&&node.closest?node.closest("#v-work .card, #v-home .selected-grid .card"):null;}
  function enter(card,e){
    if(!e||e.pointerType!=="mouse")return;
    if(active&&active!==card)reset();
    active=card;
    var r=card.getBoundingClientRect();
    if(!r.width||!r.height)return;
    px=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));
    py=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));
    /* Place the spotlight at the real entry point to avoid a center flash. */
    card.style.setProperty("--rb1-spot-x",(e.clientX-r.left)+"px");
    card.style.setProperty("--rb1-spot-y",(e.clientY-r.top)+"px");
    card.classList.add("rb1-tilt-active");
    card.style.setProperty("--rb1-spot-alpha",".92");
    if(!frame)frame=requestAnimationFrame(tick);
  }
  function move(e){
    if(!e||e.pointerType!=="mouse")return;
    var card=cardFrom(e.target);
    if(!card||card!==active)return;
    var r=card.getBoundingClientRect();
    if(!r.width||!r.height)return;
    px=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));
    py=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2));
    card.style.setProperty("--rb1-spot-x",(e.clientX-r.left)+"px");
    card.style.setProperty("--rb1-spot-y",(e.clientY-r.top)+"px");
    if(!frame)frame=requestAnimationFrame(tick);
  }
  function tick(){
    if(!active){frame=0;return;}
    var tx=-py*5.2,ty=px*6.2;
    rx+=(tx-rx)*.16;ry+=(ty-ry)*.16;
    active.style.setProperty("--rb1-rotate-x",rx.toFixed(3)+"deg");
    active.style.setProperty("--rb1-rotate-y",ry.toFixed(3)+"deg");
    active.style.setProperty("--rb1-depth-x",(px*-3.2).toFixed(2)+"px");
    active.style.setProperty("--rb1-depth-y",(py*-3.2).toFixed(2)+"px");
    if(Math.abs(tx-rx)>.025||Math.abs(ty-ry)>.025){frame=requestAnimationFrame(tick);}
    else frame=0;
  }
  function reset(){
    if(!active)return;
    var old=active;active=null;px=py=rx=ry=0;
    old.classList.remove("rb1-tilt-active");
    old.style.setProperty("--rb1-rotate-x","0deg");
    old.style.setProperty("--rb1-rotate-y","0deg");
    old.style.setProperty("--rb1-depth-x","0px");
    old.style.setProperty("--rb1-depth-y","0px");
    old.style.setProperty("--rb1-spot-alpha","0");
    if(frame){cancelAnimationFrame(frame);frame=0;}
  }
  document.addEventListener("pointerover",function(e){
    var card=cardFrom(e.target);
    if(card&&card!==active)enter(card,e);
  },{passive:true});
  var pendingMove=null,moveFrame=0;document.addEventListener("pointermove",function(e){pendingMove=e;if(!moveFrame)moveFrame=requestAnimationFrame(function(){moveFrame=0;if(pendingMove)move(pendingMove)})},{passive:true});
  document.addEventListener("pointerout",function(e){
    var card=cardFrom(e.target);
    if(card&&(!e.relatedTarget||!card.contains(e.relatedTarget)))reset();
  },{passive:true});
  window.addEventListener("blur",reset);
  window.addEventListener("pagehide",reset);
})();

/* RB1 signature Neon Orb — magnetic, stateful and desktop-only */
(function(){
  var media=window.matchMedia("(max-width:900px),(hover:none),(pointer:coarse),(prefers-reduced-motion:reduce)");
  if(media.matches)return;
  var root=document.createElement("div");
  root.id="rb1-neon-cursor";
  root.setAttribute("aria-hidden","true");
  root.innerHTML='<span class="cursor-aura"></span><span class="cursor-trail"></span><span class="cursor-orb"></span><span class="cursor-label">VIEW</span><span class="cursor-ripple"></span>';
  document.body.appendChild(root);
  var aura=root.querySelector(".cursor-aura"),trail=root.querySelector(".cursor-trail"),orb=root.querySelector(".cursor-orb"),label=root.querySelector(".cursor-label"),ripple=root.querySelector(".cursor-ripple");
  var x=-100,y=-100,tx=x,ty=y,frame=0,visible=false,hovered=null,project=false;
  var cleanups=[];
  function listen(target,event,fn,opts){target.addEventListener(event,fn,opts);cleanups.push(function(){target.removeEventListener(event,fn,opts);});}
  function tick(){
    x+=(tx-x)*.68;y+=(ty-y)*.68;
    var pos="translate3d("+x+"px,"+y+"px,0) translate(-50%,-50%)";
    orb.style.transform=pos;
    aura.style.transform=pos;
    trail.style.transform=pos;
    label.style.transform="translate3d("+(x+25)+"px,"+(y+25)+"px,0) translate(-50%,-50%) "+(project?"scale(1)":"scale(.72)");
    ripple.style.transform=pos;
    if(Math.abs(tx-x)>.5||Math.abs(ty-y)>.5){frame=requestAnimationFrame(tick);}else{frame=0;}
  }
  function start(){if(!frame)frame=requestAnimationFrame(tick);}
  function move(e){var px=e.clientX,py=e.clientY;if(project&&hovered){var r=hovered.getBoundingClientRect();px+=(r.left+r.width/2-px)*.025;py+=(r.top+r.height/2-py)*.025;}tx=px;ty=py;if(!visible){visible=true;root.classList.add("is-visible");}start();}
  function setState(target){
    hovered=target;
    project=!!(target&&target.closest(".card,.category-cover,[data-i]"));
    root.classList.toggle("is-project",project);
    root.classList.toggle("is-image",!!(target&&target.closest("img")));
    root.classList.toggle("is-link",!!(target&&target.closest("a,button,[role='button'],input,textarea,select")));
    label.textContent=project?"VIEW":"";
  }
  listen(document,"pointermove",move,{passive:true});
  listen(document,"pointerover",function(e){var t=e.target&&e.target.closest?e.target.closest("a,button,[role='button'],input,textarea,select,.card,.category-cover,[data-i],img"):null;setState(t);},{passive:true});
  listen(document,"pointerout",function(e){if(!e.relatedTarget){setState(null);return;}var t=e.relatedTarget.closest?e.relatedTarget.closest("a,button,[role='button'],input,textarea,select,.card,.category-cover,[data-i],img"):null;setState(t);},{passive:true});
  listen(document,"pointerdown",function(){ripple.classList.remove("is-rippling");void ripple.offsetWidth;ripple.classList.add("is-rippling");},{passive:true});
  listen(document,"pointerup",function(){ripple.classList.remove("is-rippling");},{passive:true});
  listen(document,"pointerleave",function(){visible=false;root.classList.remove("is-visible");setState(null);});
  listen(document,"pointerenter",function(){visible=true;root.classList.add("is-visible");});
  listen(window,"blur",function(){visible=false;root.classList.remove("is-visible");setState(null);});
  listen(window,"pagehide",function(){if(frame)cancelAnimationFrame(frame);cleanups.forEach(function(fn){fn();});root.remove();});
})();



/* RB1 universal 3D neon response for interface, icons and controls */
(function(){
  var media=window.matchMedia("(max-width:900px),(hover:none),(pointer:coarse),(prefers-reduced-motion:reduce)");
  if(media.matches)return;
  var selector=".process-step,.category-cover,.contact-panel,.contact-links a,.row,.step,.pill,header a,footer a,.cta a,.cta button,.blkbox a,#v-services .row,#v-contact form button,.hero-centerpiece .center-core,.hero-centerpiece .chip-left,.hero-centerpiece .chip-right,.hero-centerpiece .center-dot,.hero-centerpiece .center-cross,svg.icon,i.icon,.step-symbol,.process-open b,.cover-arrow";
  var active=null,frame=0,px=0,py=0,rx=0,ry=0;
  function find(node){
    if(!node||!node.closest)return null;
    var el=node.closest(selector);
    if(el&&el.closest("#v-work .card"))return null;
    if(el&&el.closest(".rb1-neon-tilt")!==el)return el.closest(".rb1-neon-tilt");
    return el;
  }
  function enter(el,e){
    if(active&&active!==el)reset();
    active=el;active.classList.add("rb1-neon-tilt","rb1-ui-active");
    move(e);
  }
  function move(e){
    if(!active)return;
    var r=active.getBoundingClientRect();
    if(!r.width||!r.height)return;
    var nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
    px=Math.max(-1,Math.min(1,nx));py=Math.max(-1,Math.min(1,ny));
    if(!frame)frame=requestAnimationFrame(tick);
  }
  function tick(){
    rx+=(py* -17-rx)*.20;ry+=(px*21-ry)*.20;
    if(active){
      active.style.setProperty("--rb1-ui-x",rx.toFixed(2)+"deg");
      active.style.setProperty("--rb1-ui-y",ry.toFixed(2)+"deg");
    }
    if(Math.abs(py* -17-rx)>.035||Math.abs(px*21-ry)>.035)frame=requestAnimationFrame(tick);
    else frame=0;
  }
  function reset(){
    if(!active)return;
    var old=active;active=null;px=py=rx=ry=0;
    old.classList.remove("rb1-ui-active","rb1-neon-tilt");
    old.style.removeProperty("--rb1-ui-x");old.style.removeProperty("--rb1-ui-y");
    if(frame){cancelAnimationFrame(frame);frame=0;}
  }
  document.addEventListener("pointerover",function(e){var el=find(e.target);if(el&&el!==active)enter(el,e);},{passive:true});
  var queuedMove=null,moveFrame=0;document.addEventListener("pointermove",function(e){queuedMove=e;if(active&&!moveFrame)moveFrame=requestAnimationFrame(function(){moveFrame=0;if(active&&queuedMove)move(queuedMove)})},{passive:true});
  document.addEventListener("pointerout",function(e){if(active&&(!e.relatedTarget||!active.contains(e.relatedTarget)))reset();},{passive:true});
  window.addEventListener("blur",reset);window.addEventListener("pagehide",reset);
})();



/* RB1 ambient lighting: section-aware intensity and subtle desktop pointer drift */
(function(){
  var layer=document.getElementById("rb1-ambient");
  if(!layer)return;
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=window.matchMedia("(hover:hover) and (pointer:fine) and (min-width:901px)").matches;
  var sections=["home","work","about","services","contact"].map(function(name){return document.getElementById("v-"+name)}).filter(Boolean);
  if("IntersectionObserver" in window){
    var observer=new IntersectionObserver(function(entries){
      var visible=entries.filter(function(entry){return entry.isIntersecting}).sort(function(a,b){return b.intersectionRatio-a.intersectionRatio})[0];
      if(visible)document.body.setAttribute("data-ambient-section",visible.target.id.replace("v-",""));
    },{threshold:[.12,.28,.48,.68],rootMargin:"-12% 0px -18% 0px"});
    sections.forEach(function(section){observer.observe(section)});
  }
  if(!fine||reduced)return;
  var aurora=layer.querySelector(".ambient-aurora");
  var mouse=layer.querySelector(".ambient-mouse");
  var orb=layer.querySelector(".orb-a");
  var tx=0,ty=0,x=0,y=0,frame=0;
  function tick(){
    x+=(tx-x)*.045;y+=(ty-y)*.045;
    var sx=x.toFixed(1)+"px",sy=y.toFixed(1)+"px";
    /* Scope motion variables to the three decorative layers instead of
       the full-screen parent, avoiding style recalculation across the page. */
    if(aurora){aurora.style.setProperty("--rb1-ambient-x",sx);aurora.style.setProperty("--rb1-ambient-y",sy);}
    if(mouse){mouse.style.setProperty("--rb1-ambient-x",sx);mouse.style.setProperty("--rb1-ambient-y",sy);}
    if(orb)orb.style.setProperty("--rb1-ambient-x",sx);
    if(Math.abs(tx-x)>.2||Math.abs(ty-y)>.2)frame=requestAnimationFrame(tick);else frame=0;
  }
  document.addEventListener("pointermove",function(e){
    tx=(e.clientX/window.innerWidth-.5)*46;
    ty=(e.clientY/window.innerHeight-.5)*36;
    if(!frame)frame=requestAnimationFrame(tick);
  },{passive:true});
  document.addEventListener("pointerleave",function(){tx=ty=0;if(!frame)frame=requestAnimationFrame(tick)},{passive:true});
})();

/* Pause decorative motion only when it cannot be seen. */
(function(){function visibility(){document.documentElement.classList.toggle("rb1-background",document.hidden)}document.addEventListener("visibilitychange",visibility);visibility();if(!("IntersectionObserver" in window))return;var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){entry.target.classList.toggle("rb1-offscreen",!entry.isIntersecting)})},{rootMargin:"80px"});document.querySelectorAll(".hero-centerpiece,.home-portrait,.rb1-marquee").forEach(function(el){observer.observe(el)})})();
