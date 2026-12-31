// MUNDO MISTERIOSO · EL GREMIO: rangos y misiones (solo cuentas, sin pantallas: esas están en pantallas-md.js).
//  · GremioMD.rango(puntos) → {i,n,p,col,sig} el rango y el siguiente · alcanzado(puntos,'Bronce')
//  · GremioMD.tablon(gremio) deja puesto el tablón de hoy (5 misiones al azar que cambian cada día). Devuelve true si es nuevo: hay que guardar
//  · Misión: {id,tipo:'rescate'|'entrega'|'derrotar',maz,piso,cliente,obj,n,est (1 a 5 estrellas),premio:{dinero,obj,puntos}}
const GremioMD=(()=>{
const RANGOS=[   // n = nombre · p = puntos para llegar · col = color, luz y sombra de su medalla
 {n:'Normal',p:0,col:['#9aa3b8','#d9deea','#626b82']},{n:'Bronce',p:50,col:['#cf7f3e','#f6bf92','#8a4b1e']},{n:'Plata',p:150,col:['#b4c3dd','#f4f8ff','#7585a8']},
 {n:'Oro',p:300,col:['#ffc53d','#fff0a8','#cf861f']},{n:'Diamante',p:600,col:['#58cdf5','#d2f5ff','#2a86c0']},{n:'Maestro',p:1000,col:['#ab66f2','#e4c8ff','#6a32b0']}];
const MAX_ACTIVAS=4,AL_DIA=5,PREMIOS=['aranja','aranja','manzanaG','cura','explosiva','zidra','elixir','revivir'],ENTREGAS=['manzana','aranja','gravilla','cura'];
function rango(p){let i=0;while(i<RANGOS.length-1&&p>=RANGOS[i+1].p)i++;return{i,...RANGOS[i],sig:RANGOS[i+1]||null}}
const alcanzado=(p,n)=>{const r=RANGOS.find(x=>x.n===n);return!r||p>=r.p};
const hoy=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function genera(puntos){
 const azar=l=>l[Math.floor(Math.random()*l.length)],ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 const maz=azar(MAZMORRAS.filter(m=>!m.rango||alcanzado(puntos,m.rango))),tipo=azar(['rescate','rescate','entrega','derrotar']),piso=ri(tipo==='derrotar'?1:2,maz.jefe?maz.pisos-1:maz.pisos);   // en el piso del jefe no hay misiones
 const pool=maz.enemigos.filter(([,p])=>p<=piso).map(([id])=>id),est=Math.min(5,Math.ceil(piso*5/maz.pisos));
 return{id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),tipo,maz:maz.id,piso,cliente:azar(pool),obj:tipo==='entrega'?azar(ENTREGAS):null,
  n:tipo==='derrotar'?ri(4,8):0,est,premio:{dinero:ri(8,14)*10*est,obj:Math.random()<.7?azar(PREMIOS.slice(0,3+est)):null,puntos:5+est*5}}}
function tablon(G){if(G.tablon&&G.tablon.fecha===hoy())return false;G.tablon={fecha:hoy(),lista:Array.from({length:AL_DIA},()=>genera(G.puntos))};return true}
return{RANGOS,MAX_ACTIVAS,rango,alcanzado,hoy,genera,tablon};
})();
