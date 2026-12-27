// EFECTOS PROPIOS DE ALGUNOS ATAQUES. Va DESPUÉS de impacto-estados.js (envuelve atk, wt, secundarios y dotDano).
//  · Salazón (salt-cure): el rival queda en salmuera y pierde PS cada segundo; el doble si es de Agua o Acero.
//  · Tajo Metralla (ceaseless-edge): deja una capa de púas en el lado del rival (hasta tres, como Púas).
//  · Relámpago Súbito (thunderclap): falla si el rival no va a atacar. La IA solo lo elige cuando puede servirle.
const EFEC_CFG={salazon:.02,salazonX:2,dura:15,maxPuas:3,antesDe:.35};   // salazonX = cuánto se multiplica contra Agua y Acero · antesDe = s antes de poder atacar en los que ya cuenta
VOL.sal={n:'En salmuera',c:'#e2e8f0',tag:'SAL',l:EFEC_CFG.dura,dot:EFEC_CFG.salazon};
SEC_X['salt-cure']='sal';SEC_X['ceaseless-edge']='puas';
{const d0=dotDano;dotDano=function(m,f,c){return d0(m,c===VOL.sal.c&&f===VOL.sal.dot&&(m.types||[]).some(t=>t==='water'||t==='steel')?f*EFEC_CFG.salazonX:f,c)}}
{const s0=secundarios;secundarios=function(s,o,tg,d,primero){s0(s,o,tg,d,primero);if(!primero||!s||!s.x)return;
 if(s.x==='sal'&&!tg.dead&&tg.hp>0){if(aplicarEst(tg,'sal',o)&&typeof seVe==='function'&&!ents.some(e=>e.cu==='_salmuera'&&e.o===tg&&e.life>0)&&CUSTOM['_salmuera'])nuevaFx('_salmuera',tg,null,{deco:true,life:9})}
 else if(s.x==='puas'){const l=1-o.side,h=campo.haz[l];if((h.spikes||0)>=EFEC_CFG.maxPuas)return;h.spikes=(h.spikes||0)+1;txt.push({x:tg.x,y:tg.y-74,s:'¡Púas en el campo rival!',c:'#fdba74',l:1.3,sm:1});
  if(CUSTOM['_puas']){const q=ents.find(e=>e.cu==='_puas'&&e.lado===l&&!e.adios);if(q)q.n=Math.max(q.n,h.spikes);else nuevaFx('_puas',o,null,{deco:true,life:9,lado:l,n:h.spikes,v:new Set(mons),G:null})}}}}
// ¿Va a atacar? Tiene elegido un ataque de daño, lo está lanzando, o le falta un suspiro para poder lanzarlo
function vaAtacar(x){if(!x||x.dead||(x.ail&&(x.ail.k==='slp'||x.ail.k==='frz')))return false;
 if(x.plan)return x.plan.cat!=='sta';
 if(x.lw>0||x.lunge>0)return true;if(x.sc)return!!(x.last&&x.last.cat!=='sta');
 return x.cd<=EFEC_CFG.antesDe&&(x.mv||[]).some((v,i)=>v&&v.cat!=='sta'&&!(x.mc&&x.mc[i]>0))}
const SI_ATACA=new Set(['thunderclap']);
{const a0=atk;atk=function(m){const p=m.plan;if(p&&SI_ATACA.has(p.key)&&p.cat!=='sta'&&!m.lab&&!vaAtacar(m.tg)){m.plan={...p,cat:'sta',ef:{nada:1},cu:null,dt:null,rep:null};txt.push({x:m.x,y:m.y-60,s:'¡El rival no iba a atacar!',c:'#cbd5e1',l:1.2,sm:1})}return a0.apply(this,arguments)}}
{const w0=wt;wt=function(m,v,i){return SI_ATACA.has(v.key)&&v.cat!=='sta'&&!vaAtacar(m.tg)?0:w0(m,v,i)}}
