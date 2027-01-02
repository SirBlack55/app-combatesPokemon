// CARTAS MEGA, GIGA Y TERA: las únicas cartas del gacha que se transforman en combate. Código PURO: sin red ni DOM.
//   carta.tr = {mega:'charizardite-x'} | {giga:1} | {tera:'elec'}        (las demás no llevan nada y no se transforman nunca)
//  · Salen de los banners: su entrada en `destacados` o en `pool` lleva el mismo tr. {id:4,arq:'fisico',tr:{mega:'charizardite-x'}} es un Charmander que megaevolucionará al llegar a Charizard.
//  · Mega: solo cuando es el Pokémon de esa megapiedra. No ocupa el hueco del objeto.  · Giga: cualquiera se dinamaxiza y, si tiene forma Gigamax (GMX, js/combate/gigamax.js), la toma.
//  · Tera: desde el primer día, con el teratipo de la carta (las claves de los tipos del juego: 'elec', 'steel'…).
//  · Un rival de un evento lleva lo mismo y, además, prob: en cuántos combates la usa. {esp:130,nivel:60,tr:{mega:'gyaradosite',prob:.5}} lo hace en la mitad. Sin prob, también.
//  · En pantalla se llaman Carta Mega, Carta Giga y Carta Tera; «especial» no, porque así se llama un arquetipo.
// Usa MEGA y PRIMAL (js/combate/megas.js), GMX, EVOLUCIONES, DEX y NT cuando se le pregunta: da igual en qué orden se carguen.
const CartaTr=(()=>{
  const PROB=.5,CORTO={mega:'Mega',giga:'Giga',tera:'Tera'};
  const clase=tr=>!tr?'':tr.mega?'mega':tr.giga?'giga':tr.tera?'tera':'';
  const corto=tr=>CORTO[clase(tr)]||'',nombre=tr=>tr?'Carta '+corto(tr):'';
  const igual=(a,b)=>clase(a)===clase(b)&&(!a||a.mega===b.mega&&a.tera===b.tera);
  const nom=id=>DEX[id]?DEX[id].n:'#'+id,tipo=t=>t==='stellar'?'Astral':NT[t]||t;
  const piedra=tr=>tr&&tr.mega?MEGA[tr.mega]||PRIMAL[tr.mega]||null:null;   // [especie, forma, nombre de la piedra]
  const esPiedra=k=>!!(k&&(typeof MEGA!=='undefined'&&MEGA[k]||typeof PRIMAL!=='undefined'&&PRIMAL[k]));
  // Todo en lo que puede acabar convirtiéndose una especie
  function futuro(id){const s=new Set(),p=[id];while(p.length)for(const e of EVOLUCIONES[p.pop()]||[])if(!s.has(e.a)){s.add(e.a);p.push(e.a)}return[...s]}
  // 'charizard-mega-x' → 'Mega-Charizard X' · 'groudon-primal' → 'Groudon Primigenio'
  const nomMega=S=>{const m=/-mega(?:-([a-z]))?$/.exec(S[1]);return m?`Mega-${nom(S[0])}${m[1]?' '+m[1].toUpperCase():''}`:nom(S[0])+' Primigenio'};

  // Qué le pasa a una carta (o a un rival) al transformarse: {lista (ya puede), de (quién se transforma), a (cómo se llama entonces), forma (su clave en la PokéAPI, si cambia de aspecto), cuando (en qué tiene que convertirse antes)}
  function dato(id,tr){
    const k=clase(tr);if(!k)return null;
    if(k==='mega'){const S=piedra(tr);if(!S)return null;const ya=S[0]===id;return{lista:ya,de:S[0],a:nomMega(S),forma:S[1],cuando:ya?'':futuro(id).includes(S[0])?nom(S[0]):null}}
    if(k==='tera')return{lista:true,de:id,a:`${nom(id)} de tipo ${tipo(tr.tera)}`,forma:null,cuando:''};
    const F=GMX[id]?[id]:futuro(id).filter(x=>GMX[x]),ya=!!GMX[id];
    return{lista:true,de:F[0]||id,a:F.length?nom(F[0])+' Gigamax':nom(id)+' Dinamax',forma:F.length?GMX[F[0]].f:null,cuando:ya||!F.length?'':F.map(nom).join(' o ')};
  }
  // Lo mismo, contado al jugador
  function explica(id,tr){
    const d=dato(id,tr),k=clase(tr),uno=' Solo puede hacerlo uno de tu equipo en cada combate.';if(!d)return'';
    if(k==='mega')return d.lista?`En combate megaevoluciona en ${d.a}.${uno}`:d.cuando?`Cuando sea ${d.cuando}, podrá megaevolucionar en ${d.a}.`:`Solo puede megaevolucionar siendo ${nom(d.de)}.`;
    if(k==='tera')return`En combate se teracristaliza: pasa a ser de tipo ${tipo(tr.tera)} y pega más fuerte con sus ataques de ese tipo.${uno}`;
    return`En combate se ${d.forma&&!d.cuando?'gigamaxiza':'dinamaxiza'}: crece, dobla sus PS y lanza tres Maxiataques.${d.cuando?` Cuando sea ${d.cuando}, lo hará con su forma Gigamax.`:''}${uno}`;
  }
  // Lo que se avisa de un rival. v = 'a veces ' o, si lo hace siempre, nada
  const avisa=(id,tr,v='a veces ')=>({mega:`${nom(id)} ${v}megaevoluciona`,giga:`${nom(id)} ${v}se ${GMX[id]?'gigamaxiza':'dinamaxiza'}`,tera:`${nom(id)} ${v}se teracristaliza${tr&&DEX[id].t.join()!==tr.tera?` y pasa a ser de tipo ${tipo(tr.tera)}`:''}`}[clase(tr)]||'');

  // Lo que se añade a su casilla del combate (js/modos/simulador.js). mec = qué puede usar (js/combate/permisos.js). Los movimientos Z ya piden su cristal: se dejan
  function casilla(tr,si=true){
    const k=si?clase(tr):'';
    return k==='mega'?{mec:{z:1,mega:1},piedra:tr.mega}:k==='giga'?{mec:{z:1,dmx:1},gmax:true}:k==='tera'?{mec:{z:1,tera:'ya'},tera:tr.tera}:{mec:{z:1}};
  }
  const casillaRival=(tr,rng=Math.random)=>casilla(tr,!!tr&&rng()<(tr.prob??PROB));   // no siempre la usa

  return{PROB,clase,corto,nombre,igual,piedra,esPiedra,dato,explica,avisa,casilla,casillaRival};
})();
if(typeof module!=='undefined')module.exports=CartaTr;
