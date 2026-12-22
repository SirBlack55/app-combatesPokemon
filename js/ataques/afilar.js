// Afilar (sharpen) — como en los juegos: el cuerpo del Pokémon se vuelve anguloso y afilado: unas aristas de luz
// blanca lo recorren y se le marcan picos brillantes alrededor, con un destello en la punta: sube su Ataque.
(()=>{
const DUR=1.3,FIN=.75;
CUSTOM['sharpen']={
 mv:{cu:'sharpen'},
 fallback:()=>({n:'Afilar',key:'sharpen',p:0,cd:9,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{atk:1},d:'+1 Ataque'},acc:0,cu:'sharpen'}),
 visual(m){m.sc={id:'sharpen',t:0};nuevaFx('sharpen',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){m.sqz=s.t<FIN?.1*Math.sin(s.t*20):0;return s.t>=FIN+.1||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['atk']);const C=cen(o);destello(C.x,C.y,'#fff',40)}},
 edraw(e){const o=e.o,C=cen(o),k=clamp01(e.t/FIN),a=e.t<FIN+.1?1:clamp01(1-(e.t-FIN-.1)/.3);if(a<=0)return;
  cx.save();cx.lineJoin='miter';cx.globalAlpha=a;const N=8,P=[];for(let i=0;i<N*2;i++){const an=i/(N*2)*PI*2+T*.5,r=i%2?28:28+16*k;P.push([C.x+Math.cos(an)*r,C.y+Math.sin(an)*r*1.15])}
  for(const [lw,c] of [[6,'rgba(148,163,184,.5)'],[2.5,'#f8fafc']]){cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();P.forEach(p=>cx.lineTo(p[0],p[1]));cx.closePath();cx.stroke()}cx.restore();
  // destello que recorre los picos
  const i=Math.floor(T*16)%8,an=(i*2+1)/(16)*PI*2+T*.5,r=28+16*k;estrella4(C.x+Math.cos(an)*r,C.y+Math.sin(an)*r*1.15,10,'#fff',a,T*6)}
};
})();
