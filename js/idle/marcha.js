// LA MARCHA: la tira del cuaderno donde tu equipo anda por la zona en la que está, de día, al atardecer o de noche. Es un adorno con información: quien cae va
// rodando dentro de su Poké Ball, quien lucha lleva una flecha encima y todos dan un salto al ganar. Los niveles y las barras los pone js/modos/idle.js debajo.
//   const M=MarchaIdle.monta(lienzo,{zona:{id,b},equipo:[{u,e,sh}…]});  M.pon({zona,equipo}) cambia lo que haga falta · M.como(u,{ko,act}) · M.salta(u) (sin u, todos) · M.para()
// El suelo de cada zona sale de su b (kanto.js): un ambiente nuevo se añade en AMB. Los dibujos (árboles, rocas, casas…) son los de la Aventura (COSAS_AV).
// Se dibuja 20 veces por segundo y solo si se ve; en modo ligero o con «reducir movimiento», se queda quieta. Va DESPUÉS de js/aventura/paisajes.js.
const MarchaIdle=(()=>{
const A=320,CFG={fps:20,paso:21,alto:62};   // ancho en píxeles de cada capa (se repite) · dibujos por segundo · píxeles que anda por segundo · alto del dibujo con el que se elige la escala
const{pieza,semilla,elipse,franjas,CIELOS}=Paisajes,lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
// lej, med = perfil de lo lejano y de lo de en medio: [alto, [sombra, color, luz], picudo] · cosas = lo que se planta en medio [pieza, cada cuántos píxeles] · sue = suelo · mo = motas · del = hierba de delante
// par = pared en vez de cielo (interiores)
const AMB={
 hierba:{lej:[.80,['#7fbfae','#8fcbb8','#a8dcc8']],med:[.42,['#62ad7c','#6fb986','#8bcf98']],cosas:['arbol0 arbol1 arbol2',34],sue:['#9ade68','#88d75b','#7ccc50','#70c046'],mo:['#63b03c','#a5e874','#5aa838'],del:['hierba0a','hierba1a']},
 bosque:{par:['#143c22','#1a4a2a','#215c34','#2c6e3c'],med:[.7,['#1c5430','#236038','#2c7040']],cosas:['arbol1 arbol0 pino0 arbol1 pino1',19],sue:['#4f9e3e','#489438','#418a34','#397d2f'],mo:['#2f7030','#6cbc50','#7a5a34'],del:['hierba0a','hierba2a']},
 monte:{lej:[1,['#8d86a8','#a59fbe','#c4c0d6'],1],med:[.62,['#94705c','#b38f72','#dcc096'],1],cosas:['roca0 roca1 pino1 rocon roca0',58],sue:['#e4c48e','#dbb87f','#d2ac72','#c79f65'],mo:['#b98d50','#f1ddb4','#a87a4c'],del:['secaa','hierba1a']},
 cueva:{par:['#1a1334','#221a42','#2c2352','#372c62'],med:[.8,['#2a2148','#352a58','#4a3d74'],1],cosas:['cristal roca0 roca1 cristal',76],cuelga:1,sue:['#4a3d74','#54467f','#5f5088','#6a5b92'],mo:['#382b58','#8a7cb0','#453867'],del:[]},
 mar:{agua:1,lej:[.34,['#4f9f86','#62b394','#84cba8']],cosas:['pino1 roca1 arbol0 roca1',86],sue:['#ecd394','#f4e0a4','#f8e8b4','#fbeebc'],mo:['#dcbf7c','#fff8dc','#cfae6c'],del:['hierba1a','secaa']},
 ciudad:{lej:[.66,['#7fbfae','#8fcbb8','#a8dcc8']],cosas:['casa0 arbol0 casa1 casa2 arbol2 casa3 tienda',34],sue:['#e8d8b0','#dfcda2','#d8c597','#cfba8a'],mo:['#c2ab7a','#f2e8cc'],losas:'rgba(150,120,80,.35)',del:[]},
 torre:{par:['#2c2146','#372a56','#433466','#4f3f76'],cosas:['tumba tumba vela tumba',33],sue:['#5c4a80','#67548c','#725e98','#7c68a4'],mo:['#4a3a6c','#8e7ab8','#3e3060'],losas:'rgba(40,26,70,.45)',del:[]},
 nieve:{lej:[1,['#86a8d8','#b4d0f0','#eef6ff'],1],med:[.6,['#9cc0e4','#c8e0f6','#ffffff'],1],cosas:['pinoN hielo pinoN pinoN hielo',46],sue:['#ffffff','#eef6fd','#dcebfa','#c8def4'],mo:['#b4d0ec','#ffffff','#a4c4e4'],del:[]},
 lava:{par:['#2c0f24','#44162c','#662033','#8c3038'],med:[.85,['#3a1a2c','#522436','#74343e'],1],cosas:['ruina columna ruina brasa columna',52],sue:['#5c3a44','#553440','#4c2e3a','#432834'],mo:['#ff8a3c','#7c5058','#38202c'],del:[]},
 metal:{par:['#39415c','#434c69','#4d5776','#586384'],cosas:['maquina tubo caja maquina luzR tubo',41],sue:['#8c94a8','#828a9f','#788096','#6e768c'],mo:['#5f677c','#a8b0c2'],losas:'rgba(30,36,56,.38)',del:[]}};
const O='#1d1530';
// Lo alto que es cada uno de los 151 cuando anda, en pares de píxeles y en base 36 (medido en sus hojas de PMD): para poner la flecha y pintar detrás a los más grandes
const ALTOS='a8a9ad8ac8aeacd8ab8c8ecebdaaa9cbccac998cegaaa79ee36a8aceaacaaccccace99fcbacaad8aad9ae8a8a9ceebpac8a88adaccccef9eadece8a9accbecccatf7acca98a7cgeknmadgdc',alto=e=>(parseInt(ALTOS[e-1],36)||13)*2;
// Todo lo que toca un borde se pinta también al otro lado: así las capas se repiten sin que se note
const doble=(w,x,f)=>{for(const d of[-A,0,A])if(x+d>-w&&x+d<A+w)f(x+d)};
function perfil(g,H,base,alto,C,r,pico){const F=[2,3,5,9].map(f=>[f,r()]),P=[];for(let x=0;x<=A;x++){let v=0;F.forEach(([f,p],i)=>{const u=x/A*f+p;v+=(pico?1-Math.abs(((u*2)%2+2)%2-1)*2:Math.sin(u*6.2832))/(i+1.4)});P.push(Math.round(base-alto*(.62+v*.34)))}
 for(let x=0;x<A;x++){const s=P[x+1]-P[(x+A-1)%A];g.fillStyle=C[1];g.fillRect(x,P[x],1,H-P[x]);if(pico){g.fillStyle=s<0?C[2]:C[0];const n=6+((x*7)%5)*2;for(let k=0;k<n*2;k++)if(k<n||(x+k)%2)g.fillRect(x,P[x]+k,1,1)}else{g.fillStyle=C[2];g.fillRect(x,P[x],1,2)}}}
// Las capas de una zona: {fijo (no se mueve), capas:[[lienzo, velocidad]…], del (por delante de los Pokémon)}
function prepara(z,W,H,q){const M=AMB[z.b]||AMB.hierba,r=semilla('marcha'+z.id),y=Math.round(H*.56),R={capas:[],y};
 const F=lienzo(W,H);if(M.par)franjas(F,W,0,y+4,M.par);else{franjas(F,W,0,y,CIELOS[q]);if(q==='noche'){for(let i=0;i<W/6;i++){F.fillStyle=r()<.3?'#ffffff':'#aebcf0';F.fillRect(r()*W|0,r()*y*.8|0,1,1)}elipse(F,W*.86,y*.3,6,6,'#fff6d0');elipse(F,W*.86+3,y*.3-2,5,5,'#1c2658')}else if(q==='tarde')elipse(F,W*.8,y*.62,7,7,'#fff2c0');
   if(M.agua){franjas(F,W,y*.62,y+4,['#2f8fd4','#3a9ddf','#55b3ea','#86d3f4'])}}R.fijo=F.canvas;
 if(!M.par&&H>40){const N=lienzo(A,H);for(const[k,x,h]of[['nube3',40,.06],['nube1',170,.02],['nube3',262,.2]])doble(40,x,X=>pieza(N,k,X,y*h+COSAS_AV[k][3]));R.capas.push([N.canvas,.05])}
 if(M.lej){const L=lienzo(A,H);perfil(L,H,M.agua?y*.62+1:y+2,y*M.lej[0]*(M.agua?.7:.72),M.lej[1],r,M.lej[2]);if(M.agua){L.clearRect(0,Math.round(y*.62)+1,A,H);L.fillStyle='#c4eefb';for(let k=0;k<46;k++)L.fillRect(r()*A|0,y*(.66+r()*.32)|0,2+r()*5|0,1)}R.capas.push([L.canvas,.12])}
 const B=lienzo(A,H);if(M.med)perfil(B,H,y+3,y*M.med[0]*.72,M.med[1],r,M.med[2]);
 if(M.cuelga)for(let x=6;x<A;x+=17+r()*22){const k='est'+(r()*3|0),Y=(8+r()*y*.7)|0;doble(20,x,X=>pieza(B,k,X,Y))}
 if(/torre|metal/.test(z.b)){B.fillStyle='rgba(20,12,40,.28)';for(let x=0;x<A;x+=40)B.fillRect(x,0,2,y+2);B.fillRect(0,y*.3|0,A,1);if(z.b==='torre')for(let x=14;x<A;x+=80){const h=y*.46|0;B.fillStyle=O;B.fillRect(x,y*.08|0,14,h);B.fillStyle='#7c6cc8';B.fillRect(x+1,(y*.08|0)+1,12,h-2);B.fillStyle='#b8a8f0';B.fillRect(x+1,(y*.08|0)+1,5,h-2);B.fillStyle=O;B.fillRect(x+6,y*.08|0,2,h);B.fillRect(x,(y*.08|0)+(h>>1),14,1)}}
 if(M.cosas&&!M.agua){const L=M.cosas[0].split(' ');for(let x=6,i=r()*L.length|0;x<A-8;i++){const k=L[i%L.length],X=x+r()*6,Y=y+4;doble(40,X,v=>pieza(B,k,v,Y));x+=M.cosas[1]*(.8+r()*.45)}}
 R.capas.push([B.canvas,.45]);
 // El suelo que pisan: se mueve justo lo que andan
 const S=lienzo(A,H);franjas(S,A,y+3,H,M.sue);if(M.agua){S.fillStyle='#f2fdff';for(let x=0;x<A;x++)S.fillRect(x,y+2+Math.round(Math.sin(x/A*6.2832*6)*1.2),1,2)}
 S.fillStyle=Pixel.mez(M.sue[0],'#ffffff',.3);if(!M.agua)S.fillRect(0,y+3,A,1);for(let i=0;i<A*(H-y)/46;i++){const Y=y+5+(H-y-5)*Math.pow(r(),.8)|0;S.fillStyle=M.mo[r()*M.mo.length|0];S.fillRect(r()*A|0,Y,1+(r()*3*(.4+(Y-y)/(H-y))|0),1)}
 if(M.losas){S.fillStyle=M.losas;for(let j=0,k=y+6;k<H;k+=4+j*1.6,j++){S.fillRect(0,k|0,A,1);for(let x=(j%2)*10;x<A;x+=20)S.fillRect(x,k|0,1,4+j*1.6|0)}}
 if(M.agua){const L=M.cosas[0].split(' ');for(let x=10,i=0;x<A-8;i++){const k=L[i%L.length],X=x+r()*20;doble(40,X,v=>pieza(S,k,v,y+9));x+=M.cosas[1]*(.8+r()*.45)}}
 R.capas.push([S.canvas,1]);
 if(M.del.length){const D=lienzo(A,H);for(let x=4,i=0;x<A-6;i++){const X=x+r()*12,Y=H+5+r()*2;doble(40,X,v=>pieza(D,M.del[i%M.del.length],v,Y));x+=34+r()*44}R.del=D.canvas}
 R.vela=M.par?null:{noche:'#8f96cc',tarde:'#ffd9c4'}[q];return R}

function monta(cv,o){const g=cv.getContext('2d'),DPR=window.devicePixelRatio||1;let W=0,H=0,zz=2,K=null,Q='',vivo=true,visto=true,raf=0,rel=0,ant=0,t=0,x=0,lento=0,zona=o.zona;
 const SP=new Map(),E=new Map();let eq=[];   // E: u → {ko, act, s (cuándo salta), d (a qué destiempo anda)}
 const quieto=()=>LIGERO.on||matchMedia('(prefers-reduced-motion: reduce)').matches,est=u=>{let s=E.get(u);if(!s)E.set(u,s={d:(E.size*.37)%1,s:-9});return s};
 function trae(e){if(SP.has(e))return;SP.set(e,null);SpritesMD.cargar(e,'Walk').then(s=>{if(s)SP.set(e,s);else{const i=new Image();i.onload=()=>{SP.set(e,{i});pide()};i.src=SPR+e+'.png'}pide()})}
 function equipo(L){eq=L;for(const p of L){trae(p.e);est(p.u)}pide()}
 function mide(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return false;const z=Math.max(2,Math.min(Math.round(h/CFG.alto),Math.floor(w/200))),e=Math.max(1,Math.round(z*DPR));zz=e/DPR;const a=Math.ceil(w/zz),b=Math.ceil(h/zz),q=Paisajes.hora(),k=[a,b,q,zona.id].join();
  if(k===Q)return true;Q=k;W=cv.width=a;H=cv.height=b;g.imageSmoothingEnabled=false;K=prepara(zona,W,H,q);return true}
 // Cada uno en su sitio, encima de su chapa. A los muy anchos (Gyarados, Onix…) no se les corta la cabeza en los bordes
 const sitio=(p,i,n)=>{const S=SP.get(p.e),A_=S&&S.anims&&(S.anims.Walk||S.anims.Idle),m=A_?Math.round(A_.fw*.38):12;return Math.max(m,Math.min(W-m,Math.round(W-(i+.5)*W/n)))};
 function pokemon(){const n=Math.max(6,eq.length),py=H-Math.max(6,Math.round((H-K.y)*.34)),q=quieto();
  // Los grandes, detrás. El suelo de una casilla de PMD está siempre 4 píxeles por debajo de su mitad
  eq.map((p,i)=>[p,i]).sort((a,b)=>alto(b[0].e)-alto(a[0].e)).forEach(([p,i])=>{const s=est(p.u),X=sitio(p,i,n),h=(t-s.s-s.d*.25)/.42,salto=h>0&&h<1?Math.round(Math.sin(h*Math.PI)*(s.alto||7)):0;elipse(g,X,py+1,8,2,'rgba(20,14,34,.26)');
   if(s.ko){pieza(g,'poke'+(q?0:Math.floor(t*9+s.d*8)%8),X,py+2);return}
   const S=SP.get(p.e);if(!S){pieza(g,'poke0',X,py+2);return}
   if(S.i)g.drawImage(S.i,X-24,py-44-Math.round(Math.abs(Math.sin(t*6+s.d*6))*2)-salto,48,48);
   else{const F=SpritesMD.fotograma(S,'Walk',2,q?0:t*1.05+s.d,true);if(F)g.drawImage(F.im,F.sx,F.sy,F.fw,F.fh,X-(F.fw>>1),py-(F.fh>>1)-4-salto,F.fw,F.fh)}
   if(p.sh&&!q){const k=Math.floor(t*1.3+s.d),a=(t*1.3+s.d)%1,x=X+Math.round(Math.cos(k*2.4)*10),y=py-6-(k*7)%18;if(a<.5){g.fillStyle='#fff6b0';g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}}});
  eq.forEach((p,i)=>{if(!est(p.u).act)return;const X=sitio(p,i,n),y=Math.max(2,py-alto(p.e)-7)-(q?0:Math.round(Math.abs(Math.sin(t*3.4))*2));for(const[c,d]of[[O,1],['#ffcb3d',0]]){g.fillStyle=c;for(let k=0;k<4;k++)g.fillRect(X-3+k-d,y+k-d,7-2*k+2*d,1+2*d)}})}
 function pinta(){if(!mide())return;g.drawImage(K.fijo,0,0);const pon=(c,v)=>{for(let X=-(Math.round(x*v)%A);X<W;X+=A)g.drawImage(c,X,0)};for(const[c,v]of K.capas)pon(c,v);
  const vela=c=>{if(!c)return;g.globalCompositeOperation='multiply';g.fillStyle=c;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'};vela(K.vela);pokemon();if(K.del)pon(K.del,1.25)}
 function cuadro(ms){raf=0;if(!vivo)return;if(!visto||!cv.isConnected||!cv.clientWidth){clearTimeout(rel);rel=setTimeout(pide,400);return}
  const dt=(ms-ant)/1000;if(dt<1/CFG.fps-.004){raf=requestAnimationFrame(cuadro);return}ant=ms;const d=Math.min(.1,dt);t+=d;if(!quieto())x+=d*CFG.paso;pinta();if(quieto()){clearTimeout(rel);rel=setTimeout(pide,1000)}else raf=requestAnimationFrame(cuadro)}
 const pide=()=>{clearTimeout(rel);if(!raf&&vivo)raf=requestAnimationFrame(cuadro)};
 const ob=window.IntersectionObserver&&new IntersectionObserver(L=>{visto=L[L.length-1].isIntersecting;if(visto)pide()});if(ob)ob.observe(cv);
 equipo(o.equipo||[]);Paisajes.carga().then(()=>{Q='';pide()});pide();
 return{get lienzo(){return cv},pon(n){if(n.zona&&n.zona.id!==zona.id){zona=n.zona;pide()}if(n.equipo)equipo(n.equipo)},como(u,s){const e=est(u);e.ko=s.ko;e.act=s.act},
  salta(u,alto=7){for(const p of eq)if(u==null||p.u===u){const s=est(p.u);s.s=t;s.alto=alto}},para(){vivo=false;clearTimeout(rel);cancelAnimationFrame(raf);if(ob)ob.disconnect()}}}
return{monta,AMB};
})();
