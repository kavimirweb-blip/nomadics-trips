/* Shared parts for every Nomadics page: header, menu, footer, WhatsApp, reveal, helpers.
   Demo only: bookings and page visits are kept in this browser (localStorage) so the admin panel can show them. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>1-Math.pow(1-t,3);
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const T=id=>TRIPS.find(t=>t.id===id);
const wa=m=>'https://wa.me/'+NT.wa+'?text='+encodeURIComponent(m);
const qs=k=>new URLSearchParams(location.search).get(k);
function fridays(n){const out=[];const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+((5-d.getDay()+7)%7||7));for(let i=0;i<n;i++){out.push(new Date(d));d.setDate(d.getDate()+7)}return out}
const FR=fridays(8),fmt=d=>d.toLocaleDateString('en-IN',{day:'2-digit',month:'short'}).toUpperCase();
const PAGE=document.body.dataset.page||'home';

/* ---------- chrome ---------- */
const NAV=[['index.html','Home','home'],['trips.html','Trips','trips'],['about.html','About','about'],['contact.html','Contact','contact']];
const ICON={wa:'<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2m5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2"/></svg>',
 tel:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>'};
const LOGO='<span class="mark"><b>N</b><i>t</i></span><span class="w">Nomadics<small>GROUP TRAVEL</small></span>';
(function chrome(){
 const TK=['Christmas & New Year departures · 15–31 Dec','Manali × Jibhi · 2N/3D from ₹4,999','Book with just ₹1,000','Pay online: UPI, cards, net banking','Girls-only strangers trips','Every Friday from Delhi & Chandigarh','3,200+ happy travellers'];
 const top=`<div class="demo">Design preview by Kavimir for Nomadics Trips · photos from @nomadicstrips and Unsplash · prices marked <span class="sample" style="opacity:1">sample</span> are placeholders · <a href="admin.html">see the admin panel</a></div>
 <div class="tick" aria-label="Offers"><div class="run">${[...TK,...TK].map(t=>`<span>${t}</span>`).join('')}</div></div>
 <header class="hdr" id="hdr"><div class="wrap in"><a href="index.html" class="logo" aria-label="Nomadics Trips home">${LOGO}</a>
 <nav class="nav">${NAV.map(([h,n,k])=>`<a href="${h}" class="${k===PAGE?'on':''}">${n}</a>`).join('')}</nav>
 <div class="cta"><a class="icb" href="tel:+919211480610" aria-label="Call Nomadics">${ICON.tel}</a><a class="btn b-sun" href="trips.html">Book a trip</a><button class="burger" id="burger" aria-label="Open menu"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div></header>
 <div class="drawer" id="drawer"><button class="x" id="dX" aria-label="Close menu">×</button>${NAV.map(([h,n,k])=>`<a href="${h}" class="${k===PAGE?'on':''}">${n}</a>`).join('')}<a href="trips.html" style="color:var(--sun)">Book a trip →</a><p style="margin-top:auto;color:#9fb6d6">+91 92114 80610 · nomadicstrips@gmail.com</p></div>`;
 document.body.insertAdjacentHTML('afterbegin',top);
 const foot=`<footer><div class="wrap"><div class="fgrid">
  <div><a href="index.html" class="logo">${LOGO}</a><p style="margin-top:18px;max-width:320px;color:#9fb6d6">More than trips, we create stories. Curated India getaways for people who'd rather go than wait.</p><p style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap"><span class="sample" style="color:#9fb6d6">UPI</span><span class="sample" style="color:#9fb6d6">Cards</span><span class="sample" style="color:#9fb6d6">Net banking</span><span class="sample" style="color:#9fb6d6">Secure online payments</span></p></div>
  <div><h4>Trips</h4><ul>${TRIPS.slice(0,6).map(t=>`<li><a href="trip.html?id=${t.id}">${t.n}</a></li>`).join('')}</ul></div>
  <div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="about.html#groups">College &amp; corporate</a></li><li><a href="contact.html#faq">FAQ</a></li><li><a href="contact.html">Contact</a></li><li><a href="admin.html">Admin login</a></li></ul></div>
  <div><h4>Talk to us</h4><ul><li><a href="tel:+919211480610">+91 92114 80610</a></li><li><a href="tel:+918750145038">+91 87501 45038</a></li><li><a href="mailto:nomadicstrips@gmail.com">nomadicstrips@gmail.com</a></li><li><a href="https://www.instagram.com/nomadicstrips/" target="_blank" rel="noopener">Instagram · @nomadicstrips</a></li></ul></div>
 </div><div class="giant" aria-hidden="true">NOMADIC<span>S</span></div>
 <div class="legal"><span>© 2026 Nomadics Trips · New Delhi</span><span>Terms · Privacy · Cancellation policy <span class="sample">to confirm</span></span><span>Website design preview by Kavimir</span></div></div></footer>
 <a class="wa" href="${wa('Hi Nomadics! I found you on your website and want to know about your upcoming trips.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICON.wa}</a>
 ${PAGE==='checkout'?'':`<div class="mbar"><div><small>Weekend trips from</small><b>₹4,999 · hold with ₹1,000</b></div><a class="btn b-sun" href="trips.html">Find a trip</a></div>`}
 <div class="toast" id="toast"></div>`;
 document.body.insertAdjacentHTML('beforeend',foot);
 $('#burger').onclick=()=>$('#drawer').classList.add('on');$('#dX').onclick=()=>$('#drawer').classList.remove('on');
})();
let _tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(_tt);_tt=setTimeout(()=>t.classList.remove('on'),2400)}

/* header goes solid after the first screen; checkout/admin always solid */
const hdr=$('#hdr');
function hdrSolid(){hdr.classList.toggle('solid',PAGE==='checkout'||scrollY>(innerHeight*.45))}
addEventListener('scroll',hdrSolid,{passive:true});hdrSolid();

/* reveal + in-view video */
const _io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');_io.unobserve(e.target)}}),{threshold:.12});
function watchReveal(){$$('.rv:not(.in)').forEach(el=>_io.observe(el))}watchReveal();setTimeout(()=>$$('.rv').forEach(el=>el.classList.add('in')),3000);
const _vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting&&!still)v.play().catch(()=>{});else v.pause()}),{threshold:.2});
$$('video[data-autoplay]').forEach(v=>_vio.observe(v));

/* trip card (shared by home, trips, related) */
function card(t){const tag=t.tags.includes('girls')?'<span class="pill y">Girls-only batches</span>':t.tags.includes('xmas')?'<span class="pill y">Christmas batches</span>':'';
 return `<a class="card rv" href="trip.html?id=${t.id}"><div class="ph"><img class="a" src="img/${t.img[0]}.jpg" alt="${t.n}" loading="lazy"><img class="b" src="img/${t.img[1]||t.img[0]}.jpg" alt="" loading="lazy"><div class="tags"><span class="pill">${t.d}</span>${tag}</div><div class="nm"><small>${t.region}</small><h3>${t.n}</h3></div></div>
 <div class="bd"><p>${t.hook}</p><div class="ft"><div class="price"><small>From · per person</small>${t.p?`<b>${inr(t.p)}</b>${t.was?`<s>${inr(t.was)}</s>`:''}${t.ps?' <span class="sample">sample</span>':''}`:'<b style="font-size:20px">Price on request</b>'}</div><span class="btn b-ink">View trip</span></div></div></a>`}

/* demo store: bookings + visits (read by admin.html) */
const STORE={
 get:k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}},
 push:(k,v)=>{const a=STORE.get(k);a.unshift(v);localStorage.setItem(k,JSON.stringify(a.slice(0,200)))}
};
STORE.push('nt_visits',{t:Date.now(),page:PAGE,trip:qs('id')||'',ref:document.referrer?new URL(document.referrer).hostname:'direct',dev:innerWidth<760?'Mobile':'Desktop'});
