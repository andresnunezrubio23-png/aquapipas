const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>'$'+Math.round(n).toLocaleString('es-MX');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const getP=(o,p)=>p.split('.').reduce((a,k)=>a?.[k],o);
const setP=(o,p,v)=>{const k=p.split('.'),l=k.pop();k.reduce((a,x)=>a[x],o)[l]=v};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ST=['🟡 Pendiente','🔵 En ruta','🟣 Descargando','🟢 Entregado'];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ====== ÍCONOS (SVG, heredan el color del texto) ====== */
const svgI=(d,o='')=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${o}>${d}</svg>`;
const ICO={
 gota:'<svg class="ico gota" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2C8 7.6 5.2 11.2 5.2 14.9a6.8 6.8 0 0 0 13.6 0C18.8 11.2 16 7.6 12 2.2z" fill="#22B8E6"/><path d="M8.8 15.4a3.2 3.2 0 0 0 3.2 3.2" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>',
 wa:'<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.1a8.200 8.200 0 0 1-4.200-1.150l-.3-.180-3.100.810.830-3-.2-.310A8.150 8.150 0 1 1 12 20.100zm4.500-6.100c-.250-.120-1.450-.710-1.680-.800-.220-.080-.390-.120-.550.130-.160.240-.630.790-.770.950-.140.170-.290.190-.530.060a6.700 6.700 0 0 1-3.330-2.910c-.250-.430.250-.400.720-1.340.080-.160.040-.300-.020-.420l-.750-1.810c-.200-.480-.400-.410-.550-.420h-.470a.900.900 0 0 0-.650.310 2.750 2.750 0 0 0-.860 2.050c0 1.200.880 2.370 1 2.530.120.170 1.730 2.640 4.190 3.700 1.560.670 2.170.730 2.950.610.470-.070 1.450-.590 1.650-1.160.200-.580.200-1.070.140-1.170-.060-.110-.220-.170-.470-.290z"/></svg>',
 chat:svgI('<path d="M4 5h16v11H9l-5 4z"/>'),
 campana:svgI('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/>'),
 son:svgI('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),
 mudo:svgI('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 10l5 5M21 10l-5 5"/>'),
 casa:svgI('<path d="M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5h4v5"/>'),
 tienda:svgI('<path d="M4 9l1.500-5h13L20 9M4 9a2.700 2.700 0 0 0 5.300 0 2.700 2.700 0 0 0 5.400 0A2.700 2.700 0 0 0 20 9M5.500 12v8h13v-8M10 20v-4.500h4V20"/>'),
 alberca:svgI('<path d="M3 17c1.500 0 1.500 1 3 1s1.500-1 3-1 1.500 1 3 1 1.500-1 3-1 1.500 1 3 1 1.500-1 3-1M8 14V5.500a2 2 0 0 1 4 0M15 14V5.500a2 2 0 0 1 4 0M8 9.500h7"/>'),
 fabrica:svgI('<path d="M3 20V10l6 4v-4l6 4V4h5v16zM7 17h2M12 17h2"/>'),
 caja:svgI('<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>'),
 gente:svgI('<circle cx="9" cy="8.500" r="3"/><path d="M3.500 19a5.500 5.500 0 0 1 11 0M15.500 6a3 3 0 0 1 0 5.500M17.500 14.500a5.500 5.500 0 0 1 3 4.500"/>'),
 frasco:svgI('<path d="M10 3h4M10.500 3v6L5 19a1.500 1.500 0 0 0 1.300 2h11.400a1.500 1.500 0 0 0 1.300-2L13.500 9V3M8 15h8"/>'),
 pipa:svgI('<rect x="2" y="7" width="12" height="8" rx="4"/><path d="M15.500 9h3l2.500 3.500V16h-5.500zM2 16h13"/><circle cx="6" cy="18" r="1.800"/><circle cx="18" cy="18" r="1.800"/>'),
 pantalla:svgI('<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M9 20h6M12 16v4"/>'),
 ajustes:svgI('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>')
};
const putIcons=(r=document)=>r.querySelectorAll('[data-ico]').forEach(e=>{if(!e.firstChild)e.innerHTML=ICO[e.dataset.ico]});

/* ====== CONTENIDO ADMINISTRABLE (valores de ejemplo) ====== */
const DEF={
 hero:{t1:'Agua de confianza.',t2:'Experiencia y compromiso.',sub:'Pipas de 10,000 litros para casas, albercas, cotos, comercios y obras. Cotiza aquí en menos de un minuto y pide por WhatsApp.',stats:[['+10 años','de experiencia y confianza'],['+2,500','servicios realizados'],['CFDI','facturación para empresas y negocios']]},
 whatsapp:'523333951796',contacto:'Alejandro',
 pricing:{tankL:10000,volFrom:5,volPct:5,priorityFee:200},
 vessels:{hogar:5000,comercio:20000,alberca:40000,industrial:100000},
 cost:{water:450,fixedTrip:300,diesel:27,kmpl:4.6,wear:3.5,labor:120,fixMin:60,over:10,margin:35,round:50},
 zones:[{name:'Aeropuerto y El Salto',km:7,speed:30,price:1800,eta:60,keys:'aeropuerto,el salto,juanacatlan',base:true},{name:'Guadalajara',km:22,speed:24,price:2500,eta:95,keys:'guadalajara,centro,providencia,chapultepec'},{name:'Zapopan',km:29,speed:20,price:3000,eta:110,keys:'zapopan,andares,patria,valle imperial'},{name:'Tlajomulco',km:15,speed:28,price:2150,eta:85,keys:'tlajomulco,lopez mateos,chulavista,santa fe'},{name:'Tlaquepaque',km:20,speed:28,price:2400,eta:90,keys:'tlaquepaque,tlaque'},{name:'Tonalá',km:25,speed:26,price:2650,eta:100,keys:'tonala'},{name:'Chapala',km:27,speed:40,price:2600,eta:120,keys:'chapala,ajijic'}],
 scenes:[
  {label:'Inicio',t:'(usa los textos de Portada)',d:'',k:'amanecer',img:'img/escena-1.webp',imgV:'img/escena-1-v.webp',fo:'78% 38%',foV:'60% 55%',pos:'68% 50%',shot:'Pipa al amanecer en el valle, el chofer camina hacia ella'},
  {label:'Llenado',t:'Llenado en fuente certificada.',d:'Cada pipa se llena con 10,000 litros de agua potable, en tanque sanitizado y sellado.',k:'llenado',img:'img/escena-2.webp',imgV:'img/escena-2-v.webp',fo:'62% 22%',foV:'55% 28%',pos:'60% 50%',shot:'Carga en el pozo con manguera verde por la escotilla'},
  {label:'Salida',t:'Tu pipa va en camino.',d:'Nuestro chofer arranca y tú recibes un aviso por WhatsApp. Sin descargar nada.',k:'cabina',img:'img/escena-3.webp',imgV:'img/escena-3-v.webp',fo:'58% 42%',foV:'60% 40%',pos:'38% 50%',shot:'Vista desde la cabina: manos al volante, camino al frente'},
  {label:'Ruta',t:'Toda la ZMG, a tiempo.',d:'Salimos desde la zona del aeropuerto hacia Guadalajara, Zapopan, Tlaquepaque, Tonalá, Tlajomulco y Chapala.',k:'carretera',img:'img/escena-4.webp',imgV:'img/escena-4-v.webp',fo:'58% 74%',foV:'50% 66%',pos:'58% 60%',shot:'La pipa por una avenida con jacarandas en Guadalajara'},
  {label:'Llegada',t:'Llegamos y conectamos.',d:'Te avisamos cuando la pipa está en tu puerta. Tú solo abres la cisterna.',k:'llegada',img:'img/escena-5.webp',imgV:'img/escena-5-v.webp',fo:'74% 55%',foV:'45% 62%',pos:'66% 50%',shot:'Pipa frente a una casa; el chofer desenrolla la manguera'},
  {label:'Descarga',t:'Hasta tu cisterna o tu alberca.',d:'Descargamos limpio y completo. Para albercas, cotos u obras mandamos las pipas que hagan falta.',k:'descarga',img:'img/escena-6.webp',imgV:'img/escena-6-v.webp',fo:'62% 60%',foV:'40% 62%',pos:'60% 50%',shot:'La manguera llena una alberca; papá e hija la miran'},
  {label:'Listo',t:'Servicio completado.',d:'Agua lista para tu familia, factura si la necesitas y la tranquilidad de tener agua.',k:'final',img:'img/escena-7.webp',imgV:'img/escena-7-v.webp',fo:'36% 45%',foV:'40% 42%',pos:'50% 50%',shot:'Atardecer: alberca llena y la pipa alejándose'}],
 segments:[
  {id:'hogares',kicker:'Residencial · cisternas y tinacos',title:'Hogares',desc:'Cuando se acaba el agua no puedes esperar. Pide tu pipa y recibe el servicio directo en tu cisterna.',bullets:['Despacho prioritario para urgencias','Desde 1 pipa hasta las que necesites','Transferencia, efectivo o tarjeta'],badge:'Servicio inmediato',k:'llegada',img:'img/servicio-hogares.webp',pos:'45% 45%',uso:'Mi casa (cisterna)',conv:false,cta:'Pedir pipa para mi casa'},
  {id:'albercas',kicker:'Llenado y rellenado de albercas',title:'Albercas',desc:'Llena tu alberca de una vez con agua limpia: mandamos las pipas que haga falta, una tras otra, para que la disfrutes hoy mismo.',bullets:['20,000, 50,000 L o los que necesites','Pipas coordinadas sin esperas','Ideal para casas, clubes y eventos'],badge:'Llenado completo',k:'descarga',img:'img/servicio-albercas.webp',pos:'50% 35%',uso:'Alberca',conv:false,cta:'Cotizar mi alberca'},
  {id:'residenciales',kicker:'Cotos · fraccionamientos · condominios',title:'Residenciales y cotos',desc:'Suministro recurrente coordinado con la administración, con tarifa preferente y una sola factura al mes.',bullets:['Suministro semanal o quincenal','Tarifa preferente por convenio','Factura mensual consolidada'],badge:'Acuerdo comercial',k:'coto',img:'img/servicio-residenciales.webp',pos:'42% 50%',uso:'Residencial o coto',conv:true,cta:'Solicitar acuerdo residencial'},
  {id:'comercios',kicker:'Restaurantes · hoteles · plazas',title:'Comercios y empresas',desc:'Agua constante para tu negocio, con prioridad de despacho y recordatorios de recarga.',bullets:['Prioridad de despacho','Facturación CFDI','Recordatorios de recarga por WhatsApp'],badge:'Acuerdo comercial',k:'tienda',img:'img/servicio-comercios.webp',pos:'45% 45%',uso:'Comercio o negocio',conv:true,cta:'Solicitar acuerdo comercial'},
  {id:'obras',kicker:'Construcción · obra civil · industria',title:'Obras y construcción',desc:'Agua para colados, curado de concreto, control de polvo y campamentos de obra, con entregas programadas para no detener tu proyecto.',bullets:['Entregas programadas por etapa de obra','Grandes volúmenes sin límite','Facturación CFDI y acuerdo comercial'],badge:'Acuerdo comercial',k:'amanecer',img:'img/servicio-obras.webp',pos:'55% 45%',uso:'Obra',conv:true,cta:'Cotizar agua para mi obra'}],
 convenios:{title:'Tarifa preferente para quien pide seguido.',desc:'Los clientes con acuerdo comercial tienen tarifa preferente, prioridad de despacho y atención dedicada.',
  steps:['Cotizamos tu consumo mensual','Firmamos el acuerdo','Tu tarifa y prioridad quedan activas'],
  tiers:[{id:'res',name:'Acuerdo Residencial',target:'Cotos, fraccionamientos y condominios',discount:12,min:'4 pipas al mes',perks:['Tarifa fija por zona','Factura mensual','Recordatorio de recarga']},
         {id:'com',name:'Acuerdo Comercial',target:'Restaurantes, hoteles, plazas, obras e industria',discount:15,min:'8 pipas al mes',perks:['Prioridad de despacho','Factura CFDI por servicio','Atención dedicada']}]},
 faq:[['¿Cuánto tarda en llegar mi pipa?','Depende de tu zona y de la disponibilidad del día. Al cotizar ves el tiempo de traslado a tu zona y por WhatsApp te confirmamos la hora.'],['¿El precio que veo es el final?','Es un estimado por zona y número de pipas. Antes de salir te confirmamos el total por WhatsApp.'],['¿Cómo sé que mi pipa ya va?','Te avisamos por WhatsApp cuando sale hacia tu domicilio y cuando está llegando.'],['¿Pueden facturar?','Sí. Emitimos factura CFDI para empresas, negocios y particulares que la soliciten.'],['¿Cómo puedo pagar?','Transferencia, efectivo al entregar o tarjeta.'],['¿Hay un mínimo o máximo de pipas?','No hay límite: desde 1 pipa de 10,000 L hasta las que necesites para albercas, cotos u obras.']],
 fleet:[{n:'Unidad 01',driver:'Carlos',loc:'Zapopan · Av. Patria',load:100,free:0,on:true},{n:'Unidad 02',driver:'Miguel',loc:'Tlaquepaque · Niños Héroes',load:60,free:25,on:true},{n:'Unidad 03',driver:'Luis',loc:'Base aeropuerto · Carga',load:35,free:0,on:true},{n:'Unidad 04',driver:'Jorge',loc:'Base aeropuerto',load:100,free:70,on:true}],
 orders:[{id:'AQ-101',cliente:'Familia Hernández',tipo:'Servicio único',zona:'Zapopan',litros:20000,total:6200,status:3},{id:'AQ-102',cliente:'Alberca Club Los Pinos',tipo:'Servicio único',zona:'Tlaquepaque',litros:50000,total:11400,status:1},{id:'AQ-103',cliente:'Coto Valle Imperial',tipo:'Acuerdo Residencial',zona:'Zapopan',litros:80000,total:20064,status:0}],
 nextId:104,leads:[],notifs:[],mine:[]
};
const KEY='aq_cfg_v13';
function load(){try{const s=localStorage.getItem(KEY);if(s)return Object.assign(structuredClone(DEF),JSON.parse(s))}catch(e){}return structuredClone(DEF)}
let CFG=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(CFG))}catch(e){toast('No se pudo guardar: el navegador no tiene espacio (usa imágenes más ligeras).')}}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.remove('hid');clearTimeout(tt);tt=setTimeout(()=>t.classList.add('hid'),2800)}
const waURL=(msg)=>'https://wa.me/'+String(CFG.whatsapp).replace(/\D/g,'')+(msg?'?text='+encodeURIComponent(msg):'');

