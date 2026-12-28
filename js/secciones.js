/* ====== SECCIONES ====== */
let curTierTab='res',curZone=null;
function renderFront(){
 renderSeq();
 const st=[...CFG.hero.stats,[String(CFG.zones.length),'zonas de la ZMG'],['10,000 L','por pipa sanitizada']];
 const it=st.map(s=>`<div class="it"><span style="color:var(--blue)">◆</span><b>${esc(s[0])}</b>${esc(s[1])}</div>`).join('');
 $('#mq').innerHTML=it+it;
 $('#tankL').textContent=CFG.pricing.tankL.toLocaleString('es-MX');
 const cz=$('#cZona'),cur=cz.value;cz.innerHTML=CFG.zones.map(z=>`<option>${esc(z.name)}</option>`).join('');if(CFG.zones.some(z=>z.name===cur))cz.value=cur;
 capLabels();renderCalc();renderAcc();renderTiers();renderMap();
 $('#faqL').innerHTML=CFG.faq.map(f=>`<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('');
 $('#ftZones').textContent='Pipas de agua en '+CFG.zones.map(z=>z.name).join(', ')+'.';
 const w=waURL('Hola AquaPipas, quiero cotizar una pipa de agua.');$$('[data-wa]').forEach(a=>a.href=w);const T=String(CFG.whatsapp).replace(/\D/g,'').slice(-10),tel=T.slice(0,2)+' '+T.slice(2,6)+' '+T.slice(6);$$('[data-tel]').forEach(e=>e.textContent=tel);$$('[data-quien]').forEach(e=>e.textContent=CFG.contacto);
 observeRv()}
function renderAcc(){const S=CFG.segments,tot=String(S.length).padStart(2,'0');
 $('#acc').innerHTML=S.map((s,i)=>`<article class="svc" style="--i:${i}" data-i="${i}" aria-label="${esc(s.title)}"><div class="svc-in">
  <div class="ph">${mediaHTML(s.k,s.img,s.title,false,s.pos||'50% 50%')}<span class="badge bdg" style="${s.conv?'background:#10B981;color:#04121F':'background:rgba(6,11,20,.75);color:#BAE6FD;border:1px solid rgba(148,163,184,.3)'}">${esc(s.badge)}</span></div>
  <div class="tx"><span class="num" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div class="kick" style="color:#7DD3FC">${String(i+1).padStart(2,'0')} / ${tot} · ${esc(s.kicker)}</div><h3>${esc(s.title)}</h3><p class="desc">${esc(s.desc)}</p>
   <ul class="bl">${s.bullets.map(b=>`<li>✓ ${esc(b)}</li>`).join('')}</ul>
   <div class="mt-7 flex gap-3 flex-wrap"><button class="btn" onclick="openChat({uso:${i},conv:${s.conv}})">${esc(s.cta)}</button><a class="ghost" href="#calc">Calcular litros</a></div></div>
  <div class="sh2"></div></div></article>`).join('');
 stackSetup()}
let SV=[],svTick=false;
function stackSetup(){SV=$$('#acc .svc').map(el=>({el,in:el.querySelector('.svc-in'),sh:el.querySelector('.sh2')}));stackFit();stackUpd()}
function stackFit(){SV.forEach(s=>{s.el.style.position='';s.free=false;const top=parseFloat(getComputedStyle(s.el).top)||0;if(s.in.offsetHeight+top>innerHeight-8){s.el.style.position='relative';s.free=true}})}
function stackUpd(){svTick=false;if(!SV.length||$('#client-view').classList.contains('hid'))return;
 SV.forEach((s,i)=>{const r=s.el.getBoundingClientRect(),nx=SV[i+1];let c=0;
  if(nx&&!s.free&&!RM){const n=nx.el.getBoundingClientRect();c=clamp((r.bottom-n.top)/r.height)}
  s.in.style.transform=c>0?`scale(${(1-.08*c).toFixed(4)})`:'';s.sh.style.opacity=(c*.65).toFixed(3);
  if(r.top<innerHeight*.78)s.el.classList.add('in')})}
addEventListener('scroll',()=>{if(!svTick){svTick=true;requestAnimationFrame(stackUpd)}},{passive:true});
addEventListener('resize',()=>{stackFit();stackUpd()});
function renderTiers(){const C=CFG.convenios;$('#cvT').textContent=C.title;$('#cvD').textContent=C.desc;
 $('#cvSteps').innerHTML=C.steps.map((s,i)=>`<li class="flex gap-4 items-center"><span class="f w-10 h-10 rounded-full grid place-items-center font-extrabold flex-none" style="background:rgba(14,165,233,.15);color:#7DD3FC;border:1px solid rgba(14,165,233,.4)">${i+1}</span><span class="text-slate-200">${esc(s)}</span></li>`).join('');
 if(!C.tiers.some(t=>t.id===curTierTab))curTierTab=C.tiers[0]?.id;
 $('#tierSeg').innerHTML=C.tiers.map(t=>`<button role="tab" class="${t.id===curTierTab?'on':''}" data-t="${esc(t.id)}">${esc(t.name.replace('Acuerdo ',''))}</button>`).join('');
 $$('#tierSeg button').forEach(b=>b.onclick=()=>{curTierTab=b.dataset.t;renderTiers()});
 const t=C.tiers.find(x=>x.id===curTierTab);if(!t)return;
 $('#tierBody').innerHTML=`<div class="text-sm text-slate-400">${esc(t.target)}</div><h3 class="f text-2xl font-extrabold mt-1">${esc(t.name)}</h3>
  <div class="flex items-end gap-3 mt-6"><span class="f font-extrabold leading-none" style="font-size:5.5rem;color:#34D399" data-disc>0%</span><span class="text-slate-400 pb-3 text-sm">de descuento<br>sobre tarifa</span></div>
  <div class="mt-3 text-sm"><span class="text-slate-400">Mínimo:</span> <b>${esc(t.min)}</b></div>
  <ul class="mt-6 grid gap-2">${t.perks.map(p=>`<li class="flex gap-3 items-center rounded-xl px-4 py-3" style="background:#0B1220;border:1px solid var(--line)"><span style="color:var(--green)">✓</span>${esc(p)}</li>`).join('')}</ul>
  <button class="btn w-full mt-6" onclick="openChat({tier:'${esc(t.id)}'})">Solicitar ${esc(t.name.toLowerCase())}</button>
  <p class="text-xs text-slate-400 mt-3">El descuento se confirma al firmar el acuerdo, según tu consumo.</p>`;
 const el=$('[data-disc]'),to=+t.discount||0,t0=performance.now();(function s(n){const k=Math.min(1,(n-t0)/700);el.textContent=Math.round(to*(1-Math.pow(1-k,3)))+'%';if(k<1)requestAnimationFrame(s)})(t0)}
const MAP={'Zapopan':[300,210],'Guadalajara':[420,280],'Tlaquepaque':[470,360],'Tonalá':[600,300],'Tlajomulco':[320,450],'Aeropuerto y El Salto':[560,450],'Chapala':[520,610]};
function renderMap(){const Z=CFG.zones,base=Z.find(z=>z.base)||Z[0];if(!curZone||!Z.some(z=>z.name===curZone))curZone=base.name;
 const pos=(z,i)=>MAP[z.name]||[140+((i*137)%520),120+((i*91)%440)];const bp=pos(base,Z.indexOf(base));
 $('#map').innerHTML=`<defs><radialGradient id="mg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#0EA5E9" stop-opacity=".35"/><stop offset="1" stop-color="#0EA5E9" stop-opacity="0"/></radialGradient><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#1E293B" stroke-width="1"/></pattern></defs>
 <rect x="90" y="70" width="620" height="600" fill="url(#grid)" opacity=".6"/>
 <path d="M150 140 Q420 60 690 180 Q760 380 640 520 Q450 640 250 540 Q100 420 150 140Z" fill="#0B1220" stroke="#1E293B" stroke-width="2"/>
 <ellipse cx="520" cy="625" rx="190" ry="34" fill="#0C4A6E" opacity=".7"/><text x="660" y="660" fill="#38BDF8" font-size="13" opacity=".7">Lago de Chapala</text>
 ${[140,260,380].map(r=>`<circle cx="${bp[0]}" cy="${bp[1]}" r="${r}" fill="none" stroke="#0EA5E9" stroke-opacity=".18" stroke-dasharray="4 8"/>`).join('')}
 <circle cx="${bp[0]}" cy="${bp[1]}" r="120" fill="url(#mg)"/>
 ${Z.map((z,i)=>{const p=pos(z,i),on=z.name===curZone;return `<g class="zdot" data-z="${esc(z.name)}" tabindex="0" role="button" aria-label="${esc(z.name)}">${z!==base?`<line x1="${bp[0]}" y1="${bp[1]}" x2="${p[0]}" y2="${p[1]}" stroke="${on?'#38BDF8':'#334155'}" stroke-width="${on?3:1.5}" stroke-dasharray="${on?'':'4 6'}"/>`:''}<circle cx="${p[0]}" cy="${p[1]}" r="${on?16:10}" fill="${z.base?'#10B981':on?'#0EA5E9':'#1E293B'}" stroke="${on?'#fff':'#64748B'}" stroke-width="2"/>${z.base?`<text x="${p[0]}" y="${p[1]+5}" text-anchor="middle" font-size="13" fill="#04121F" font-weight="800" class="bs">B</text>`:''}<text x="${p[0]}" y="${p[1]-24}" text-anchor="middle" fill="${on?'#fff':'#94A3B8'}" class="zl${on?' on':''}" font-weight="700" font-family="Plus Jakarta Sans">${esc(z.name)}</text></g>`}).join('')}`;
 $$('#map .zdot').forEach(g=>{const f=()=>{curZone=g.dataset.z;renderMap()};g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter')f()}});
 const z=Z.find(x=>x.name===curZone);
 $('#zDet').innerHTML=`<div class="flex justify-between items-start gap-3"><div><div class="text-sm text-slate-400">Zona</div><div class="f text-2xl font-extrabold">${esc(z.name)}</div></div>${z.base?'<span class="badge" style="background:#10B981;color:#04121F">Zona base</span>':''}</div>
  <div class="grid grid-cols-2 gap-3 mt-5"><div><div class="text-xs text-slate-400">Precio por pipa</div><div class="f text-3xl font-extrabold" style="color:var(--blue)">${fmt(z.price)}</div></div><div><div class="text-xs text-slate-400">Traslado estimado</div><div class="f text-3xl font-extrabold" style="color:var(--green)">~${z.eta} min</div></div></div>
  <button class="btn w-full mt-5" onclick="openChat({zona:'${esc(z.name)}'})">Cotizar en ${esc(z.name)}</button>`;
 $('#zList').innerHTML=Z.map(x=>`<button class="zbtn ${x.name===curZone?'on':''}" data-z="${esc(x.name)}"><span>${esc(x.name)}</span><b>${fmt(x.price)}</b></button>`).join('');
 $$('#zList .zbtn').forEach(b=>b.onclick=()=>{curZone=b.dataset.z;renderMap()})}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function observeRv(){$$('.rv:not(.in)').forEach(e=>io.observe(e))}

/* ====== CALCULADORA (litros, tipo de cisterna y dibujo proporcional) ====== */
const VES={hogar:{n:'Casa',name:'cisterna de casa',pl:'cisternas de casa',ic:ICO.casa},comercio:{n:'Comercio',name:'cisterna de comercio',pl:'cisternas de comercio',ic:ICO.tienda},alberca:{n:'Alberca',name:'alberca',pl:'albercas',ic:ICO.alberca},industrial:{n:'Industrial',name:'tanque industrial',pl:'tanques industriales',ic:ICO.fabrica,m:1}};
const CS={L:10000,type:'hogar',cap:null,shown:0,vt:'',geo:null};
const capOf=t=>+((CFG.vessels||DEF.vessels)[t])||DEF.vessels[t];
const WV=`<path class="wb" d="M-260 0 Q-205 -10 -150 0 T-40 0 T70 0 T180 0 T290 0 T400 0 T510 0 V420 H-260Z" fill="#7DD3FC" opacity=".45"/><path class="wa" d="M-260 4 Q-205 -12 -150 4 T-40 4 T70 4 T180 4 T290 4 T400 4 T510 4 V420 H-260Z" fill="url(#vwg)"/><circle class="bub" cx="90" cy="300" r="4" fill="#BAE6FD"/><circle class="bub" style="animation-delay:1.3s" cx="150" cy="300" r="3" fill="#BAE6FD"/><circle class="bub" style="animation-delay:2.4s" cx="210" cy="300" r="5" fill="#BAE6FD"/>`;
function vesselSVG(t){let clip='',deco='',front='',top=0,bot=0,rx=0;
 if(t==='hogar'){top=112;bot=262;rx=244;
  deco=`<rect x="0" y="62" width="300" height="12" rx="3" fill="#166534"/><rect x="0" y="72" width="300" height="228" fill="#2A1E16"/>${[[30,120],[270,150],[40,230],[262,250],[150,286]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#3F2E22"/>`).join('')}<rect x="44" y="96" width="212" height="182" rx="6" fill="#78716C"/><rect x="128" y="74" width="44" height="24" fill="#78716C"/><rect x="120" y="66" width="60" height="9" rx="3" fill="#A8A29E"/><path d="M230 40 V100" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/><rect x="56" y="108" width="188" height="158" rx="4" fill="#0B1220"/>`;
  clip=`<rect x="56" y="108" width="188" height="158" rx="4"/>`}
 if(t==='comercio'){top=104;bot=266;rx=280;
  deco=`<rect x="0" y="54" width="300" height="10" fill="#475569"/><rect x="0" y="64" width="300" height="236" fill="#1C1917"/><rect x="14" y="84" width="272" height="196" rx="6" fill="#57534E"/><rect x="226" y="30" width="44" height="26" rx="4" fill="#334155"/><circle cx="248" cy="43" r="7" fill="#0EA5E9"/><path d="M248 56 V96" stroke="#94A3B8" stroke-width="6"/><rect x="26" y="96" width="248" height="172" rx="4" fill="#0B1220"/><line x1="150" y1="96" x2="150" y2="200" stroke="#57534E" stroke-width="6" stroke-dasharray="4 10"/>`;
  clip=`<rect x="26" y="96" width="248" height="172" rx="4"/>`}
 if(t==='alberca'){top=110;bot=252;rx=272;
  deco=`<path d="M10 100 H290 V112 H10Z" fill="#D6D3D1"/><path d="M20 40 Q40 20 52 40" fill="none" stroke="#16A34A" stroke-width="5"/><path d="M46 100 V30" stroke="#78350F" stroke-width="5"/><path d="M26 34 Q46 6 70 30 M46 30 Q20 18 14 46" fill="none" stroke="#15803D" stroke-width="6" stroke-linecap="round"/><rect x="200" y="76" width="70" height="8" rx="3" fill="#F8FAFC"/><path d="M206 84 L200 100 M264 84 L270 100" stroke="#CBD5E1" stroke-width="3"/><path d="M24 110 H276 V178 L214 256 H24Z" fill="#0B1220" stroke="#E7E5E4" stroke-width="5"/><path d="M60 110 V150 M76 110 V150 M60 124 H76 M60 138 H76" stroke="#CBD5E1" stroke-width="3"/>`;
  clip=`<path d="M27 112 H273 V177 L212 253 H27Z"/>`;
  front=`<path d="M60 110 V150 M76 110 V150 M60 124 H76 M60 138 H76" stroke="#E2E8F0" stroke-width="3" opacity=".8"/>`}
 if(t==='industrial'){top=58;bot=264;rx=258;
  deco=`<rect x="0" y="276" width="300" height="24" fill="#1E293B"/><rect x="70" y="40" width="160" height="236" rx="10" fill="#94A3B8"/><ellipse cx="150" cy="40" rx="80" ry="16" fill="#CBD5E1"/><rect x="82" y="54" width="136" height="214" rx="6" fill="#0B1220"/><path d="M238 50 V276 M252 50 V276" stroke="#64748B" stroke-width="3"/>${Array.from({length:12},(_,i)=>`<path d="M238 ${66+i*18} H252" stroke="#64748B" stroke-width="3"/>`).join('')}<rect x="96" y="276" width="14" height="10" fill="#475569"/><rect x="190" y="276" width="14" height="10" fill="#475569"/>`;
  clip=`<rect x="82" y="54" width="136" height="214" rx="6"/>`}
 const ticks=[.25,.5,.75,1].map(q=>{const y=bot-(bot-top)*q;return `<path d="M${rx+4} ${y.toFixed(0)} h8" stroke="#64748B" stroke-width="2"/><text x="${rx+15}" y="${(y+4).toFixed(0)}" font-size="10" fill="#94A3B8" font-family="Inter">${q*100}%</text>`}).join('');
 return {top,bot,svg:`<svg viewBox="0 0 340 300" class="w-full" role="img" aria-label="${esc(VES[t].name)}"><defs><clipPath id="vclip">${clip}</clipPath><linearGradient id="vwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38BDF8"/><stop offset="1" stop-color="#0369A1"/></linearGradient></defs>${deco}<g clip-path="url(#vclip)"><g id="vw" style="transition:transform 1s cubic-bezier(.2,.8,.2,1);transform:translateY(${bot}px)">${WV}</g></g>${front}${ticks}</svg>`}}
function calc(n,zn,o={}){const z=CFG.zones.find(x=>x.name===zn)||CFG.zones[0],P=CFG.pricing,sub=n*z.price,vd=n>=P.volFrom?sub*P.volPct/100:0,cv=o.tier?(sub-vd)*o.tier.discount/100:0,pri=(o.urg&&!o.tier)?P.priorityFee:0;return{z,n,sub,vd,cv,pri,total:sub-vd-cv+pri,L:n*P.tankL}}
const nPipas=()=>Math.max(1,Math.ceil(CS.L/CFG.pricing.tankL));
const miniV=f=>`<svg viewBox="0 0 24 30" width="22"><rect x="1" y="1" width="22" height="28" rx="4" fill="#0B1220" stroke="#475569"/><rect x="3" y="${(3+24*(1-f)).toFixed(1)}" width="18" height="${(24*f).toFixed(1)}" rx="2" fill="#0EA5E9"/></svg>`;
function renderCalc(){const P=CFG.pricing,cap=CS.cap||capOf(CS.type),L=CS.L,n=nPipas(),V=VES[CS.type];
 if(CS.vt!==CS.type){const g=vesselSVG(CS.type);$('#vsl').innerHTML=g.svg;CS.geo=g;CS.vt=CS.type;requestAnimationFrame(()=>renderCalc());}
 const frac=cap?Math.min(1,L/cap):0,g=CS.geo;if(g){const y=g.bot-(g.bot-g.top)*frac;const w=$('#vw');if(w)w.style.transform=`translateY(${y.toFixed(1)}px)`}
 const el=$('#cL'),from=CS.shown,t0=performance.now();CS.shown=L;(function s(t){const k=Math.min(1,(t-t0)/700),v=from+(L-from)*(1-Math.pow(1-k,3));el.textContent=Math.round(v).toLocaleString('es-MX');if(k<1)requestAnimationFrame(s)})(t0);
 const full=cap?Math.floor(L/cap):0,rest=cap?(L%cap)/cap:0;
 $('#vCap').innerHTML=!L?'Escribe cuántos litros necesitas.':L<=cap?`Llena el <b class="text-white">${Math.round(frac*100)}%</b> de ${V.m?'un':'una'} ${esc(V.name)} de ${cap.toLocaleString('es-MX')} L.`:`Alcanza para llenar <b class="text-white">${full} ${full===1?esc(V.name):esc(V.pl)}</b>${rest>=.05?` y el <b class="text-white">${Math.round(rest*100)}%</b> de ${V.m?'otro':'otra'}`:''}.`;
 const k=L>cap?Math.min(12,full+(rest>=.05?1:0)):0;$('#vRow').innerHTML=k?Array.from({length:k},(_,i)=>miniV(i<full?1:rest)).join('')+(full+(rest>=.05?1:0)>12?`<span class="text-sm font-bold self-center" style="color:var(--cyan)">+${full+(rest>=.05?1:0)-12}</span>`:''):'';
 $('#cN').textContent=n;$('#cNl').textContent=n===1?'pipa':'pipas';
 const shown=Math.min(n,10);$('#pipas').innerHTML=Array.from({length:shown},()=>`<svg viewBox="0 0 44 22" width="38"><rect x="1" y="2" width="30" height="14" rx="6" fill="#E2E8F0" stroke="#94A3B8"/><rect x="2" y="9" width="28" height="2.4" fill="#0EA5E9"/><rect x="33" y="5" width="9" height="11" rx="2" fill="#fff"/><circle cx="9" cy="18" r="3" fill="#0B1220" stroke="#94A3B8"/><circle cx="36" cy="18" r="3" fill="#0B1220" stroke="#94A3B8"/></svg>`).join('')+(n>10?`<span class="text-sm font-bold self-center" style="color:var(--cyan)">+${n-10}</span>`:'');
 $('#cNote').textContent=L&&L<n*P.tankL?`${n} × ${P.tankL.toLocaleString('es-MX')} L = ${(n*P.tankL).toLocaleString('es-MX')} L. Sobran ${(n*P.tankL-L).toLocaleString('es-MX')} L.`:`${n} × ${P.tankL.toLocaleString('es-MX')} L.`;
 $$('#vTypes button').forEach(b=>{const on=b.dataset.t===CS.type;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});
 if(document.activeElement!==$('#capIn'))$('#capIn').value=cap.toLocaleString('es-MX');
 if(document.activeElement!==$('#litIn'))$('#litIn').value=L.toLocaleString('es-MX');
 $('#litSl').value=Math.min(200000,Math.max(1000,L));$$('#litChips .chip').forEach(b=>b.classList.toggle('on',+b.dataset.l===L));
 $('#fillBtn').textContent=`Llenar mi ${V.name}`;
 const q=calc(n,$('#cZona').value,{urg:$('#cUrg').checked});$('#cUrgL').textContent='La necesito hoy mismo (+'+fmt(P.priorityFee)+')';$('#cHint').textContent=q.z.base?'Zona base: tarifa más baja y llegada más rápida.':'';$('#cTot').textContent=fmt(q.total);$('#cEta').textContent=`${n} × ${fmt(q.z.price)}`+(q.vd?` · ${P.volPct}% menos por volumen`:'')+(q.pri?` · ${fmt(q.pri)} por entrega hoy`:'')+` · traslado ~${q.z.eta} min`}
const numIn=v=>Math.min(5000000,parseInt(String(v).replace(/\D/g,''),10)||0);
$('#vTypes').innerHTML=Object.entries(VES).map(([k,v])=>`<button type="button" class="chip" role="radio" data-t="${k}" style="border-radius:1rem;padding:.7rem .5rem;display:flex;flex-direction:column;align-items:center;gap:.2rem"><span class="tic">${v.ic}</span><span class="font-semibold">${v.n}</span><span class="text-[10px] text-slate-400" data-capl="${k}"></span></button>`).join('');
$$('#vTypes button').forEach(b=>b.onclick=()=>{CS.type=b.dataset.t;CS.cap=null;renderCalc()});
function capLabels(){$$('[data-capl]').forEach(s=>s.textContent=capOf(s.dataset.capl).toLocaleString('es-MX')+' L')}
[5000,10000,30000,50000,100000].forEach(l=>{const b=document.createElement('button');b.className='chip';b.type='button';b.dataset.l=l;b.textContent=(l>=1000?(l/1000)+' mil':l)+' L';b.onclick=()=>{CS.L=l;renderCalc()};$('#litChips').appendChild(b)});
$('#litIn').addEventListener('input',e=>{CS.L=numIn(e.target.value);renderCalc()});$('#litIn').addEventListener('blur',renderCalc);
$('#litSl').addEventListener('input',e=>{CS.L=+e.target.value;renderCalc()});
$('#capIn').addEventListener('input',e=>{const v=numIn(e.target.value);CS.cap=v>=100?v:null;renderCalc()});$('#capIn').addEventListener('blur',renderCalc);
$('#fillBtn').onclick=()=>{CS.L=CS.cap||capOf(CS.type);renderCalc()};
$('#cZona').onchange=renderCalc;$('#cUrg').onchange=renderCalc;
function reserveFromCalc(){openChat({n:nPipas(),zona:$('#cZona').value,uso:{hogar:'Cisterna',alberca:'Alberca',comercio:'Comercio',industrial:'Comercio'}[CS.type],urg:$('#cUrg').checked||undefined})}

/* ====== FLOTA (simulada, solo se ve en el panel) ====== */
const onUnits=()=>CFG.fleet.filter(f=>f.on);
setInterval(()=>{CFG.fleet.forEach(f=>{if(!f.on)return;if(f.free>0)f.free=Math.max(0,f.free-5);else if(Math.random()<.1)f.free=40+Math.floor(Math.random()*50)});if(ADM.tab==='resumen'&&!$('#admin-panel-view').classList.contains('hid'))renderKpis()},6000);
