/* ====== ILUSTRACIONES PROVISIONALES (se reemplazan por las imágenes reales) ====== */
let uid=0;
function truck(x,y,s=1,id){return `<g transform="translate(${x},${y}) scale(${s})">
 <rect x="-10" y="168" width="730" height="24" rx="6" fill="#111827"/>
 <rect x="0" y="0" width="520" height="172" rx="84" fill="url(#tk${id})" stroke="#64748B" stroke-width="3"/>
 <rect x="40" y="96" width="440" height="16" rx="8" fill="#0EA5E9"/>
 <text x="260" y="78" text-anchor="middle" font-family="Plus Jakarta Sans,Inter,sans-serif" font-weight="800" font-size="40" fill="#0F172A">AquaPipas</text>
 <rect x="240" y="-14" width="56" height="18" rx="5" fill="#94A3B8"/>
 <path d="M540 28 h96 q40 0 62 52 l22 62 v62 h-180z" fill="#E2E8F0"/>
 <path d="M560 48 h66 q26 0 42 36 l12 28 h-120z" fill="#0EA5E9" opacity=".55"/>
 <rect x="700" y="150" width="34" height="14" rx="4" fill="#FDE68A"/>
 ${[110,250,640].map(c=>`<circle cx="${c}" cy="200" r="44" fill="#0B1220"/><circle cx="${c}" cy="200" r="20" fill="#475569"/>`).join('')}
</g>`}
function scene(k,c='#0EA5E9',W=1600,H=900){const id=uid++;let bg='',e='';
 const defs=`<linearGradient id="tk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8FAFC"/><stop offset=".55" stop-color="#CBD5E1"/><stop offset="1" stop-color="#94A3B8"/></linearGradient>`;
 if(k==='amanecer'){bg=`<linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1426"/><stop offset=".55" stop-color="#7C2D12"/><stop offset=".78" stop-color="#F59E0B"/><stop offset="1" stop-color="#FDE68A"/></linearGradient>`;
  e=`<rect width="1600" height="900" fill="url(#s${id})"/><circle cx="1180" cy="600" r="150" fill="#FDE68A" opacity=".35"/><circle cx="1180" cy="600" r="80" fill="#FEF3C7"/><path d="M0 640 Q300 560 600 620 T1200 600 T1600 610 V900 H0Z" fill="#1C1917"/><rect y="700" width="1600" height="200" fill="#0C0A09"/>${truck(330,500,1.05,id)}`}
 if(k==='llenado'){bg=`<radialGradient id="s${id}" cx=".55" cy=".2" r=".9"><stop offset="0" stop-color="#155E75"/><stop offset="1" stop-color="#020617"/></radialGradient>`;
  e=`<rect width="1600" height="900" fill="url(#s${id})"/><rect x="980" y="0" width="34" height="520" fill="#334155"/><rect x="760" y="80" width="260" height="30" fill="#475569"/><rect x="760" y="80" width="30" height="190" fill="#64748B"/><line class="flowl" x1="775" y1="275" x2="775" y2="520" stroke="#7DD3FC" stroke-width="26" stroke-linecap="round"/><ellipse cx="775" cy="525" rx="70" ry="16" fill="#BAE6FD" opacity=".5"/>${truck(380,520,1.25,id)}`}
 if(k==='cabina'){bg=`<linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E3A5F"/><stop offset="1" stop-color="#F59E0B"/></linearGradient>`;
  e=`<rect width="1600" height="900" fill="#05070C"/><path d="M180 120 H1420 L1520 560 H80Z" fill="url(#s${id})"/><path d="M640 560 L790 330 L810 330 L960 560Z" fill="#1F2937"/><line class="flowl" x1="800" y1="340" x2="800" y2="560" stroke="#FDE68A" stroke-width="8"/><path d="M80 560 H1520 L1600 900 H0Z" fill="#0B0F17"/><circle cx="500" cy="900" r="300" fill="none" stroke="#1F2937" stroke-width="54"/><circle cx="500" cy="900" r="80" fill="#111827"/><circle cx="1080" cy="700" r="46" fill="none" stroke="#0EA5E9" stroke-width="6"/><circle cx="1210" cy="700" r="46" fill="none" stroke="#10B981" stroke-width="6"/>`}
 if(k==='carretera'){bg=`<linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E1B4B"/><stop offset=".6" stop-color="#C2410C"/><stop offset="1" stop-color="#FCD34D"/></linearGradient>`;
  e=`<rect width="1600" height="520" fill="url(#s${id})"/>${[[80,300,90],[190,250,70],[280,330,60],[1150,260,80],[1250,210,70],[1340,300,110],[1470,270,90]].map(b=>`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${520-b[1]}" fill="#111827"/>`).join('')}<rect y="500" width="1600" height="400" fill="#0F172A"/><path d="M200 900 L760 500 L840 500 L1400 900Z" fill="#1F2937"/><line class="flowl" x1="800" y1="505" x2="800" y2="900" stroke="#E2E8F0" stroke-width="10"/>${truck(560,560,.62,id)}`}
 if(k==='llegada'||k==='coto'){bg=`<linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0C4A6E"/><stop offset="1" stop-color="#38BDF8"/></linearGradient>`;
  e=`<rect width="1600" height="900" fill="url(#s${id})"/><rect x="80" y="250" width="720" height="470" fill="#E7E5E4"/><path d="M50 260 L440 90 L830 260Z" fill="#78350F"/><rect x="380" y="500" width="130" height="220" fill="#78350F"/><rect x="150" y="360" width="150" height="110" fill="#0EA5E9" opacity=".55"/><rect x="580" y="360" width="150" height="110" fill="#0EA5E9" opacity=".55"/>${k==='coto'?`<rect x="900" y="180" width="280" height="540" fill="#D6D3D1"/><rect x="1220" y="260" width="300" height="460" fill="#E7E5E4"/>`:''}<rect y="720" width="1600" height="180" fill="#57534E"/><rect x="560" y="690" width="110" height="34" rx="6" fill="#334155"/>${k==='llegada'?`<path d="M900 720 Q760 760 640 705" fill="none" stroke="#111827" stroke-width="16"/>${truck(860,560,.85,id)}`:''}`}
 if(k==='descarga'){bg=`<radialGradient id="s${id}" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#0E7490"/><stop offset="1" stop-color="#020617"/></radialGradient>`;
  e=`<rect width="1600" height="900" fill="#44403C"/><rect width="1600" height="900" fill="url(#s${id})" opacity=".55"/><ellipse cx="820" cy="660" rx="300" ry="110" fill="#0C0A09"/><ellipse cx="820" cy="670" rx="260" ry="88" fill="#0369A1"/><ellipse cx="820" cy="670" rx="160" ry="52" fill="none" stroke="#7DD3FC" stroke-width="6" opacity=".6"/><path d="M-40 120 Q520 60 760 430" fill="none" stroke="#111827" stroke-width="80" stroke-linecap="round"/><line class="flowl" x1="770" y1="450" x2="815" y2="660" stroke="#BAE6FD" stroke-width="40" stroke-linecap="round"/>`}
 if(k==='final'){bg=`<linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E1B4B"/><stop offset=".7" stop-color="#9A3412"/><stop offset="1" stop-color="#F59E0B"/></linearGradient>`;
  e=`<rect width="1600" height="900" fill="url(#s${id})"/><rect x="160" y="400" width="520" height="340" fill="#1C1917"/><path d="M130 410 L420 260 L710 410Z" fill="#0C0A09"/><rect x="230" y="480" width="110" height="80" fill="#FDE68A" opacity=".85"/><rect x="500" y="480" width="110" height="80" fill="#FDE68A" opacity=".85"/><rect y="740" width="1600" height="160" fill="#0C0A09"/>${truck(1080,640,.5,id)}`}
 if(k==='tienda'){bg=`<linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#451A03"/><stop offset="1" stop-color="#F59E0B"/></linearGradient>`;
  e=`<rect width="1600" height="900" fill="url(#s${id})"/><rect x="200" y="300" width="1200" height="440" fill="#1C1917"/><path d="M180 300 h1240 l-60 -110 h-1120z" fill="#B45309"/><rect x="300" y="420" width="420" height="320" fill="#FDE68A" opacity=".5"/><rect x="820" y="420" width="420" height="320" fill="#FDE68A" opacity=".35"/><rect y="740" width="1600" height="160" fill="#0C0A09"/>`}
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}${bg}</defs>${e}</svg>`}
const mediaHTML=(k,img,alt,eager,pos,imgV)=>scene(k)+(img?(imgV?`<picture><source media="(max-aspect-ratio: 4/5)" srcset="${esc(imgV)}">`:'')+`<img src="${esc(img)}" data-h="${esc(img)}" alt="${esc(alt)}" loading="${eager?'eager':'lazy'}" style="object-position:${esc(pos||'50% 50%')}" onerror="imgErr(this)" onload="imgLoad(this)">`+(imgV?'</picture>':''):'');
function imgErr(i){const pic=i.parentElement,src=pic&&pic.tagName==='PICTURE'&&pic.querySelector('source');if(src){src.remove();i.src=i.dataset.h;return}i.remove()}
function imgLoad(i){if(/-v\.[a-z]+$/i.test(i.currentSrc||''))i.style.objectPosition='50% 50%';const sc=i.closest('.sc');if(sc)sc.classList.add('hasimg')}

/* ====== VISTAS ====== */
function setView(v){const adm=v==='admin';$('#nav').style.display=adm?'none':'';$('#client-view').classList.toggle('hid',adm);$('#admin-panel-view').classList.toggle('hid',!adm);
 $('#fab').classList.toggle('hid',adm);$('#navCta').classList.toggle('hid',adm);$('#navBack').classList.toggle('hid',!adm);$('#navLinks').classList.toggle('lg:flex',!adm);
 scrollTo(0,0);if(adm){closeChat();renderAdmin()}else renderFront();renderBell();navState()}
function route(){setView(location.hash==='#admin'?'admin':'client')}
function exitAdmin(e){e.preventDefault();history.pushState('', '', location.pathname+location.search);route()}
function goTop(e){e.preventDefault();if(location.hash==='#admin')return exitAdmin(e);scrollTo({top:0,behavior:'smooth'})}
addEventListener('hashchange',()=>{if(location.hash==='#admin'||!$('#admin-panel-view').classList.contains('hid'))route()});

