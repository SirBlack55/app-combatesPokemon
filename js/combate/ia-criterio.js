// CRITERIO DE LA IA: entre sus ataques de daño, cuanto más daño espera hacer con uno, más probable es que lo use (antes iban casi a suertes).
// Cuenta la potencia (y los golpes), la precisión, la eficacia, el STAB, Ataque contra Defensa, lo que quita un % de los PS y las habilidades que anulan
// el ataque. Los de estado siguen pesando lo de siempre (js/combate/ia.js). Va DESPUÉS de todos los archivos que envuelven wt().
const IA_CFG={criterio:3};   // 0 = como antes, sin mirar el daño · 3 = casi siempre el mejor, sin ser siempre el mismo
// PS que espera quitarle m a su rival con el ataque v (0 = no le haría nada)
function danoEsperado(m,v){const t=m.tg;if(!t||!v||v.cat==='sta')return 0;const f=v.fx||{},acc=v.acc?v.acc/100:1;
 if(f.k==='dormido'&&!(t.ail&&t.ail.k==='slp'))return 0;                            // Comesueños
 if(f.k==='sinc'&&!m.types.some(x=>t.types.includes(x)))return 0;                   // Sincrorruido
 if(f.k==='pot'&&f.f==='stk'&&!m.stk)return 0;                                     // Escupir sin Reserva
 const ef=efTipo(v.t,t);if(!ef)return 0;
 const l0=m.last;m.last=v;let nada;try{nada=gancho('absorbe',t,m,v.t,{cat:v.cat},false)}finally{m.last=l0}if(nada)return 0;
 let d;if(f.k==='fijo')d=t.max*((f.pct||.2)+(f.max||f.pct||.2))/2;else if(f.k==='mitad')d=t.hp/2;else if(f.k==='ohko')d=t.hp;else if(f.k==='igualar')d=Math.max(0,t.hp-m.hp);else{
  let p=v.p||50;if(f.k==='pot'&&f.f==='estado'&&t.ail)p*=2;
  const g=v.hits?(v.hits[0]+v.hits[1])/2*(v.ramp?2:1):1,fi=v.cat==='phy';
  d=.4*p*g*ef*(m.types.includes(v.t)?1.5:1)*stat(m,fi?'atk':'spa')/Math.max(1,stat(t,fi?'def':'spd'))}
 return Math.min(d,t.hp*1.1)*acc}   // pasarse de los PS que le quedan no vale más
{const w0=wt;wt=function(m,v,i){const w=w0(m,v,i);if(!w||!v||v.cat==='sta'||!IA_CFG.criterio||!m.tg)return w;
 let mx=0;for(const x of m.mv)if(x&&x.cat!=='sta')mx=Math.max(mx,danoEsperado(m,x));
 return mx?w*Math.pow(danoEsperado(m,v)/mx,IA_CFG.criterio):w}}
