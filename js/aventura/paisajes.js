// LOS PAISAJES DE LA AVENTURA: el fondo que se ve al buscar Pokémon, al capturarlos, en las fichas y antes de cada combate. Se pintan píxel a píxel a la medida que haga falta.
//   const P=Paisajes.vista(lienzo,{zona,sem,pie,actor,alPintar});  lo deja en marcha (nubes, hierba que se mece…) · P.para() lo para · P.ahora() repinta
//    · zona: 'hierba' | 'bosque' | 'monte' | 'cueva' | 'mar' | 'ciudad' | 'torre' | 'nieve' | 'lava' | 'metal' | 'laboratorio' | 'centro' (Pokémon) | 'gimnasio' (con tipo:'rock' para el color) · sem: número o texto; el mismo da siempre el mismo paisaje
//    · pie:[.5,.72] dónde se posa el Pokémon (partes del ancho y del alto) · alPintar(g,{t,x,y,W,H}) dibuja encima del suelo y por detrás de la hierba de delante
//    · z: píxeles de pantalla por cada píxel del dibujo (2 si no se dice nada) · alta:false = sin hierba alta delante
// Una zona nueva: su función en ZONAS. Las piezas (árboles, rocas, casas…) salen de img/aventura/cosas.png: ver COSAS_AV en cosas-datos.js.
const Paisajes=(()=>{
const H0=COSAS_AV,lienzo=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}),quieto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let IMG=null;const carga=()=>MapaAventura.carga('img/aventura/cosas.png').then(i=>IMG=i);
const semilla=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const O='#1d1530',caja=(g,x,y,w,h,c,l,s)=>{g.fillStyle=O;g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle=c;g.fillRect(x,y,w,h);g.fillStyle=l;g.fillRect(x,y,w,1);g.fillRect(x,y,1,h);g.fillStyle=s;g.fillRect(x+w-2,y+1,2,h-1)};
// Piezas que no están en la hoja, pintadas aquí con los pies en x,y: lápidas, hielo, ruinas, máquinas…
const PROPIAS={
 tumba(g,x,y){caja(g,x-6,y-15,12,15,'#9a8fb8','#c8bfe0','#74699a');g.fillStyle='#4f3f76';g.fillRect(x-6,y-15,1,1);g.fillRect(x+5,y-15,1,1);g.fillStyle='#5c5182';g.fillRect(x-1,y-12,2,7);g.fillRect(x-3,y-10,6,2);g.fillStyle=O;g.fillRect(x-8,y-1,16,2)},
 vela(g,x,y){elipse(g,x,y-15,12,12,'rgba(255,196,92,.14)');caja(g,x-2,y-11,4,11,'#efe6d2','#ffffff','#c4b698');g.fillStyle='#ffb43c';g.fillRect(x-1,y-16,2,4);g.fillStyle='#fff3b8';g.fillRect(x-1,y-14,1,2)},
 pinoN(g,x,y){pieza(g,'pino0',x,y);g.fillStyle='#f4faff';for(const[a,b,w]of[[-1,-35,3],[-3,-29,5],[-4,-22,6],[-5,-15,7]])g.fillRect(x+a,y+b,w,2)},
 hielo(g,x,y){for(const[a,h,w]of[[-7,12,5],[-1,20,6],[6,10,4]]){g.fillStyle='#4a78b8';g.fillRect(x+a-1,y-h-1,w+2,h+1);g.fillStyle='#a8dcfa';g.fillRect(x+a,y-h,w,h);g.fillStyle='#ffffff';g.fillRect(x+a,y-h,1,h);g.fillStyle='#7ab4e8';g.fillRect(x+a+w-2,y-h+1,2,h-1)}},
 columna(g,x,y){caja(g,x-5,y-30,10,30,'#a08878','#d0b8a0','#705c58');caja(g,x-7,y-32,14,4,'#b09888','#e0c8b0','#806a64');g.fillStyle='#584848';g.fillRect(x-3,y-22,1,9);g.fillRect(x+1,y-15,1,8)},
 ruina(g,x,y){caja(g,x-17,y-24,34,24,'#7c6068','#a88890','#5a424e');g.fillStyle='#74343e';for(let i=0;i<5;i++)g.fillRect(x-16+i*7,y-26,4,3);for(const a of[-11,3]){g.fillStyle=O;g.fillRect(x+a,y-18,8,11);g.fillStyle='#ff9a3c';g.fillRect(x+a+1,y-17,6,9);g.fillStyle='#ffe08a';g.fillRect(x+a+2,y-12,4,4)}},
 brasa(g,x,y){elipse(g,x,y-2,13,4,O);elipse(g,x,y-2,12,3,'#ff6a2c');elipse(g,x,y-2,8,2,'#ffc04c')},
 maquina(g,x,y){caja(g,x-13,y-30,26,30,'#9aa4bc','#ccd4e6','#6c7690');g.fillStyle='#27324c';g.fillRect(x-10,y-26,20,10);g.fillStyle='#6ff0b0';g.fillRect(x-8,y-21,4,1);g.fillRect(x-4,y-23,2,1);g.fillRect(x-2,y-20,5,1);g.fillRect(x+4,y-22,4,1);for(const[a,c]of[[-9,'#ff6a5e'],[-4,'#ffd447'],[1,'#5be36a']]){g.fillStyle=c;g.fillRect(x+a,y-11,3,3)}g.fillStyle='#6c7690';for(let i=0;i<3;i++)g.fillRect(x-10,y-6+i*2,20,1)},
 tubo(g,x,y){g.fillStyle=O;g.fillRect(x-5,0,10,y);g.fillStyle='#c8963c';g.fillRect(x-4,0,8,y);g.fillStyle='#f4d07c';g.fillRect(x-3,0,2,y);g.fillStyle='#8c6424';g.fillRect(x+2,0,2,y);for(let j=6;j<y;j+=14){g.fillStyle=O;g.fillRect(x-6,j-1,12,5);g.fillStyle='#dcae58';g.fillRect(x-5,j,10,3)}},
 caja(g,x,y){caja(g,x-9,y-15,18,15,'#c8925a','#eebc84','#96683a');g.fillStyle='#96683a';g.fillRect(x-9,y-8,18,1);g.fillRect(x-1,y-15,2,15)},
 luzR(g,x,y){caja(g,x-3,y-26,6,26,'#5a6480','#8a94b0','#3e4660');elipse(g,x,y-28,9,9,'rgba(255,90,80,.18)');caja(g,x-4,y-32,8,6,'#ff5e54','#ffb0a4','#c03a3a')}};
// Una pieza con los pies en x,y
function pieza(g,k,x,y,ez=false){if(PROPIAS[k])return PROPIAS[k](g,Math.round(x),Math.round(y));const h=H0[k];if(!IMG||!h)return;x=Math.round(x-h[2]/2);y=Math.round(y-h[3]);if(!ez)return g.drawImage(IMG,...h,x,y,h[2],h[3]);g.save();g.translate(x+h[2],y);g.scale(-1,1);g.drawImage(IMG,...h,0,0,h[2],h[3]);g.restore()}
const elipse=(g,x,y,rx,ry,c)=>{g.fillStyle=c;for(let j=-Math.floor(ry);j<=ry;j++){const m=Math.round(rx*Math.sqrt(Math.max(0,1-(j/(ry+.4))**2)));g.fillRect(Math.round(x-m),Math.round(y+j),2*m,1)}};
// Franjas de color con el borde punteado
function franjas(g,W,y0,y1,C){const n=C.length,a=(y1-y0)/n;C.forEach((c,i)=>{const y=Math.round(y0+a*i);g.fillStyle=c;g.fillRect(0,y,W,Math.ceil(a)+1);if(i)for(let x=i%2;x<W;x+=2)g.fillRect(x,y-1,1,1)})}
const CIELOS={dia:['#5cb4ef','#7cc7f5','#9ed9fa','#c2eafd','#e2f7ff'],tarde:['#5a5aa8','#9a6cb4','#e08aa0','#ffb27c','#ffdc9a'],noche:['#141a44','#1c2658','#28366e','#374a86','#4a63a0']};
const hora=()=>{const l=Campamento.luz();return!l?'dia':l.noche?'noche':'tarde'};
let CL=null;   // el cielo va en su propio lienzo: así las nubes pasan por detrás de los montes, los árboles y las casas
function cielo(g,W,y1,r,q){g=CL;franjas(g,W,0,y1,CIELOS[q]);if(q==='noche'){for(let i=0;i<W/7;i++){g.fillStyle=r()<.3?'#ffffff':'#aebcf0';g.fillRect(r()*W|0,r()*y1*.8|0,1,1)}elipse(g,W*.82,y1*.26,7,7,'#fff6d0');elipse(g,W*.82+3,y1*.26-2,6,6,'#1c2658')}}
// Lomas o montañas del fondo: su perfil sale de sumar ondas; las caras que miran a la izquierda, más claras
function perfil(g,W,H,base,alto,C,r,pico=0){const F=[1,2.3,4.1,7.7].map(f=>[f*(1+r()*.4),r()*6.3]),P=[];for(let x=0;x<=W;x++){let v=0;F.forEach(([f,p],i)=>{const u=x/W*W/60*f+p;v+=(pico?Math.abs(((u/3.14)%2+2)%2-1)*2-1:Math.sin(u))/(i+1.4)});P.push(Math.round(base-alto*(.62+v*.34)))}
 for(let x=0;x<W;x++){const s=P[Math.min(W,x+1)]-P[Math.max(0,x-1)];g.fillStyle=C[1];g.fillRect(x,P[x],1,H-P[x]);if(pico){g.fillStyle=s<0?C[2]:C[0];const n=8+((x*7)%5)*3;for(let k=0;k<n*2;k++)if(k<n||(x+k)%2)g.fillRect(x,P[x]+k,1,1)}else{g.fillStyle=C[2];g.fillRect(x,P[x],1,2)}}}
const motas=(g,W,y0,y1,C,r,n,w=3)=>{for(let i=0;i<n;i++){const y=y0+(y1-y0)*Math.pow(r(),.8);g.fillStyle=C[r()*C.length|0];g.fillRect(r()*W|0,y|0,1+(r()*w*(.4+(y-y0)/(y1-y0))|0),1)}};
const arboleda=(g,W,y,r,L,paso=15,des=3)=>{for(let x=-8+r()*8;x<W+14;x+=paso*(.75+r()*.6))pieza(g,L[r()*L.length|0],x,y+r()*des,r()<.5)};

const baldosas=(g,W,H,y,c)=>{g.fillStyle=c;for(let j=0,k=y+8;k<H;k+=5+j*1.6,j++){g.fillRect(0,k|0,W,1);for(let x=(j%2)*9-4;x<W;x+=18+j*2)g.fillRect(x|0,k|0,1,5+j*1.6|0)}};

const ZONAS={
hierba(g,W,H,y,r,q){cielo(g,W,y,r,q);perfil(g,W,y,y+2,y*.62,['#7fbfae','#8fcbb8','#a8dcc8'],r);perfil(g,W,y,y+2,y*.36,['#62ad7c','#6fb986','#8bcf98'],r);arboleda(g,W,y+3,r,['arbol0','arbol1','arbol2']);
 franjas(g,W,y,H,['#9ade68','#88d75b','#7ccc50','#70c046']);motas(g,W,y+2,H,['#63b03c','#a5e874','#5aa838'],r,W*(H-y)/70);return{c:['#8fdc62','#5fab3c'],m:['hierba0','hierba1','hierba2']}},
bosque(g,W,H,y,r){franjas(g,W,0,y+4,['#12361f','#184628','#1f5630','#2a6a38']);for(const[f,a]of[[.62,.5],[.84,.8]])arboleda(g,W,y*f+3,r,['arbol1','arbol0','pino0'],13,5);
 arboleda(g,W,y+4,r,['arbol1','arbol0','arbol2','pino1'],14);franjas(g,W,y+2,H,['#4f9e3e','#489438','#418a34','#397d2f']);motas(g,W,y+4,H,['#2f7030','#6cbc50','#7a5a34'],r,W*(H-y)/60);
 g.fillStyle='rgba(255,246,190,.16)';for(let k=0;k<3;k++){const x=W*(.18+.3*k+r()*.1),w=10+r()*10;for(let j=0;j<H;j++)g.fillRect(Math.round(x-j*.45),j,Math.round(w+j*.10),1)}return{c:['#5fb04a','#33752c'],m:['hierba0','hierba2','hierba1']}},
monte(g,W,H,y,r,q){cielo(g,W,y,r,q);perfil(g,W,y,y+3,y*.86,['#8d86a8','#a59fbe','#c4c0d6'],r,1);perfil(g,W,y,y+3,y*.50,['#94705c','#b38f72','#dcc096'],r,1);
 franjas(g,W,y,H,['#e4c48e','#dbb87f','#d2ac72','#c79f65']);motas(g,W,y+2,H,['#b98d50','#f1ddb4','#a87a4c'],r,W*(H-y)/60);for(let k=0;k<W/60;k++)pieza(g,r()<.5?'roca0':'roca1',r()*W,y+4+r()*(H-y)*.22);return{c:['#ecd09c','#b48a52'],m:['secaa','hierba1','seca']}},
cueva(g,W,H,y,r){franjas(g,W,0,y+4,['#140e28','#1a1334','#221a42','#2c2352']);perfil(g,W,y+6,y+6,y*.5,['#2a2148','#352a58','#4a3d74'],r,1);for(let x=4;x<W;x+=16+r()*20)pieza(g,'est'+(r()*3|0),x,(8+r()*y*.75)|0);
 franjas(g,W,y+2,H,['#4a3d74','#54467f','#5f5088','#6a5b92']);motas(g,W,y+4,H,['#382b58','#8a7cb0','#453867'],r,W*(H-y)/55);for(let k=0;k<Math.max(2,W/90);k++)pieza(g,'cristal',W*(k+.2+r()*.5)/Math.max(2,W/90),y+8+r()*6);pieza(g,'roca0',W*.9,y+16);return{c:['#7a6ba6','#42356a'],m:[]}},
mar(g,W,H,y,r,q){cielo(g,W,y*.72,r,q);franjas(g,W,y*.72,y+3,['#2f8fd4','#3a9ddf','#55b3ea','#86d3f4']);g.fillStyle='#c4eefb';for(let k=0;k<W/7;k++)g.fillRect(r()*W|0,y*.74+r()*y*.24|0,2+r()*5|0,1);g.fillStyle='#f2fdff';for(let x=0;x<W;x++)g.fillRect(x,y+2+Math.round(Math.sin(x*.12)*1.4+Math.sin(x*.05)),1,2);
 franjas(g,W,y+5,H,['#ecd394','#f4e0a4','#f8e8b4','#fbeebc']);motas(g,W,y+8,H,['#dcbf7c','#fff8dc','#cfae6c'],r,W*(H-y)/70);pieza(g,'pino1',W*.06,y+10);pieza(g,'arbol0',W*.95,y+9);pieza(g,'roca1',W*.8,y+14);return{c:['#fff2c4','#d3b472'],m:['hierba1','secaa','hierba1']}},
ciudad(g,W,H,y,r,q){cielo(g,W,y,r,q);perfil(g,W,y,y+2,y*.5,['#7fbfae','#8fcbb8','#a8dcc8'],r);arboleda(g,W,y+1,r,['arbol0','arbol2'],20);for(let x=10+r()*10;x<W+10;x+=33+r()*12)pieza(g,'casa'+(r()*4|0),x,y+4,r()<.5);
 franjas(g,W,y+3,H,['#e8d8b0','#dfcda2','#d8c597','#cfba8a']);g.fillStyle='rgba(150,120,80,.35)';for(let j=0,k=y+8;k<H;k+=5+j*1.6,j++){g.fillRect(0,k|0,W,1);for(let x=(j%2)*9-4;x<W;x+=18+j*2)g.fillRect(x|0,k|0,1,5+j*1.6|0)}return{c:['#f2e6c4','#b9a074'],m:[]}},
torre(g,W,H,y,r){franjas(g,W,0,y+4,['#2c2146','#372a56','#433466','#4f3f76']);for(let x=((W/2)%46)-46;x<W;x+=46){g.fillStyle='rgba(20,12,40,.3)';g.fillRect(x|0,0,2,y+2);const a=x+17|0,h=y*.46|0,b=y*.12|0;g.fillStyle=O;g.fillRect(a,b,16,h);g.fillStyle='#7c6cc8';g.fillRect(a+1,b+1,14,h-2);g.fillStyle='#b8a8f0';g.fillRect(a+1,b+1,6,h-2);g.fillStyle=O;g.fillRect(a+7,b,2,h);g.fillRect(a,b+(h>>1),16,1)}
 franjas(g,W,y+2,H,['#5c4a80','#67548c','#725e98','#7c68a4']);motas(g,W,y+6,H,['#4a3a6c','#8e7ab8'],r,W*(H-y)/90);baldosas(g,W,H,y,'rgba(40,26,70,.42)');for(let x=6+r()*8,i=0;x<W+8;x+=19+r()*9,i++)pieza(g,i%4===2?'vela':'tumba',x,y+6);return{c:['#8a78b4','#4a3a6c'],m:[]}},
nieve(g,W,H,y,r,q){cielo(g,W,y,r,q);perfil(g,W,y,y+2,y*.84,['#86a8d8','#b4d0f0','#eef6ff'],r,1);perfil(g,W,y,y+2,y*.44,['#9cc0e4','#c8e0f6','#ffffff'],r,1);arboleda(g,W,y+3,r,['pinoN','pinoN','hielo'],23);
 franjas(g,W,y,H,['#ffffff','#f0f7fe','#e0edfb','#cfe2f5']);motas(g,W,y+2,H,['#b4d0ec','#ffffff','#a4c4e4'],r,W*(H-y)/70);return{c:['#ffffff','#a4c0e0'],m:[]}},
lava(g,W,H,y,r){franjas(g,W,0,y+4,['#2c0f24','#44162c','#662033','#8c3038','#b84a3c']);perfil(g,W,y+4,y+4,y*.9,['#3a1a2c','#522436','#74343e'],r,1);for(let k=0;k<W/16;k++){g.fillStyle=r()<.5?'#ffc04c':'#ff8a3c';g.fillRect(r()*W|0,r()*y|0,1,1)}
 franjas(g,W,y+2,H,['#5c3a44','#553440','#4c2e3a','#432834']);motas(g,W,y+4,H,['#ff8a3c','#7c5058','#38202c'],r,W*(H-y)/70);pieza(g,'ruina',W*.13,y+6);pieza(g,'columna',W*.28,y+7);pieza(g,'columna',W*.74,y+6);pieza(g,'ruina',W*.9,y+7);pieza(g,'brasa',W*.62,y+12);return{c:['#8a6468','#38202c'],m:[]}},
metal(g,W,H,y,r){franjas(g,W,0,y+4,['#39415c','#434c69','#4d5776','#586384']);for(let x=0;x<W;x+=40){g.fillStyle='rgba(20,12,40,.28)';g.fillRect(x,0,2,y+2)}g.fillRect(0,y*.3|0,W,1);franjas(g,W,y+2,H,['#8c94a8','#828a9f','#788096','#6e768c']);baldosas(g,W,H,y,'rgba(30,36,56,.36)');
 const L=['tubo','maquina','caja','luzR','maquina','tubo','maquina'];for(let x=10+r()*10,i=0;x<W+10;x+=30+r()*10,i++)pieza(g,L[i%L.length],x,y+5);return{c:['#b0b8cc','#565e74'],m:[]}},
centro(g,W,H,y){franjas(g,W,0,y+2,['#fff1ec','#ffe6df','#ffdad2']);g.fillStyle='#f7c8bf';for(let x=(W/2%24)|0;x<W;x+=24)g.fillRect(x,0,1,y);const b=Math.max(5,y*.13|0);g.fillStyle='#e5485d';g.fillRect(0,0,W,b);g.fillStyle='#ffffff';g.fillRect(0,b,W,2);
 for(const k of[.14,.86]){const x=W*k|0,a=y*.30|0,h=y*.42|0;g.fillStyle=O;g.fillRect(x-15,a-1,30,h+2);g.fillStyle='#fffaf0';g.fillRect(x-14,a,28,h);g.fillStyle='#7cc7f5';g.fillRect(x-12,a+2,24,h-4);g.fillStyle='#c2eafd';g.fillRect(x-10,a+4,4,h-8);g.fillStyle='#fffaf0';g.fillRect(x-1,a,2,h)}
 franjas(g,W,y+2,H,['#f6e6dc','#efdbcf','#e7cfc2','#dfc4b6']);baldosas(g,W,H,y,'rgba(150,90,80,.28)');
 const w=Math.min(W-20,176),x=(W-w)/2|0,a=y-3,h=Math.min(H-a-5,26);g.fillStyle=O;g.fillRect(x-1,a-1,w+2,h+2);g.fillStyle='#e5485d';g.fillRect(x,a,w,h);g.fillStyle='#ff929b';g.fillRect(x,a+5,w,2);g.fillStyle='#a82a48';g.fillRect(x,a+h-4,w,4);g.fillStyle='#fffaf0';g.fillRect(x-3,a-2,w+6,5);g.fillStyle=O;g.fillRect(x-4,a-3,w+8,1);g.fillRect(x-4,a+3,w+8,1);g.fillRect(x-4,a-3,1,7);g.fillRect(x+w+3,a-3,1,7);elipse(g,W/2,a+13,7,7,O);elipse(g,W/2,a+13,6,6,'#ffffff');g.fillStyle=O;g.fillRect((W/2|0)-6,a+12,12,2);elipse(g,W/2,a+13,2,2,O);return{c:['rgba(0,0,0,0)','rgba(0,0,0,0)'],m:[]}},
laboratorio(g,W,H,y,r){franjas(g,W,0,y,['#cfe6ee','#c4dfe9','#b8d7e3']);g.fillStyle='#9fc3d2';for(let x=0;x<W;x+=26)g.fillRect(x,0,1,y);
 const est=(x,w)=>{g.fillStyle='#2a2140';g.fillRect(x-1,y*.22-1|0,w+2,y*.78+2|0);g.fillStyle='#a5683a';g.fillRect(x,y*.22|0,w,y*.78|0);for(let j=0;j<3;j++){const a=y*(.27+.24*j)|0,h=y*.19|0;g.fillStyle='#5b3520';g.fillRect(x+3,a,w-6,h);for(let i=x+4;i<x+w-6;){const b=2+(r()*3|0);g.fillStyle=['#d8574a','#4a8ada','#f2c24a','#58b45c','#9465c8','#f0e6d2'][r()*6|0];const k=h*(.7+r()*.25)|0;g.fillRect(i,a+h-k,b,k);i+=b+(r()<.2?2:0)}}},vent=(x,w)=>{g.fillStyle='#2a2140';g.fillRect(x-1,y*.20-1|0,w+2,y*.42+2|0);g.fillStyle='#fff8e6';g.fillRect(x,y*.20|0,w,y*.42|0);g.fillStyle='#7cc7f5';g.fillRect(x+2,(y*.20|0)+2,w-4,(y*.42|0)-4);g.fillStyle='#c2eafd';g.fillRect(x+4,(y*.20|0)+4,3,(y*.42|0)-10);g.fillStyle='#fff8e6';g.fillRect(x+(w>>1)-1,y*.20|0,2,y*.42|0)};
 const n=Math.max(2,Math.floor(W/56)),p=W/n;for(let i=0;i<n;i++)(i%2?vent:est)(Math.round(p*i+p/2-19),38);g.fillStyle='#7d5a44';g.fillRect(0,y-3,W,3);
 franjas(g,W,y,H,['#e3bd84','#dbb276','#d3a86b','#ca9d60']);g.fillStyle='#b98a50';for(let j=0,k=y+6;k<H;k+=7+j*1.5,j++){g.fillRect(0,k|0,W,1);for(let x=(j%2)*22;x<W;x+=44)g.fillRect(x,k|0,1,7+j*1.5|0)}return{c:['#f3deb4','#a97a44'],m:[]}},
gimnasio(g,W,H,y,r,q,o){const T=Pixel.TONO[o.tipo]||Pixel.TONO.normal,m=Pixel.mez,N='#1d1530';franjas(g,W,0,y+4,[m(T[0],N,.78),m(T[0],N,.70),m(T[0],N,.62)]);
 for(let x=((W/2)%44)-44;x<W;x+=44){g.fillStyle=m(T[0],N,.45);g.fillRect(x|0,0,9,y);g.fillStyle=m(T[0],N,.25);g.fillRect(x|0,0,3,y);g.fillStyle=T[0];g.fillRect(x+18|0,0,14,y*.6);g.fillStyle=T[1];g.fillRect(x+18|0,0,3,y*.6);g.fillStyle=T[2];g.fillRect(x+18|0,y*.6-3|0,14,3)}
 g.fillStyle=N;g.fillRect(0,y+1,W,2);franjas(g,W,y+3,H,[m(T[0],'#ffffff',.42),m(T[0],'#ffffff',.36),m(T[0],'#ffffff',.30),m(T[0],'#ffffff',.24)]);const cx=W/2,cy=y+(H-y)*.52;elipse(g,cx,cy,W*.40,(H-y)*.34,'#ffffff');elipse(g,cx,cy,W*.40-3,(H-y)*.34-2,m(T[0],'#ffffff',.5));g.fillStyle='#ffffff';g.fillRect(0,cy-1|0,W,2);return{c:[m(T[0],'#ffffff',.62),T[2]],m:[]}}};

function vista(cv,o){
 const g=cv.getContext('2d'),z=o.z||2,DPR=window.devicePixelRatio||1,e=Math.max(1,Math.round(z*DPR)),zz=e/DPR;let W=0,H=0,F=null,S=null,D=[],K=null,NU=[],vivo=true,raf=0,ant=0,t=0,ult=0,qq='dia',X=0,Y=0;
 function monta(){const w=Math.ceil(cv.clientWidth/zz),h=Math.ceil(cv.clientHeight/zz);if(!w||!h||!IMG)return false;if(w===W&&h===H&&F)return true;W=cv.width=w;H=cv.height=h;g.imageSmoothingEnabled=false;
  const r=semilla((o.sem||'')+o.zona),y=Math.round(H*(o.hor||.44)),q=lienzo(W,H).getContext('2d');qq=hora();CL=lienzo(W,H).getContext('2d');S=CL.canvas;X=Math.round(W*(o.pie?o.pie[0]:.5));Y=Math.round(H*(o.pie?o.pie[1]:.74));K=(ZONAS[o.zona]||ZONAS.hierba)(q,W,H,y,r,qq,o);F=q.canvas;
  const a=Math.min(W*.34,o.base||46),b=Math.max(4,a*.27);elipse(q,X,Y+2,a+2,b+2,K.c[1]);elipse(q,X,Y,a,b,K.c[0]);
  D=[];if(K.m.length&&o.alta!==false){const M=K.m;for(let k=0,x=-6;x<W+10;k++){const lado=Math.abs(x-X)/(W/2);D.push([M[k%M.length],x,Math.round(H+3-(lado<.35?0:lado*3)+r()*3),r()*6]);x+=15+r()*9}
   for(let k=-2;k<=2;k++)if(k)D.push([M[1],X+k*a*.42+(r()-.5)*4,Y+b*.75+3-Math.abs(k)*1.5,r()*6])}
  D.sort((p,q)=>p[2]-q[2]);NU=/hierba|monte|mar|ciudad|nieve/.test(o.zona)&&h>70?[[W*r(),y*.10,'nube'+(W>240?0:1),2.2],[W*r(),y*.34,'nube3',1.3],[W*r(),y*.2,'nube1',1.7]]:[];return true}
 function mata(m,x,y,f){const k=m==='seca'?'seca':m.replace(/a$/,''),b=Math.sin(t*1.7+f)>0&&!quieto()?'b':'a';pieza(g,H0[k+b]?k+b:k,x,y)}
 function pinta(){if(!monta())return false;g.drawImage(S,0,0);for(const[x,y,k,v]of NU){const a=H0[k][2],X_=((x+t*v)%(W+a*2)+W+a*2)%(W+a*2)-a;pieza(g,k,X_,y+H0[k][3])}g.drawImage(F,0,0);
  const e={t,x:X,y:Y,W,H,pieza:(k,x,y,e)=>pieza(g,k,x,y,e),elipse:(...a)=>elipse(g,...a)};if(o.alPintar)o.alPintar(g,e);for(const[m,x,y,f]of D)mata(m,x,y,f);
  const vela=/cueva|gimnasio|laboratorio|centro|torre|lava|metal/.test(o.zona)?null:{noche:'#8f96cc',tarde:'#ffd9c4'}[qq];if(vela){g.globalCompositeOperation='multiply';g.fillStyle=vela;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';if(o.alPintar){g.globalAlpha=.5;o.alPintar(g,e);g.globalAlpha=1}}   // lo de en medio, algo más claro que el fondo
  return true}
 function cuadro(ms){raf=0;if(!vivo)return;if(!cv.isConnected||!cv.clientWidth){ult=setTimeout(pide,400);return}if(ms-ant<(o.vivo&&o.vivo()?0:38)){pide();return}const dt=Math.min(.1,(ms-ant)/1000);ant=ms;t+=dt;if(!pinta()||!quieto()||o.vivo&&o.vivo())pide()}
 const pide=()=>{clearTimeout(ult);if(!raf&&vivo)raf=requestAnimationFrame(cuadro)};
 const obs=new ResizeObserver(()=>{W=0;pide()});obs.observe(cv);if(!IMG)carga().then(pide);pide();   // el primer dibujo, en el siguiente fotograma: quien llama aún no tiene lo que devuelve esto
 return{z:zz,ahora:pide,get en(){return{x:X*zz,y:Y*zz,W,H}},cambia(n){Object.assign(o,n);W=0;pide()},para(){vivo=false;clearTimeout(ult);cancelAnimationFrame(raf);obs.disconnect()}}}
return{vista,carga,pieza,hora,semilla,elipse,franjas,CIELOS};
})();
