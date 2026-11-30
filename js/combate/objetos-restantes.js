// ÚLTIMOS OBJETOS EQUIPABLES. Va DESPUÉS de objetos-extra.js.
//  · Brazal Firme y las 6 pesas de poder: en los juegos dan puntos de esfuerzo; en combate, al llevarlos, la Velocidad baja a la mitad.
//  · OBJ_SIN_COMBATE: objetos que la PokéAPI marca como "equipables" pero que no hacen nada en un combate (Poké Balls, medicinas y vitaminas de la mochila,
//    flautas, objetos de crianza o de huir...). La herramienta de habilidades y objetos los enseña aparte, como "sin efecto a propósito".
const pesa=(n,i,d)=>({n,i,g:'Velocidad',d:d||'Su Velocidad baja a la mitad mientras lo lleva.',statMul(m,k){return k==='spe'?.5:1}});
Object.assign(OBJ_EQ,{
 'macho-brace':pesa('Brazal Firme','🏋️'),'power-weight':pesa('Pesa Recia','🏋️'),'power-bracer':pesa('Brazal Recio','🏋️'),'power-belt':pesa('Cinto Recio','🏋️'),
 'power-lens':pesa('Lente Recia','🏋️'),'power-band':pesa('Banda Recia','🏋️'),'power-anklet':pesa('Franja Recia','🏋️'),
});
const OBJ_SIN_COMBATE=new Set(('amulet-coin antidote awakening black-flute blue-flute burn-heal calcium carbos cherish-ball cleanse-tag dire-hit dive-ball dusk-ball '+
 'elixir energy-powder energy-root ether everstone exp-share fluffy-tail fresh-water full-heal full-restore great-ball guard-spec heal-ball heal-powder hp-up '+
 'hyper-potion ice-heal iron lava-cookie lemonade linking-cord luck-incense lucky-egg luxury-ball master-ball max-elixir max-ether max-potion max-revive '+
 'moomoo-milk nest-ball net-ball old-gateau paralyze-heal poke-ball poke-doll potion pp-max pp-up premier-ball protein pure-incense quick-ball rare-candy '+
 'red-flute repeat-ball revival-herb revive sacred-ash safari-ball smoke-ball soda-pop soothe-bell super-potion timer-ball ultra-ball white-flute '+
 'x-accuracy x-attack x-defense x-sp-atk x-sp-def x-speed yellow-flute zinc').split(' '));
