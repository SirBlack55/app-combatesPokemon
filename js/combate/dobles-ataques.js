// 2v2 · ATAQUES DE DOBLES. Va DESPUÉS de dobles.js y ANTES de dobles-area.js. En 1v1 estos ataques siguen sin hacer nada (como en los juegos).
//  · Señuelo / Polvo Ira: durante DOB_CFG.centro s los rivales le atacan a él (Polvo Ira no atrae a los de tipo Planta, ni con Funda o Gafas Protectoras).
//    Foco: lo mismo, pero sobre su aliado. (El Z de estado de Señuelo y Polvo Ira también lo hace.)
//  · Refuerzo: el siguiente ataque de daño del aliado hace x1,5. · Cede Paso: el aliado ataca ya. · Último Lugar: el rival tarda DOB_CFG.ultimo s más.
//  · Mandato: el aliado repite ya su último ataque. · Cambio Banda: se intercambia el sitio con el aliado.
//  · Niebla Aromática: +1 Def. Esp. al aliado · Entrenamiento: +1 Ataque y +1 Defensa al aliado · Decoración: +2 Ataque y +2 At. Esp. al aliado.
//  · Vasta Guardia: su lado no recibe ataques en área durante DOB_CFG.guardia s.
//  · Anticipo, Truco Defensa y Escudo Tatami protegen también al aliado.
//  · Maxiataques que suben estadísticas (Maxipuño, Maxiácido...), Gigapuñición y Gigacolofón: también al aliado.
const DOB_CFG={centro:6,refuerzo:6,ultimo:2.5,guardia:1.5};
const avD=(m,s,c)=>txt.push({x:m.x,y:m.y-62,s,c:c||'#fde68a',l:1.4,sm:1});
const ponCentro=(m,polvo)=>{m.centroT=T+DOB_CFG.centro;m.centroPolvo=!!polvo;avD(m,'¡Atrae todos los ataques!','#fca5a5');ring(m.x,m.y-20,'#f87171',80,.6,6)};
const conAliado=f=>(m,tg,p)=>{const al=aliadoDe(m);if(!al||al.enter>0)return fallo(m);return f(m,al,tg,p)};
const DOBLES_MOV={
 'follow-me':{f:m=>ponCentro(m),w:m=>{const al=aliadoDe(m);return!al||m.centroT>T?0:al.hp/al.max<.5?1.2:.4}},
 'rage-powder':{f:m=>ponCentro(m,true),w:m=>{const al=aliadoDe(m);return!al||m.centroT>T?0:al.hp/al.max<.5?1.2:.4}},
 'spotlight':{f:conAliado((m,al)=>ponCentro(al)),w:m=>aliadoDe(m)?.15:0},
 'helping-hand':{f:conAliado((m,al)=>{al.refuerzoT=T+DOB_CFG.refuerzo;al.refuerzoN=null;avD(al,'¡Refuerzo!');ring(al.x,al.y-20,'#fde047',70,.5,6)}),w:m=>{const al=aliadoDe(m);return al&&!(al.refuerzoT>T)?.7:0}},
 'after-you':{f:conAliado((m,al)=>{al.cd=0;if(al.pi!=null&&al.mc)al.mc[al.pi]=0;avD(al,'¡Le cede el paso!')}),w:m=>{const al=aliadoDe(m);return al&&al.cd>1?.4:0}},
 'quash':{f:(m,tg)=>{if(!tg||tg.side===m.side)return fallo(m);tg.cd=Math.max(0,tg.cd||0)+DOB_CFG.ultimo;avD(tg,'¡Actuará el último!','#cbd5e1')},w:()=>.3},
 'ally-switch':{f:conAliado((m,al)=>{for(const k of['x','y','slot'])[m[k],al[k]]=[al[k],m[k]];burst(m.x,m.y-20,'#a78bfa',14,160,true);burst(al.x,al.y-20,'#a78bfa',14,160,true);avD(m,'¡Cambio de banda!','#c4b5fd')}),w:()=>.15},
 'instruct':{f:conAliado((m,al)=>{const v=al.pi!=null&&al.mv[al.pi];if(!v||!al.last)return fallo(m);al.plan=v;al.cd=0;al.mc[al.pi]=0;avD(al,'¡Repite '+v.n+'!')}),w:m=>{const al=aliadoDe(m);return al&&al.last&&al.last.cat!=='sta'?.5:0}},
 'aromatic-mist':{f:conAliado((m,al)=>stg(al,{spd:1})),w:m=>aliadoDe(m)?.3:0},
 'coaching':{f:conAliado((m,al)=>stg(al,{atk:1,def:1})),w:m=>aliadoDe(m)?.5:0},
 'decorate':{f:conAliado((m,al)=>stg(al,{atk:2,spa:2})),w:m=>aliadoDe(m)?.7:0},
 'wide-guard':{f:m=>{campo.vastaT=campo.vastaT||[0,0];campo.vastaT[m.side]=T+DOB_CFG.guardia;avD(m,'¡Vasta Guardia!','#93c5fd');for(const x of vivosLado(m.side))ring(x.x,x.y-20,'#60a5fa',70,.5,6)},
  w:m=>rivalesDe(m).some(r=>r.mv.some(v=>typeof AREA_RIV!=='undefined'&&(AREA_RIV.has(v.key)||AREA_TODOS.has(v.key))))?.4:0},
};
// Ejecución (solo en 2v2) y protecciones de grupo que alcanzan al aliado
{const s0=applySt;applySt=function(m,tg,p){const D=p&&DOBLES_MOV[p.key];
 if(dob()&&D&&!p._area){D.f(m,tg,p);return}
 const r=s0(m,tg,p);
 if(dob()&&p&&!p._area){const al=aliadoDe(m);if(al){
  if(p.key==='quick-guard'&&m.vol&&m.vol.qg)aplicarEst(al,'qg',m,true);
  else if(p.key==='crafty-shield'&&m.vol&&m.vol.cs)aplicarEst(al,'cs',m,true);
  else if(p.key==='mat-block'&&m.prot)protege(al,'protect')}}
 return r}}
// IA: cuándo le apetece usarlos
{const w0=wt;wt=function(m,v,i){const D=v&&DOBLES_MOV[v.key];if(dob()&&D){if(m.mc[i]>0||(m.vol&&m.vol.taunt))return 0;return D.w(m,m.tg)}return w0(m,v,i)}}
// Redirección (Señuelo, Polvo Ira, Foco): los rivales apuntan al "centro de atención"
function ignoraCentro(m,c){return m.hab==='stalwart'||m.hab==='propeller-tail'||(c.centroPolvo&&(m.types.includes('leaf')||m.hab==='overcoat'||m.obj==='safety-goggles'))}   // Acérrimo y Hélice Caudal no se dejan atraer
{const u0=upM;upM=function(m,dt){if(dob()&&!m.dead&&!m.lab&&!m.sc&&!(m.lw>0)&&!(m.lunge>0)){
  const c=rivalesDe(m).find(r=>r.centroT>T&&!ignoraCentro(m,r));
  if(c&&m.tg!==c){m.tg=c;m.tgT=T+.5;if(m.ctrl==='jugador'&&typeof JUG!=='undefined')JUG.obj=c}}
 return u0(m,dt)}}
// Refuerzo (x1,5 al siguiente ataque de daño) y Vasta Guardia (para los ataques en área)
{const h0=hit;hit=function(tg,dm,t,o,e){
 if(dob()&&tg&&o&&tg!==o&&o.last&&typeof AREA_RIV!=='undefined'&&(AREA_RIV.has(o.last.key)||AREA_TODOS.has(o.last.key))&&campo.vastaT&&T<campo.vastaT[tg.side]){
  txt.push({x:tg.x,y:tg.y-50,s:'¡Vasta Guardia!',c:'#93c5fd',l:1,sm:1});ring(tg.x,tg.y-20,'#60a5fa',60,.4,5);return}
 if(o&&o.refuerzoT>T&&o.last&&o.last.cat!=='sta'){if(o.refuerzoN==null)o.refuerzoN=o.atkN;if(o.refuerzoN===o.atkN)dm*=1.5;else o.refuerzoT=0}
 return h0(tg,dm,t,o,e)}}
// Cada ataque nuevo cuenta (para Refuerzo); dobles-area.js también lo usa
{const a0=atk;atk=function(m){m.atkN=(m.atkN||0)+1;return a0(m)}}
// Z de Señuelo / Polvo Ira: centro de atención de verdad
{const e0=efectoZ;efectoZ=function(m,k){e0(m,k);if(dob()&&ZEST[k]==='atencion'&&!m.dead)ponCentro(m,k==='rage-powder')}}
// Maxiataques y G-Max "para los aliados"
{const f0=efMax;efMax=function(t){const f=f0(t),E=MAX_EF[t];return(o,g)=>{f(o,g);if(dob()&&E&&E[0]==='y'){const al=aliadoDe(o);if(al)stg(al,E[1])}}}}
{const c=GMX[68],f=c.ef;c.ef=(o,g)=>{f(o,g);const al=dob()&&aliadoDe(o);if(al)aplicarEst(al,'focus',o,true)}}
{const c=GMX[869],f=c.ef;c.ef=(o,g)=>{f(o,g);const al=dob()&&aliadoDe(o);if(al&&al.hp<al.max){const h=Math.round(al.max/6);al.hp=Math.min(al.max,al.hp+h);txt.push({x:al.x,y:al.y-40,s:'+'+h,c:'#4ade80',l:1})}}}
