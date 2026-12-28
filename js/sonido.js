/* ====== SONIDO (Web Audio, sin archivos) ====== */
const SND={on:true,ctx:null,bus:null,noise:null,pour:null,low:null,eng:null,engG:null,last:0,bubAcc:0,gulp:0,vals:{}};
let WATER=0,WOWN=0,ENGINE=0,CURI=0;
try{SND.on=localStorage.getItem('aq_snd')!=='0'}catch(e){}
function makeIR(c,dur,decay){const len=Math.floor(c.sampleRate*dur),b=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,decay)}return b}
function aInit(){try{if(!SND.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C();SND.ctx=c;
  const comp=c.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=3;comp.connect(c.destination);
  const master=c.createGain();master.gain.value=.7;master.connect(comp);
  const bus=c.createGain();bus.connect(master);const rv=c.createConvolver();rv.buffer=makeIR(c,2.4,3.2);const wet=c.createGain();wet.gain.value=.28;bus.connect(rv);rv.connect(wet);wet.connect(master);SND.bus=bus;
  const b=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=w*.6+l*3}SND.noise=b;
  const loop=(f)=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=Math.random();s.start(0,Math.random()*2);return s};
  // chorro de agua: ruido filtrado con movimiento
  let s=loop(),bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=850;bp.Q.value=.6;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;SND.pour=c.createGain();SND.pour.gain.value=0;s.connect(bp);bp.connect(lp);lp.connect(SND.pour);SND.pour.connect(bus);
  const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.7;lg.gain.value=280;lfo.connect(lg);lg.connect(bp.frequency);lfo.start();
  // cuerpo grave (mucha agua)
  s=loop();const lp2=c.createBiquadFilter();lp2.type='lowpass';lp2.frequency.value=320;lp2.Q.value=.8;SND.low=c.createGain();SND.low.gain.value=0;s.connect(lp2);lp2.connect(SND.low);SND.low.connect(bus);
  // motor diésel
  const o1=c.createOscillator(),o2=c.createOscillator();o1.type='sawtooth';o2.type='square';o1.frequency.value=34;o2.frequency.value=17.2;const og2=c.createGain();og2.gain.value=.5;
  const am=c.createGain();am.gain.value=.6;const amo=c.createOscillator(),amg=c.createGain();amo.frequency.value=8.5;amg.gain.value=.4;amo.connect(amg);amg.connect(am.gain);
  const elp=c.createBiquadFilter();elp.type='lowpass';elp.frequency.value=230;elp.Q.value=2.5;SND.engG=c.createGain();SND.engG.gain.value=0;
  o1.connect(am);o2.connect(og2);og2.connect(am);am.connect(elp);const en=loop(),enf=c.createBiquadFilter();enf.type='lowpass';enf.frequency.value=160;const eng2=c.createGain();eng2.gain.value=.25;en.connect(enf);enf.connect(eng2);eng2.connect(elp);
  elp.connect(SND.engG);SND.engG.connect(bus);o1.start();o2.start();amo.start();SND.eng=[o1,o2,amo];
  c.onstatechange=sndUI}
 if(SND.ctx.state==='suspended')SND.ctx.resume().then(sndUI).catch(()=>{});}catch(e){}sndUI()}
const live=()=>SND.on&&SND.ctx&&SND.ctx.state==='running';
function env(g,t,a,v,dur){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
function bell(f,t,dur,vol,ratio,index){const c=SND.ctx,car=c.createOscillator(),mod=c.createOscillator(),mg=c.createGain(),g=c.createGain();car.frequency.value=f;mod.frequency.value=f*ratio;
 mg.gain.setValueAtTime(f*index,t);mg.gain.exponentialRampToValueAtTime(f*.02,t+dur*.6);mod.connect(mg);mg.connect(car.frequency);env(g,t,.004,vol,dur);car.connect(g);g.connect(SND.bus);car.start(t);mod.start(t);car.stop(t+dur+.1);mod.stop(t+dur+.1)}
function bubble(t,f,vol,dur){const c=SND.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(1.5+Math.random()*.5),t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(SND.bus);o.start(t);o.stop(t+dur+.02)}
function setT(node,key,v,tc){if(!node)return;if(Math.abs((SND.vals[key]??-1)-v)<.003)return;SND.vals[key]=v;node.setTargetAtTime(v,SND.ctx.currentTime,tc||.18)}
const sfx={
 ting(){if(!live())return;const t=SND.ctx.currentTime;bell(1568,t,2.6,.16,3.5,4.2);bell(2349,t+.07,1.9,.06,2.01,2.2)},
 ding(){if(!live())return;const t=SND.ctx.currentTime;bell(1046.5,t,.7,.12,4,1.4);bell(1568,t+.13,1,.11,4,1.4)},
 swell(){if(!live())return;const c=SND.ctx,t=c.currentTime,s=c.createBufferSource();s.buffer=SND.noise;const f=c.createBiquadFilter();f.type='lowpass';f.Q.value=1.2;f.frequency.setValueAtTime(260,t);f.frequency.exponentialRampToValueAtTime(1500,t+.45);f.frequency.exponentialRampToValueAtTime(320,t+1.3);
  const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.35);g.gain.exponentialRampToValueAtTime(.0001,t+1.45);s.connect(f);f.connect(g);g.connect(SND.bus);s.start(t,Math.random()*2);s.stop(t+1.5);
  for(let i=0;i<5;i++)bubble(t+.25+Math.random()*.6,260+Math.random()*420,.035,.07+Math.random()*.06)},
 success(){if(!live())return;const t=SND.ctx.currentTime;[784,987.8,1174.7,1568].forEach((f,i)=>bell(f,t+i*.1,1.8,.07,3.5,2.6));poolSplash(t+.5,4.5)}};
function poolSplash(t0,dur){const c=SND.ctx;for(let k=0;k<9;k++){const t=t0+Math.random()*dur,s=c.createBufferSource();s.buffer=SND.noise;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=900+Math.random()*1800;f.Q.value=.9;const g=c.createGain(),d=.12+Math.random()*.25;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05+Math.random()*.06,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(SND.bus);s.start(t,Math.random()*2);s.stop(t+d+.05);for(let j=0;j<3;j++)bubble(t+Math.random()*.15,300+Math.random()*500,.025,.06+Math.random()*.05)}}
function audioTick(ts){if(!SND.ctx)return;const dt=Math.min(.1,(ts-(SND.last||ts))/1000);SND.last=ts;
 const seq=$('#secuencia'),vis=live()&&!$('#client-view').classList.contains('hid')&&scrollY<seq.offsetTop+seq.offsetHeight-innerHeight*.6;
 const w=vis&&WATER?1:0;setT(SND.pour&&SND.pour.gain,'pour',w*.2);setT(SND.low&&SND.low.gain,'low',w*.32);
 const e=vis?ENGINE:0;setT(SND.engG&&SND.engG.gain,'eng',e*.2,.25);if(SND.eng){setT(SND.eng[0].frequency,'f1',32+e*26,.3);setT(SND.eng[1].frequency,'f2',16.1+e*13,.3);setT(SND.eng[2].frequency,'f3',8+e*7,.3)}
 if(w&&dt>0){const t=SND.ctx.currentTime,pitch=1+WOWN*.9;SND.bubAcc+=dt*22;while(SND.bubAcc>=1){SND.bubAcc--;bubble(t+Math.random()*.06,(170+Math.random()*380)*pitch,.022+Math.random()*.03,.05+Math.random()*.09)}
  SND.gulp-=dt;if(SND.gulp<=0){SND.gulp=.32+Math.random()*.28;const f=(95+Math.random()*70)*(1+WOWN*.6);bubble(t,f,.13,.16);bubble(t+.07,f*1.25,.09,.13);if(Math.random()<.5)bubble(t+.15,f*1.1,.07,.12)}}}
function sndUI(){const b=$('#snd');if(!b)return;const on=live();b.innerHTML=on?ICO.son:ICO.mudo;b.classList.toggle('pulse-ring',SND.on&&!on);b.setAttribute('aria-label',on?'Silenciar sonido':'Activar sonido');b.title=on?'Silenciar':'Activar sonido'}
function toggleSnd(){if(live()){SND.on=false}else{SND.on=true;aInit();setTimeout(()=>sfx.ding(),150)}try{localStorage.setItem('aq_snd',SND.on?'1':'0')}catch(e){}sndUI()}
['pointerdown','touchend','keydown'].forEach(ev=>addEventListener(ev,e=>{if(SND.on&&!live()&&!(e.target&&e.target.closest&&e.target.closest('#snd')))aInit()},{passive:true}));

