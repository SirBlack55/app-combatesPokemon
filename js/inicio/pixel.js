// ICONOS EN PIXEL ART de la interfaz nueva, escritos con letras. Pixel.dib(filas,{letra:color},escala) devuelve un <svg>.
// Los de aquí abajo valen para cualquier pantalla: Pixel.x, .ajustes, .lapiz, .perfil, .datos, .modos. Va antes de perfil.js e inicio.js.
const Pixel=(()=>{
function dib(filas,col,k=2){const f=filas.trim().split(/\s*\n\s*/),w=Math.max(...f.map(l=>l.length)),P={};
 f.forEach((l,y)=>{for(const m of l.matchAll(/([^.])\1*/g)){const c=col[m[1]];if(c)P[c]=(P[c]||'')+`M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`}});
 return`<svg aria-hidden="true" width="${w*k}" height="${f.length*k}" viewBox="0 0 ${w} ${f.length}" shape-rendering="crispEdges">${Object.entries(P).map(([c,d])=>`<path fill="${c}" d="${d}"/>`).join('')}</svg>`}
return{dib,
x:dib(`xx.....xx
 xxx...xxx
 .xxx.xxx.
 ..xxxxx..
 ...xxx...
 ..xxxxx..
 .xxx.xxx.
 xxx...xxx
 xx.....xx`,{x:'#fff'}),
ajustes:dib(`.....xxx.....
 ..x..xxx..x..
 .xxxxxxxxxxx.
 ..xxxxxxxxx..
 ..xxx...xxx..
 xxxx.....xxxx
 xxxx.....xxxx
 xxxx.....xxxx
 ..xxx...xxx..
 ..xxxxxxxxx..
 .xxxxxxxxxxx.
 ..x..xxx..x..
 .....xxx.....`,{x:'#fff'}),
lapiz:dib(`.......rr.
 ......orrr
 .....yoorr
 ....yyyoo.
 ...yyyyy..
 ..yyyyy...
 .wyyyy....
 .wwyy.....
 kwww......
 kk........`,{r:'#ff8fa0',o:'#c9cbe8',y:'#ffcb3d',w:'#ffe9c8',k:'#1d1530'}),
perfil:dib(`wwwwwwwwwwwwwwww
 wbbbbbbwwwwwwwww
 wbbhhbbwkkkkkkkw
 wbhhhhbwwwwwwwww
 wbhsshbwkkkkkwww
 wbbssbbwwwwwwwww
 wbccccbwkkkkkkww
 wccccccwwwwwwwww
 wwwwwwwwwwwwwwww`,{w:'#fff6de',b:'#7fc4f0',h:'#5a3a2a',s:'#ffd3b0',c:'#e5484d',k:'#b9a98a'}),
datos:dib(`...........yyy
 ...........yyo
 ...........yyo
 ......ggg..yyo
 ......ggd..yyo
 ......ggd..yyo
 .rrr..ggd..yyo
 .rrp..ggd..yyo
 .rrp..ggd..yyo
 wwwwwwwwwwwwwww`,{y:'#ffcb3d',o:'#d98b1f',g:'#7fe07a',d:'#3f9a55',r:'#ff929b',p:'#c4304f',w:'#fff6de'}),
modos:dib(`kkkkkkkkkkkkk
 kaaakbbbkccck
 kaaakbbbkccck
 kaaakbbbkccck
 kkkkkkkkkkkkk
 kdddkeeekfffk
 kdddkeeekfffk
 kdddkeeekfffk
 kkkkkkkkkkkkk`,{k:'#1d1530',a:'#f0803c',b:'#8a5be0',c:'#2aa5d8',d:'#4a58bd',e:'#5fb53c',f:'#e04a5c'},3)};
})();
