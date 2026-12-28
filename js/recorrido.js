/* ====== MINI-ILUSTRACIONES ANIMADAS ====== */
function wavD(x0,x1){let d=`M${x0} 2 Q${x0+10} -3 ${x0+20} 2`;for(let x=x0+40;x<=x1+60;x+=20)d+=` T${x} 2`;return d+` V70 H${x0} Z`}
const STK=`<linearGradient id="mStk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8FAFC"/><stop offset=".55" stop-color="#CBD5E1"/><stop offset="1" stop-color="#64748B"/></linearGradient><linearGradient id="mWat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38BDF8"/><stop offset="1" stop-color="#0369A1"/></linearGradient>`;
const mWheel=(x)=>`<circle cx="${x}" cy="96" r="10" fill="#0B1220"/><circle cx="${x}" cy="96" r="4.5" fill="#94A3B8"/>`;
function miniFill(){return `<svg class="mini" viewBox="0 0 360 118" aria-hidden="true"><defs>${STK}<clipPath id="mfc"><rect x="44" y="40" width="166" height="42" rx="21"/></clipPath></defs>
 <rect x="0" y="105" width="360" height="2" fill="#334155"/>
 <rect x="318" y="6" width="8" height="99" rx="2" fill="#94A3B8"/><rect x="290" y="6" width="36" height="7" rx="3.5" fill="#CBD5E1"/>
 <path d="M294 10 C262 2 250 66 214 50 C190 40 168 18 153 34" fill="none" stroke="#15803D" stroke-width="8" stroke-linecap="round"/>
 <path data-flow class="hoseW" d="M294 10 C262 2 250 66 214 50 C190 40 168 18 153 34" fill="none" stroke="#BAE6FD" stroke-width="2.4" stroke-linecap="round"/>
 <rect x="34" y="86" width="252" height="6" rx="2" fill="#1E293B"/>
 <rect x="42" y="38" width="170" height="46" rx="23" fill="rgba(2,6,12,.65)"/>
 <g clip-path="url(#mfc)"><g data-lvl style="transform:translateY(84px);transition:transform .25s linear"><path class="wv2" d="${wavD(30,220)}" fill="url(#mWat)"/>${[70,110,150,185].map((x,i)=>`<circle class="bub2" style="animation-delay:${i*.35}s" cx="${x}" cy="34" r="2" fill="#E0F2FE"/>`).join('')}</g></g>
 <rect x="42" y="38" width="170" height="46" rx="23" fill="none" stroke="url(#mStk)" stroke-width="4"/>
 <text x="127" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="rgba(255,255,255,.9)" font-family="Plus Jakarta Sans,Inter">AquaPipas</text>
 <rect x="145" y="31" width="16" height="8" rx="2" fill="#CBD5E1"/>
 <path d="M216 50 h30 q12 0 18 14 l6 14 v14 h-54z" fill="#F8FAFC"/><path d="M224 55 h18 q8 0 12 10 l3 7 h-33z" fill="#0EA5E9" opacity=".6"/>
 ${mWheel(74)}${mWheel(116)}${mWheel(246)}
 <g data-full style="opacity:0;transition:opacity .3s"><rect x="98" y="10" width="60" height="19" rx="9.5" fill="#10B981"/><text x="128" y="23.5" text-anchor="middle" font-size="10" font-weight="800" fill="#04121F" font-family="Inter">LLENA ✓</text></g></svg>`}
function miniDual(){return `<svg class="mini" viewBox="0 0 360 118" aria-hidden="true"><defs>${STK}<clipPath id="mdc"><rect x="68" y="40" width="126" height="42" rx="21"/></clipPath><clipPath id="mpc"><path d="M259 86 H353 V112 H259Z"/></clipPath></defs>
 <rect x="0" y="105" width="250" height="2" fill="#334155"/>
 <rect x="18" y="86" width="182" height="6" rx="2" fill="#1E293B"/>
 <path d="M62 50 h-30 q-12 0 -18 14 l-6 14 v14 h54z" fill="#F8FAFC"/><path d="M54 55 h-18 q-8 0 -12 10 l-3 7 h33z" fill="#0EA5E9" opacity=".6"/>
 <rect x="66" y="38" width="130" height="46" rx="23" fill="rgba(2,6,12,.65)"/>
 <g clip-path="url(#mdc)"><g data-lvl style="transform:translateY(40px);transition:transform .25s linear"><path class="wv2" d="${wavD(50,210)}" fill="url(#mWat)"/></g></g>
 <rect x="66" y="38" width="130" height="46" rx="23" fill="none" stroke="url(#mStk)" stroke-width="4"/>
 <text x="131" y="66" text-anchor="middle" font-size="12" font-weight="800" fill="rgba(255,255,255,.9)" font-family="Plus Jakarta Sans,Inter">AquaPipas</text>
 ${mWheel(36)}${mWheel(110)}${mWheel(170)}
 <rect x="196" y="66" width="8" height="7" rx="1.5" fill="#94A3B8"/>
 <path d="M203 70 C232 70 236 36 262 46 C276 52 282 64 286 76" fill="none" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
 <path data-flow class="hoseW" d="M203 70 C232 70 236 36 262 46 C276 52 282 64 286 76" fill="none" stroke="#BAE6FD" stroke-width="2.2" stroke-linecap="round"/>
 <rect x="250" y="80" width="110" height="5" rx="2" fill="#D6D3D1"/>
 <path d="M256 85 H356 V114 H256Z" fill="#0B1220" stroke="#E7E5E4" stroke-width="3"/>
 <g clip-path="url(#mpc)"><g data-plvl style="transform:translateY(113px);transition:transform .25s linear"><path class="wv2" d="${wavD(240,360)}" fill="url(#mWat)"/></g></g>
 <g data-flow2><path class="drip" d="M287 78 Q289 90 290 104" fill="none" stroke="#BAE6FD" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 5"/><ellipse class="rip2" cx="291" cy="100" rx="8" ry="2" fill="none" stroke="#E0F2FE" stroke-width="1"/></g>
 <path d="M330 80 V62 M342 80 V62 M330 68 H342 M330 74 H342" stroke="#CBD5E1" stroke-width="2"/></svg>`}
function miniOk(){const spk=Array.from({length:10},(_,i)=>`<circle class="spk" style="--a:${i*36}deg" cx="26" cy="26" r="${i%2?1.6:2.4}" fill="${i%3?'#7DD3FC':'#34D399'}"/>`).join('');
 return `<svg viewBox="0 0 52 52" width="48" height="48" aria-hidden="true" style="overflow:visible">${spk}<circle cx="26" cy="26" r="24" fill="none" stroke="#10B981" stroke-width="2.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" data-c1/><path d="M15 27l7 7 15-16" fill="none" stroke="#34D399" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" data-c2/></svg>`}

const RP='M22 96 C95 100 100 48 170 50 S262 102 318 82 S342 68 352 67';
function routeSVG(){const zs=CFG.zones.filter(z=>!z.base).map(z=>z.name),pick=[zs.find(z=>/tlaquepaque/i.test(z))||zs[0],zs.find(z=>/^guadalajara$/i.test(z))||zs[1],zs.find(z=>/zapopan/i.test(z))||zs[2]].filter(Boolean);
 const W=(x,i)=>`<g class="wp" data-wp="${[.3,.56,.8][i]}"><circle r="3.5"/><text y="-9" text-anchor="middle">${esc(x)}</text></g>`;
 const whl=x=>`<g transform="translate(${x},17)"><g data-wh><circle r="3.3" fill="#0B1220"/><circle r="1.6" fill="#94A3B8"/><path d="M-2.6 0H2.6M0 -2.6V2.6" stroke="#475569" stroke-width=".7"/></g></g>`;
 return `<svg class="rsvg" viewBox="0 -14 400 144" aria-hidden="true"><defs>
 <linearGradient id="rtg" x1="0" x2="1"><stop offset="0" stop-color="#38BDF8"/><stop offset="1" stop-color="#34D399"/></linearGradient>
 <linearGradient id="tkg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8FAFC"/><stop offset=".6" stop-color="#CBD5E1"/><stop offset="1" stop-color="#94A3B8"/></linearGradient>
 <filter id="glw2" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <path d="${RP}" fill="none" stroke="rgba(2,6,12,.75)" stroke-width="17" stroke-linecap="round"/>
 <path d="${RP}" fill="none" stroke="#1E293B" stroke-width="12" stroke-linecap="round"/>
 <path data-geo data-dash d="${RP}" fill="none" stroke="#64748B" stroke-width="1.4" stroke-dasharray="5 7"/>
 <path data-trailg d="${RP}" fill="none" stroke="#38BDF8" stroke-width="9" opacity=".45" filter="url(#glw2)" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
 <path data-trail d="${RP}" fill="none" stroke="url(#rtg)" stroke-width="3.2" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
 ${pick.map(W).join('')}
 <g transform="translate(22,96)"><circle r="12" fill="#10B981" opacity=".25"/><circle r="9" fill="#10B981"/><circle r="3.2" fill="#04121F"/></g><text x="22" y="124" text-anchor="middle" class="rl1">Base</text>
 <g transform="translate(390,62)"><path d="M-12 3 L0 -8 L12 3 V15 H-12Z" fill="#E2E8F0"/><path d="M-14 4 L0 -9 L14 4" fill="none" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/><rect x="-3" y="8" width="6" height="7" fill="#0B1220"/></g><text x="388" y="94" text-anchor="middle" class="rl1">Tu domicilio</text>
 <g transform="translate(390,52)"><ellipse class="rip" rx="6" ry="2.4"/><ellipse class="rip r2" rx="6" ry="2.4"/><g class="pinin"><path d="M0 0 C-7 -9 -10 -13 -10 -19 A10 10 0 1 1 10 -19 C10 -13 7 -9 0 0Z" fill="#EF4444" stroke="#fff" stroke-width="1.6"/><circle cy="-19" r="3.8" fill="#fff"/></g></g>
 <g data-truck><g transform="translate(-21,-19)">
  <ellipse cx="21" cy="21.5" rx="20" ry="2.2" fill="rgba(0,0,0,.45)"/>
  <rect x="0" y="13" width="41" height="2.6" rx="1" fill="#1E293B"/>
  <rect x="0" y="2" width="27" height="11.5" rx="5.6" fill="url(#tkg2)" stroke="#64748B" stroke-width=".6"/>
  <rect x="1.5" y="8.2" width="24" height="1.8" fill="#0EA5E9"/>
  <rect x="11" y=".4" width="5" height="2" rx=".6" fill="#94A3B8"/>
  <path d="M28 4 h6.5 q3 0 4.5 4 l1.6 4.4 v4.6 h-12.6z" fill="#fff"/>
  <path d="M29.8 5.6 h4.3 q2 0 3 2.8 l.7 1.8 h-8z" fill="#0EA5E9" opacity=".75"/>
  <circle cx="40.6" cy="13" r="1.1" fill="#FDE68A"/>
  ${whl(7)}${whl(34)}
 </g></g></svg>`}

/* ====== SECUENCIA (cámara continua + transición de agua) ====== */
let SC=[],N=7,curT=0,tgtT=-1,lastW='',lastSc=-1,PKE=0,PINC=-1,ROUTE_ON=false;
const HOLD=.6,TR=.42,SEG=100;let WTS=[],CUM=[0],TOT=1;
function computeW(){WTS=CFG.scenes.map(s=>s.k==='carretera'?2.4:1);CUM=[0];for(let i=0;i<N-1;i++)CUM.push(CUM[i]+WTS[i]);TOT=CUM[N-1]+HOLD}
function d2t(D){for(let i=0;i<N-1;i++)if(D<CUM[i+1])return i+(D-CUM[i])/WTS[i];return N-1+(D-CUM[N-1])}
function t2d(t){const i=Math.min(N-1,Math.floor(t));return i<N-1?CUM[i]+(t-i)*WTS[i]:CUM[N-1]+(t-(N-1))}
const easeIO=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,eOut=x=>1-Math.pow(1-x,3);
const isPortrait=()=>matchMedia('(max-aspect-ratio: 4/5)').matches;
const W=(t,cls='')=>esc(t).split(/\s+/).filter(Boolean).map(w=>`<span class="w a ${cls}">${w}</span>`).join(' ');
function capHTML(s,i){const n=String(i+1).padStart(2,'0'),tot=String(N).padStart(2,'0');
 if(i===0)return `<span class="step a blk"><span class="pulse" style="color:var(--green)">●</span>${'Guadalajara y zona metropolitana'}</span><h1>${W(CFG.hero.t1)}<br>${W(CFG.hero.t2,'grad')}</h1><p class="a blk">${esc(CFG.hero.sub)}</p><div class="cta a blk" style="display:flex"><button class="btn" onclick="openChat()">Cotizar mi pipa</button><a class="ghost" data-wa target="_blank" rel="noopener">${ICO.wa}Escribir por WhatsApp</a></div>`;
 let x='';const L=CFG.pricing.tankL.toLocaleString('es-MX');
 if(s.k==='llenado')x=`<div class="meter a blk" data-o="fill">${miniFill()}<div style="margin-top:.4rem"><span class="num" data-c>0</span><span class="lbl">de ${L} litros</span></div></div>`;
 if(s.k==='carretera')x=`<div class="route a blk" data-o="route">${routeSVG()}<div class="rinfo"><span><b data-eta>0</b>min</span><span><b data-km>0</b>km</span><span class="rst" data-rst>En camino</span></div></div>`;
 if(s.k==='descarga')x=`<div class="meter a blk" data-o="dual">${miniDual()}<div class="rows"><div><span>Pipa</span><b data-p>${L} L</b></div><div><span>Alberca</span><b data-q>0 L</b></div></div></div>`;
 if(s.k==='final')x=`<div class="ok a blk" data-o="ok">${miniOk()}Servicio completado</div><div class="cta a blk" style="display:flex"><button class="btn" onclick="openChat()">Cotizar mi pipa</button><a class="ghost" href="#calc">¿Cuánta agua necesito?</a></div>`;
 return `<span class="step a blk">${n} / ${tot} · ${esc(s.label)}</span><h2>${W(s.t)}</h2><p class="a blk">${esc(s.d)}</p>${x}`}
function iosHTML(s){const eta=(CFG.zones.find(z=>z.base)||CFG.zones[0]).eta;
 const m=s.k==='cabina'?`Tu pipa va en camino. Llegada estimada en ~90 min. Deja lista tu cisterna.`:`Tu pipa ya llegó. Por favor sal a recibirla.`;
 return `<div class="iosw"><div class="ios" data-o="notif"><div class="ic">${ICO.gota}</div><div style="flex:1;min-width:0"><div class="hd"><b>AquaPipas · WhatsApp</b><span>ahora</span></div><div class="bd">${m}</div></div></div></div>`}
function renderSeq(){
 const S=CFG.scenes;N=S.length;computeW();$('#secuencia').style.height=`calc(${(TOT*SEG).toFixed(1)}vh + 100vh)`;
 $('#scenes').innerHTML=S.map((s,i)=>`<div class="sc" data-i="${i}" style="z-index:${i+1}"><div class="media">${mediaHTML(s.k,s.img,s.shot,i<2,s.pos,s.imgV)}</div><div class="tint"></div><div class="dim"></div><div class="shade"></div><div class="phtag">Imagen provisional ${String(i+1).padStart(2,'0')} · ${esc(s.shot)}</div>${(s.k==='cabina'||s.k==='llegada')?iosHTML(s):''}<div class="cap">${capHTML(s,i)}</div></div>`).join('')+
  `<svg class="edge" id="edge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path id="edgeG" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="10" vector-effect="non-scaling-stroke"/><path id="edgeL" fill="none" stroke="rgba(224,242,254,.95)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><div class="meni" id="meni"></div><canvas class="bubc" id="bubc"></canvas><div class="fx"></div><div class="grain"></div>`;
 SC=$$('#scenes .sc').map(el=>{const s=CFG.scenes[+el.dataset.i];return{el,s,media:el.querySelector('.media'),dim:el.querySelector('.dim'),tint:el.querySelector('.tint'),items:[...el.querySelectorAll('.cap .a')],ov:el.querySelector('[data-o]:not(.ios)'),ios:el.querySelector('.ios'),vis:null,st:''}});
 $('#rail').innerHTML=S.map((s,i)=>`<button data-j="${i}" aria-label="Ir a ${esc(s.label)}"><span class="lb">${String(i+1).padStart(2,'0')} · ${esc(s.label)}</span><span class="dt"></span></button>`).join('');
 $$('#rail button').forEach(b=>b.onclick=()=>jump(+b.dataset.j));
 tgtT=-1;lastW='';lastSc=-1;BUB.length=0;sizeBub();
 if(RM){document.body.classList.add('static');SC.forEach((s,i)=>{s.el.classList.add('vis');ovSet(s,1)})}}
function seqRange(){const sec=$('#secuencia');return{top:sec.offsetTop,r:sec.offsetHeight-innerHeight}}
function jump(i){const {top,r}=seqRange();scrollTo({top:top+r*(t2d(i+(i?.08:0))/TOT),behavior:'smooth'})}
const wy=(x,level,amp,ph)=>level+amp*Math.sin(x*.075+ph)+amp*.45*Math.sin(x*.19-ph*1.6);
function wavePts(level,amp,ph){const P=[],K=48;for(let j=0;j<=K;j++){const x=100-j*100/K;P.push([x,wy(x,level,amp,ph)])}return P}
const BUB=[];let bubDirty=false,BW=0,BH=0,BDPR=1;
function sizeBub(){const c=$('#bubc'),st=$('#stk');if(!c||!st)return;BDPR=Math.min(2,devicePixelRatio||1);BW=st.clientWidth;BH=st.clientHeight;c.width=BW*BDPR;c.height=BH*BDPR}
function bubFrame(spawn,lv,amp,ph){const c=$('#bubc');if(!c)return;const g=c.getContext('2d');
 for(let i=0;i<spawn;i++){const x=Math.random()*100;BUB.push({x:x/100*BW,y:wy(x,lv,amp,ph)/100*BH+Math.random()*14,vy:-(.6+Math.random()*2.4),r:.8+Math.random()*3.4,l:1,w:Math.random()*6})}
 if(!BUB.length&&!bubDirty)return;g.setTransform(BDPR,0,0,BDPR,0,0);g.clearRect(0,0,BW,BH);bubDirty=BUB.length>0;
 for(let i=BUB.length-1;i>=0;i--){const b=BUB[i];b.y+=b.vy;b.w+=.08;b.x+=Math.sin(b.w)*.35;b.l-=.016;if(b.l<=0||b.y<-10){BUB.splice(i,1);continue}
  g.globalAlpha=Math.min(1,b.l*1.4);g.beginPath();g.arc(b.x,b.y,b.r,0,6.283);g.fillStyle='rgba(224,242,254,.16)';g.fill();g.lineWidth=.9;g.strokeStyle='rgba(240,249,255,.75)';g.stroke();
  g.beginPath();g.arc(b.x-b.r*.35,b.y-b.r*.35,b.r*.28,0,6.283);g.fillStyle='rgba(255,255,255,.8)';g.fill()}
 g.globalAlpha=1;if(BUB.length>260)BUB.splice(0,BUB.length-260)}
function ovSet(s,o){const v=s.ov;if(!v)return;const L=CFG.pricing.tankL,t=v.dataset.o;
 if(t==='fill'){v.querySelector('[data-c]').textContent=Math.round(o*L).toLocaleString('es-MX');v.querySelector('[data-lvl]').style.transform=`translateY(${(84-46*o).toFixed(1)}px)`;v.querySelector('[data-flow]').style.opacity=o>.01&&o<.985?1:0;v.querySelector('[data-full]').style.opacity=o>=.985?1:0}
 if(t==='route'){if(!v._g){v._g=v.querySelector('[data-geo]');v._len=v._g.getTotalLength();v._tr=v.querySelector('[data-truck]');v._wh=[...v.querySelectorAll('[data-wh]')];v._wp=[...v.querySelectorAll('.wp')];v._wp.forEach(w=>{const q=v._g.getPointAtLength(v._len*+w.dataset.wp);w.setAttribute('transform',`translate(${q.x.toFixed(1)},${q.y.toFixed(1)})`)});const z=CFG.zones.find(z=>/^guadalajara$/i.test(z.name))||CFG.zones[0];v._eta=z.eta||95;v._km=z.km||22}
  const L=v._len*o,a=v._g.getPointAtLength(L),b=v._g.getPointAtLength(Math.min(v._len,L+2)),ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
  v._tr.setAttribute('transform',`translate(${a.x.toFixed(2)},${a.y.toFixed(2)}) rotate(${ang.toFixed(1)})`);
  v._wh.forEach(w=>w.setAttribute('transform',`rotate(${(o*1440).toFixed(0)})`));
  v.querySelector('[data-trail]').setAttribute('stroke-dashoffset',(1-o).toFixed(4));v.querySelector('[data-trailg]').setAttribute('stroke-dashoffset',(1-o).toFixed(4));v.querySelector('[data-dash]').setAttribute('stroke-dashoffset',(-o*160).toFixed(1));
  v._wp.forEach(w=>w.classList.toggle('lit',o>=+w.dataset.wp));
  const arr=o>=.96;v.classList.toggle('arrived',arr);v.querySelector('[data-eta]').textContent=Math.max(0,Math.round(v._eta*(1-o)));v.querySelector('[data-km]').textContent=(v._km*o).toFixed(1);v.querySelector('[data-rst]').textContent=arr?'¡Llegó!':'En camino'}
 if(t==='dual'){v.querySelector('[data-p]').textContent=Math.round((1-o)*L).toLocaleString('es-MX')+' L';v.querySelector('[data-q]').textContent=Math.round(o*L).toLocaleString('es-MX')+' L';v.querySelector('[data-lvl]').style.transform=`translateY(${(38+46*o).toFixed(1)}px)`;v.querySelector('[data-plvl]').style.transform=`translateY(${(113-26*o).toFixed(1)}px)`;const f=o>.01&&o<.985?1:0;v.querySelector('[data-flow]').style.opacity=f;v.querySelector('[data-flow2]').style.opacity=f}
 if(t==='ok'){v.classList.toggle('done',o>=.72);v.querySelector('[data-c1]').setAttribute('stroke-dashoffset',1-clamp(o*1.6));v.querySelector('[data-c2]').setAttribute('stroke-dashoffset',1-clamp(o*1.6-.6))}}
function sceneFrame(s,i,u,ke){
 const last=i===N-1,P=isPortrait(),fo=(P?s.s.foV:s.s.fo)||'50% 50%';
 let sc,ty=0,dim=0;
 if(u<0){sc=1.16-.16*ke;ty=(1-ke)*5}
 else{const ex=last?0:easeIO(clamp((u-(1-TR))/TR));sc=1+.07*Math.min(u,1)+.12*ex;dim=.5*ex}
 s.tint.style.opacity=u<0?((1-ke)*.95).toFixed(3):'0';s.media.style.transformOrigin=fo;s.media.style.transform=`translate3d(0,${ty.toFixed(2)}%,0) scale(${sc.toFixed(4)})`;s.dim.style.opacity=dim.toFixed(3);
 const inP=i===0?1:eOut(clamp((u+.14)/.34)),outP=last?0:easeIO(clamp((u-(1-TR-.03))/.2)),n=s.items.length,gap=Math.min(.05,.5/n);
 s.items.forEach((el,j)=>{const a=clamp((inP-j*gap)/(1-gap*(n-1)||1)),o=outP;el.style.opacity=(a*(1-o)).toFixed(3);el.style.transform=`translate3d(0,${((1-a)*42-o*36).toFixed(1)}px,0)`});
 const own=last?eOut(clamp((u+.05)/.45)):easeIO(clamp((u-.01)/(s.s.k==='carretera'?.4:1-TR-.12)));ovSet(s,own);
 const kk=s.s.k;if(kk==='llenado'&&i===CURI){WATER=(own<.995&&u>-.02)?1:0;WOWN=own}
 if(kk==='carretera'){if(own>=.96&&!s.pa)sfx.ting();s.pa=own>=.96?true:(own<.9?false:s.pa);ROUTE_ON=true}
 if(kk==='final'){if(own>=.75&&!s.pf)sfx.success();s.pf=own>=.75?true:(own<.6?false:s.pf)}
 if(s.ios){const a=eOut(clamp((u-.06)/.16))*(1-easeIO(clamp((u-(1-TR-.06))/.14)));if(a>.5&&!s.pn)sfx.ding();s.pn=a>.5?true:(a<.2?false:s.pn);s.ios.style.opacity=a.toFixed(3);s.ios.style.transform=`translateY(${((a-1)*140).toFixed(1)}%)`}}
function updSeq(ts){
 const sec=$('#secuencia');if(!SC.length||RM||$('#client-view').classList.contains('hid'))return;
 const {top,r}=seqRange(),p=clamp((scrollY-top)/r),tg=d2t(p*TOT);
 if(tgtT<0)curT=tg;tgtT=tg;
 const d=tgtT-curT;curT=Math.abs(d)<.0005?tgtT:curT+d*.13;
 const t=Math.min(curT,N-1+HOLD),i0=Math.min(Math.floor(t),N-1),fr=t-i0,inc=i0<N-1&&fr>1-TR?i0+1:-1,ke=inc>0?easeIO((fr-(1-TR))/TR):0;
 const moving=Math.abs(d)>.0005||(ke>0&&ke<1)||BUB.length>0;
 if(!moving&&lastSc===t&&ts){ENGINE=0;return}lastSc=t;ROUTE_ON=false;CURI=i0;WATER=0;
 if(inc>=0&&ke>=.1&&PKE<.1&&PINC===inc&&d>0)sfx.swell();PKE=inc>=0?ke:0;PINC=inc;
 SC.forEach((s,i)=>{const v=i===i0||i===inc;if(s.vis!==v){s.el.classList.toggle('vis',v);s.vis=v}
  s.el.classList.toggle('act',i===(ke>.5?inc:i0));
  if(!v)return;const u=t-i;
  if(i===inc){const ph=(ts||0)*.0022,amp=(isPortrait()?2.4:3.6)*Math.sin(Math.PI*ke),lv=(1-ke)*104-2,pts=wavePts(lv,amp,ph);
   s.el.style.clipPath=`polygon(0% 100%,100% 100%,${pts.map(q=>q[0].toFixed(2)+'% '+q[1].toFixed(2)+'%').join(',')})`;
   const dd='M'+pts.map(q=>q[0].toFixed(2)+' '+q[1].toFixed(2)).join(' L');$('#edgeL').setAttribute('d',dd);$('#edgeG').setAttribute('d',dd);$('#edge').style.opacity=Math.sin(Math.PI*ke).toFixed(3);
   const th=2.8*Math.sin(Math.PI*ke),up=wavePts(lv-th,amp*1.1,ph+.4).reverse(),lo=wavePts(lv+th*.6,amp,ph);
   const mn=$('#meni');mn.style.opacity=Math.sin(Math.PI*ke).toFixed(3);mn.style.clipPath=`polygon(${up.concat(lo).map(q=>q[0].toFixed(2)+'% '+q[1].toFixed(2)+'%').join(',')})`;
   bubFrame(Math.round(5*Math.sin(Math.PI*ke)),lv,amp,ph)}
  else s.el.style.clipPath='none';
  sceneFrame(s,i,u,ke)});
 if(inc<0){$('#edge').style.opacity=0;$('#meni').style.opacity=0;bubFrame(0)}
 ENGINE=ROUTE_ON?Math.min(1,Math.abs(d)*32):0;
 const act=Math.min(N-1,Math.round(t-(1-TR)/2+.5));$$('#rail button').forEach((b,j)=>b.classList.toggle('on',j===act));
 $('#topbar').style.width=(p*100)+'%';$('#hint').style.opacity=t<.04?1:0}
function navState(){const seq=$('#secuencia'),cv=!$('#client-view').classList.contains('hid'),inSeq=cv&&scrollY<seq.offsetTop+seq.offsetHeight-innerHeight*.9;document.body.classList.toggle('in-seq',inSeq);
 $('#fab').style.transform=inSeq?'translateY(180%)':'';$('#fab').style.opacity=inSeq?0:1;$('#fab').style.pointerEvents=inSeq?'none':'';
 $('#nav').classList.toggle('solid',!cv||scrollY>seq.offsetHeight-innerHeight*.9)}
function seqLoop(ts){updSeq(ts);audioTick(ts);requestAnimationFrame(seqLoop)}
requestAnimationFrame(seqLoop);
let navTick=false;addEventListener('scroll',()=>{if(!navTick){navTick=true;requestAnimationFrame(()=>{navTick=false;navState()})}},{passive:true});
addEventListener('resize',()=>{lastSc=-1;sizeBub()});

