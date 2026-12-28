// MUNDO MISTERIOSO · Cómo se ve cada golpe según su eficacia: número, reacción, pausa y temblor. Todo se ajusta en GOLPES.
// Va después de animaciones/_base.js (usa AnimMD) y antes de modos/mazmorra.js.
//   super = súper eficaz (x4 usa además los valores de x4) · normal · poco = poco eficaz · nada = no afecta
//   empuje = píxeles que sale despedido (una casilla son 24)
//   critico: congela = segundos parado · zoom · oscuro = segundos que se oscurece el fondo y velo = cuánto · vibra/vibraPx = segundos y píxeles
//            que tiembla el rival · golpe/px = segundos y píxeles del empujón de cámara · vuelve = segundos en quitar el zoom
const GOLPES={
  super:{enem:'#ff9f2e',eq:'#ff4d4d',tam:16,pausa:.07,temblor:.3,empuje:6},
  x4:{tam:20,pausa:.11,temblor:.4,empuje:10},
  normal:{enem:'#ffffff',eq:'#fca5a5',tam:12,pausa:0,temblor:.14},   // enem = cuando pegas tú; eq = cuando te pegan
  poco:{enem:'#a9bbdc',eq:'#d3a3b8',tam:11,pausa:0,temblor:0},
  critico:{color:'#fde047',congela:.085,zoom:1.07,oscuro:.03,velo:.25,vibra:.12,vibraPx:3,golpe:.11,px:6,vuelve:.15,
    energia:{dur:.36,radio:19,alfa:.72,borde:'#fff29a',medio:'#ffd000',centro:'#ffb000'}},   // explosión redonda: radio en píxeles del mapa (una casilla son 24)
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
  //   crítico = congelación, zoom, golpe de cámara y explosión de energía amarilla (más abajo); se suma a lo anterior
  function golpe(J,v,eq,e){
    const k=clase(e.ef),x4=e.ef>=4,c={...GOLPES[k],...(x4?GOLPES.x4:{})},cr=!!e.cr;
    J.textos.push({x:v.x,y:v.y,s:'-'+e.d,c:c[eq?'eq':'enem'],t:0,k,tam:c.tam+(cr?2:0),cr,fl:k==='super'?(x4?2:1):k==='poco'?(e.ef<=.25?-2:-1):0,dur:k==='super'||cr?1.15:1,golpe:true});
    if(!cr){if(J.cola.length<=24)J.pausa=Math.max(J.pausa||0,c.pausa);J.temblor=Math.max(J.temblor||0,conTemblor(c.temblor))}   // el crítico lleva su propia pausa y su cámara
    if(k==='super'){const m=Math.hypot(e.dx||0,e.dy||0)||1;v.flash=0;v.reac={t:0,x4,px:c.empuje,dx:(e.dx||0)/m,dy:(e.dy||0)/m}}
    else if(!cr)J.efectos.push(k==='poco'?{k:'impacto',tipo:'poco',x0:v.x,y0:v.y,t:0,dur:.35}:{k:'golpe',x0:v.x,y0:v.y,c:'#fff',t:0,dur:.22});
    if(cr)J.efectos.push({k:'energia',v,x0:v.x,y0:v.y,t:0,dur:GOLPES.critico.energia.dur});
    return k==='super'?.3:cr?.24:.2;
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

  // ---- Crítico: tiempo, cámara y una explosión de energía translúcida (energia) ----
  // 1) se congela todo con un zoom de golpe (y el fondo oscurecido un instante) · 2) se suelta: sale el número, el rival vibra,
  // la cámara da un golpe seco hacia donde va el ataque y el zoom vuelve. J.crit.t va en tiempo real. Todo en GOLPES.critico.
  function congela(J,de,a,dx,dy){const m=Math.hypot(dx,dy)||1;J.temblor=0;J.pausa=0;J.crit={t:0,de,a,dx:dx/m,dy:dy/m}}
  const congelado=J=>!!J.crit&&J.crit.t<GOLPES.critico.congela;
  const oscuro=J=>!!J.crit&&J.crit.t<GOLPES.critico.oscuro;
  function avanzaCritico(J,dt){const c=J.crit,C=GOLPES.critico;if(c&&(c.t+=dt)>C.congela+Math.max(C.vuelve,C.vibra,C.golpe))J.crit=null}
  function camara(J){   // {zoom, x,y = desplazamiento en píxeles de pantalla}
    const c=J.crit,C=GOLPES.critico;if(!c)return{zoom:1,x:0,y:0};
    const t=c.t-C.congela;if(t<0)return{zoom:C.zoom,x:0,y:0};
    const k=Math.max(0,1-t/C.vuelve),q=Math.max(0,1-t/C.golpe),e=conTemblor(C.px)*q*q*(window.devicePixelRatio||1);
    return{zoom:1+(C.zoom-1)*k*k*(3-2*k),x:c.dx*e,y:c.dy*e};
  }
  // Explosión redonda de energía que envuelve al Pokémon: se abre de golpe, el borde ondula y se apaga. Se le ve por dentro.
  function energia(g,f,x,y){
    const E=GOLPES.critico.energia,p=Math.min(1,f.t/f.dur),F=Math.floor(f.t*24),r=f.v&&f.v.reac?f.v.emp:null;   // sigue al Pokémon si sale empujado
    x=Math.round(x+(r?r[0]:0));y=Math.round(y+(r?r[1]:0))-5;
    const ab=Math.min(1,p/.3),R=E.radio*(.4+.6*(1-(1-ab)*(1-ab)))+3*p,ap=p<.5?1:1-(p-.5)/.5,n=Math.ceil(R)+2,capas=[[],[],[]];
    for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){
      const d=Math.hypot(i,j);if(d>R+2)continue;const a=Math.atan2(j,i),q=d/(R+Math.sin(a*9+F*1.7)*.6);
      if(q<=1)capas[q>.9?0:q>.6?1:2].push(i,j)}
    g.save();
    // cada capa: color, opacidad y mezcla. Primero tiñe de amarillo y luego suma luz (screen), así brilla y se ve al Pokémon por dentro
    for(const[k,c,al,mez]of[[1,E.medio,E.alfa*.55,'source-over'],[2,E.medio,E.alfa*.38,'source-over'],[1,E.medio,E.alfa*.55,'screen'],[2,E.centro,E.alfa*.4,'screen'],[0,E.borde,Math.min(1,E.alfa*1.25),'source-over']]){
      g.globalCompositeOperation=mez;g.globalAlpha=al*ap;g.fillStyle=c;const L=capas[k];for(let i=0;i<L.length;i+=2)g.fillRect(x+L[i],y+L[i+1],1,1)}
    g.restore();
  }
  function vibra(J,uid){   // desplazamiento lateral del que recibe el crítico, en píxeles de pantalla
    const c=J.crit,C=GOLPES.critico;if(!c||c.a!==uid)return 0;const t=c.t-C.congela;
    return t<0||t>=C.vibra?0:(Math.floor(t*50)%2?-1:1)*C.vibraPx*(window.devicePixelRatio||1);
  }
  const noAfecta=(J,v)=>J.efectos.push({k:'impacto',tipo:'nada',x0:v.x,y0:v.y,t:0,dur:.6});

  // Flecha de píxeles (arriba o abajo), con el centro en x,y
  function flecha(g,x,y,arriba,col,p=1){
    const F=[1,3,5,7],pinta=(c,m)=>{g.fillStyle=c;F.forEach((w,i)=>g.fillRect(x-(w/2+m)*p,y+((arriba?i:3-i)-2-m)*p,(w+m*2)*p,(1+m*2)*p))};
    pinta(NEGRO,1);pinta(col,0);
  }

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
    if(t.cr){g.font=`9px ${LETRA}`;g.lineWidth=2.5;g.strokeText('¡Crítico!',0,-alto-4);g.fillStyle=GOLPES.critico.color;g.fillText('¡Crítico!',0,-alto-4)}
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
  return{golpe,noAfecta,numero,impacto,congela,congelado,oscuro,avanzaCritico,camara,vibra,energia,reaccion,silueta,marca,color,clase,flecha};
})();
