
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
function media(p){var m=KINDS[p.k];return '<div class="art" style="aspect-ratio:'+p.w+'/'+p.h+'"><img class="'+(p.s==="adv2.jpeg"?"adv2-fill":"")+'" src="'+encodeURI(p.s)+'" width="'+p.w+'" height="'+p.h+'" alt="'+m[0]+' design by rb1" loading="lazy" decoding="async"></div>'}
function card(p,n){var m=KINDS[p.k];return '<button type="button" class="card" data-i="'+p.id+'" aria-haspopup="dialog">'+media(p)+'<p class="cap"><b>'+String(n).padStart(2,"0")+'</b> — '+m[0]+'</p><p class="project-desc">'+projectDescription(p)+'</p></button>'}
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
  var items=g.ids.map(function(n){return card(PROJ[n-1],n)}).join("");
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
/* Content is visible immediately; no per-word DOM splitting or per-card observers. */
var rb1CinematicObserver=null,rb1RevealObserver=null;
function revealVisible(){}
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
 document.title=(h=="home"?"rb1 — Graphic Design Portfolio":h[0].toUpperCase()+h.slice(1)+" — rb1")}
addEventListener("hashchange",route);route();


/* Keep ambient color selection without continuous pointer-driven repaint. */
function updateAmbient(){document.body.setAttribute("data-ambient-section",rb1CurrentRoute||"home")}
window.addEventListener("hashchange",updateAmbient);updateAmbient();
/* Pause decorative motion only when it cannot be seen. */
(function(){function visibility(){document.documentElement.classList.toggle("rb1-background",document.hidden)}document.addEventListener("visibilitychange",visibility);visibility();if(!("IntersectionObserver" in window))return;var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){entry.target.classList.toggle("rb1-offscreen",!entry.isIntersecting)})},{rootMargin:"80px"});document.querySelectorAll(".hero-centerpiece,.home-portrait,.rb1-marquee").forEach(function(el){observer.observe(el)})})();
