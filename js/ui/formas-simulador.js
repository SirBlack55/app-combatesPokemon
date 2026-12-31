// FORMAS de cada Pokémon del simulador: regionales, Magearna Color Vetusto, Tatsugiri, Meowstic hembra, Rotom, Oricorio…, y las solo de aspecto: Unown, Vivillon, Alcremie, Arceus…
// Aquí se buscan y se preparan; se eligen en la ficha (js/ui/ficha.js). Las Mega, Gigamax y Primigenias no salen (tienen su propia mecánica en combate).
// Las formas que en los juegos solo existen en combate salen marcadas. Va DESPUÉS de pokeapi.js.
const ESPC={},COSC={};
const DE_COMBATE=/-(zen|blade|school|busted|noice|gulping|gorging|hangry|hero|sunny|rainy|snowy|pirouette|terastal|stellar|complete|ultra|crowned|ash|eternamax|primal)$|^minior-(?!.*meteor)/;
const OCULTAS=/-(mega|mega-[a-z]+|gmax|primal|totem.*)$/;
const bonito=n=>n.replace(/-/g,' ').replace(/^./,c=>c.toUpperCase());
async function variedades(esp){if(ESPC[esp])return ESPC[esp];
 const s=await jf(API+'pokemon-species/'+esp);
 return ESPC[esp]=s.varieties.map(v=>({id:idOf(v.pokemon.url),n:v.pokemon.name,def:v.is_default})).filter(v=>!OCULTAS.test(v.n))}
async function formaCosmetica(baseKey,nombre){const key=baseKey+'~'+nombre;if(TY[key])return key;
 const f=COSC[nombre]||(COSC[nombre]=await jf(API+'pokemon-form/'+nombre)),Y=TY[baseKey],S=f.sprites||{},fi=new Image(),bi=new Image();
 if(S.front_default)fi.src=S.front_default;if(S.back_default)bi.src=S.back_default;
 const ty=(f.types||[]).map(x=>TN[x.type.name]||'normal');
 TY[key]={...Y,n:nombreConForma(nombre,(DEX[Y.esp]||Y).n),img:S.front_default||Y.img,fi:S.front_default?fi:Y.fi,bi:S.back_default?bi:Y.bi,types:ty.length?ty:Y.types,apiN:Y.apiN,esp:Y.esp,idp:Y.idp||parseInt(String(baseKey).slice(1)),cos:Y.cos};
 return key}
// Las formas que puede tener el Pokémon de una casilla del equipo: [{v (para conForma), n, img, act (la que tiene), cos (solo de aspecto), pelea (solo en combate en los juegos)}], o [] si no hay más que una
async function formasDe(o){const y=TY[o.t],base=String(o.t).split('~')[0],B=TY[base]||y,esp=B.esp||parseInt(base.slice(1));if(!esp)return[];
 const V=await variedades(esp),idB=B.idp||parseInt(base.slice(1)),cos=(B.cos||[]).filter(n=>n!==B.apiN),act=String(o.t).includes('~')?'c:'+String(o.t).split('~')[1]:'v:'+idB;
 if(V.length<=1&&!cos.length)return[];
 const R=V.length>1?V.map(v=>({v:'v:'+v.id,n:v.n,def:v.def,img:SPR+v.id+'.png',pelea:DE_COMBATE.test(v.n)})):[{v:'v:'+idB,n:B.apiN||y.n,def:true,img:B.img}];
 for(const n of cos)R.push({v:'c:'+n,n,cos:1,img:`${SPR}${esp}-${n.replace(/^[^-]+-/,'')}.png`});
 for(const f of R)f.act=f.v===act;return R}
// La misma casilla con otra forma. Conserva los ataques si la forma puede aprender los mismos
async function conForma(o,v){const[k,x]=v.split(/:(.+)/),base=String(o.t).split('~')[0],t=k==='v'?await loadSp(+x):await formaCosmetica(base,x);
 const r={...o,t,s:String(t).split('~')[0]===base?[...o.s]:[...TY[t].ds]},api=TY[t].apiN||'';if(/-female/.test(api))r.genero='F';else if(/-male/.test(api))r.genero='M';return r}
// Habilidades de la forma elegida (Zygarde 10 % con Agrupamiento, formas regionales...): las de la PokéAPI de esa forma, no las de la especie
if(typeof HabCarta!=='undefined'){const o0=HabCarta.opciones;HabCarta.opciones=function(id){
 const y=TY['p'+id]||Object.values(TY).find(x=>x.idp===id&&x.habs);if(y&&y.habs&&(y.habs.n.length||y.habs.o))return{n:[...y.habs.n],o:y.habs.o};
 const r=o0(id);if(r)return r;const e=y&&y.esp;return e?o0(e):null}}
