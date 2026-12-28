// CHOQUES DE ATAQUES. Va DESPUÉS de dobles-habilidades.js. Pasan siempre que dos ataques rivales se encuentran (1v1 y 2v2).
//  · Fuerza de un ataque en el choque = potencia × ventaja de su tipo contra el tipo del otro ataque (Agua gana a Fuego) × 1,5 si es de su tipo (STAB).
//  · Proyectil contra proyectil: si se tocan, chocan. Si las fuerzas se parecen (CHOQUE_CFG.empate), se anulan los dos;
//    si no, el más fuerte sigue, debilitado por lo que le ha costado. Cada choque lleva un poco de azar (CHOQUE_CFG.azar).
//  · Rayo contra rayo (los dos apuntándose): PULSO. Los dos se quedan quietos y el punto de choque avanza hacia el más débil.
//    Si llega a su lado, el ganador le da con su rayo; si nadie gana en CHOQUE_CFG.pulsoMax s, explotan en medio sin daño.
//  · Embestida contra embestida (los dos cargando el uno contra el otro): si son parejos rebotan los dos sin daño;
//    si no, el más débil sale despedido y el fuerte golpea, con menos fuerza.
//  · ATAQUES CUSTOM (js/ataques): chocan igual que los normales si dicen QUÉ son y CUÁNDO. Dos formas (ver _plantilla.js):
//      a) En su eup()/run(), marcando cada paso:  e.rayo=true (rayo fuera) · e.bola={x,y} (proyectil, en coordenadas de suelo
//         como m.x/m.y; pon null al impactar) · m.embiste=true (el Pokémon está cargando contra su objetivo).
//      b) Fijo, por tiempos:  CUSTOM['x'].choque={rayo:[desde,hasta],fija:t, embiste:[desde,hasta]}
//         (rayo: segundos de e.t; embiste: segundos de la escena m.sc.t). Los ya hechos sin tocar su archivo van en CHOQUE_CUSTOM.
//    Daño en el choque = poder y tipo con que se lanzó el ataque (se apuntan solos al lanzarlo).
//    Rayo en pulso: su animación se congela; si gana sigue donde estaba y golpea, si pierde desaparece.
//    Proyectil que gana: sigue con e.dm reducido (usa e.dm en su hit). Embestida que pierde: se corta su escena y sale despedido.
//  · Z, Maxiataques y G-Max no chocan.
//  · Las ondas y los choques entre clases distintas (rayo contra proyectil, embestida contra rayo…) están en choques-cruzados.js.
const CHOQUE_CFG={azar:.15,radio:26,empate:.1,pulsoVel:.9,pulsoMax:2.2,embestida:46,rebote:340};
function fuerzaChoque(dm,t,tOtro,o){const e=typeof tEff==='function'?tEff(t,[tOtro]):1;return(dm||40)*(e===0?.25:e)*(o&&o.types&&o.types.includes(t)?1.5:1)}
const azarChoque=()=>1+RS(-CHOQUE_CFG.azar,CHOQUE_CFG.azar);   // un poco de suerte en cada choque (si no, en un combate espejo empatarían siempre)
function fxChoque(x,y,c1,c2,k,txt_){k=k||1;golpeFuerte(x,y,'normal',.6+k*.5);chispas(x,y,c1,10+6*k,360);chispas(x,y,c2,10+6*k,360);luz(x,y+20,c1,80,.5);luz(x,y+20,c2,80,.5);
 shk=Math.max(shk,6+k*4);if(txt_!==false)txt.push({x,y:y-40,s:txt_||'¡Choque!',c:'#fde047',l:1.2,sm:1})}
const CHOQUE_CUSTOM={'hyper-beam':{rayo:[.55,.78],fija:.69},'hydro-pump':{rayo:[.55,1.5],fija:.65},'giga-impact':{embiste:[.7,1.02]},
 'thunderbolt':{rayo:[.22,1.05],fija:.38},'focus-punch':{embiste:[.9,1.12]}};
const choqueId=id=>CUSTOM[id]?(CUSTOM[id].choque||CHOQUE_CUSTOM[id]||null):null;
const choqueCu=e=>e.k==='u'?choqueId(e.cu):null;
const fbCu=e=>e._fb||(e._fb=CUSTOM[e.cu].fallback());
const tipoE=e=>e.k==='u'?(e.chT||(typeof e.ty==='string'&&e.ty)||fbCu(e).t||'normal'):e.t;               // en las custom e.t es el tiempo, no el tipo
const fzE=(e,otro)=>fuerzaChoque(e.k==='u'?(e.pw||fbCu(e).p):e.dm,tipoE(e),tipoE(otro),e.o);
const rayoActivo=e=>{if(e.k==='s')return true;if(e.rayo)return true;const C=choqueCu(e);return!!(C&&C.rayo&&e.t>=C.rayo[0]&&e.t<=C.rayo[1])};
const posProy=e=>e.k==='p'?e:e.bola;
// ¿Está este Pokémon embistiendo? (embestida normal o escena custom que carga)
const embisteCu=m=>{if(!m.sc||!CUSTOM[m.sc.id])return false;if(m.embiste)return true;const C=choqueId(m.sc.id);return!!(C&&C.embiste&&m.sc.t>=C.embiste[0]&&m.sc.t<=C.embiste[1])};
const embiste=m=>!m.dead&&((m.lunge>0&&!m.lhit&&m.plan)||embisteCu(m));
const planEmb=m=>embisteCu(m)?(m._chP||{p:80,t:'normal'}):(m.plan||{p:40,t:'normal'});
// Al lanzar un ataque custom se apuntan su poder y tipo reales (en la entidad y en el Pokémon)
{const a0=atk;atk=function(m){const p=m&&m.plan,n=ents.length,r=a0.apply(this,arguments);
 if(p&&p.cu&&CUSTOM[p.cu]){m._chP={p:p.p,t:p.t};for(let i=n;i<ents.length;i++){const q=ents[i];if(q&&q.o===m&&q.cu===p.cu&&q.p&&q.p.t){m._chP.t=q.p.t;break}}   // el tipo de verdad: algunos cambian al lanzarlos (Garrote Liana, Furia Taurina…)
 for(let i=n;i<ents.length;i++){const e=ents[i];if(e&&e.k==='u'&&e.o===m){if(e.pw==null)e.pw=p.p;e.chT=m._chP.t}}}return r}}
const colT=t=>(typeof TCOL!=='undefined'&&TCOL[t])||'#fff';
// ---- Proyectil contra proyectil ----
function anula(e){e.life=0;e.anulado=1;e.bola=null;e.rayo=false;if(e.alAnular)e.alAnular()}   // alAnular: lo que haya que deshacer si un choque corta el ataque
function choqueProy(a,b){const pa=fzE(a,b)*azarChoque(),pb=fzE(b,a)*azarChoque(),A=posProy(a),B=posProy(b),x=(A.x+B.x)/2,y=(A.y+B.y)/2-17*((a.k==='u')+(b.k==='u')),mx=Math.max(pa,pb);
 if(Math.abs(pa-pb)/mx<CHOQUE_CFG.empate){anula(a);anula(b);fxChoque(x,y,colT(tipoE(a)),colT(tipoE(b)),mx/60);return}
 const[g,p,pg,pp]=pa>pb?[a,b,pa,pb]:[b,a,pb,pa];anula(p);const k=Math.max(.25,1-pp/pg);g.dm*=k;if(g.pw!=null)g.pw*=k;if(g.k==='u'&&g.p&&g.p.p)g.p={...g.p,p:g.p.p*k};fxChoque(x,y,colT(tipoE(g)),colT(tipoE(p)),pp/60,'¡Choque! Gana '+(g.o&&TY[g.o.t]?TY[g.o.t].n:''))}
// Lo más cerca que han pasado en este paso (los muy rápidos se cruzarían entre un paso y otro sin llegar a tocarse)
function cercaProy(a,b,A,B){const p=a._bp||A,q=b._bp||B,x=p.x-q.x,y=p.y-q.y,vx=A.x-B.x-x,vy=A.y-B.y-y,v=vx*vx+vy*vy,u=v?Math.max(0,Math.min(1,-(x*vx+y*vy)/v)):0;return Math.hypot(x+vx*u,y+vy*u)}
// ---- Pulso de rayos ----
const pulsos=[];
function empiezaPulso(a,b){const S={a,b,u:.5,t:0,ka:azarChoque(),kb:azarChoque()};a.cho=b.cho=S;for(const e of[a,b]){const C=choqueCu(e);if(C&&C.fija!=null)e.t=Math.max(e.t,C.fija)}pulsos.push(S);txt.push({x:(a.o.x+b.o.x)/2,y:(a.o.y+b.o.y)/2-50,s:'¡Pulso de rayos!',c:'#fde047',l:1.4,sm:1})}
const puntoPulso=S=>({x:S.a.o.x+(S.b.o.x-S.a.o.x)*S.u,y:S.a.o.y+(S.b.o.y-S.a.o.y)*S.u});
function acabaPulso(S,gana){const P0=puntoPulso(S),P={x:P0.x,y:P0.y-34};S.a.cho=S.b.cho=null;pulsos.splice(pulsos.indexOf(S),1);
 if(!gana){anula(S.a);anula(S.b);fxChoque(P.x,P.y,colT(tipoE(S.a)),colT(tipoE(S.b)),2,'¡Empate!');return}
 const pierde=gana===S.a?S.b:S.a;anula(pierde);if(gana.k!=='u')gana.life=Math.max(gana.life,.45);fxChoque(P.x,P.y,colT(tipoE(gana)),colT(tipoE(pierde)),1.6,'¡Gana el pulso!')}
function pasoPulsos(dt){for(const S of[...pulsos]){const{a,b}=S;
 if(a.o.dead||b.o.dead||!ents.includes(a)||!ents.includes(b)){if(pulsos.includes(S)){a.cho=b.cho=null;pulsos.splice(pulsos.indexOf(S),1)}continue}
 S.t+=dt;a.life=b.life=Math.max(a.life,b.life,.25);a.o.freeze=Math.max(a.o.freeze||0,.12);b.o.freeze=Math.max(b.o.freeze||0,.12);
 const pa=fzE(a,b)*S.ka,pb=fzE(b,a)*S.kb;S.u+=(pa-pb)/(pa+pb)*CHOQUE_CFG.pulsoVel*dt+R(-.02,.02)*dt*10;
 const P=puntoPulso(S);if(ps.length<800){chispas(P.x,P.y-34,colT(tipoE(a)),3,320);chispas(P.x,P.y-34,colT(tipoE(b)),3,320)}shk=Math.max(shk,3+S.t*2);dim=Math.max(dim,.32);
 if(S.u>=.9)acabaPulso(S,a);else if(S.u<=.1)acabaPulso(S,b);else if(S.t>=CHOQUE_CFG.pulsoMax)acabaPulso(S,null)}}
// Mientras dura el pulso, ningún rayo hace daño
{const h0=hit;hit=function(tg,dm,t,o,e){if(e&&(e.cho||(e.anulado)))return;if(o&&o.chDeb){if(o.sc)dm*=o.chDeb;else o.chDeb=null}return h0(tg,dm,t,o,e)}}   // chDeb: embestida custom que ganó un choque, pega menos   // anulado: perdió un choque (no puede dar un último golpe)
// El rayo se dibuja solo hasta el punto de choque, con una bola de energía de los dos colores
// (los rayos van a la altura del cuerpo: 34 px por encima del suelo)
{const d0=drawFx;drawFx=function(e){if((e.k!=='s'&&e.k!=='u')||!e.cho)return d0(e);const P=puntoPulso(e.cho),t0=e.tg;e.tg={x:P.x,y:P.y,dead:false};try{d0(e)}finally{e.tg=t0}
 if(e===e.cho.b)dibujaPulso(e.cho)}}
// Punto de choque: dos medias esferas de energía (una de cada color) empujándose, núcleo al rojo blanco,
// relámpagos que saltan, chispas, ondas por el suelo y luz en el suelo
function dibujaPulso(S){const P=puntoPulso(S),x=P.x,y=P.y-34,ca=colT(tipoE(S.a)),cb=colT(tipoE(S.b)),A=S.a.o,B=S.b.o;
 const an=Math.atan2(B.y-A.y,B.x-A.x),ux=Math.cos(an),uy=Math.sin(an),pul=1+.14*Math.sin(T*38)+.06*Math.sin(T*91),r=36*pul*Math.min(1,.5+S.t*3);
 cx.save();
 for(let k=0;k<3;k++){const u=(T*3.2+k/3)%1;elipse(x,P.y+4,30+u*120,k%2?ca:cb,(1-u)*.7,5*(1-u)+1)}
 aura(x,P.y+4,110,46,ca,.3);aura(x,P.y+4,90,38,cb,.3);
 aura(x-ux*r*.5,y-uy*r*.5,r*1.7,r*1.7,ca,1);aura(x+ux*r*.5,y+uy*r*.5,r*1.7,r*1.7,cb,1);aura(x-ux*r*.5,y-uy*r*.5,r*1.1,r*1.1,ca,.9);aura(x+ux*r*.5,y+uy*r*.5,r*1.1,r*1.1,cb,.9);
 cx.globalCompositeOperation='lighter';cx.lineCap='round';cx.lineJoin='round';
 for(let i=0;i<6;i++){const a=R(0,7),L=R(36,90);let px=x,py=y;cx.globalAlpha=R(.5,1);
  for(const [lw,c] of [[6,i%2?ca:cb],[2,'#fff']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(x,y);px=x;py=y;for(let k=1;k<=5;k++){px=x+Math.cos(a)*L*k/5+R(-9,9);py=y+Math.sin(a)*L*k/5*.8+R(-9,9);cx.lineTo(px,py)}cx.stroke()}}
 cx.globalAlpha=.7;cx.strokeStyle='#fff';cx.lineWidth=1.5;for(let i=0;i<10;i++){const a=R(0,7),r0=r*R(1.1,1.4),r1=r0+R(20,50);cx.beginPath();cx.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);cx.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);cx.stroke()}
 cx.restore();
 glow(x,y,r*.95,'#ffffff',.55);glow(x,y,r*.42,'#ffffff',1);glow(x,P.y+4,r*1.2,'#fff7ed',.25);
 // borde de cada media esfera con su color
 cx.save();cx.lineWidth=5;for(const [c,sg] of [[ca,-1],[cb,1]]){cx.strokeStyle=c;cx.globalAlpha=.9;cx.beginPath();cx.arc(x+ux*sg*r*.2,y+uy*sg*r*.2,r*.9,an+(sg<0?PI/2:-PI/2),an+(sg<0?PI*1.5:PI/2));cx.stroke()}cx.restore()}
// ---- Embestida contra embestida ----
function choqueEmbestida(a,b){const A=planEmb(a),B=planEmb(b),ta=A.t||'normal',tb=B.t||'normal',pa=fuerzaChoque(A.p,ta,tb,a)*azarChoque(),pb=fuerzaChoque(B.p,tb,ta,b)*azarChoque();
 const x=(a.x+b.x)/2,y=(a.y+b.y)/2-20,mx=Math.max(pa,pb);
 const rebota=m=>{const an=Math.atan2(m.y-y,m.x-x);
  if(embisteCu(m)){m.sc=null;m.z=0;m.tilt=0;m.sqz=0;m.embiste=false;for(const e of ents)if(e.k==='u'&&e.o===m)anula(e)}
  else{m.lhit=true;m.lunge=0;m.plan=null}
  m.kx=(m.kx||0)+Math.cos(an)*CHOQUE_CFG.rebote;m.ky=(m.ky||0)+Math.sin(an)*CHOQUE_CFG.rebote;m.freeze=Math.max(m.freeze||0,.35)};
 if(Math.abs(pa-pb)/mx<CHOQUE_CFG.empate){rebota(a);rebota(b);fxChoque(x,y,colT(ta),colT(tb),mx/60);return}
 const[g,p,pg,pp]=pa>pb?[a,b,pa,pb]:[b,a,pb,pa],k=Math.max(.3,1-pp/pg);rebota(p);
 if(embisteCu(g))g.chDeb=k;else if(g.plan)g.plan={...g.plan,p:g.plan.p*k};
 fxChoque(x,y,colT(g===a?ta:tb),colT(p===a?ta:tb),pp/60)}
// ---- Detección (cada paso del combate) ----
// Dos cargas rapidísimas pueden cruzarse entre un paso y otro sin llegar a estar cerca: se mira también el camino recorrido
const seCruzan=(a,b)=>!!(a._ep&&b._ep)&&cercaProy({_bp:a._ep},{_bp:b._ep},a,b)<CHOQUE_CFG.embestida;
function revisaEmbestidas(dt){const L=mons.filter(embiste);
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.side===b.side||!embiste(a)||!embiste(b))continue;
  const vel=(embisteCu(a)||embisteCu(b))?2200:1120;   // las custom suelen cargar más rápido
  if(a.tg===b&&b.tg===a&&(Math.hypot(a.x-b.x,a.y-b.y)<CHOQUE_CFG.embestida+vel*dt||seCruzan(a,b)))choqueEmbestida(a,b)}   // antes de moverlos: se acercan muy rápido
 for(const m of mons)m._ep=embiste(m)?{x:m.x,y:m.y}:null}
const sinChoques=()=>(over&&!(typeof lab!=='undefined'&&lab))||MEGA_ANIM||hs>0;   // el laboratorio marca over=true, pero ahí sí hay choques
{const s0=step;step=function(dt){if(!sinChoques())revisaEmbestidas(dt);s0(dt);if(sinChoques())return;
 const P=ents.filter(e=>(e.k==='p'||(e.k==='u'&&e.bola))&&!(e.delay>0)&&e.life>0&&e.o);
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j];if(a.life<=0||b.life<=0||a.anulado||b.anulado||a.o.side===b.o.side)continue;const A=posProy(a),B=posProy(b);if(!A||!B)continue;
  if(cercaProy(a,b,A,B)<CHOQUE_CFG.radio)choqueProy(a,b)}
 for(const e of P){const q=posProy(e);e._bp=q?{x:q.x,y:q.y}:null}
 const B=ents.filter(e=>(e.k==='s'||(e.k==='u'&&rayoActivo(e)))&&!(e.delay>0)&&e.life>0&&!e.cho&&e.o&&!e.o.dead);
 for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(a.cho||b.cho||a.o.side===b.o.side)continue;if(a.tg===b.o&&b.tg===a.o)empiezaPulso(a,b)}
 pasoPulsos(dt);}}

// Custom en pulso: su animación se congela (no avanza ni golpea); si perdió, desaparece. Su Pokémon tampoco avanza su escena.
{const u0=upFx;upFx=function(e,dt){if(e.k==='u'&&(e.cho||e.anulado)){if(e.anulado)e.life=0;return}return u0(e,dt)}}
{const s0=scr;scr=function(m,dt){if(m.sc&&ents.some(e=>e.k==='u'&&e.o===m&&e.cho))return;const r=s0(m,dt);if(!m.sc){m.embiste=false;m.chDeb=null}return r}}
