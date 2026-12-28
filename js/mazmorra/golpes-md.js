// MUNDO MISTERIOSO · Cómo se ve cada golpe según su eficacia: número, reacción, pausa y temblor. Todo se ajusta en GOLPES.
// Va después de animaciones/_base.js (usa AnimMD) y antes de modos/mazmorra.js.
//   super = súper eficaz (x4 usa además los valores de x4) · normal · poco = poco eficaz · nada = no afecta
//   empuje = píxeles que sale despedido (una casilla son 24) · espera = lo máximo que tarda en salir la explosión del crítico
const GOLPES={
  super:{enem:'#ff9f2e',eq:'#ff4d4d',tam:16,pausa:.07,temblor:.3,empuje:6},
  x4:{tam:20,pausa:.11,temblor:.4,empuje:10},
  normal:{enem:'#ffffff',eq:'#fca5a5',tam:12,pausa:0,temblor:.14},   // enem = cuando pegas tú; eq = cuando te pegan
  poco:{enem:'#a9bbdc',eq:'#d3a3b8',tam:11,pausa:0,temblor:0},
  critico:{color:'#fde047',pausa:.06,temblor:.35,espera:.35},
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
  //   crítico = explosión amarilla, igual para todos los ataques, cuando la animación del ataque ya se está acabando (critico)
  function golpe(J,v,eq,e){
    const k=clase(e.ef),x4=e.ef>=4,c={...GOLPES[k],...(x4?GOLPES.x4:{})},cr=!!e.cr;
    J.textos.push({x:v.x,y:v.y,s:'-'+e.d,c:c[eq?'eq':'enem'],t:0,k,tam:c.tam+(cr?2:0),cr,fl:k==='super'?(x4?2:1):k==='poco'?(e.ef<=.25?-2:-1):0,dur:k==='super'||cr?1.15:1,golpe:true});
    if(J.cola.length<=24)J.pausa=Math.max(J.pausa||0,c.pausa);   // con mucha cola no se frena el juego
    J.temblor=Math.max(J.temblor||0,conTemblor(c.temblor));
    if(k==='super'){const m=Math.hypot(e.dx||0,e.dy||0)||1;v.flash=0;v.reac={t:0,x4,px:c.empuje,dx:(e.dx||0)/m,dy:(e.dy||0)/m}}
    else if(k==='poco')J.efectos.push({k:'impacto',tipo:'poco',x0:v.x,y0:v.y,t:0,dur:.35});
    else J.efectos.push({k:'golpe',x0:v.x,y0:v.y,c:'#fff',t:0,dur:.22});
    if(!cr)return k==='super'?.3:.2;
    const sigue=J.cola[0]&&J.cola[0].k==='dano'&&J.cola[0].atq;   // ataques de varios golpes: sin esperas
    const resto=Math.max(0,...J.efectos.filter(f=>f.k==='anim').map(f=>f.dur-f.t)),espera=sigue?.04:Math.max(.12,Math.min(GOLPES.critico.espera,resto));
    J.efectos.push({k:'critico',x0:v.x,y0:v.y,t:-espera,dur:.42});
    return sigue?.2:espera+.3;
  }
  // La explosión del crítico empieza: su pausa y su temblor van aquí, no en el golpe
  function empiezaCritico(J){const c=GOLPES.critico;if(J.cola.length<=24)J.pausa=Math.max(J.pausa||0,c.pausa);J.temblor=Math.max(J.temblor||0,conTemblor(c.temblor))}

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

  // Explosión de energía amarilla del crítico: fogonazo con puntas, rayos rectos desiguales y una onda que se abre
  function disco(g,x,y,r,hueco,col){g.fillStyle=col;const R=Math.ceil(r);
    for(let j=-R;j<=R;j++){const w=Math.floor(Math.sqrt(Math.max(-1,r*r-j*j))+.3);if(!(w>=0))continue;const h=Math.abs(j)<hueco?Math.floor(Math.sqrt(hueco*hueco-j*j)+.3):-1;
      if(h<0)g.fillRect(x-w,y+j,w*2+1,1);else if(w>h){g.fillRect(x-w,y+j,w-h,1);g.fillRect(x+h+1,y+j,w-h,1)}}}
  function critico(g,f,x,y){
    const t=Math.floor(f.t*30)/30,[B,A,C]=['#8a4a00','#ffd21e','#fff7b0'];x=Math.round(x);y=Math.round(y)-3;
    g.save();g.globalAlpha=1;
    // onda fina que se abre por detrás
    if(t>=.1){const p=(t-.1)/(f.dur-.1),r=12+18*Math.sqrt(p),w=3.5*(1-p);if(w>.5){disco(g,x,y,r+1,r-w-1,B);disco(g,x,y,r,r-w,p<.4?C:A)}}
    // rayos: unos largos y otros cortos; la punta sale disparada y la base la alcanza
    if(t>=.04&&t<.34)for(let i=0;i<12;i++){const largo=i%3===0?1:i%3===1?.62:.8,an=i*Math.PI/6+.13,b=(12+30*Math.min(1,(t-.04)/.12))*largo,a=Math.max(9,(t-.1)*170*largo);
      if(b-a<2)continue;const p=k=>[x+Math.cos(an)*(a+(b-a)*k),y+Math.sin(an)*(a+(b-a)*k)];
      AnimMD.linea(g,[p(0),p(.5)],[[B,5]]);AnimMD.linea(g,[p(.5),p(1)],[[B,3]]);AnimMD.linea(g,[p(0),p(.5)],[[A,3],[C,1]]);AnimMD.linea(g,[p(.5),p(1)],[[A,1]])}
    // fogonazo con puntas
    const e=t<.035?0:t<.1?1:t<.14?2:t<.18?3:-1;
    if(e>=0){const R=[12,21,17,10][e],k=R+'|'+e,s=cache[k]||(cache[k]=AnimMD.estrella(R,e%2?10:8,e*.31,[B,A,e<2?'#ffffff':C]));g.drawImage(s,x-(s.width>>1),y-(s.height>>1))}
    g.restore();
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
  return{golpe,noAfecta,numero,impacto,critico,empiezaCritico,reaccion,silueta,marca,color,clase,flecha};
})();
