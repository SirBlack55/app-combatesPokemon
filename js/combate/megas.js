// MEGAEVOLUCIÓN y REGRESIÓN PRIMIGENIA. Va DESPUÉS de formas.js (usa cambiaForma) y antes de los archivos de ui.
//  · Megapiedras como objetos equipables (no se pueden robar ni cambiar si las lleva su Pokémon). Mega Rayquaza: sin piedra, con Ascenso Draco.
//  · Una megaevolución por equipo y combate. Se queda megaevolucionado aunque se retire y vuelva a entrar.
//  · Al megaevolucionar el combate SE PARA y se ve la animación (oscurece, haz y cintas de colores, capullo de luz que se agrieta, destello
//    y aparece la forma Mega con su nueva habilidad). La Regresión Primigenia (Esfera Roja/Azul) es automática al entrar, con su propia animación.
//  · Manual: botón MEGA sobre el campo o tecla M. La IA (y tu equipo en automático) megaevoluciona nada más entrar.
const MEGA_CFG={dur:3.6,cambio:2.3,primal:2.4,iaEspera:.6};
// piedra: [especie, forma de la PokéAPI, nombre en español]
const MEGA={
 'venusaurite':[3,'venusaur-mega','Venusaurita'],'charizardite-x':[6,'charizard-mega-x','Charizardita X'],'charizardite-y':[6,'charizard-mega-y','Charizardita Y'],
 'blastoisinite':[9,'blastoise-mega','Blastoisita'],'beedrillite':[15,'beedrill-mega','Beedrillita'],'pidgeotite':[18,'pidgeot-mega','Pidgeotita'],
 'alakazite':[65,'alakazam-mega','Alakazamita'],'slowbronite':[80,'slowbro-mega','Slowbronita'],'gengarite':[94,'gengar-mega','Gengarita'],
 'kangaskhanite':[115,'kangaskhan-mega','Kangaskhanita'],'pinsirite':[127,'pinsir-mega','Pinsirita'],'gyaradosite':[130,'gyarados-mega','Gyaradosita'],
 'aerodactylite':[142,'aerodactyl-mega','Aerodactylita'],'mewtwonite-x':[150,'mewtwo-mega-x','Mewtwoita X'],'mewtwonite-y':[150,'mewtwo-mega-y','Mewtwoita Y'],
 'ampharosite':[181,'ampharos-mega','Ampharosita'],'steelixite':[208,'steelix-mega','Steelixita'],'scizorite':[212,'scizor-mega','Scizorita'],
 'heracronite':[214,'heracross-mega','Heracrossita'],'houndoominite':[229,'houndoom-mega','Houndoomita'],'tyranitarite':[248,'tyranitar-mega','Tyranitarita'],
 'sceptilite':[254,'sceptile-mega','Sceptilita'],'blazikenite':[257,'blaziken-mega','Blazikenita'],'swampertite':[260,'swampert-mega','Swampertita'],
 'gardevoirite':[282,'gardevoir-mega','Gardevoirita'],'sablenite':[302,'sableye-mega','Sableynita'],'mawilite':[303,'mawile-mega','Mawilita'],
 'aggronite':[306,'aggron-mega','Aggronita'],'medichamite':[308,'medicham-mega','Medichamita'],'manectite':[310,'manectric-mega','Manectricita'],
 'sharpedonite':[319,'sharpedo-mega','Sharpedonita'],'cameruptite':[323,'camerupt-mega','Cameruptita'],'altarianite':[334,'altaria-mega','Altarianita'],
 'banettite':[354,'banette-mega','Banettita'],'absolite':[359,'absol-mega','Absolita'],'glalitite':[362,'glalie-mega','Glalita'],
 'salamencite':[373,'salamence-mega','Salamencita'],'metagrossite':[376,'metagross-mega','Metagrossita'],'latiasite':[380,'latias-mega','Latiasita'],
 'latiosite':[381,'latios-mega','Latiosita'],'lopunnite':[428,'lopunny-mega','Lopunnita'],'garchompite':[445,'garchomp-mega','Garchompita'],
 'lucarionite':[448,'lucario-mega','Lucarionita'],'abomasite':[460,'abomasnow-mega','Abomasnowita'],'galladite':[475,'gallade-mega','Galladita'],
 'audinite':[531,'audino-mega','Audinita'],'diancite':[719,'diancie-mega','Diancita'],
};
// Megas nuevas encontradas con la herramienta 💎 (megas-datos.js, opcional: va antes de este archivo)
if(typeof MEGA_EXTRA!=='undefined')for(const[k,v]of Object.entries(MEGA_EXTRA))if(!MEGA[k])MEGA[k]=v;
const PRIMAL={'red-orb':[383,'groudon-primal','Esfera Roja','#ef4444'],'blue-orb':[382,'kyogre-primal','Esfera Azul','#3b82f6']};
for(const[k,[id,f,n]]of Object.entries(MEGA))OBJ_EQ[k]={n,i:'💎',g:'Megapiedra',d:`Permite megaevolucionar a ${f.replace(/-mega.*/,'').replace(/^./,c=>c.toUpperCase())} una vez por combate.`,objFijo(m){return especieDe(m)===id}};
for(const[k,[id,f,n]]of Object.entries(PRIMAL))OBJ_EQ[k]={n,i:id===383?'🔴':'🔵',g:'Megapiedra',d:`${id===383?'Groudon':'Kyogre'} hace la Regresión Primigenia al entrar en combate.`,objFijo(m){return especieDe(m)===id}};

const megaUsada=[0,0];let MEGA_ANIM=null,campoMega=null;
const syncMega=()=>{if(campo!==campoMega){campoMega=campo;megaUsada[0]=megaUsada[1]=0}};   // cada combate empieza sin Mega usada
// Requisitos especiales: Mega Zygarde solo desde la Forma Completa (que se alcanza con Agrupamiento)
const MEGA_REQ={'zygarde-mega':m=>m.forma==='zygarde-complete'};
if(OBJ_EQ.zygardite)OBJ_EQ.zygardite.d='Zygarde puede megaevolucionar, pero solo en Forma Completa (Zygarde 10 % o 50 % con Agrupamiento, al bajar de la mitad de PS).';
// Variantes que comparten megapiedra: se elige por la forma del Pokémon (Magearna Color Original, Tatsugiri) o por su género (Meowstic)
const MEGA_VARIANTES={801:['magearna-original-mega'],678:['meowstic-male-mega'],978:['tatsugiri-droopy-mega','tatsugiri-stretchy-mega']};
function varianteMega(m,id,f){const L=MEGA_VARIANTES[id];if(!L)return f;const nb=nomB(m);
 for(const v of L){const tk=v.split('-').slice(1,-1).join('-');
  if(tk==='male'||tk==='female'){const g=/-female/.test(nb)?'F':m.genero;if(g&&g!=='N'&&(g==='M')===(tk==='male'))return v;continue}
  if(nb&&nb.includes(tk))return v}
 return f}
const piedraDe=m=>m.u&&m.u.piedra||m.obj;   // la megapiedra: la que lleva de objeto o, aparte, la de su carta (Gacha: js/gacha/cartas-tr.js)
function megaDe(m){if(!m)return null;const id=especieDe(m),k=piedraDe(m),S=k&&MEGA[k];
 if(S&&S[0]===id){const f=varianteMega(m,id,S[1]);if(MEGA_REQ[f]&&!MEGA_REQ[f](m))return null;return f}
 if(id===384&&m.mv&&m.mv.some(v=>v.key==='dragon-ascent'))return'rayquaza-mega';
 return null}
function puedeMega(m){syncMega();return!!(m&&!m.dead&&!m.lab&&!(m.enter>0)&&!m.megaYa&&!megaUsada[m.side]&&!over&&!MEGA_ANIM&&!m.sc&&!(m.lunge>0)&&megaDe(m))}
function megaEvoluciona(m){if(!puedeMega(m))return false;const f=megaDe(m);
 megaUsada[m.side]=1;m.megaYa=1;if(m.u)m.u.mega=f;cargaForma(f);cargaForma(idPoke(m));
 MEGA_ANIM={m,f,t:0,dur:MEGA_CFG.dur,cambio:MEGA_CFG.cambio,hecho:false,tipo:'mega',piedra:(MEGA[piedraDe(m)]||[0,0,'Megapiedra'])[2],grietas:grietas(),pt:[]};
 log(`${TY[m.t].n} megaevoluciona`);return true}
function regresion(m){const P=PRIMAL[piedraDe(m)];if(!P||especieDe(m)!==P[0]||m.megaYa)return false;
 m.megaYa=1;if(m.u)m.u.mega=P[1];cargaForma(P[1]);cargaForma(idPoke(m));
 MEGA_ANIM={m,f:P[1],t:0,dur:MEGA_CFG.dur-.3,cambio:MEGA_CFG.primal,hecho:false,tipo:'primal',piedra:P[2],col:P[3],grietas:grietas(),pt:[]};return true}
const grietas=()=>Array.from({length:9},(_,i)=>{const a=i/9*PI*2+RS(-.2,.2),pts=[[0,0]];let r=0;while(r<130){r+=R(14,26);pts.push([Math.cos(a+RS(-.25,.25))*r,Math.sin(a+RS(-.25,.25))*r*.9])}return pts});
// Aplica la forma Mega (y su habilidad) al luchador
function aplicaMega(m,f,silencio){cambiaForma(m,f,{silencio:1});m.megaF=f;ponHabMega(m);if(!silencio)burst(m.x,m.y,'#fff',30,240,true)}
function ponHabMega(m){const F=FORMA_OK[m.megaF];if(!F||!m.megaF||m.habMega)return;
 if(F.hab&&HAB[F.hab]&&m.hab!==F.hab){m.hab=F.hab;m.hkE=0;txt.push({x:m.x,y:m.y-74,s:HAB[F.hab].n,c:'#e9d5ff',l:1.6,sm:1})}m.habMega=1}

// ---- La animación para el combate: mientras dura, step no avanza ----
{const s0=step;step=function(dt){if(MEGA_ANIM){animaMega(dt);return}s0(dt)}}
function animaMega(dt){const A=MEGA_ANIM,m=A.m;A.t+=dt;
 const TH=A.tema&&TEMAS[A.tema],PAL=TH?TH.col:ARCO;
 if(!A.hecho&&A.t>=A.cambio){A.hecho=true;A.aplica?A.aplica():aplicaMega(m,A.f,true)}
 if(A.t<A.cambio&&A.t>.5&&A.pt.length<160)for(let i=0;i<3;i++){const a=R(0,7),r=TH&&TH.lejos?R(320,480):R(150,260);A.pt.push({x:Math.cos(a)*r,y:Math.sin(a)*r*.7,l:TH&&TH.lejos?1.1:.7,c:PAL[Math.floor(R(0,PAL.length))%PAL.length],h:TH&&TH.lejos})}
 if(A.hecho&&A.t-A.cambio<.1)for(let i=0;i<40;i++){const a=R(0,7),v=R(200,520);A.pt.push({x:0,y:0,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:R(.5,1),c:i%3?'#fff':PAL[i%PAL.length],s:1})}
 for(const p of A.pt){p.l-=dt;if(p.s){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.95;p.vy*=.95}else{const k=p.h?2.2:3.2;p.x*=1-dt*k;p.y*=1-dt*k}}
 A.pt=A.pt.filter(p=>p.l>0);
 if(A.t>=A.dur){MEGA_ANIM=null;if(A.tipo!=='forma'&&!m.megaF)aplicaMega(m,A.f,true);ui()}}
const ARCO=['#ef4444','#f97316','#facc15','#22c55e','#3b82f6','#8b5cf6','#ec4899'];
{const d0=draw;draw=function(){d0();if(MEGA_ANIM)dibujaMega()}}
function dibujaMega(){const CY=-90,A=MEGA_ANIM,m=A.m,t=A.t,X0=W/2,Y0=H/2+16,pr=A.tipo==='primal',TH=A.tema&&TEMAS[A.tema],PAL=TH?TH.col:ARCO;
 const fin=t>A.dur-.45?Math.max(0,(A.dur-t)/.45):1;
 cx.save();cx.setTransform(sc,0,0,sc,0,0);cx.imageSmoothingEnabled=false;
 // fondo oscuro y franjas de cine
 cx.globalAlpha=Math.min(.85,t/.35*.85)*fin;cx.fillStyle=TH?TH.fondo:pr?'#0b0505':'#030712';cx.fillRect(0,0,W,H);
 const bh=Math.min(1,t/.3)*44*fin;cx.globalAlpha=1;cx.fillStyle='#000';cx.fillRect(0,0,W,bh);cx.fillRect(0,H-bh,W,bh);
 const sh=t>1.6&&t<A.cambio?(t-1.6)*9:0,ox=sh?R(-sh,sh):0,oy=sh?R(-sh,sh):0;
 cx.translate(X0+ox,Y0+oy);
 cx.globalCompositeOperation='lighter';
 if(TH&&TH.antes)TH.antes(t,A,CY);
 // haz de la piedra (desde arriba)
 if(!TH&&t>.35&&t<A.cambio){const a=Math.min(1,(t-.35)/.3)*(t>A.cambio-.3?(A.cambio-t)/.3:1);
  for(let i=0;i<7;i++){cx.globalAlpha=.55*a;cx.strokeStyle=pr?A.col:ARCO[i];cx.lineWidth=5;cx.beginPath();cx.moveTo(-X0+40+i*5,-Y0);cx.lineTo(i*3-9,CY);cx.stroke()}
  cx.globalAlpha=a;cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.moveTo(-X0+55,-Y0);cx.lineTo(0,CY);cx.stroke()}
 // cintas de colores en espiral
 if((!TH||TH.cintas)&&t>.5&&t<A.cambio+.1){const u=Math.min(1,(t-.5)/1.7);
  for(let i=0;i<7;i++){const c=TH?PAL[i%PAL.length]:pr?(i%2?A.col:'#fde68a'):ARCO[i];for(let j=0;j<14;j++){const a=t*4.5+i*PI*2/7-j*.12,r=(170*(1-u)+55)*(1+j*.025);
   cx.globalAlpha=(1-j/14)*.8;cx.fillStyle=c;cx.beginPath();cx.arc(Math.cos(a)*r,Math.sin(a)*r*.62+CY,6-j*.3,0,7);cx.fill()}}}
 for(const p of A.pt){cx.globalAlpha=Math.min(1,p.l*1.6);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y+CY,p.s?3.5:2.5,0,7);cx.fill()}
 // emblema detrás de la forma nueva (diseño propio: anillo de colores con tres rombos que giran)
 if(A.hecho&&TH&&TH.emblema){const u=Math.min(1,(t-A.cambio)/.4);cx.globalAlpha=.85*u*fin;TH.emblema(t,u,CY)}
 else if(A.hecho){const u=Math.min(1,(t-A.cambio)/.4);cx.globalAlpha=.85*u*fin;
  for(let i=0;i<7;i++){cx.strokeStyle=pr?(i%2?A.col:'#fde68a'):ARCO[i];cx.lineWidth=6;cx.beginPath();cx.arc(0,CY,92+u*8,t*1.5+i*PI*2/7,t*1.5+(i+1)*PI*2/7-.08);cx.stroke()}
  for(let i=0;i<3;i++){const a=-t*2+i*PI*2/3,x=Math.cos(a)*104,y=Math.sin(a)*104+CY;cx.fillStyle='#fff';cx.beginPath();cx.moveTo(x,y-12);cx.lineTo(x+7,y);cx.lineTo(x,y+12);cx.lineTo(x-7,y);cx.fill()}}
 cx.globalCompositeOperation='source-over';
 // el Pokémon en primer plano (se vuelve blanco antes del cambio)
 const o=TY[m.sprT||m.t],im=o&&o.fi;
 if(im&&im.naturalWidth){const bl=t<.6?0:t<A.cambio?Math.min(1,(t-.6)/1):Math.max(0,1-(t-A.cambio)/.5),
   k=A.hecho?2.5*(1+.22*Math.sin(Math.min(1,(t-A.cambio)/.35)*PI)):2.3*Math.min(1,t/.4+.6),h=96*k;
  cx.globalAlpha=Math.min(1,t/.3)*fin;if(bl>0)cx.filter=`brightness(${1+bl*9})`;cx.drawImage(im,-h/2,-h+24,h,h);cx.filter='none'}
 if(TH&&TH.encima){cx.globalCompositeOperation='lighter';TH.encima(t,A,CY);cx.globalCompositeOperation='source-over'}
 // capullo de luz que se agrieta (encima del Pokémon: lo envuelve)
 if(!TH&&t>1.5&&t<A.cambio+.05){const u=Math.min(1,(t-1.5)/(A.cambio-1.5)),r=40+u*85,g=cx.createRadialGradient(0,CY,5,0,CY,r);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.6,pr?'rgba(255,200,150,.8)':'rgba(200,230,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');
  cx.globalCompositeOperation='lighter';cx.globalAlpha=.35+.65*u;cx.fillStyle=g;cx.beginPath();cx.arc(0,CY,r,0,7);cx.fill();
  cx.globalCompositeOperation='source-over';cx.strokeStyle=pr?A.col:'#a5f3fc';cx.lineWidth=2.5;cx.shadowColor='#fff';cx.shadowBlur=10;
  for(const g2 of A.grietas){const n=Math.floor(g2.length*u);if(n<2)continue;cx.beginPath();g2.slice(0,n).forEach((q,i)=>i?cx.lineTo(q[0]*r/130,q[1]*r/130+CY):cx.moveTo(q[0]*r/130,q[1]*r/130+CY));cx.stroke()}
  cx.shadowBlur=0}
 // destello
 if(t>=A.cambio&&t<A.cambio+.35){cx.setTransform(sc,0,0,sc,0,0);cx.globalAlpha=1-(t-A.cambio)/.35;cx.fillStyle='#fff';cx.fillRect(0,0,W,H)}
 // textos
 cx.setTransform(sc,0,0,sc,0,0);cx.globalAlpha=fin;cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='#000';
 const nom=TY[m.t].n,f=A.f,suf=/-x$/.test(f)?' X':/-y$/.test(f)?' Y':'';
 const nl=nom.split(' ')[0],s1=TH?TH.s1(nl):pr?`¡La ${A.piedra} reacciona!`:`¡${nom} reacciona a la ${A.piedra}!`,s2=TH?TH.s2(nl):pr?`¡Regresión Primigenia!`:`¡${nom} ha megaevolucionado en Mega ${nom}${suf}!`;
 if(t>.3&&!A.hecho){cx.font='800 20px system-ui';cx.globalAlpha=Math.min(1,(t-.3)*3)*fin;cx.strokeText(s1,W/2,34);cx.fillStyle='#fde68a';cx.fillText(s1,W/2,34)}
 if(A.hecho){const u=Math.min(1,(t-A.cambio)/.3),z=1.3-.3*u;cx.save();cx.translate(W/2,H-16);cx.scale(z,z);cx.globalAlpha=u*fin;cx.font='900 24px system-ui';cx.strokeText(s2,0,0);
  const g=cx.createLinearGradient(-200,0,200,0);(TH?PAL:pr?[A.col,'#fde68a',A.col]:ARCO).forEach((c,i,L)=>g.addColorStop(i/(L.length-1),c));cx.fillStyle=g;cx.fillText(s2,0,0);cx.restore()}
 cx.restore();cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.filter='none'}

// ---- Entrar: precarga, mantener la Mega al volver, Regresión Primigenia ----
{const s0=spawn;spawn=function(side,u){s0(side,u);const m=mons[mons.length-1];if(!m||m.lab)return;
 const P=PRIMAL[piedraDe(m)],f=megaDe(m)||(P&&P[0]===especieDe(m)&&P[1]);if(f){cargaForma(f);cargaForma(idPoke(m))}
 if(u.mega){m.megaYa=1;aplicaMega(m,u.mega,true);if(u.megaHp!=null)m.hp=Math.max(1,Math.min(m.max,u.megaHp))}}}
// Si la Mega cambia los PS (Mega Zygarde), al volver a entrar conserva los que tenía
{const r0=retirar;retirar=function(m){const h=m.hp,ok=r0(m);if(ok&&m.megaF&&m.u)m.u.megaHp=h;return ok}}
// IA (y tu equipo en automático): megaevoluciona nada más entrar · Regresión Primigenia automática
{const u0=upM;upM=function(m,dt){u0(m,dt);
 syncMega();
 if(m.dead||m.lab)return;
 if(m.megaF&&!m.habMega)ponHabMega(m);
 if(MEGA_ANIM||m.enter>0||T-(m.entT||0)<MEGA_CFG.iaEspera)return;
 {const P=PRIMAL[piedraDe(m)];if(!m.megaYa&&P&&P[0]===especieDe(m)){regresion(m);return}}
 if(m.ctrl!=='jugador'&&puedeMega(m))megaEvoluciona(m)}}

// ---- Botón MEGA para el jugador (encima del campo) y tecla M ----
let megaBtn=null;
function montaMegaBtn(){if(megaBtn||!$('.cw'))return;
 const st=document.createElement('style');st.textContent=`#megaBtn{display:none;position:absolute;right:12px;bottom:12px;padding:10px 16px;border-radius:999px;border:3px solid #fff;
  font:900 16px system-ui;color:#fff;letter-spacing:1px;background:conic-gradient(from 0deg,#ef4444,#f97316,#facc15,#22c55e,#3b82f6,#8b5cf6,#ec4899,#ef4444);
  box-shadow:0 0 18px #fff8;text-shadow:0 1px 3px #000;animation:megaLat 1.2s ease-in-out infinite;touch-action:pan-x pan-y}
  #megaBtn.on{display:block}@keyframes megaLat{50%{transform:scale(1.08);box-shadow:0 0 30px #fffc}}`;
 document.head.appendChild(st);megaBtn=document.createElement('button');megaBtn.id='megaBtn';megaBtn.textContent='MEGA';megaBtn.title='Megaevolucionar (M)';
 megaBtn.addEventListener('pointerdown',e=>{e.preventDefault();const m=typeof jugador==='function'&&jugador();if(m)megaEvoluciona(m)});
 $('.cw').appendChild(megaBtn);
 addEventListener('keydown',e=>{if(!inGame||e.key.toLowerCase()!=='m'||/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||''))return;const m=typeof jugador==='function'&&jugador();if(m)megaEvoluciona(m)})}
{const v0=mvui;mvui=function(){v0();montaMegaBtn();if(megaBtn){const m=typeof jugador==='function'&&jugador();megaBtn.classList.toggle('on',!!(inGame&&m&&puedeMega(m)))}}}

// ---- Habilidades nuevas de las Megas de Leyendas Z-A ----
Object.assign(HAB,{
 'dragonize':hAte('Piel Dragontina','dragon','Sus ataques Normal pasan a ser Dragón y hacen +20 %.'),
 'eelevate':{n:'Impulso Anguila',g:'Inmunidad',d:'Levita (inmune a Tierra y a las púas del suelo) y al derrotar a un rival sube su mejor estadística.',rompible:1,
  inmune(m,t){return t=='ground'},alDerrotar(o){stg(o,{[mejorStat(o)]:1})}},
 'piercing-drill':{n:'Turbotaladro',g:'Al atacar',d:'Sus ataques de contacto atraviesan Protección, pero hacen solo un 25 % del daño.'},
 'aura-guard':{n:'Aura Protectora',g:'Resistencia',d:'Recibe la mitad de daño de los ataques de contacto.',rompible:1,danoRec(tg,o){return esContacto(mvDe(o))?.5:1}},
 'mega-sol':{n:'Megasolar',g:'Clima y terreno',d:'Sus ataques funcionan como si hiciera sol: Fuego +50 %, Agua −50 % y Rayo Solar sin cargar.',
  danoMul(o,tg,t){if(climaK('sun'))return 1;return t==='fire'?1.5:t==='water'?.5:1}},
 'fire-mane':{n:'Melena Ígnea',g:'Daño',d:'Sus ataques de Fuego hacen un 50 % más de daño.',danoMul(o,tg,t){return t==='fire'?1.5:1}},
 'spicy-spray':{n:'Salpicante',g:'Al recibir golpe',d:'Cuando le golpea un ataque, quema al atacante.',golpeado(m,o,d,prim){if(prim&&!o.dead)aplicarEst(o,'brn',m,true)}},
});
// Turbotaladro: el contacto atraviesa la protección con un 25 % del daño (la protección sigue haciendo su efecto: púas, veneno...)
{const h0=hit;hit=function(tg,dm,t,o,e){
 if(tg&&o&&tg!==o&&tg.prot&&tg.prot.k!=='endure'&&!o.dead&&tieneHab(o,'piercing-drill')&&contactoReal(o)){
  const pr=tg.prot;protegido(tg,o,e);if(o.dead)return;tg.prot=null;if(!e||e.f)txt.push({x:o.x,y:o.y-56,s:'¡Turbotaladro!',c:'#fca5a5',l:1.2,sm:1});
  try{return h0(tg,dm*.25,t,o,e)}finally{if(!tg.dead&&!tg.prot)tg.prot=pr}}
 return h0(tg,dm,t,o,e)}}
// Megasolar: Rayo Solar y similares sin cargar, y Meteorobola de Fuego aunque no haga sol
{const a0=atk;atk=function(m){const p=m.plan;
 if(p&&tieneHab(m,'mega-sol')&&!climaK('sun')){
  if(p.dt&&p.dt.sun&&m.dtDone!==p)m.dtDone=p;
  if(p.fx&&p.fx.k=='wb'&&p.fx.tipo=='clima'&&!(campo.cl&&campo.cl.k))m.plan={...p,t:'fire',p:100,fx:null}}
 return a0(m)}}

// ---- CINEMÁTICAS de cambio de forma (Greninja Ash, Zygarde Completo, Wishiwashi Banco, Palafin Heroico) ----
// Reutilizan la animación de las Megas (el combate se para) con su propio estilo.
function cinematica(m,f,tema,op={}){
 if(MEGA_ANIM||!m||m.dead){cambiaForma(m,f,op);return}
 cargaForma(f);MEGA_ANIM={m,f,t:0,dur:MEGA_CFG.dur,cambio:MEGA_CFG.cambio,hecho:false,tipo:'forma',tema,grietas:grietas(),pt:[],aplica:()=>cambiaForma(m,f,{...op,silencio:1})};
}
const gota=(x,y,r,c,a)=>{cx.globalAlpha=a;cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()};
const poligono=(n,r,rot,y0)=>{cx.beginPath();for(let i=0;i<=n;i++){const a=rot+i*PI*2/n;i?cx.lineTo(Math.cos(a)*r,Math.sin(a)*r+y0):cx.moveTo(Math.cos(a)*r,Math.sin(a)*r+y0)}};
const esfera=(t,A,CY,c1,c2)=>{if(t<1.4||t>A.cambio+.05)return;const u=Math.min(1,(t-1.4)/(A.cambio-1.4)),r=40+u*90,g=cx.createRadialGradient(0,CY,5,0,CY,r);
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.55,c1);g.addColorStop(1,c2);cx.globalAlpha=.3+.7*u;cx.fillStyle=g;cx.beginPath();cx.arc(0,CY,r,0,7);cx.fill()};
const TEMAS={
 ash:{col:['#0ea5e9','#38bdf8','#e0f2fe','#2563eb','#bae6fd'],fondo:'#020617',
  s1:n=>`¡${n} y su Entrenador están en total sintonía!`,s2:n=>`¡${n} se ha convertido en Greninja Ash!`,
  antes(t,A,CY){if(t<.35||t>A.cambio+.2)return;const a0=Math.min(1,(t-.35)/.4);   // torbellino de agua que sube
   for(let i=0;i<70;i++){const k=(i*37+t*260)%320,y=CY+90-k,ang=t*7+i*.55,r=34+k*.22+Math.sin(i)*8;gota(Math.cos(ang)*r,y+Math.sin(ang)*r*.25,Math.max(1.5,6-k/70),this.col[i%5],a0*(1-k/360))}
   cx.globalAlpha=.5*a0;cx.strokeStyle='#38bdf8';cx.lineWidth=4;for(let j=0;j<3;j++){cx.beginPath();cx.ellipse(0,CY+70-j*8,70+j*18+Math.sin(t*6+j)*6,16+j*4,0,0,7);cx.stroke()}},
  encima(t,A,CY){esfera(t,A,CY,'rgba(56,189,248,.75)','rgba(14,165,233,0)')},
  emblema(t,u,CY){cx.save();cx.translate(0,CY-6);cx.rotate(t*3);const R_=96+u*14;   // shuriken de agua gigante
   for(let i=0;i<4;i++){cx.rotate(PI/2);cx.fillStyle=i%2?'#38bdf8':'#e0f2fe';cx.beginPath();cx.moveTo(0,-14);cx.quadraticCurveTo(R_*.45,-R_*.35,R_,0);cx.quadraticCurveTo(R_*.45,R_*.05,0,14);cx.fill()}
   cx.fillStyle='#0369a1';cx.beginPath();cx.arc(0,0,18,0,7);cx.fill();cx.restore()}},
 completo:{col:['#22c55e','#4ade80','#bbf7d0','#16a34a','#a3e635'],fondo:'#020a05',lejos:1,
  s1:n=>`¡Las células acuden a ${n}!`,s2:n=>`¡${n} ha alcanzado su Forma Completa!`,
  antes(t,A,CY){if(t<.4||t>A.cambio+.1)return;const u=Math.min(1,(t-.4)/1.6);cx.lineWidth=3;   // hexágonos que se cierran
   for(let i=0;i<3;i++){cx.globalAlpha=.6*u;cx.strokeStyle=this.col[i];poligono(6,150-u*70-i*22,t*(i%2?1.2:-1.2),CY);cx.stroke()}
   cx.globalAlpha=.35*u;cx.strokeStyle='#4ade80';cx.lineWidth=1.5;for(let i=0;i<6;i++){const a=t*.6+i*PI/3;cx.beginPath();cx.moveTo(0,CY);cx.lineTo(Math.cos(a)*230,Math.sin(a)*160+CY);cx.stroke()}},
  encima(t,A,CY){esfera(t,A,CY,'rgba(74,222,128,.7)','rgba(22,163,74,0)')},
  emblema(t,u,CY){cx.lineWidth=7;cx.strokeStyle='#22c55e';poligono(6,104+u*8,t*.8,CY);cx.stroke();cx.lineWidth=3;cx.strokeStyle='#bbf7d0';poligono(6,88,-t*.8,CY);cx.stroke();
   for(let i=0;i<5;i++){const a=t*1.6+i*PI*2/5;gota(Math.cos(a)*118,Math.sin(a)*118+CY,7,'#ef4444',1)}}},
 banco:{col:['#38bdf8','#7dd3fc','#0ea5e9','#e0f2fe','#0284c7'],fondo:'#021019',lejos:1,
  s1:n=>`¡${n} llama a sus compañeros!`,s2:n=>`¡${n} forma un banco gigante!`,
  antes(t,A,CY){if(t<.3||t>A.cambio+.1)return;const u=Math.min(1,(t-.3)/1.8);   // banco de peces girando
   for(let i=0;i<60;i++){const a=t*(2+i%3*.4)+i*.37,r=(260-u*150)*(.6+(i%7)/14),x=Math.cos(a)*r,y=Math.sin(a)*r*.55+CY;
    cx.save();cx.translate(x,y);cx.rotate(a+PI/2);cx.globalAlpha=.85;cx.fillStyle=this.col[i%5];cx.beginPath();cx.ellipse(0,0,7,3.5,0,0,7);cx.fill();cx.beginPath();cx.moveTo(-6,0);cx.lineTo(-11,-4);cx.lineTo(-11,4);cx.fill();cx.restore()}},
  encima(t,A,CY){esfera(t,A,CY,'rgba(125,211,252,.7)','rgba(2,132,199,0)')},
  emblema(t,u,CY){for(let i=0;i<24;i++){const a=t*2+i*PI/12,r=100+u*10;cx.save();cx.translate(Math.cos(a)*r,Math.sin(a)*r*.8+CY);cx.rotate(a+PI/2);cx.fillStyle=this.col[i%5];cx.beginPath();cx.ellipse(0,0,9,4.5,0,0,7);cx.fill();cx.restore()}}},
 heroe:{col:['#facc15','#fde68a','#38bdf8','#f59e0b','#e0f2fe'],fondo:'#05071a',cintas:1,
  s1:n=>`¡${n} se prepara para actuar!`,s2:n=>`¡${n} ha entrado en Forma Heroica!`,
  encima(t,A,CY){esfera(t,A,CY,'rgba(250,204,21,.7)','rgba(245,158,11,0)')},
  emblema(t,u,CY){cx.save();cx.translate(0,CY);cx.rotate(t*.8);for(let i=0;i<12;i++){cx.rotate(PI/6);cx.fillStyle=i%2?'#facc15':'#fde68a';cx.beginPath();cx.moveTo(-9,0);cx.lineTo(0,-(110+u*16));cx.lineTo(9,0);cx.fill()}cx.restore()}},
};
// Habilidades que las usan
HAB['battle-bond'].alDerrotar=function(o){if(o.ash||o.dead)return;o.ash=1;cinematica(o,'greninja-ash','ash')};
HAB['power-construct'].seg=function(m){if(!m.completo&&m.hp>0&&m.hp<=m.max*FORMA_CFG.dano){m.completo=1;cinematica(m,'zygarde-complete','completo')}};
{const H=HAB.schooling,s0=H.seg;H.seg=function(m){   // la primera vez en cada combate que forma el banco
 if(m.u&&!m.u.bancoVisto&&!m.dead&&m.hp>=m.max*FORMA_CFG.banco&&!enForma(m,'wishiwashi-school')){m.u.bancoVisto=1;cinematica(m,'wishiwashi-school','banco');return}
 return s0.call(this,m)}}
{const s0=spawn;spawn=function(side,u){s0(side,u);const m=mons[mons.length-1];   // Palafin: la primera vez que vuelve en Forma Heroica
 if(m&&u&&u.heroe&&!u.heroeVisto&&tieneHab(m,'zero-to-hero')){u.heroeVisto=1;vuelveForma(m,{silencio:1});cinematica(m,'palafin-hero','heroe')}}}

// ---- Mega Zygarde: Núcleo Castigo pasa a ser Luz Devastadora (Dragón, especial, 100). Golpea a los Hada e ignora los cambios de características del rival ----
const MOV_MEGA={'zygarde-mega':{'core-enforcer':{n:'Luz Devastadora',key:'nihil-light',p:100,t:'dragon',cat:'spe',sec:null,fx:undefined}}};
{const a0=aplicaMega;aplicaMega=function(m,f,silencio){a0(m,f,silencio);const C=MOV_MEGA[m.megaF];if(!C)return;
 m.mv=m.mv.map(v=>C[v.key]?{...v,...C[v.key]}:v);if(m.plan&&C[m.plan.key])m.plan=null}}
const luzDev=()=>H_ATQ&&H_ATQ.last&&H_ATQ.last.key==='nihil-light';
{const e0=efTipo;efTipo=function(t,tg){if(t==='dragon'&&tg&&tg.types.includes('fairy')&&luzDev())return tEff('dragon',tg.types.filter(x=>x!=='fairy'));return e0(t,tg)}}
{const s0=stgEf;stgEf=function(m,k){if(luzDev()&&H_ATQ!==m)return 0;return s0(m,k)}}
