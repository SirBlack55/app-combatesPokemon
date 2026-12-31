// MOVIMIENTOS Z EXCLUSIVOS y ULTRAESTALLIDO. Va DESPUÉS de movimientos-z.js. Las animaciones están en js/ataques/z/zx-*.js (una por movimiento).
//  · Cada cristal exclusivo sirve a un Pokémon concreto y convierte UN ataque concreto en su movimiento Z (Pikastal Z: Placaje Eléctrico → Pikavoltio Letal...).
//  · Cuenta como el Z del combate: o un Z normal o uno exclusivo (uno por equipo y combate, igual que antes).
//  · Efectos propios: Surfeo Galvánico paraliza · Cólera del Guardián quita el 75 % de los PS actuales · Novena Potencia +2 a todo (no golpea)
//    Supernova Original deja Campo Psíquico · Estruendo Implacable +1 a todo · Tempestad Rocosa quita el terreno · Gigarrayo Fulminador críticos fáciles
//    Embestida Solar, Deflagración Lunar y Fotodestrucción Apocalíptica (y Meteoimpacto, Rayo Umbrío y Fotogeyser) ignoran las habilidades del rival.
//  · Ultraestallido: Necrozma Melena Crepuscular / Alas del Alba con el Ultranecrostal Z se transforma en Ultra-Necrozma (cinemática, una vez por combate,
//    no gasta la Mega del equipo). Botón MEGA (pone ULTRA) o tecla M. La IA lo hace nada más entrar.
const CAP_PIKA=[10094,10095,10096,10097,10098,10099,10148,10160];   // Pikachu con gorra
const esCap=m=>CAP_PIKA.includes(idPoke(m))||/-cap$/.test(nomB(m));
const esForma=(m,id,nom)=>idPoke(m)===id||nomB(m)===nom||m.forma===nom||m.megaF===nom;
const esUltra=m=>esForma(m,10157,'necrozma-ultra');
const ZX={   // cristal: datos
 'pikanium-z':{n:'Pikastal Z',quien:'Pikachu',es:m=>especieDe(m)===25&&!esCap(m),base:'volt-tackle',key:'catastropika',zn:'Pikavoltio Letal',t:'elec',p:210,cat:'phy'},
 'pikashunium-z':{n:'Pikashustal Z',quien:'Pikachu con gorra',es:esCap,base:'thunderbolt',key:'10-000-000-volt-thunderbolt',zn:'Gigarrayo Fulminador',t:'elec',p:195,cat:'spe',cr:2},
 'aloraichium-z':{n:'Alo-Raichustal Z',quien:'Raichu de Alola',es:m=>esForma(m,10100,'raichu-alola'),base:'thunderbolt',key:'stoked-sparksurfer',zn:'Surfeo Galvánico',t:'elec',p:175,cat:'spe',
  ef(o,g){if(g&&!g.dead)aplicarEst(g,'par',o,true)}},
 'decidium-z':{n:'Decidustal Z',quien:'Decidueye',es:m=>especieDe(m)===724,base:'spirit-shackle',key:'sinister-arrow-raid',zn:'Lluvia de Flechas Sombrías',t:'ghost',p:180,cat:'phy'},
 'incinium-z':{n:'Incinerostal Z',quien:'Incineroar',es:m=>especieDe(m)===727,base:'darkest-lariat',key:'malicious-moonsault',zn:'Hiper Plancha Oscura',t:'dark',p:180,cat:'phy'},
 'primarium-z':{n:'Primastal Z',quien:'Primarina',es:m=>especieDe(m)===730,base:'sparkling-aria',key:'oceanic-operetta',zn:'Sinfonía de la Diva Marina',t:'water',p:195,cat:'spe'},
 'tapunium-z':{n:'Tapustal Z',quien:'los Tapus',es:m=>[785,786,787,788].includes(especieDe(m)),base:'natures-madness',key:'guardian-of-alola',zn:'Cólera del Guardián',t:'fairy',p:1,cat:'spe',fx:{k:'guardian'}},
 'marshadium-z':{n:'Marshadostal Z',quien:'Marshadow',es:m=>especieDe(m)===802,base:'spectral-thief',key:'soul-stealing-7-star-strike',zn:'Constelación Robaalmas',t:'ghost',p:195,cat:'phy'},
 'snorlium-z':{n:'Snorlastal Z',quien:'Snorlax',es:m=>especieDe(m)===143,base:'giga-impact',key:'pulverizing-pancake',zn:'Arrojo Intempestivo',t:'normal',p:210,cat:'phy'},
 'eevium-z':{n:'Eeveestal Z',quien:'Eevee',es:m=>especieDe(m)===133,base:'last-resort',key:'extreme-evoboost',zn:'Novena Potencia',t:'normal',p:0,cat:'spe',st:1,
  ef(o){stg(o,{atk:2,def:2,spa:2,spd:2,spe:2})}},
 'mewnium-z':{n:'Mewstal Z',quien:'Mew',es:m=>especieDe(m)===151,base:'psychic',key:'genesis-supernova',zn:'Supernova Original',t:'psychic',p:185,cat:'spe',
  ef(o){campoHab('te','psy',o)}},
 'kommonium-z':{n:'Kommostal Z',quien:'Kommo-o',es:m=>especieDe(m)===784,base:'clanging-scales',key:'clangorous-soulblaze',zn:'Estruendo Implacable',t:'dragon',p:185,cat:'spe',
  ef(o){stg(o,{atk:1,def:1,spa:1,spd:1,spe:1})}},
 'lycanium-z':{n:'Lycanrostal Z',quien:'Lycanroc',es:m=>especieDe(m)===745,base:'stone-edge',key:'splintered-stormshards',zn:'Tempestad Rocosa',t:'rock',p:190,cat:'phy',
  ef(o){if(campo.te){campo.te=null;txt.push({x:o.x,y:o.y-56,s:'¡El terreno desaparece!',c:'#fde68a',l:1.3,sm:1})}}},
 'mimikium-z':{n:'Mimikyustal Z',quien:'Mimikyu',es:m=>especieDe(m)===778,base:'play-rough',key:'lets-snuggle-forever',zn:'Somanta Amistosa',t:'fairy',p:190,cat:'phy'},
 'lunalium-z':{n:'Lunalastal Z',quien:'Lunala y Necrozma Alas del Alba',es:m=>especieDe(m)===792||esForma(m,10156,'necrozma-dawn'),base:'moongeist-beam',key:'menacing-moonraze-maelstrom',zn:'Deflagración Lunar',t:'ghost',p:200,cat:'spe'},
 'solganium-z':{n:'Solgaleostal Z',quien:'Solgaleo y Necrozma Melena Crepuscular',es:m=>especieDe(m)===791||esForma(m,10155,'necrozma-dusk'),base:'sunsteel-strike',key:'searing-sunraze-smash',zn:'Embestida Solar',t:'steel',p:200,cat:'phy'},
 'ultranecrozium-z':{n:'Ultranecrostal Z',quien:'Ultra-Necrozma',es:esUltra,base:'photon-geyser',key:'light-that-burns-the-sky',zn:'Fotodestrucción Apocalíptica',t:'psychic',p:200,cat:'spe',fx:{k:'stat',mx:1}},
};
for(const[k,X]of Object.entries(ZX))OBJ_EQ[k]={n:X.n,i:'💠',g:'Cristal Z',d:k==='ultranecrozium-z'
 ?'Necrozma Melena Crepuscular o Alas del Alba hace el Ultraestallido (Ultra-Necrozma) y su Fotogeyser pasa a ser Fotodestrucción Apocalíptica.'
 :`Una vez por combate, ${X.quien} convierte su ${(AtaquesDatos.api(X.base)||{names:[{name:X.base.replace(/-/g,' ')}]}).names[0].name} en ${X.zn}.`};
// Ataques que ignoran las habilidades del rival (como Rompemoldes)
const ROMPE_MOV=new Set(['sunsteel-strike','moongeist-beam','photon-geyser','searing-sunraze-smash','menacing-moonraze-maelstrom','light-that-burns-the-sky']);
{const f0=fuentesH;fuentesH=function(m){const r=f0(m),A=H_ATQ;
 if(A&&A!==m&&A.side!==m.side&&A.last&&ROMPE_MOV.has(A.last.key)&&!A.habOff){const h=m.hab&&HAB[m.hab];return r.filter(E=>!(E===h&&E.rompible))}
 return r}}
// Cólera del Guardián: el 75 % de los PS que le quedan al rival
{const d0=danoEsp;danoEsp=function(fx,o,tg){if(fx&&fx.k==='guardian')return Math.max(1,Math.round(tg.hp*.75));return d0(fx,o,tg)}}
// Qué ataque se convierte: con un cristal exclusivo solo vale su ataque concreto (y solo para su Pokémon)
{const o0=opcionZ;opcionZ=function(m){const X=m&&m.obj&&ZX[m.obj];if(!X)return o0(m);if(!X.es(m))return null;
 const i=m.mv.findIndex((v,j)=>v&&v.key===X.base&&!v.z&&!(m.mc[j]>900));return i<0?null:{i,t:X.t,x:m.obj}}}
function movZX(v,X){return{...v,n:X.zn,key:X.key,t:X.t,p:X.p,cat:X.cat,cu:'zx-'+X.key,z:1,zx:1,acc:0,r:999,tk:0,c:1,sec:null,fx:X.fx,cr:X.cr||0,zSt:X.st||0,zEf:X.ef||null,dt:null,rep:null,hits:null}}
{const u0=usarZ;usarZ=function(m){if(!puedeZ(m))return false;const O=opcionZ(m);if(!O.x)return u0(m);
 const X=ZX[O.x],z=movZX(m.mv[O.i],X);zUsado[m.side]=1;m.zYa=1;log(`${TY[m.t].n} usa su Poder Z`);
 MEGA_ANIM={m,f:null,t:0,dur:Z_CFG.dur,cambio:Z_CFG.cambio,hecho:false,tipo:'forma',temaObj:temaZ(X.t,X.zn),grietas:grietas(),pt:[],aplica:()=>{},
  alFinal:()=>{if(m.dead||over)return;m.plan=z;m.pi=O.i;m.cd=0;atk(m)}};
 return true}}
// Botón Z: el nombre del movimiento exclusivo
{const v0=mvui;mvui=function(){v0();if(typeof zBtn!=='undefined'&&zBtn){const m=typeof jugador==='function'&&jugador(),o=m&&puedeZ(m)&&opcionZ(m);if(o&&o.x)zBtn.title='Movimiento Z: '+ZX[o.x].zn+' (Z)'}}}

// ---- ULTRAESTALLIDO ----
const esFusion=m=>esForma(m,10155,'necrozma-dusk')||esForma(m,10156,'necrozma-dawn');
function puedeUltra(m){return!!(m&&m.obj==='ultranecrozium-z'&&!m.dead&&!m.lab&&!(m.enter>0)&&!m.ultraYa&&!m.megaF&&!over&&!MEGA_ANIM&&!m.sc&&!(m.lunge>0)&&esFusion(m))}
function ultraestallido(m){if(!puedeUltra(m))return false;const f='necrozma-ultra';
 m.ultraYa=1;m.megaYa=1;if(m.u)m.u.mega=f;cargaForma(f);cargaForma(idPoke(m));
 MEGA_ANIM={m,f,t:0,dur:MEGA_CFG.dur,cambio:MEGA_CFG.cambio,hecho:false,tipo:'forma',tema:'ultra',grietas:grietas(),pt:[],aplica:()=>aplicaMega(m,f,true)};
 log(`${TY[m.t].n} hace el Ultraestallido`);return true}
// Usa el botón y la tecla de la Mega (y la IA de la Mega, que lo hace nada más entrar)
{const p0=puedeMega;puedeMega=function(m){return puedeUltra(m)||p0(m)}}
{const e0=megaEvoluciona;megaEvoluciona=function(m){if(puedeUltra(m))return ultraestallido(m);return e0(m)}}
{const v0=mvui;mvui=function(){v0();if(typeof megaBtn!=='undefined'&&megaBtn){const m=typeof jugador==='function'&&jugador(),u=!!(m&&puedeUltra(m));
 megaBtn.textContent=u?'ULTRA':'MEGA';megaBtn.title=u?'Ultraestallido (M)':'Megaevolucionar (M)'}}}
// Cinemática: la luz que Necrozma había robado le desborda (diseño propio)
TEMAS.ultra={col:['#fde047','#ffffff','#fef3c7','#a5f3fc','#facc15'],fondo:'#05040a',lejos:1,
 s1:n=>`¡La luz desborda a ${n}!`,s2:()=>'¡Ha aparecido Ultra-Necrozma!',
 antes(t,A,CY){if(t<.3||t>A.cambio+.1)return;const u=Math.min(1,(t-.3)/1.6);   // haces de luz que convergen
  for(let i=0;i<16;i++){const a=i/16*PI*2+t*.5,L=420*(1-u)+60;cx.globalAlpha=.5*u;cx.strokeStyle=this.col[i%5];cx.lineWidth=i%2?3:6;cx.beginPath();cx.moveTo(Math.cos(a)*L,Math.sin(a)*L*.7+CY);cx.lineTo(Math.cos(a)*30,Math.sin(a)*20+CY);cx.stroke()}
  cx.globalAlpha=.6*u;cx.fillStyle='#1e1b4b';poligono(6,70+Math.sin(t*8)*4,t,CY);cx.fill();cx.strokeStyle='#fde047';cx.lineWidth=2;cx.stroke()},   // el prisma oscuro que se rompe
 encima(t,A,CY){esfera(t,A,CY,'rgba(253,224,71,.8)','rgba(255,255,255,0)')},
 emblema(t,u,CY){cx.save();cx.translate(0,CY);cx.rotate(t*.6);for(let i=0;i<8;i++){cx.rotate(PI/4);cx.fillStyle=i%2?'#fde047':'#fff';cx.beginPath();cx.moveTo(-12,-40);cx.lineTo(0,-(120+u*18));cx.lineTo(12,-40);cx.fill()}
  cx.fillStyle='#fef9c3';poligono(8,34,0,0);cx.fill();cx.restore()}};
