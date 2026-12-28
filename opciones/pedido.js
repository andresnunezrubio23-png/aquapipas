/* Pedido en dos pasos, compartido por las tres opciones de diseño.
   Precios, zonas y WhatsApp salen de js/datos.js. */
const USO=[['Casa','casa'],['Alberca','alberca'],['Coto','gente'],['Comercio','tienda'],['Obra','fabrica']];
const PED={uso:'Casa',n:1,zona:'Guadalajara',dia:'Mañana',otro:'',nom:'',dir:'',paso:1};
const litros=n=>(n*CFG.pricing.tankL).toLocaleString('es-MX')+' L';
const pipas=n=>n+(n===1?' pipa':' pipas');
function precio(){const P=CFG.pricing,z=CFG.zones.find(z=>z.name===PED.zona)||CFG.zones[0],sub=PED.n*z.price,vol=PED.n>=P.volFrom?sub*P.volPct/100:0,hoy=PED.dia==='Hoy mismo'?P.priorityFee:0;return{z,vol,hoy,total:sub-vol+hoy}}
function detalle(){const q=precio(),P=CFG.pricing;return [`${pipas(PED.n)} × ${fmt(q.z.price)}`,q.vol?`${P.volPct}% menos por volumen`:'',q.hoy?`${fmt(q.hoy)} por entrega hoy`:''].filter(Boolean).join(' · ')}
function folio(){const d=new Date(),A='ABCDEFGHJKMNPQRTUVWXYZ';return 'AQ-'+String(d.getDate()).padStart(2,'0')+String(d.getMonth()+1).padStart(2,'0')+'-'+Array.from({length:3},()=>A[Math.floor(Math.random()*A.length)]).join('')}
const FOLIO=folio();
function mensaje(){const dia=PED.dia==='Otro día'?(PED.otro.trim()||'por acordar'):PED.dia.toLowerCase();
 return [`Hola, quiero pedir agua. Folio ${FOLIO}`,`• ${pipas(PED.n)} (${litros(PED.n)})`,`• Uso: ${PED.uso}`,`• Zona: ${PED.zona}`,`• Dirección: ${PED.dir.trim()}`,`• Para: ${dia}`,`• Nombre: ${PED.nom.trim()}`,`• Total estimado: ${fmt(precio().total)}`,'','¿Me confirman la hora?'].join('\n')}
function montarPedido(el){
 el.innerHTML=`<div class="p1">
  <fieldset><legend>¿Qué vas a llenar?</legend><div class="usos">${USO.map(([u,i])=>`<label><input type="radio" name="uso" value="${u}"${u===PED.uso?' checked':''}><span>${ICO[i]}${u}</span></label>`).join('')}</div></fieldset>
  <div class="dos"><div class="cant"><span class="et" id="etn">Pipas</span><div class="paso"><button type="button" data-m="-1" aria-label="Quitar una pipa">−</button><output aria-labelledby="etn"><b></b><small></small></output><button type="button" data-m="1" aria-label="Agregar una pipa">+</button></div></div>
  <label class="zona"><span class="et">Zona</span><select id="zona">${CFG.zones.map(z=>`<option${z.name===PED.zona?' selected':''}>${esc(z.name)}</option>`).join('')}</select></label></div>
  <div class="tot"><div><span class="et">Total estimado</span><b data-total></b><small data-det></small></div><button type="button" class="cta" data-ir="2">Continuar</button></div>
 </div>
 <div class="p2" hidden>
  <div class="res"><button type="button" class="volver" data-ir="1">‹ Cambiar</button><span data-res></span></div>
  <label><span class="et">Tu nombre</span><input id="nom" autocomplete="name"></label>
  <label><span class="et">Dirección de entrega</span><input id="dir" autocomplete="street-address" placeholder="Calle, número y colonia"></label>
  <fieldset><legend>¿Para cuándo?</legend><div class="dias">${['Hoy mismo','Mañana','Otro día'].map(d=>`<label><input type="radio" name="dia" value="${d}"${d===PED.dia?' checked':''}><span>${d}</span></label>`).join('')}</div></fieldset>
  <label class="otro" hidden><span class="et">¿Qué día y a qué hora?</span><input id="otro" placeholder="El sábado a las 10"></label>
  <p class="err" role="alert"></p>
  <div class="tot"><div><span class="et">Total estimado</span><b data-total></b><small data-det></small></div><a class="cta wa" target="_blank" rel="noopener">${ICO.wa}Pedir por WhatsApp</a></div>
 </div>`;
 const q=s=>el.querySelector(s);
 function pinta(){const p=precio();q('output b').textContent=PED.n;q('output small').textContent=litros(PED.n);
  el.querySelectorAll('[data-total]').forEach(e=>e.textContent=fmt(p.total));el.querySelectorAll('[data-det]').forEach(e=>e.textContent=detalle());
  q('[data-res]').textContent=`${pipas(PED.n)} · ${PED.zona}`;q('.otro').hidden=PED.dia!=='Otro día';q('.wa').href=waURL(mensaje())}
 function ir(n){PED.paso=n;q('.p1').hidden=n!==1;q('.p2').hidden=n!==2;q('.err').textContent=''}
 el.addEventListener('click',e=>{const m=e.target.closest('[data-m]'),i=e.target.closest('[data-ir]'),w=e.target.closest('.wa');
  if(m){PED.n=Math.min(50,Math.max(1,PED.n+ +m.dataset.m));pinta()}
  if(i)ir(+i.dataset.ir);
  if(w){const f=!PED.nom.trim()?['nom','Escribe tu nombre para hacer el pedido.']:!PED.dir.trim()?['dir','Escribe la dirección de entrega.']:null;if(f){e.preventDefault();q('.err').textContent=f[1];q('#'+f[0]).focus()}}});
 el.addEventListener('input',e=>{const t=e.target;if(t.name==='uso')PED.uso=t.value;if(t.name==='dia')PED.dia=t.value;if(t.id==='zona')PED.zona=t.value;if(['nom','dir','otro'].includes(t.id)){PED[t.id]=t.value;q('.err').textContent=''}pinta()});
 el.addEventListener('submit',e=>e.preventDefault());
 el.elegir=o=>{Object.assign(PED,o);if(o.uso)q(`[name=uso][value="${o.uso}"]`).checked=true;if(o.zona)q('#zona').value=o.zona;ir(1);pinta()};
 ir(1);pinta()}
/* Datos repetidos en las tres páginas */
const SERV=[['Casa','Hogares','Directo a tu cisterna o tinaco.','hogares'],['Alberca','Albercas','Las pipas que hagan falta, una tras otra.','albercas'],['Coto','Residenciales y cotos','Suministro recurrente y una factura al mes.','residenciales'],['Comercio','Comercios','Prioridad de despacho y factura CFDI.','comercios'],['Obra','Obras','Entregas programadas por etapa.','obras']];
const telTxt=()=>{const T=String(CFG.whatsapp).replace(/\D/g,'').slice(-10);return T.slice(0,2)+' '+T.slice(2,6)+' '+T.slice(6)};
function datosComunes(){putIcons();document.querySelectorAll('[data-wa]').forEach(a=>a.href=waURL('Hola, quiero cotizar una pipa de agua.'));document.querySelectorAll('[data-tel]').forEach(e=>e.textContent=telTxt());document.querySelectorAll('[data-quien]').forEach(e=>e.textContent=CFG.contacto);
 document.querySelectorAll('[data-faq]').forEach(e=>e.innerHTML=CFG.faq.slice(0,+e.dataset.faq||9).map(f=>`<details name="faq"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join(''));
 document.querySelectorAll('[data-zonas]').forEach(e=>e.innerHTML=CFG.zones.slice().sort((a,b)=>a.price-b.price).map(z=>`<li><button type="button" data-z="${esc(z.name)}"><span>${esc(z.name)}</span><b>${fmt(z.price)}</b></button></li>`).join(''))}
