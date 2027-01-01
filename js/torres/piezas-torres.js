// PIEZAS DE LAS PANTALLAS de Duelo de Torres: iconos, cartas, Poké Balls, botones y ventanas. Devuelven HTML; los estilos están en css/torres.css y los dibujos, en img/torres/piezas.png.
//  · PiezasTorres.cosa('copa',2) una pieza de la hoja (los nombres, en piezas-datos.js) · PiezasTorres.ic('castillo',2) un icono (también valen los de los demás modos: espadas, copa, dinero…)
//  · PiezasTorres.carta('golem',{n:3,g:partida,a:'carta'}) una carta · PiezasTorres.cara('golem',48) solo su foto · PiezasTorres.coste(5) el cristal de energía
//  · PiezasTorres.bola('super',2) una Poké Ball mediana · PiezasTorres.coronas(2,'A') tres coronas, dos encendidas · PiezasTorres.cinta('Tu mazo','4,1') un título en una tela
//  · ventana, pregunta y avisa: ver js/inicio/ventanas.js. Va DESPUÉS de las piezas de los demás modos.
const PiezasTorres=(()=>{
const K=ColeccionTorres,esc=PiezasMD.esc,suena=(n,...a)=>{try{if(typeof SFX!=='undefined'&&SFX[n])SFX[n](...a)}catch(e){}};
const PAL={k:'#2a1526',w:'#fff4dc',W:'#e2cba0',r:'#e04a5c',R:'#a82a40',b:'#4880e6',B:'#2d57b8',y:'#ffcb3d',Y:'#d98b1f',s:'#d2cddd',S:'#8d86a0',d:'#6b657c',g:'#6fd65a',G:'#36923f',m:'#935b34',M:'#6e4024',v:'#d050ec',V:'#8a2ab4'};
const DIB={
castillo:`..yy........yy..
 ..k..........k..
 ..krr......krr..
 .kk.k.kkkk.k.kk.
 .ksk.ksksksk.ksk
 .kssksskssksksSk
 .kssssssssssssSk
 .kkkkkkkkkkkkkkk
 ..kssSssssssSSk.
 ..ksSsskkkssSSk.
 ..kssskMmMkSsSk.
 ..ksSkMmmmMkSSk.
 ..ksskMmmmMkSSk.
 ..kssskmmmMkSSk.
 ..kkkkkkkkkkkkk.`,
diana:`....kkkkk....
 ..kkrrrrrkk..
 .krrwwwwwrrk.
 .krwwwwwwwrk.
 krwwrrrrrwwrk
 krwwrwwwrwwrk
 krwwrwrwrwwrk
 krwwrwwwrwwrk
 krwwrrrrrwwrk
 .krwwwwwwwrk.
 .krrwwwwwrrk.
 ..kkrrrrrkk..
 ....kkkkk....`,
bota:`...kkkkk....
 ...kmmmk....
 ...kyyyk....
 ...kmmMk....
 ...kmmMk....
 ...kmmMkkk..
 ...kmmmmmMkk
 ..kmmmmmmmMk
 ..kMMMMMMMMk
 ..kwWwWwWwWk
 ..kkkkkkkkkk`,
blanco:`..kkkkkk....
 .kbbbbbbk...
 kbwbbbbbbk..
 kbbbbbwwbk..
 kbbwwbbbbk..
 .kbbbbbbk...
 ..kkkkkkkk..
 .kGggggggGk.
 kGggGggGggGk
 kmmmMmmmMmmk
 kkkkkkkkkkkk`};
const ic=(k,z=2)=>DIB[k]?Pixel.dib(DIB[k],PAL,z):/^(espadas|copa|dinero|alas|primero|luna|diario|pin)$/.test(k)?PiezasIdle.ic(k,z):Piezas.ic(k,z);
// ---------- Piezas de la hoja ----------
const H=PIEZAS_TO,cosa=(k,z=2,c='',e='')=>{const q=H[k];return q?`<i class="to-co ${c}" style="--x:${q[0]};--y:${q[1]};--w:${q[2]};--h:${q[3]};--z:${z};${e}"></i>`:''};
const coste=(n,c='')=>`<i class="to-en ${c}">${cosa('energia',c==='gra'?3:c==='mini'?1.5:2)}<u>${n}</u></i>`;
const coronas=(n,l,z=2)=>`<span class="to-cos ${l}" role="img" aria-label="${n} de 3 coronas">${[0,1,2].map(i=>cosa('corona'+l,z,i<n?'':'hue')).join('')}</span>`;
const bola=(t,z=2)=>cosa('bolaM-'+t,z);
// ---------- Cartas ----------
const TONO=q=>Pixel.TONO[q.a]||Pixel.TONO.normal;
const foto=q=>q.hechizo?cosa('h-'+q.k,2,'foto'):`<em class="foto" style="${SpritesTorres.retrato(q.id)}"></em>`;
// o: n nivel que se enseña · por cuántas han salido · g partida (para la barra de repetidas) · a y x lo que hace al tocarla · c clases · at atributos · pie lo que va debajo del nombre · no: sin conseguir
function carta(k,o={}){const q=CARTA[k],T=TONO(q),f=o.g&&o.g.cartas[k]?K.falta(o.g,k):undefined,c=o.g&&o.g.cartas[k]?o.g.cartas[k].c:0,ya=!!f&&c>=f.copias;
 const pie=o.pie!=null?o.pie:f===undefined?'':f?`<span class="to-pg${ya?' ya':''}" style="--q:${Math.min(1,c/f.copias).toFixed(3)}"><u>${ya?Pixel.ic('sube','#fff',1.5):''}${c}/${f.copias}</u></span>`:'<span class="to-pg max"><u>Máximo</u></span>';
 return`<button class="to-c r-${q.r_} ${o.c||''}${o.no?' no':''}" ${o.a?`data-a="${o.a}" data-x="${o.x!=null?o.x:k}"`:''} ${o.at||''} style="--a:${T[0]};--b:${T[1]};--d:${T[3]}"><span class="f">${foto(q)}${o.n?`<s>Nv ${o.n}</s>`:''}</span>${coste(q.coste)}${o.por>1?`<em class="por">x${o.por}</em>`:''}<b>${q.n}</b>${pie}</button>`}
const cara=(k,t=48,c='')=>{const q=CARTA[k];return`<span class="to-ca r-${q.r_} ${c}" style="--t:${t}px;--a:${TONO(q)[0]}">${foto(q)}</span>`};
const TIPO={normal:'Normal',fire:'Fuego',water:'Agua',elec:'Eléctrico',leaf:'Planta',ice:'Hielo',fighting:'Lucha',poison:'Veneno',ground:'Tierra',flying:'Volador',psychic:'Psíquico',bug:'Bicho',rock:'Roca',ghost:'Fantasma',dragon:'Dragón',dark:'Siniestro',steel:'Acero',fairy:'Hada'};
const tipo=t=>{const T=Pixel.TONO[t]||Pixel.TONO.normal;return`<span class="to-ty" style="--a:${T[0]};--c:${T[2]}">${TIPO[t]||t}</span>`};
const rareza=r=>`<span class="to-ra r-${r}">${RAREZA[r].n}</span>`;
// ---------- Botones y demás ----------
const dato=(a,x)=>`${a?` data-a="${a}"`:''}${x!==''&&x!=null?` data-x="${x}"`:''}`;
const btn=(a,x,t,c='azul',m='')=>`<button class="rel ${c}"${dato(a,x)}${m}>${t}</button>`;
const enl=(a,x,t)=>`<button class="to-enl"${dato(a,x)}>${t}</button>`;
const cinta=(t,s='',c='')=>`<header class="to-cin ${c}"><h3><span>${t}</span></h3>${s?`<small>${s}</small>`:''}</header>`;
const barra=(q,c='')=>`<i class="to-ba ${c}" style="--q:${Math.max(0,Math.min(1,q||0)).toFixed(4)}"></i>`;
const oro=(n,z=1.5)=>`<span class="to-oro">${ic('dinero',z)}<b>${n}</b></span>`,copas=(n,z=1.5)=>`<span class="to-cop">${ic('copa',z)}<b>${n}</b></span>`;
// ---------- Dibujos de fondo que usa el CSS: los ladrillos, la madera, las almenas y los banderines ----------
function fondos(){const L=Pixel.lienzo,R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const ladrillo=C=>L(32,32,g=>{R(g,0,0,32,32,C[0]);for(let f=0;f<4;f++)for(let i=0;i<3;i++){const x=i*16-(f%2?8:0),y=f*8;R(g,x,y,15,7,[C[1],C[2],C[1],C[3]][(f*2+i)%4]);R(g,x,y,15,1,C[4]);R(g,x,y+6,15,1,C[5])}});
 const tabla=C=>L(64,24,g=>{for(let f=0;f<3;f++){const y=f*8;R(g,0,y,64,8,C[1+f%2]);R(g,0,y,64,1,C[3]);R(g,0,y+7,64,1,C[0]);const c=[22,50,8][f];R(g,c,y,1,8,C[0]);R(g,c+1,y+1,1,6,C[3]);for(const[a,b,w]of[[4,3,9],[28,5,12],[44,2,8],[14,5,6],[56,4,5]])R(g,(a+f*13)%60,y+b,w,1,C[0]);R(g,c-3,y+2,1,1,C[4]);R(g,c-3,y+5,1,1,C[4]);R(g,c+4,y+2,1,1,C[4]);R(g,c+4,y+5,1,1,C[4])}});
 const PB=['#332b4c','#4a4168','#443b60','#50476f','#5d5380','#3b3354'];
 return{'--muro':ladrillo(PB),'--tabla':tabla(['#5a3320','#8a5434','#80492c','#a46a44','#4a2817']),'--tablaO':tabla(['#341c18','#55302a','#4c2a26','#6a3f36','#2a1526']),
  '--almena':L(16,9,g=>{R(g,0,2,11,7,PAL.k);R(g,10,6,6,3,PAL.k);R(g,1,3,9,6,'#776c9c');R(g,1,3,9,1,'#a79cca');R(g,1,3,1,6,'#9287b6');R(g,9,4,1,5,'#5d5380');R(g,10,7,6,2,'#6a5f8e')}),
  '--banderin':L(40,12,g=>{R(g,0,0,40,1,PAL.k);R(g,0,1,40,1,'#fff1d2');[['#4880e6','#7cafff'],['#ffcb3d','#fff3b8'],['#f4ece0','#ffffff'],['#e04a5c','#ff929b']].forEach(([a,b],i)=>{for(let j=0;j<8;j++){const w=8-j;R(g,i*10+1+(j>>1)-1,2+j,w+2-(j>>0)*0,1,PAL.k)}for(let j=0;j<7;j++){const w=8-j;if(w>1){R(g,i*10+1+(j>>1),2+j,w-(j%2),1,a);R(g,i*10+1+(j>>1),2+j,2,1,b)}}})}),
  '--rombo':L(24,24,g=>{R(g,0,0,24,24,'#a32a42');g.fillStyle='#952238';for(let j=0;j<24;j++){const w=j<12?j:23-j;g.fillRect(12-w,j,w*2,1)}R(g,11,10,2,1,'#c8485e');R(g,10,11,4,1,'#c8485e');R(g,11,12,2,1,'#c8485e')})}}
const V=Ventanas(()=>document.getElementById('mm-torres'),'to');
return{PAL,TIPO,esc,suena,ic,cosa,coste,coronas,bola,carta,cara,foto,tipo,rareza,btn,enl,cinta,barra,oro,copas,fondos,persona:PiezasAV.persona,ventana:V.ventana,pregunta:V.pregunta,avisa:V.avisa,cierraVentanas:V.cierraTodas,hayVentana:()=>V.abierta};
})();
