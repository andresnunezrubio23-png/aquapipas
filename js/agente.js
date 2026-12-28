/* ====== AGENTE ====== */
/* Guion de cotización: junta los datos y entrega el pedido por WhatsApp. El pedido
   queda confirmado cuando el negocio contesta, no cuando termina esta conversación. */
const AGENT_URL=''; /* Para un agente con IA real: URL de una función que recibe {messages,state,fleet} y responde {reply,state?} */
const USOS={'Residencial / Coto':['coto','residencial','condominio','fraccionamiento'],'Cisterna':['cisterna','tinaco','casa','hogar'],'Alberca':['alberca','piscina'],'Comercio':['comercio','restaurante','hotel','negocio','plaza','tienda','empresa','industria'],'Obra':['obra','construccion']};
const BUS=['Residencial / Coto','Comercio','Obra'];
const pip=n=>n+(n===1?' pipa':' pipas');
const urgTxt=()=>'Hoy mismo (+'+fmt(CFG.pricing.priorityFee)+')';
const log=$('#log'),ci=$('#ci');let S={},step='',hist=[];
function say(t,me){const d=document.createElement('div');d.className='msg '+(me?'me':'bot');d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
function setChips(a){const c=$('#chips');c.innerHTML='';a.forEach(t=>{const b=document.createElement('button');b.className='chip';b.type='button';b.textContent=t;b.onclick=()=>handle(t);c.appendChild(b)});log.scrollTop=log.scrollHeight}
/* En celular no se enfoca el campo al abrir: el teclado taparía las opciones. */
const focusChat=()=>{if(matchMedia('(pointer:fine)').matches)ci.focus()};
function openChat(p){$('#chat').classList.remove('hid');$('#chat').classList.add('flex');document.body.classList.add('chat-on');if(p||!log.children.length)start(p);setTimeout(focusChat,50)}
function closeChat(){$('#chat').classList.add('hid');$('#chat').classList.remove('flex');document.body.classList.remove('chat-on')}
function tierFor(uso){const id=uso==='Residencial / Coto'?'res':'com';return CFG.convenios.tiers.find(t=>t.id===id)||CFG.convenios.tiers[0]}
function start(p={}){log.innerHTML='';S={};step='';hist=[];
 if(typeof p.uso==='number'){const m=norm(CFG.segments[p.uso].uso);for(const u in USOS)if(USOS[u].some(k=>m.includes(k))){S.uso=u;break}if(p.conv===false)S.conv=false;if(p.conv===true){S.conv=true;S.tierId=tierFor(S.uso).id}}
 if(p.tier){S.uso=p.tier==='res'?'Residencial / Coto':'Comercio';S.conv=true;S.tierId=p.tier}
 if(typeof p.uso==='string')S.uso=p.uso;
 if(p.n)S.n=p.n;if(p.zona)S.zona=p.zona;if(p.urg!==undefined)S.urg=p.urg;
 say('¡Hola! Te cotizo tu pipa en menos de un minuto y te dejo el pedido listo para enviarlo por WhatsApp.'+(S.n?`\n\nVas con ${pip(S.n)} (${(S.n*CFG.pricing.tankL).toLocaleString('es-MX')} L)${S.zona?' para '+S.zona:''}.`:''));next()}
function extract(t){const l=norm(t).replace(/(\d),(\d{3})/g,'$1$2');
 if(!S.uso||step==='uso'){for(const u in USOS)if(USOS[u].some(k=>l.includes(k))){S.uso=u;break}}
 const zone=CFG.zones.find(z=>(z.keys+','+z.name).split(',').some(k=>{k=norm(k.trim());return k&&l.includes(k)}));if(zone&&(!S.zona||step==='zona'))S.zona=zone.name;
 if(!S.n||step==='vol'){const m=l.match(/(\d+(?:\.\d+)?)\s*(mil)?\s*(litros?|lts?|pipas?|viajes?|l)?(?![a-z])/);if(m){let v=parseFloat(m[1]);if(m[2])v*=1000;const u=m[3]||'';let n=0;
  if(/^(pipa|viaje)/.test(u))n=Math.ceil(v);else if(/^(l|lt)/.test(u)||v>=1000)n=Math.ceil(v/CFG.pricing.tankL);else if(step==='vol')n=Math.ceil(v);
  if(n>0){S.n=Math.min(200,n);S.quoted=0}}}}
function next(){
 if(!S.uso){step='uso';say('¿Para qué necesitas el agua?');setChips(['Mi casa (cisterna)','Alberca','Residencial o coto','Comercio o negocio','Obra']);return}
 if(!S.n){step='vol';say('¿Cuánta agua? Dime pipas o litros. Cada pipa trae '+CFG.pricing.tankL.toLocaleString('es-MX')+' L.');setChips(['1 pipa','2 pipas','5 pipas','8 pipas']);return}
 if(!S.zona){step='zona';say('¿En qué zona estás?');setChips(CFG.zones.map(z=>z.name));return}
 if(BUS.includes(S.uso)&&S.conv===undefined){step='conv';const t=tierFor(S.uso);say(`Para ${S.uso==='Residencial / Coto'?'residenciales':'negocios y obras'} hay ${t.name}: ${t.discount}% de descuento con un mínimo de ${t.min}. ¿Cómo prefieres cotizar?`);setChips(['Servicio único','Acuerdo comercial']);return}
 if(S.urg===undefined){step='cuando';say('¿Para cuándo la necesitas?');setChips([curTier()?'Hoy mismo':urgTxt(),'Mañana','Otro día']);return}
 if(!S.dia){if(S.urg)S.dia='hoy mismo';else{step='dia';say('¿Qué día y a qué hora te queda bien?');setChips(['Mañana por la mañana','Mañana por la tarde','El sábado']);return}}
 if(!S.quoted){S.quoted=1;say(quoteText())}
 if(!S.nom){step='nom';say('¿A nombre de quién hago el pedido?');setChips([]);focusChat();return}
 if(!S.dir){step='dir';say('¿Colonia, calle y número de entrega?');setChips([]);return}
 step='ok';say(`Revisa tu pedido:\n• ${pip(S.n)} · ${S.zona}\n• ${S.dir}\n• Para: ${S.dia}\n• A nombre de ${S.nom}\n• Total estimado: ${fmt(curQ().total)}\n\n¿Está bien?`);setChips(['Sí, está bien','Cambiar cantidad','Cambiar zona','Cambiar día'])}
const curTier=()=>S.conv?(CFG.convenios.tiers.find(t=>t.id===S.tierId)||tierFor(S.uso)):null;
const curQ=()=>calc(S.n,S.zona,{tier:curTier(),uso:S.uso,urg:S.urg});
function quoteText(){const q=curQ(),t=curTier();
 return `Tu cotización:\n• ${pip(q.n)} · ${q.L.toLocaleString('es-MX')} L · ${q.z.name}\n• Precio por pipa: ${fmt(q.z.price)}\n`+(q.vd?`• Descuento por volumen: -${fmt(q.vd)}\n`:'')+(q.cv?`• ${t.name} (${t.discount}%): -${fmt(q.cv)}\n`:'')+(q.pri?`• Entrega hoy mismo: +${fmt(q.pri)}\n`:'')+`• Total estimado: ${fmt(q.total)}\n• Traslado a tu zona: ~${q.z.eta} min\n\nLa hora exacta te la confirmamos por WhatsApp según disponibilidad.`}
async function handle(t){t=t.trim();if(!t)return;if(/^hacer otro pedido$/i.test(t))return start();say(t,1);ci.value='';hist.push({role:'user',content:t});
 if(AGENT_URL){try{const r=await fetch(AGENT_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:hist,state:S,fleet:CFG.fleet})});const j=await r.json();say(j.reply);hist.push({role:'assistant',content:j.reply});if(j.state)S=j.state;return}catch(e){}}
 const l=norm(t);
 if(step==='nom')S.nom=t;
 else if(step==='dir')S.dir=t;
 else if(step==='dia')S.dia=t.charAt(0).toLowerCase()+t.slice(1);
 else if(/mi pedido|estatus|donde va|rastre|ubicacion/.test(l)){waReply('Para saber cómo va tu pedido escríbenos por WhatsApp y te decimos dónde viene tu pipa.','Hola AquaPipas, quiero saber cómo va mi pedido.');return}
 else if(/disponib|hay pipas|libres/.test(l)){waReply('La disponibilidad cambia durante el día. Escríbenos y te decimos a qué hora podemos llegar, o seguimos aquí con tu cotización.','Hola AquaPipas, ¿tienen pipas disponibles hoy?')}
 else if(step==='conv'){if(/acuerdo|conv|comercial/.test(l)){S.conv=true;S.tierId=tierFor(S.uso).id;S.quoted=0}else if(/unico|solo|no|una vez/.test(l)){S.conv=false;S.quoted=0}else{say('¿Servicio único o acuerdo comercial?');return}}
 else if(step==='cuando'){S.urg=/hoy|urg|ya|ahora|rapido/.test(l);S.dia='';S.quoted=0;if(!S.urg&&!/^otro/.test(l)&&l!=='manana')S.dia=t.charAt(0).toLowerCase()+t.slice(1)}
 else if(step==='ok'){if(/^(si|reserv|ok|dale|confirm|claro|esta bien)/.test(l)){book();return}
  if(/volumen|cantidad/.test(l)){S.n=0;S.quoted=0}else if(/zona/.test(l)){S.zona='';S.dir='';S.quoted=0}else if(/dia|hora|fecha/.test(l)){S.urg=undefined;S.dia='';S.quoted=0}else{say('Toca "Sí, está bien" para terminar o dime qué cambiar.');return}}
 else extract(t);
 setTimeout(next,300)}
function waReply(txt,msg){const d=say(txt+'\n\n');d.appendChild(waBtn('Escribir por WhatsApp',msg));log.scrollTop=log.scrollHeight}
function waBtn(txt,msg){const a=document.createElement('a');a.href=waURL(msg);a.target='_blank';a.rel='noopener';a.className='btn wab';a.innerHTML=ICO.wa+'<span></span>';a.lastChild.textContent=txt;return a}
function orderText(id,q,t){return [`Hola, quiero pedir agua. Folio ${id}`,`• ${pip(q.n)} (${q.L.toLocaleString('es-MX')} L)`,`• Uso: ${S.uso}`,`• Zona: ${S.zona}`,`• Dirección: ${S.dir}`,`• Para: ${S.dia}`,`• Nombre: ${S.nom}`,t?`• ${t.name} (${t.discount}%)`:'',`• Total estimado: ${fmt(q.total)}`,'','¿Me confirman la hora?'].filter((x,i)=>x||i===9).join('\n')}
/* Folio propio de cada pedido web: fecha y tres letras al azar, porque cada cliente cotiza en su teléfono y un consecutivo se repetiría. */
function folio(){const d=new Date(),A='ABCDEFGHJKMNPQRTUVWXYZ';return 'AQ-'+String(d.getDate()).padStart(2,'0')+String(d.getMonth()+1).padStart(2,'0')+'-'+Array.from({length:3},()=>A[Math.floor(Math.random()*A.length)]).join('')}
function book(){const q=curQ(),t=curTier(),id=folio();
 CFG.orders.push({id,cliente:S.nom,tipo:t?t.name:'Servicio único',zona:S.zona,litros:q.L,total:q.total,status:0,dir:S.dir,wa:'',uso:S.uso,notas:'Para: '+S.dia});linkOrder(CFG.orders[CFG.orders.length-1]);
 CFG.mine.push(id);save();renderBell();
 const d=say(`Listo, ${S.nom.split(/\s+/)[0]}. Falta un paso: envía el pedido ${id} por WhatsApp y ${CFG.contacto} te confirma la hora de llegada.\n\n`);
 d.appendChild(waBtn('Enviar mi pedido',orderText(id,q,t)));log.scrollTop=log.scrollHeight;
 S={};step='';setChips(['Hacer otro pedido'])}
$('#cf').onsubmit=e=>{e.preventDefault();handle(ci.value)};

/* ====== AVISOS AL CLIENTE (simulados) ====== */
const myN=()=>CFG.notifs.filter(n=>CFG.mine.includes(n.order));
function renderBell(){const m=myN(),un=m.filter(n=>!n.read).length,cv=!$('#client-view').classList.contains('hid');
 $('#bell').classList.toggle('hid',!cv||!CFG.mine.length);$('#bellN').textContent=un||'';$('#bellN').classList.toggle('hid',!un);
 $('#np').innerHTML=m.length?m.slice().reverse().map(n=>`<div class="py-2 border-b border-[#1E293B] last:border-0"><div class="text-[11px]" style="color:var(--green)">WhatsApp · AquaPipas · ${esc(n.time)}</div><div>${esc(n.msg)}</div></div>`).join(''):'<p class="text-slate-400">Aquí verás los avisos de tu pedido: cuando tu pipa salga y cuando esté llegando.</p>'}
function toggleBell(){const p=$('#np');p.classList.toggle('hid');if(!p.classList.contains('hid')){CFG.notifs.forEach(n=>{if(CFG.mine.includes(n.order))n.read=true});save();renderBell()}}
function notify(o){const eta=(CFG.zones.find(z=>z.name===o.zona)||{}).eta||90,M={1:`🚚 Tu pipa ${o.id} va en camino. Llegada estimada en ~${eta} min. Deja lista tu cisterna.`,2:`📍 Tu pipa ${o.id} ya llegó. Por favor sal a recibirla.`,3:`✅ Servicio ${o.id} completado. Gracias por tu confianza.`};
 CFG.notifs.push({order:o.id,msg:M[o.status],time:new Date().toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'}),read:false});save();toast(`Aviso de WhatsApp enviado al cliente (simulado) · ${o.id}`)}

