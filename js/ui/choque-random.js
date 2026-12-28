// 🎲 CHOQUE RANDOM del laboratorio: dos ataques al azar que chocan seguro, sin tener que escribirlos. Va DESPUÉS de choques-cruzados.js.
// Se elige qué choca con qué (rayo contra embestida, onda contra proyectil…; "Todos" los va repasando sin repetir) y la categoría (físico contra especial…).
// Para que se encuentren de verdad, cada ataque tiene apuntado en js/datos/choques-tiempos.js qué ES y CUÁNDO sale: el lento empieza antes.
// Ataques nuevos: con el laboratorio abierto, escribe  medirChoques()  en la consola y pega el resultado en js/datos/choques-tiempos.js.
(()=>{
const zona=$('#lchq')&&$('#lchq').parentNode;if(!zona)return;
const CLASE={R:'Rayo',P:'Proyectil',E:'Embestida',O:'Onda',S:'Temblor'},ENC=['EE','RR','PP','OO','ER','EP','EO','RP','RO','OP','SS'];
const CAT={phy:'físico',spe:'especial'},CATS=[['','Físico o especial: todos'],['phy-spe','Físico contra especial'],['phy-phy','Físico contra físico'],['spe-spe','Especial contra especial']];
const nomEnc=e=>`${CLASE[e[0]]} contra ${CLASE[e[1]].toLowerCase()}`;
zona.insertAdjacentHTML('afterend',`<style>.lcr select{padding:7px;border-radius:8px;border:2px solid var(--bd);background:var(--card);color:var(--fg);font-size:13px;max-width:100%}</style>
<div class="lr lcr"><button id="lcr">🎲 Choque random</button><select id="lcre" title="Qué choca con qué"><option value="">Todos los choques</option>${ENC.map(e=>`<option value="${e}">${nomEnc(e)}</option>`).join('')}</select><select id="lcrc" title="Físico o especial">${CATS.map(c=>`<option value="${c[0]}">${c[1]}</option>`).join('')}</select><button id="lcrr" style="display:none">🔂 Repetir este</button></div>`);
const al=L=>L[Math.random()*L.length|0],mezcla=L=>{L=[...L];for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}return L};
let R0=null,fijo=false,bolsa=[],falta=null,espera=false,viendo=false,fin=0;   // R0: el choque actual · fijo: repetir siempre el mismo
const datos=k=>{const D=CHOQUES_TIEMPOS[k];if(!D||!CUSTOM[k])return null;const[c,a,b,m,y]=D.split(' ');return{k,c,a:+a,b:+b,m:m?+m:(+a+ +b)/2,y:+(y||0),mv:CUSTOM[k].fallback()}};
const lista=()=>Object.keys(CHOQUES_TIEMPOS).map(datos).filter(Boolean);
// Lo que da mucha curva pasa por encima o alrededor de lo que va recto: esos no se emparejan
const curva=d=>Math.abs(d.y)>(d.c==='E'?20:62);
const pasan=(a,b)=>a.c==='E'||b.c==='E'?a.c===b.c?!(curva(a)&&curva(b)):!curva(a)&&!curva(b):(a.c!=='P'&&b.c!=='P')||(!curva(a)&&!curva(b)&&Math.abs(a.y-b.y)<(a.c===b.c?18:a.c==='R'||b.c==='R'?34:62));
function pareja(enc,cat){const L=lista(),[ca,cb]=cat?cat.split('-'):[];
 for(const[x,y]of cat&&ca!==cb&&enc[0]!==enc[1]?mezcla([[ca,cb],[cb,ca]]):[[ca,cb]]){const A=L.filter(d=>d.c===enc[0]&&(!x||d.mv.cat===x)),B=L.filter(d=>d.c===enc[1]&&(!y||d.mv.cat===y));if(!A.length||!B.length)continue;
  for(const a of mezcla(A)){const C=B.filter(d=>pasan(a,d)),D=C.filter(d=>d.k!==a.k);if(C.length)return[a,al(D.length?D:C)]}}
 return null}
// Segundos que espera el segundo (negativo: espera el primero) para que se encuentren
function desfase(a,b){if(a.c==='R'&&b.c==='R')return a.a-b.a;
 const m=(d,o)=>d.c==='R'?d.a+.1:d.c!=='E'?d.m:curva(d)?d.b-.05:curva(o)?d.a+.02:d.m,carga=d=>d.a+(d.b-d.a)*.6;   // contra una embestida: el disparo tiene que dar mientras carga
 if(a.c==='E'&&b.c!=='E')return carga(a)-b.b;if(b.c==='E'&&a.c!=='E')return a.b-carga(b);return m(a,b)-m(b,a)}
// Un disparo que no le hace nada al que embiste (Fantasma contra Normal) lo atraviesa sin chocar
const inmune=(d,emb,quien)=>emb.c==='E'&&d.c!=='E'&&quien&&quien.types&&tEff(d.mv.t,quien.types)===0;
function nuevo(n,otra){const v=otra||$('#lcre').value,cat=$('#lcrc').value;let p=null,enc;
 for(let i=0;i<ENC.length*2&&!p;i++){if(v)enc=v;else{if(!bolsa.length)bolsa=mezcla(ENC);enc=bolsa.pop()}p=pareja(enc,cat);if(v)break}
 if(!p){R0=null;$('#lst').textContent=`No hay ataques para «${nomEnc(enc)}» con esa categoría. Prueba con otra.`;return false}
 if(Math.random()<.5)p.reverse();if(inmune(p[0],p[1],labObj())||inmune(p[1],p[0],mons[labSide]))if((n||0)<25)return nuevo((n||0)+1,enc);R0={a:p[0],b:p[1],enc,res:''};return true}
const di=d=>`${d.mv.n} (${CLASE[d.c].toLowerCase()}, ${CAT[d.mv.cat]||'especial'})`;
function cuenta(){if(R0)$('#lst').textContent=`🎲 ${labSide?'🔴':'🔵'} ${di(R0.a)} contra ${labSide?'🔵':'🔴'} ${di(R0.b)}${R0.res?' → '+R0.res:''}`}
function coloca(){campo=nuevoCampo();for(const m of mons)if(m.home)Object.assign(m,{hp:m.max,x:m.home.x,y:m.home.y,kx:0,ky:0,ail:null,vol:null,cnt:null,prot:null,inv:null,chDeb:null,stg:{atk:0,def:0,spa:0,spd:0,spe:0,acc:0,eva:0}})}
function lanza(){const m=mons[labSide],o=labObj();if(!R0||!m||!o)return;coloca();o.tg=m;m.tg=o;R0.res='';labMv=R0.a.mv;labMv2=R0.b.mv;$('#lm').value=R0.a.k;$('#lm2').value=R0.b.k;viendo=true;fin=0;espera=false;
 const d=desfase(R0.a,R0.b);falta=null;if(d>=0)labLanza(m,o,R0.a.mv);else labLanza(o,m,R0.b.mv);
 falta={t:Math.abs(d),va:()=>d>=0?labLanza(o,m,R0.b.mv):labLanza(m,o,R0.a.mv)};$('#lcrr').style.display='';cuenta()}
{const s0=step;step=function(dt){if(lab&&falta&&!(hs>0)&&(falta.t-=dt)<=0){const f=falta;falta=null;f.va()}
 const r=s0.apply(this,arguments);if(!lab){falta=null;viendo=espera=false;return r}
 if(espera&&!labBusy()&&!MEGA_ANIM)lanza();
 else if(viendo&&!falta&&!labBusy()&&(fin+=dt)>.3){viendo=false;if(R0&&!R0.res){R0.res='esta vez no se han tocado';cuenta()}}return r}}
{const f0=fxChoque;fxChoque=function(x,y,c1,c2,k,t){const r=f0.apply(this,arguments);if(lab&&viendo&&R0&&!R0.res){R0.res=t||'¡Choque!';cuenta()}return r}}
{const f0=labFire;labFire=function(){if(!R0)return f0.apply(this,arguments);if(MEGA_ANIM||falta)return;if(fijo||nuevo())lanza()}}
async function pulsa(rep){if(!lab||mons.some(m=>m.dead)){await labStart();if(!lab)return}fijo=rep;if(!rep&&!nuevo())return;labIdle=0;falta=null;pinta();if(labBusy()){espera=true;cuenta()}else lanza()}
const pinta=()=>{$('#lcrr').classList.toggle('on',fijo);$('#lcrr').textContent=fijo?'🔂 Repitiendo este':'🔂 Repetir este'};
$('#lcr').onclick=()=>pulsa(false);$('#lcrr').onclick=()=>pulsa(true);$('#lcre').onchange=$('#lcrc').onchange=()=>{bolsa=[];pulsa(false)};
// Al volver a los botones de siempre, se acaba el modo random
for(const b of['#lgo','#lchq'])$(b).addEventListener('click',()=>{R0=null;falta=null;espera=viendo=fijo=false;$('#lcrr').style.display='none'},true);
// Mide solo cada ataque: qué es (R rayo, P proyectil, E embestida, O onda, S temblor) entre qué segundos puede chocar y cuándo (y a qué altura) pasa por el centro
window.medirChoques=function(){const G={hs,labAuto},S=mons.slice(0,2),TT=S.map(m=>m.types),out={};labAuto=false;
 for(const k of labCustom()){const mv=CUSTOM[k].fallback();if(!mv.p||mv.cat==='sta'||k==='final-gambit'||/^(max-|g-max|z-|zx-)/.test(k))continue;
  mons=S.slice();ents=[];ps=[];txt=[];rg=[];campo=nuevoCampo();hs=0;coloca();for(const m of S)Object.assign(m,{types:['ice'],sc:null,z:0,tilt:0,sqz:0,embiste:false,lunge:0,lw:0,freeze:0,hp:99999,dead:false});
  const V={},D=Math.hypot(S[0].x-S[1].x,S[0].y-S[1].y);try{labLanza(S[0],S[1],mv);for(let i=1;i<200;i++){step(1/60);const t=i/60,ve=(c,q)=>{(V[c]=V[c]||[t,t,0,0])[1]=t;V[c][2]++;if(!V[c][3]&&q&&Math.hypot(q.x-S[1].x,q.y-S[1].y)<=D/2){V[c][3]=t;V[c][4]=Math.round(q.y-(S[0].y+S[1].y)/2)}};if(embiste(S[0]))ve('E',S[0]);for(const e of ents)if(e.o===S[0]){const c=claseCh(e);if(c)ve(c,c==='P'?posProy(e):null)}if(S[1].dead){V.x=1;break}if(S[1].hp<99999&&Object.keys(V).length)break}}catch(e){console.warn(k,e);continue}
  if(V.x)continue;   // los de KO de un golpe no valen: tumbarían al otro
  const c=Object.keys(V).filter(c=>V[c][2]>1||c==='E').sort((a,b)=>V[a][0]-V[b][0])[0];if(c)out[k]=`${c} ${V[c][0].toFixed(2)} ${V[c][1].toFixed(2)}${V[c][3]?' '+V[c][3].toFixed(2)+(V[c][4]?' '+V[c][4]:''):''}`}
 mons=S;S.forEach((m,i)=>m.types=TT[i]);ents=[];hs=G.hs;labAuto=G.labAuto;return JSON.stringify(out).replace(/,"/g,',\n"')};
})();
