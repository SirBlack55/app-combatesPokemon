// MAXIATAQUES (Dinamax): ayudas comunes. Va después de js/ataques/z/_base.js (usa zMonta, zP, zMez...). Reglas en js/combate/dinamax.js.
// Cada archivo max-*.js define MAX_A.<tipo>={dur,golpe,init?,run?,up?,draw?,impacto?} y llama a maxRegistra('<tipo>').
// Todos empiezan igual (maxInicio): el Pokémon gigante lanza energía Dinamax al cielo y cae sobre el rival; luego, el efecto de su tipo.
const MAX_A={};
function maxInicio(e,c){const t=e.t,o=e.o,k=o.dmxK||1,X=o.x,Y=o.y-40*k;cx.lineCap='round';
 if(t<.5){const u=zSuave(t/.4);cx.globalAlpha=.8;cx.strokeStyle='#ef4444';cx.lineWidth=16;cx.beginPath();cx.moveTo(X,Y);cx.lineTo(X,Y-320*u);cx.stroke();
  cx.strokeStyle=c||'#fecaca';cx.lineWidth=6;cx.stroke()}
 if(t>.3&&t<.7){const u=zSuave((t-.3)/.35);cx.globalAlpha=.85*(1-Math.max(0,(t-.6)/.1));cx.strokeStyle=c||'#f87171';cx.lineWidth=14;
  cx.beginPath();cx.moveTo(e.X,e.Y-340);cx.lineTo(e.X,zMez(e.Y-340,e.Y,u));cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=4;cx.stroke()}
 if(t>.45&&t<1.2){const a=Math.min(1,(t-.45)/.2)*(t>1?Math.max(0,(1.2-t)/.2):1);cx.globalAlpha=.6*a;cx.strokeStyle='#ef4444';cx.lineWidth=4;   // círculo rojo en el suelo
  cx.beginPath();cx.ellipse(e.X,e.Y+40,110,40,0,0,7);cx.stroke();cx.strokeStyle=c||'#fecaca';cx.lineWidth=2;cx.beginPath();cx.ellipse(e.X,e.Y+40,80,28,0,T*2,T*2+5);cx.stroke()}
 cx.globalAlpha=1}
function maxRegistra(t){zMonta('max-'+t,MAX_A[t],()=>({n:typeof MAXN!=='undefined'?MAXN[t]||'Maxiataque':'Maxiataque',key:'max-'+t,p:120,cd:4,c:1,r:999,u:0,t:t==='guard'?'normal':t,cat:'spe',acc:0,cu:'max-'+t,mx:1}))}
// Movimientos G-Max (archivos js/ataques/gmax/gmax-*.js): MAX_A['g-max-...']={...} y gmaxRegistra('g-max-...'). Reglas en js/combate/gigamax.js.
function gmaxRegistra(k){zMonta(k,MAX_A[k],()=>({n:k,key:k,p:130,cd:4,c:1,r:999,u:0,t:MAX_A[k].t||'normal',cat:'spe',acc:0,cu:k,mx:1,gmx:1}))}
// Ayuda: la fase de efecto (de t0 a t1) con su transparencia de entrada y salida
function gFase(t,t0,t1,f){if(t<t0||t>t1)return 0;return Math.min(1,(t-t0)/Math.max(.05,f||.15))*Math.min(1,(t1-t)/.25)}
