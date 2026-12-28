// MUNDO MISTERIOSO · Cómo se ve cada golpe según su eficacia: número, reacción, pausa y temblor. Todo se ajusta en GOLPES.
// Va después de animaciones/_base.js (usa AnimMD) y antes de modos/mazmorra.js.
//   super = súper eficaz (x4 usa además los valores de x4) · normal · poco = poco eficaz · nada = no afecta
//   empuje = píxeles que sale despedido (una casilla son 24)
//   critico: tajo y onda = segundos que duran · aplasta = segundos aplastado y vuelve = lo que tarda en recuperarse · ancho/alto = cuánto se deforma
//            sacude = píxeles que se mueve la cámara y dura = segundos
const GOLPES={
  super:{enem:'#ff9f2e',eq:'#ff4d4d',tam:16,pausa:.07,temblor:.3,empuje:6},
  x4:{tam:20,pausa:.11,temblor:.4,empuje:10},
  normal:{enem:'#ffffff',eq:'#fca5a5',tam:12,pausa:0,temblor:.14},   // enem = cuando pegas tú; eq = cuando te pegan
  poco:{enem:'#a9bbdc',eq:'#d3a3b8',tam:11,pausa:0,temblor:0},
  critico:{color:'#fde047',tajo:.14,onda:.15,aplasta:.07,vuelve:.13,ancho:.25,alto:.25,sacude:3,dura:.06},
};
const GolpesMD=(()=>{
  const LETRA='"Jersey 10",system-ui,sans-serif',NEGRO='#1a1420';
  const clase=ef=>ef===0?'nada':ef>1?'super':ef<1?'poco':'normal';
  // Marca para los botones y la cuadrícula: ▲ x2, ▲▲ x4, ▼ x½, ▼▼ x¼, ✕
  const marca=ef=>ef===0?'✕ x0':ef>1?(ef>=4?'▲▲':'▲')+' x'+ef:ef<1?(ef<=.25?'▼▼ x¼':'▼ x½'):'x1';
  const color=(ef,eq)=>GOLPES[clase(ef)==='nada'?'poco':clase(ef)][eq?'eq':'enem'];
  const conTemblor=v=>v*(typeof ESTILO!=='undefined'&&typeof TEMBLORES!=='undefined'?TEMBLORES[ESTILO.temblor]??1:1);   // Ajustes → Temblor de pantalla
  try{document.fonts.load('16px "Jersey 10"')}catch(e){}

  // Todo lo que provoca un golpe de ataque: número, reacción del que lo recibe, pausa y temblor. Devuelve lo que dura (segundos).
  //   súper eficaz = no dibuja nada encima: el Pokémon se queda en silueta blanca, parpadea y sale empujado (reaccion)
  //   crítico = tajo diagonal y anillo (critico), el Pokémon se aplasta (aplasta) y un micro-temblor (sacudida); se suma al empujón
  function golpe(J,v,eq,e){
    const k=clase(e.ef),x4=e.ef>=4,c={...GOLPES[k],...(x4?GOLPES.x4:{})},cr=!!e.cr;
    J.textos.push({x:v.x,y:v.y,s:'-'+e.d,c:c[eq?'eq':'enem'],t:0,k,tam:c.tam+(cr?2:0),cr,fl:k==='super'?(x4?2:1):k==='poco'?(e.ef<=.25?-2:-1):0,dur:k==='super'||cr?1.15:1,golpe:true});
    if(J.cola.length<=24)J.pausa=Math.max(J.pausa||0,c.pausa);   // con mucha cola no se frena el juego
    J.temblor=Math.max(J.temblor||0,conTemblor(c.temblor));
    if(k==='super'){const m=Math.hypot(e.dx||0,e.dy||0)||1;v.flash=0;v.reac={t:0,x4,px:c.empuje,dx:(e.dx||0)/m,dy:(e.dy||0)/m}}
    else if(k==='poco')J.efectos.push({k:'impacto',tipo:'poco',x0:v.x,y0:v.y,t:0,dur:.35});
    else J.efectos.push({k:'golpe',x0:v.x,y0:v.y,c:'#fff',t:0,dur:.22});
    if(!cr)return k==='super'?.3:.2;
    J.efectos.push({k:'critico',x0:v.x,y0:v.y,t:0,dur:Math.max(GOLPES.critico.tajo,GOLPES.critico.onda),lado:Math.random()<.5?1:-1});
    v.apla={t:0};J.sacude=GOLPES.critico.dura;
    return k==='super'?.3:.22;
  }

  // Reacción a un súper eficaz: {x,y} = empujón en píxeles, blanco = toca silueta. Avanza v.reac y lo borra al acabar.
  function reaccion(v,dt){
    const r=v.reac;if(!r)return null;r.t+=dt;const t=r.t,F=r.x4?.5:.4;if(t>=F){v.reac=null;return null}
    const e=t<.07?t/.07:t<.17?1:1-(t-.17)/(F-.17),tb=t<.2?(Math.floor(t*40)%2?1:-1):0;   // sale despedido, aguanta y vuelve
    return{x:Math.round(r.dx*r.px*e+tb),y:Math.round(r.dy*r.px*e),blanco:t<.08||(t>=.14&&t<.2)||(r.x4&&t>=.26&&t<.32)};
  }
  const siluetas=new Map();
  function silueta(f){   // el mismo fotograma, todo en blanco
    const k=f.im.src+'|'+f.sx+'|'+f.sy;let c=siluetas.get(k);
    if(!c){c=document.createElement('canvas');c.width=f.fw;c.height=f.fh;const g=c.getContext('2d');g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,0,0,f.fw,f.fh);
      g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,f.fw,f.fh);if(siluetas.size>200)siluetas.clear();siluetas.set(k,c)}
    return{...f,im:c,sx:0,sy:0};
  }

  // Crítico: tajo diagonal que se estira y se afina + anillo fino que se abre y se apaga. Tiempos en GOLPES.critico.
  function critico(g,f,x,y){
    const t=f.t,C=GOLPES.critico;x=Math.round(x);y=Math.round(y)-4;
    g.save();
    const o=t/C.onda;   // anillo
    if(o<1){const r=5+17*(1-(1-o)*(1-o)),w=o<.45?2:1,n=Math.ceil(r*7);g.globalAlpha=1-o;g.fillStyle='#fff3b0';
      const ya=new Set();for(let i=0;i<n;i++){const a=i/n*Math.PI*2,X=Math.round(x+Math.cos(a)*r),Y=Math.round(y+Math.sin(a)*r),k=X+','+Y;if(ya.has(k))continue;ya.add(k);g.fillRect(X,Y,w,w)}}
    const p=t/C.tajo;   // tajo: 45 grados hacia un lado u otro
    if(p<1){const L=11+9*(1-(1-p)*(1-p)),s=f.lado,q=k=>[[x-L*k*s,y+L*k],[x+L*k*s,y-L*k]],w=p<.35?3:p<.7?2:1;
      g.globalAlpha=.45;AnimMD.linea(g,q(.8),[['#ffc400',w+2]]);   // brillo dorado
      g.globalAlpha=1;AnimMD.linea(g,q(1),[['#ffd21e',1]]);AnimMD.linea(g,q(.75),[['#ffd21e',w]]);AnimMD.linea(g,q(.6),[['#ffffff',Math.max(1,w-1)]])}
    g.restore();
  }
  // Aplastamiento del que recibe el crítico: {sx,sy}, anclado a los pies. Avanza v.apla y lo borra al acabar.
  function aplasta(v,dt){
    const a=v.apla;if(!a)return null;a.t+=dt;const C=GOLPES.critico,k=(a.t-C.aplasta)/C.vuelve;if(k>=1){v.apla=null;return null}
    const e=k<=0?1:1-k*k*(3-2*k);return{sx:1+C.ancho*e,sy:1-C.alto*e};
  }
  // Micro-temblor de la cámara, en píxeles de pantalla. dt = tiempo real (no se frena con la pausa)
  function sacudida(J,dt){
    if(!(J.sacude>0))return[0,0];J.sacude-=dt;const a=conTemblor(GOLPES.critico.sacude)*(window.devicePixelRatio||1);
    return[(Math.random()*2-1)*a,(Math.random()*2-1)*a];
  }
  const noAfecta=(J,v)=>J.efectos.push({k:'impacto',tipo:'nada',x0:v.x,y0:v.y,t:0,dur:.6});

  // Flecha de píxeles (arriba o abajo), con el centro en x,y
  function flecha(g,x,y,arriba,col,p=1){
    const F=[1,3,5,7],pinta=(c,m)=>{g.fillStyle=c;F.forEach((w,i)=>g.fillRect(x-(w/2+m)*p,y+((arriba?i:3-i)-2-m)*p,(w+m*2)*p,(1+m*2)*p))};
    pinta(NEGRO,1);pinta(col,0);
  }
  function estrellita(g,x,y,col){for(const[c,m]of[[NEGRO,1],[col,0]]){g.fillStyle=c;for(const[a,b,w,h]of[[-3,0,7,1],[0,-3,1,7],[-1,-1,3,3]])g.fillRect(x+a-m,y+b-m,w+m*2,h+m*2)}}

  // Número de daño. x,y = centro de la casilla en píxeles del mapa
  function numero(g,t,x,y){
    const s=t.t;let dy,esc=1;
    if(t.k==='super'){esc=s<.12?1.7-.7*(s/.12):1;dy=-16-Math.abs(Math.sin(Math.min(1,s/.5)*Math.PI*2))*(s<.25?9:4)-Math.max(0,s-.5)*8}   // cae grande y da dos botes
    else if(t.k==='poco')dy=-20+s*s*9;   // se desinfla hacia abajo
    else dy=-14-s*14;
    if(t.cr&&t.k!=='super')esc=s<.1?1.4-.4*(s/.1):1;
    g.save();g.globalAlpha=Math.max(0,1-Math.max(0,s-t.dur+.35)/.35);g.translate(x,y+dy);g.scale(esc,esc);
    g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';g.font=`${t.tam}px ${LETRA}`;
    const an=g.measureText(t.s).width,alto=t.tam*.6;
    g.lineWidth=3;g.strokeStyle=NEGRO;g.strokeText(t.s,0,0);g.fillStyle=t.c;g.fillText(t.s,0,0);
    if(t.fl){const n=Math.abs(t.fl),up=t.fl>0,p=up?1:.75,m=up?-Math.floor(s*8)%2:Math.floor(s*8)%2;for(let i=0;i<n;i++)flecha(g,an/2+6*p,-alto/2+(i-(n-1)/2)*5*p+m,up,t.c,p)}
    if(t.cr){estrellita(g,Math.round(-an/2-6),Math.round(-alto/2),GOLPES.critico.color);
      g.font=`9px ${LETRA}`;g.lineWidth=2.5;g.strokeText('¡Crítico!',0,-alto-4);g.fillStyle=GOLPES.critico.color;g.fillText('¡Crítico!',0,-alto-4)}
    g.restore();
  }

  // Chispas de poco eficaz y escudo de no afecta. x,y = centro de la casilla en píxeles del mapa
  const cache={};
  const ESCUDO=['.rrrrrrrrr.','rbbbbabbbbr','rbaaaaaaaar','rbaaaaaaaar','rbaaaaaaaar','.rbaaaaaar.','.rbaaaaaar.','..rbaaaar..','...rbaar...','....rrr....'];
  function impacto(g,f,x,y){
    const t=f.t,p=Math.min(1,t/f.dur);x=Math.round(x);y=Math.round(y)-3;
    g.save();g.globalAlpha=1;g.imageSmoothingEnabled=false;
    if(f.tipo==='poco'){   // rebota: chispitas grises que caen
      if(t<.08)AnimMD.punto(g,x-2,y-2,'#e2e8f0',4);
      for(let j=0;j<5;j++){const s=(j-2)/2,X=x+s*(4+10*p),Y=y-3-12*p*(1-Math.abs(s)*.4)+26*p*p;if(p<.95){AnimMD.punto(g,X-1,Y-1,NEGRO,3);AnimMD.punto(g,X,Y,j%2?'#94a3b8':'#cbd5e1')}}
    }else if(Math.floor(t*14)%3!==2){   // no afecta: escudo que parpadea
      const s=cache.escudo||(cache.escudo=AnimMD.sprite(ESCUDO,{r:NEGRO,a:'#94a3b8',b:'#e2e8f0'}));
      g.globalAlpha=.9;g.drawImage(s,x-(s.width>>1),y-(s.height>>1)-Math.round(Math.sin(p*Math.PI)*2))}
    g.restore();
  }
  return{golpe,noAfecta,numero,impacto,critico,aplasta,sacudida,reaccion,silueta,marca,color,clase,flecha};
})();
