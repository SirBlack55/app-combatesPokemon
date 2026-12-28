// MUNDO MISTERIOSO · Cómo se ve cada golpe según su eficacia: número, estallido, pausa y temblor. Todo se ajusta en GOLPES.
// Va después de animaciones/_base.js (usa AnimMD) y antes de modos/mazmorra.js.
//   super = súper eficaz (x4 usa además los valores de x4) · normal · poco = poco eficaz · nada = no afecta
const GOLPES={
  super:{enem:'#ff9f2e',eq:'#ff4d4d',tam:16,pausa:.07,temblor:.3},
  x4:{tam:20,pausa:.11,temblor:.4},
  normal:{enem:'#ffffff',eq:'#fca5a5',tam:12,pausa:0,temblor:.14},   // enem = cuando pegas tú; eq = cuando te pegan
  poco:{enem:'#a9bbdc',eq:'#d3a3b8',tam:11,pausa:0,temblor:0},
  critico:{color:'#fde047',pausa:.05,temblor:.25},
};
const GolpesMD=(()=>{
  const LETRA='"Jersey 10",system-ui,sans-serif',NEGRO='#1a1420';
  const clase=ef=>ef===0?'nada':ef>1?'super':ef<1?'poco':'normal';
  // Marca para los botones y la cuadrícula: ▲ x2, ▲▲ x4, ▼ x½, ▼▼ x¼, ✕
  const marca=ef=>ef===0?'✕ x0':ef>1?(ef>=4?'▲▲':'▲')+' x'+ef:ef<1?(ef<=.25?'▼▼ x¼':'▼ x½'):'x1';
  const color=(ef,eq)=>GOLPES[clase(ef)==='nada'?'poco':clase(ef)][eq?'eq':'enem'];
  const conTemblor=v=>v*(typeof ESTILO!=='undefined'&&typeof TEMBLORES!=='undefined'?TEMBLORES[ESTILO.temblor]??1:1);   // Ajustes → Temblor de pantalla
  try{document.fonts.load('16px "Jersey 10"')}catch(e){}

  // Apunta en J todo lo que provoca un golpe de ataque: número, estallido, pausa y temblor
  function golpe(J,v,eq,e,col){
    const k=clase(e.ef),c={...GOLPES[k],...(e.ef>=4?GOLPES.x4:{})},cr=e.cr?GOLPES.critico:null;
    J.textos.push({x:v.x,y:v.y,s:'-'+e.d,c:c[eq?'eq':'enem'],t:0,k,tam:c.tam+(cr?2:0),cr:!!cr,fl:k==='super'?(e.ef>=4?2:1):k==='poco'?(e.ef<=.25?-2:-1):0,dur:k==='super'||cr?1.15:1,golpe:true});
    if(J.cola.length<=24)J.pausa=Math.max(J.pausa||0,c.pausa,cr?cr.pausa:0);   // con mucha cola no se frena el juego
    J.temblor=Math.max(J.temblor||0,conTemblor(Math.max(c.temblor,cr?cr.temblor:0)));
    J.efectos.push(k==='normal'?{k:'golpe',x0:v.x,y0:v.y,c:'#fff',t:0,dur:.22}:{k:'impacto',tipo:k,fuerte:e.ef>=4,x0:v.x,y0:v.y,c:col||'#ffffff',t:0,dur:k==='super'?.5:.35});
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

  // Estallido sobre el objetivo. x,y = centro de la casilla en píxeles del mapa
  const cache={};
  const estrella=(R,giro,col)=>cache[R+'|'+giro+col]||(cache[R+'|'+giro+col]=AnimMD.estrella(R,8,giro,[NEGRO,col,'#ffffff']));
  const ESCUDO=['.rrrrrrrrr.','rbbbbabbbbr','rbaaaaaaaar','rbaaaaaaaar','rbaaaaaaaar','.rbaaaaaar.','.rbaaaaaar.','..rbaaaar..','...rbaar...','....rrr....'];
  function impacto(g,f,x,y){
    const t=f.t,p=Math.min(1,t/f.dur);x=Math.round(x);y=Math.round(y)-3;
    g.save();g.globalAlpha=1;g.imageSmoothingEnabled=false;
    if(f.tipo==='super'){
      const R=f.fuerte?[12,17,20]:[9,13,15],i=t<.05?0:t<.11?1:t<.18?2:-1;
      const r=(f.fuerte?26:20)*Math.sqrt(p),n=f.fuerte?20:16;   // anillo de píxeles
      if(p<.8)for(let j=0;j<n;j++){const a=j/n*Math.PI*2;AnimMD.punto(g,x+Math.cos(a)*r,y+Math.sin(a)*r*.8,j%2?f.c:'#ffffff',p<.4?2:1)}
      if(i>=0){const s=estrella(R[i],i*.39,f.c);g.drawImage(s,x-(s.width>>1),y-(s.height>>1))}
      for(let j=0;j<(f.fuerte?14:9);j++){const a=AnimMD.azar(j*7)*Math.PI*2,v=14+AnimMD.azar(j*13)*(f.fuerte?20:12),X=x+Math.cos(a)*(5+v*p),Y=y+Math.sin(a)*(5+v*.8*p)-8*p+20*p*p,w=p<.6?3:2;   // trozos del color del tipo
        if(p<.9){AnimMD.punto(g,X-1,Y-1,NEGRO,w+2);AnimMD.punto(g,X,Y,j%3?f.c:'#ffffff',w)}}
    }else if(f.tipo==='poco'){   // rebota: chispitas grises que caen
      if(t<.08)AnimMD.punto(g,x-2,y-2,'#e2e8f0',4);
      for(let j=0;j<5;j++){const s=(j-2)/2,X=x+s*(4+10*p),Y=y-3-12*p*(1-Math.abs(s)*.4)+26*p*p;if(p<.95){AnimMD.punto(g,X-1,Y-1,NEGRO,3);AnimMD.punto(g,X,Y,j%2?'#94a3b8':'#cbd5e1')}}
    }else if(Math.floor(t*14)%3!==2){   // no afecta: escudo que parpadea
      const s=cache.escudo||(cache.escudo=AnimMD.sprite(ESCUDO,{r:NEGRO,a:'#94a3b8',b:'#e2e8f0'}));
      g.globalAlpha=.9;g.drawImage(s,x-(s.width>>1),y-(s.height>>1)-Math.round(Math.sin(p*Math.PI)*2))}
    g.restore();
  }
  return{golpe,noAfecta,numero,impacto,marca,color,clase,flecha};
})();
