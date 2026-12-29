// SONIDO DEL JUEGO · 4) la música. Melodías propias escritas aquí con notas y tocadas con timbres de consola antigua. Cada tema se prepara una vez (en
// segundo plano, un momento) y se queda en bucle.  Musica.pon('combate') cambia de tema con un fundido · Musica.pon(null) la quita.
//   Cada compás son 8 casillas: nota (C4, F#5, Bb4…), - = sigue sonando, . = silencio.   ac = acorde de cada compás.
const CANCIONES={
 combate:{ppm:150,bat:'dura',ac:'Am Am F G Am Am F E F G Am Am F G C E',mel:`A4 . C5 . E5 - D5 C5|B4 . C5 . A4 - - .|F5 . E5 . C5 - A4 C5|D5 . E5 . B4 - G4 B4|A4 . C5 . E5 - G5 E5|A5 - G5 E5 D5 C5 D5 E5|F5 - E5 D5 C5 - A4 .|B4 - D5 - G#4 - B4 .
  |C5 - F5 - A5 - G5 F5|G5 - D5 - B4 - D5 G5|E5 - - C5 A4 - C5 E5|A5 - - - . . E5 G5|F5 - A5 - C6 - A5 F5|G5 - B5 - D6 - B5 G5|E5 - G5 - C6 - B5 A5|G#5 - E5 - B4 - G#4 B4`},
 jefe:{ppm:166,bat:'dura',ac:'Dm Dm Bb A Dm C Bb A Gm Dm A Dm Gm Bb A A',mel:`D5 D5 . D5 F5 - E5 D5|C#5 - D5 - A4 - - .|Bb4 D5 F5 - E5 D5 E5 F5|E5 - C#5 - A4 - C#5 E5|D5 D5 . D5 A5 - G5 F5|E5 - G5 - C5 - E5 G5|F5 - D5 - Bb4 D5 F5 Bb5|A5 - - - G5 F5 E5 C#5
  |G5 - Bb5 - D6 - C6 Bb5|A5 - F5 - D5 - F5 A5|G5 - E5 - C#5 - E5 G5|F5 - - E5 D5 - - .|Bb5 - G5 - D5 - G5 Bb5|D6 - Bb5 - F5 - Bb5 D6|C#6 - - - A5 - - -|E5 F5 E5 C#5 A4 - C#5 E5`},
 menu:{ppm:102,bat:'suave',ac:'C Am F G C Em F G F G Em Am Dm G C C',mel:`E5 - G5 - C5 - D5 E5|C5 - - A4 C5 - - .|A4 - C5 - F5 - E5 D5|D5 - - - G4 - - .|E5 - G5 - C6 - B5 G5|B5 - - G5 E5 - - .|A5 - G5 F5 E5 - F5 A5|G5 - - - D5 - - .
  |A5 - - G5 F5 - C5 -|B5 - - A5 G5 - D5 -|G5 - E5 - B4 - E5 G5|A5 - - - E5 - - .|F5 - E5 D5 A4 - D5 F5|G5 - F5 D5 B4 - D5 G5|E5 - - D5 C5 - - -|. . G4 - C5 - . .`},
 calma:{ppm:114,bat:'suave',ac:'F C Dm Bb F C Bb C Bb C Am Dm Gm C F F',mel:`A4 C5 F5 - E5 - C5 -|G5 - E5 - C5 - - .|D5 F5 A5 - G5 - F5 -|D5 - - C5 Bb4 - - .|A4 C5 F5 - A5 - G5 F5|E5 - G5 - C6 - - .|Bb5 - A5 G5 F5 - D5 -|E5 - - - C5 - - .
  |D5 - F5 - Bb5 - A5 F5|G5 - E5 - C5 - E5 G5|A5 - - G5 E5 - C5 -|F5 - - - D5 - - .|Bb4 - D5 - G5 - F5 D5|E5 - G5 - Bb5 - G5 E5|F5 - - - - - C5 -|F5 - - . . . . .`},
 cueva:{ppm:86,bat:'poca',ac:'Em Em C D Em G Am B Em C G D Am Em B B',mel:`E4 - B4 - - - G4 -|F#4 - - - - - . .|E4 - C5 - - - B4 -|A4 - - - F#4 - . .|G4 - B4 - E5 - - -|D5 - B4 - G4 - . .|A4 - C5 - E5 - C5 -|B4 - - - D#4 - . .
  |E5 - - - D5 - B4 -|C5 - - - G4 - . .|B4 - - - D5 - G4 -|A4 - - - - - . .|C5 - B4 - A4 - E4 -|G4 - - - - - . .|F#4 - A4 - B4 - D#5 -|B4 - - - . . . .`}};
const MELODIAS_CORTAS={victoria:{ppm:150,mel:'C5 C5 C5 - G5 - E5 -|A5 - G5 A5 C6 - - -',ac:'C F'},derrota:{ppm:92,mel:'E5 - D5 - C5 - B4 -|A4 - - - - - - -',ac:'Am Am'}};
const Musica=(()=>{
const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11},hz=n=>{const m=/^([A-G])(#|b)?(\d)$/.exec(n);return 440*Math.pow(2,(SEMI[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]-4)*12-9)/12)};
const acorde=a=>{const m=/^([A-G](?:#|b)?)(m)?$/.exec(a),r=hz(m[1]+'3');return[r,r*Math.pow(2,(m[2]?3:4)/12),r*Math.pow(2,7/12),r*2]};
const RATE=24000,B=new Map();let quiere=null,suena=null,jing=null,baja=0;
// Escribe un tema en un contexto sin altavoces y devuelve el audio
// Se hace de cuatro en cuatro compases, que es mucho más rápido; la cola de cada trozo se suma al siguiente, y la del último al principio (así el bucle no tiene corte)
async function prepara(t,vueltas,cola){const paso=60/t.ppm/2,C=t.mel.split('|').map(s=>s.trim().split(/\s+/)),A=t.ac.split(' '),T4=4,tot=C.length*vueltas,n=Math.round(tot*8*paso*RATE),fin=t.bat?n:n+Math.ceil(cola*RATE),b=new Float32Array(fin);
 for(let i=0;i<tot;i+=T4){const r=await trozo(t,C,A,paso,i,Math.min(tot,i+T4),cola),a=r.getChannelData(0),d=Math.round(i*8*paso*RATE);for(let j=0;j<a.length;j++){const k=d+j;if(k<fin)b[k]+=a[j];else if(t.bat)b[k-fin]+=a[j]}}
 const o=Snd.ctx.createBuffer(1,fin,RATE);o.getChannelData(0).set(b);return o}
async function trozo(t,C,A,paso,desde,hasta,cola){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,x=new O(1,Math.ceil(((hasta-desde)*8*paso+cola)*RATE),RATE);
 const W={p25:Snd.pulso(x,.25),p12:Snd.pulso(x,.125),p50:Snd.pulso(x,.5)},nr=x.createBuffer(1,RATE,RATE),nd=nr.getChannelData(0);for(let i=0;i<RATE;i++)nd[i]=Math.random()*2-1;
 const nota=(f,t0,d,v,o)=>{const n=x.createOscillator(),g=x.createGain();if(W[o])n.setPeriodicWave(W[o]);else n.type=o;n.frequency.value=f;if(d>.35&&o!=='triangle'){const l=x.createOscillator(),lg=x.createGain();l.frequency.value=5.5;lg.gain.setValueAtTime(0,t0);lg.gain.linearRampToValueAtTime(f*.009,t0+.3);l.connect(lg);lg.connect(n.frequency);l.start(t0);l.stop(t0+d+.1)}
  g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+.008);g.gain.setTargetAtTime(v*.55,t0+.02,.12);g.gain.setTargetAtTime(.0001,t0+d*.92,.03);n.connect(g);g.connect(x.destination);n.start(t0);n.stop(t0+d+.18)};
 const golpe=(t0,f,d,v,filtro)=>{const n=x.createBufferSource(),l=x.createBiquadFilter(),g=x.createGain();n.buffer=nr;l.type=filtro;l.frequency.value=f;g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+d);n.connect(l);l.connect(g);g.connect(x.destination);n.start(t0,Math.random()*.5);n.stop(t0+d+.02)};
 const bombo=(t0,v)=>{const n=x.createOscillator(),g=x.createGain();n.frequency.setValueAtTime(150,t0);n.frequency.exponentialRampToValueAtTime(45,t0+.1);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.16);n.connect(g);g.connect(x.destination);n.start(t0);n.stop(t0+.18)};
 const dura=t.bat==='dura',poca=t.bat==='poca';
 for(let q0=desde;q0<hasta;q0++){const z=q0/C.length|0,c=q0%C.length,t0=(q0-desde)*8*paso,ch=acorde(A[c%A.length]),L=C[c];
  for(let i=0;i<8;i++){const q=L[i];if(q&&q!=='-'&&q!=='.'){let k=i+1,cc=c,n=1;while(n<8&&k<8&&C[cc][k]==='-'){n++;k++}const f=hz(q);nota(f,t0+i*paso,n*paso,poca?.16:.17,z%2?'p50':'p25');if(z%2&&!poca)nota(f/2,t0+i*paso,n*paso,.05,'p12');if(poca)nota(f,t0+(i+1.5)*paso,n*paso*.8,.045,'triangle')}}
  if(dura)for(let i=0;i<16;i++)nota(ch[[0,1,2,3,2,1][i%6]]*2,t0+i*paso/2,paso*.42,.035,'p12');else for(let i=0;i<8;i+=poca?2:1)nota(ch[[0,2,1,3][(i>>(poca?1:0))%4]]*(poca?1:2),t0+i*paso,paso*(poca?1.6:.8),.045,poca?'triangle':'p12');
  if(dura)for(let i=0;i<8;i++)nota(ch[0]/2*(i%2?2:1),t0+i*paso,paso*.8,.3,'triangle');else if(poca)nota(ch[0]/2,t0,paso*7,.24,'triangle');else for(const[i,k,n]of[[0,1,3],[3,1,1],[4,1.4983,2],[6,1,2]])nota(ch[0]/2*k,t0+i*paso,paso*n*.85,.27,'triangle');
  if(t.bat){if(dura){for(const i of c%4===3?[0,3,4,7]:[0,4])bombo(t0+i*paso,.5);for(const i of[2,6])golpe(t0+i*paso,1800,.13,.22,'bandpass');for(let i=0;i<8;i++)golpe(t0+i*paso,7000,i%2?.05:.025,.07,'highpass');if(c%8===7)for(let i=12;i<16;i++)golpe(t0+i*paso/2,1500,.08,.16,'bandpass')}
   else if(poca){if(c%2===0)bombo(t0,.28);golpe(t0+4*paso,5200,.04,.035,'bandpass')}else{bombo(t0,.32);bombo(t0+5*paso,.2);golpe(t0+4*paso,2200,.09,.1,'bandpass');for(let i=0;i<8;i+=2)golpe(t0+(i+1)*paso,8000,.03,.04,'highpass')}}}
 return x.startRendering()}
const tema=k=>{if(!B.has(k)){if(B.size>4)for(const q of B.keys())if(q!==quiere&&!(suena&&suena.k===q)){B.delete(q);break}const t=CANCIONES[k]||MELODIAS_CORTAS[k];B.set(k,prepara(t,CANCIONES[k]?2:1,CANCIONES[k]?.3:.6).catch(()=>{B.delete(k);return null}))}return B.get(k)};
function para(s,d){if(!s)return;const t=Snd.ctx.currentTime;s.g.gain.cancelScheduledValues(t);s.g.gain.setValueAtTime(Math.max(.0001,s.g.gain.value),t);s.g.gain.exponentialRampToValueAtTime(.0001,t+d);s.n.stop(t+d+.05)}
async function pon(k){if(!Snd.activo('musica')){if(suena){para(suena,.2);suena=null}quiere=null;return}if(k===quiere)return;quiere=k;if(!k){para(suena,.6);suena=null;return}
 const b=await tema(k);if(!b||quiere!==k)return;if(suena&&suena.k===k)return;para(suena,.7);const c=Snd.ctx,n=c.createBufferSource(),g=c.createGain(),t=c.currentTime;n.buffer=b;n.loop=true;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(baja?.25:1,t+.5);n.connect(g);g.connect(Snd.bus('musica'));n.start();suena={k,n,g}}
// Melodía corta (ganar o perder): la música de fondo se aparta mientras suena
async function jingle(k){if(!Snd.activo('musica'))return;const b=await tema(k);if(!b)return;const c=Snd.ctx,n=c.createBufferSource(),t=c.currentTime;n.buffer=b;n.connect(Snd.bus('musica'));n.start();baja=1;if(suena)suena.g.gain.setTargetAtTime(.12,t,.08);clearTimeout(jing);jing=setTimeout(()=>{baja=0;if(suena)suena.g.gain.setTargetAtTime(1,Snd.ctx.currentTime,.5)},b.duration*1000)}
return{pon,jingle,prepara,get tema(){return suena&&suena.k}}
})();
