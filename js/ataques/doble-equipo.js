// Doble Equipo (double-team) — como en los juegos: el Pokémon se mueve tan deprisa que a su alrededor aparecen copias
// suyas semitransparentes que giran en círculo y parpadean, y al final se juntan otra vez en él: sube su Evasión.
(()=>{
const DUR=1.5,FIN=1.05,N=4;
CUSTOM['double-team']={
 mv:{cu:'double-team'},
 fallback:()=>({n:'Doble Equipo',key:'double-team',p:0,cd:9,c:1,r:999,u:0,t:'normal',cat:'sta',ef:{s:{eva:1},d:'+1 Evasión'},acc:0,cu:'double-team'}),
 visual(m){m.sc={id:'double-team',t:0};nuevaFx('double-team',m,null,{life:DUR})},
 start(){},
 run(m,dt,s){m.sqz=s.t<FIN?.06*Math.sin(s.t*40):0;return s.t>=FIN+.05||m.dead},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}if(e.t>=FIN&&!e.ok){e.ok=1;flechasStat(o,['eva']);const C=cen(o);destello(C.x,C.y,'#fff',40)}},
 edraw(e){const o=e.o;if(e.t>=FIN)return;const k=Math.min(1,e.t/.25),j=e.t>FIN-.25?(FIN-e.t)/.25:1,r=70*k*j;
  for(let i=0;i<N;i++){const an=i/N*PI*2+e.t*7,x=o.x+Math.cos(an)*r,y=o.y+Math.sin(an)*r*.45,a=(.4+.3*(Math.floor(T*14+i)%2))*k;sombra(x,y+4,16,a*.4);copiaSprite(o,x,y,a,'brightness(1.4) saturate(.6)')}
  cx.save();cx.globalAlpha=.5*k*j;cx.strokeStyle='#f8fafc';cx.lineWidth=2;cx.setLineDash([4,8]);cx.lineDashOffset=-T*60;cx.beginPath();cx.ellipse(o.x,o.y,r,r*.45,0,0,7);cx.stroke();cx.restore()}
};
})();
