// SONIDO DEL JUEGO · 1) el motor. Todo se fabrica en el momento con el navegador (Web Audio): no hay archivos de audio que descargar.
//   Snd.pon('efectos','alto')   volumen de 'musica', 'efectos' o 'menus' (no, bajo, medio, alto) · Snd.calla(true) silencia todo
//   Snd.toca(x,v,f)             crea un sonido: x = sitio en el campo (0-800, para que se oiga a un lado), v = volumen 0-1, f(s) lo construye con:
//     s.tono({f,f2,d,v,tipo,…})   una nota: de f a f2 hercios en d segundos · tipo: sine, triangle, square, sawtooth, p25, p12 (consola antigua)
//     s.ruido({f,f2,q,d,v,filtro}) ruido filtrado: viento, golpes, chispas · en los dos, t = segundos de espera y a = lo que tarda en subir
// Los navegadores no dejan sonar nada hasta que el jugador toca la pantalla o pulsa una tecla: hasta entonces todo lo de aquí no hace nada.
const Snd=(()=>{
const CFG={voces:90,vol:{no:0,bajo:.35,medio:.7,alto:1},bus:{musica:.27,efectos:1,menus:.6}};
const V={musica:'medio',efectos:'medio',menus:'medio'};let c=null,maestro,buses={},eco,mudo=false,vivas=0,ruidoB,ondas={};
const AC=window.AudioContext||window.webkitAudioContext;
const nivel=k=>CFG.vol[V[k]]*CFG.bus[k];
function crea(){if(c||!AC)return;try{c=new AC({latencyHint:'interactive'})}catch(e){return}
 const lim=c.createDynamicsCompressor();lim.threshold.value=-12;lim.ratio.value=8;lim.attack.value=.003;lim.release.value=.16;lim.connect(c.destination);
 maestro=c.createGain();maestro.gain.value=mudo?0:1;maestro.connect(lim);
 for(const k in CFG.bus){buses[k]=c.createGain();buses[k].gain.value=nivel(k);buses[k].connect(maestro)}
 const n=c.sampleRate*2|0;ruidoB=c.createBuffer(1,n,c.sampleRate);const d=ruidoB.getChannelData(0);let q=0;for(let i=0;i<n;i++){if(i%2===0)q=Math.random()*2-1;d[i]=q}   // ruido a saltos, como el de las consolas antiguas
 // Eco de sala corto para los golpes grandes
 const L=c.sampleRate*1.1|0,ir=c.createBuffer(2,L,c.sampleRate);for(let k=0;k<2;k++){const e=ir.getChannelData(k);for(let i=0;i<L;i++)e[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)*.5}
 const cv=c.createConvolver();cv.buffer=ir;eco=c.createGain();eco.gain.value=.5;eco.connect(cv);cv.connect(buses.efectos)}
// Onda de pulso (el timbre de las consolas de 8 bits); g = parte del ciclo que está arriba
function pulso(cx_,g){const N=24,re=new Float32Array(N),im=new Float32Array(N);for(let i=1;i<N;i++)re[i]=2/(i*PI)*Math.sin(i*PI*g);return cx_.createPeriodicWave(re,im)}
const onda=(o,t)=>{if(t==='p25'||t==='p12')o.setPeriodicWave(ondas[t]=ondas[t]||pulso(c,t==='p25'?.25:.125));else o.type=t||'sine'};
const activo=k=>!!c&&c.state==='running'&&!mudo&&nivel(k||'efectos')>0;
function sube(g,t,a,v,d){g.setValueAtTime(.0001,t);g.linearRampToValueAtTime(Math.max(.0002,v),t+a);g.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,d))}
function toca(x,v,f,o={}){const b=o.bus||'efectos';if(!activo(b)||v<=0||vivas>CFG.voces&&!o.ya)return;const sal=c.createGain();sal.gain.value=v;let fin=sal;
 if(x!=null&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-.7,Math.min(.7,(x-400)/420));sal.connect(p);fin=p}
 fin.connect(buses[b]);if(o.eco&&b==='efectos')fin.connect(eco);const t0=c.currentTime+.004;let max=0,pend=0;
 const nace=(n,t,d)=>{vivas++;pend++;max=Math.max(max,t+d);n.start(t);n.stop(t+d+.03);n.onended=()=>{vivas--;if(!--pend){sal.disconnect();if(fin!==sal)fin.disconnect()}}};
 f({
  tono(q){const t=t0+(q.t||0),d=q.d||.2,n=c.createOscillator(),g=c.createGain();onda(n,q.tipo);n.frequency.setValueAtTime(Math.max(20,q.f),t);if(q.f2)n.frequency.exponentialRampToValueAtTime(Math.max(20,q.f2),t+(q.df||d));if(q.det)n.detune.value=q.det;
   if(q.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=q.vib;lg.gain.value=q.pr||q.f*.04;l.connect(lg);lg.connect(n.frequency);nace(l,t,d)}
   if(q.fm){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=q.f*q.fm;lg.gain.setValueAtTime(q.f*(q.im||2),t);lg.gain.exponentialRampToValueAtTime(1,t+d);l.connect(lg);lg.connect(n.frequency);nace(l,t,d)}
   sube(g.gain,t,q.a||.004,q.v==null?.3:q.v,d);let s=n;if(q.lp){const l=c.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(q.lp,t);if(q.lp2)l.frequency.exponentialRampToValueAtTime(q.lp2,t+d);n.connect(l);s=l}s.connect(g);g.connect(sal);nace(n,t,d)},
  ruido(q){const t=t0+(q.t||0),d=q.d||.2,n=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain();n.buffer=ruidoB;n.loop=true;n.loopStart=0;n.playbackRate.value=q.vel||1;l.type=q.filtro||'bandpass';l.Q.value=q.q||.8;
   l.frequency.setValueAtTime(q.f||1000,t);if(q.f2)l.frequency.exponentialRampToValueAtTime(q.f2,t+(q.df||d));sube(g.gain,t,q.a||.003,q.v==null?.3:q.v,d);n.connect(l);l.connect(g);
   if(q.trem){const o_=c.createOscillator(),og=c.createGain(),g2=c.createGain();o_.type='square';o_.frequency.value=q.trem;og.gain.value=.5;g2.gain.value=.5;o_.connect(og);og.connect(g2.gain);g.connect(g2);g2.connect(sal);nace(o_,t,d)}else g.connect(sal);
   nace(n,t,d)}})}
// Sonido que se mantiene hasta que se corta (rayos): devuelve {corta()}
function sosten(x,v,o){if(!activo('efectos'))return null;const t=c.currentTime,g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():c.createGain(),L=[];if(p.pan)p.pan.value=Math.max(-.6,Math.min(.6,(x-400)/420));g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.05);g.connect(p);p.connect(buses.efectos);
 for(const q of o.tonos||[]){const n=c.createOscillator(),k=c.createGain();onda(n,q.tipo);n.frequency.value=q.f;k.gain.value=q.v;if(q.vib){const l=c.createOscillator(),lg=c.createGain();l.type=q.vt||'sine';l.frequency.value=q.vib;lg.gain.value=q.pr;l.connect(lg);lg.connect(n.frequency);l.start(t);L.push(l)}n.connect(k);k.connect(g);n.start(t);L.push(n)}
 for(const q of o.ruidos||[]){const n=c.createBufferSource(),l=c.createBiquadFilter(),k=c.createGain();n.buffer=ruidoB;n.loop=true;l.type=q.filtro||'bandpass';l.frequency.value=q.f;l.Q.value=q.q||.8;k.gain.value=q.v;n.connect(l);l.connect(k);k.connect(g);n.start(t,Math.random());L.push(n)}
 let ya=false;const corta=(d=.12)=>{if(ya)return;ya=true;const t=c.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(Math.max(.0001,g.gain.value),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);for(const n of L)n.stop(t+d+.03);L[0]&&(L[0].onended=()=>p.disconnect())};
 for(const n of L)n.stop(t+6);   // por si nadie lo corta
 return{corta}}
function despierta(){crea();if(c&&c.state!=='running'&&!document.hidden)c.resume().catch(()=>{})}
for(const e of ['pointerdown','pointerup','touchend','keydown','click'])addEventListener(e,()=>{if(!c||c.state!=='running')despierta()},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!c)return;if(document.hidden)c.suspend().catch(()=>{});else c.resume().catch(()=>{})});   // en segundo plano, silencio
const aplica=()=>{if(!c)return;const t=c.currentTime;maestro.gain.setTargetAtTime(mudo?0:1,t,.03);for(const k in buses)buses[k].gain.setTargetAtTime(nivel(k),t,.05)};
// Para revisar los sonidos sin altavoces (pruebas): cambia el contexto por otro
function _con(x){c=null;ondas={};const A=AC;try{c=x;buses={};const n=c.sampleRate*2|0;ruidoB=c.createBuffer(1,n,c.sampleRate);const d=ruidoB.getChannelData(0);let q=0;for(let i=0;i<n;i++){if(i%2===0)q=Math.random()*2-1;d[i]=q}maestro=c.createGain();maestro.connect(c.destination);for(const k in CFG.bus){buses[k]=c.createGain();buses[k].gain.value=nivel(k);buses[k].connect(maestro)}eco=c.createGain();vivas=0;Object.defineProperty(c,'state',{value:'running',configurable:true})}catch(e){return String(e)}}
return{CFG,toca,sosten,activo,pulso,despierta,_con,pon(k,v){V[k]=v;aplica()},calla(v){mudo=!!v;aplica()},vol:k=>V[k],get mudo(){return mudo},get ctx(){return c},bus:k=>buses[k],get vivas(){return vivas}}
})();
