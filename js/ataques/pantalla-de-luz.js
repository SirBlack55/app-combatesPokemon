// Pantalla de Luz (light-screen) — como en los juegos: unas placas de cristal dorado caen girando y encajan una a una hasta cerrar un muro curvo
// de luz alrededor del Pokémon; un reflejo lo recorre y se vuelve transparente (la defensa la pone el motor).
(()=>{
const CIERRA=.8,DUR=1.75,COL=9,FIL=3;
CUSTOM['light-screen']={
 mv:{cu:'light-screen'},
 fallback:()=>({n:'Pantalla de Luz',key:'light-screen',p:0,cd:12.6,c:1,r:999,u:0,t:'psychic',cat:'sta',ef:{v:'lscreen',yo:1,d:'Reduce el daño especial recibido 10 s'},acc:0,cu:'light-screen'}),
 visual(m){m.sc={id:'light-screen',t:0};const L=[];for(let f=0;f<FIL;f++)for(let c=0;c<COL;c++)L.push({c,f,t:.06+f*.13+((c*4)%COL)*.036,g:R(-3,3)});nuevaFx('light-screen',m,null,{life:DUR,x:m.x,y:m.y,L})},
 start(){},
 run(m,dt,s){m.sqz=s.t<.3?.14*Math.sin(s.t/.3*PI):0;const f=s.t>=CIERRA||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=Math.min(e.life,.15);return}e.x=o.x;e.y=o.y;
  for(const q of e.L)if(!q.ok&&e.t>=q.t+.2){q.ok=1;const P=this.sitio(e,q);if(P.z>-.3)for(let i=0;i<2;i++)pt({x:P.x,y:P.y,vx:R(-60,60),vy:R(-60,40),l:.3,c:i?'#fff':'#fde047',s:3,g:1})}
  if(e.t>=CIERRA&&!e.ok){e.ok=1;shk=Math.max(shk,4);const C=cen(o);destello(C.x,C.y,'#fffbeb',64);onda(C.x,C.y,'#fbbf24',115);luz(o.x,o.y,'#fbbf24',190,.6)}},
 sitio(e,q){const b=(q.c+.5+(q.f%2)*.5)/COL*PI*2;return{b,z:Math.sin(b),x:e.x+Math.cos(b)*50,y:e.y+4+Math.sin(b)*20-14-q.f*25}},
 placas(e,del){const a0=clamp01((DUR-e.t)/.5);for(const q of e.L){const P=this.sitio(e,q);if((P.z>=0)!==del)continue;const u=clamp01((e.t-q.t)/.2);if(u<=0)continue;const an=Math.abs(Math.sin(P.b))*.8+.24,br=e.ok?Math.exp(-Math.pow((((e.t-CIERRA)*2.4)-((q.c/COL)+q.f*.12))*5,2)):0;cx.save();cx.translate(P.x+Math.cos(P.b)*46*(1-u),P.y-90*(1-u)*(1-u));cx.rotate(q.g*(1-u));cx.scale(an,1);cx.globalAlpha=a0*u*(del?.3:.7)+.5*br*a0;cx.lineJoin='round';cx.fillStyle=br>.4?'#fffde7':(q.c+q.f)%2?'#fcd34d':'#fbbf24';cx.strokeStyle='#92400e';cx.lineWidth=2.4;cx.beginPath();cx.rect(-17,-12,34,24);cx.fill();cx.globalAlpha=a0*u;cx.stroke();cx.fillStyle='#fffbeb';cx.beginPath();cx.moveTo(-14,8);cx.lineTo(-2,-9);cx.lineTo(4,-9);cx.lineTo(-8,8);cx.closePath();cx.fill();cx.restore()}},
 esuelo(e){const k=clamp01(e.t/.25)*clamp01((DUR-e.t)/.4);aura(e.x,e.y+6,72*k,31*k,'#b45309',.6);elipse(e.x,e.y+5,54,'#fde047',.9*k,3.4,.42);if(e.ok){const u=(e.t-CIERRA)/.5;if(u<1)elipse(e.x,e.y+6,40+suave(u)*84,'#fef3c7',1-u,7*(1-u)+1,.42)}this.placas(e,false)},
 edraw(e){this.placas(e,true);if(e.ok){const u=(e.t-CIERRA)/.5;if(u<1)for(let i=0;i<3;i++)estrella4(e.x+[-38,34,4][i],e.y-[62,34,84][i],26*Math.sin(clamp01(u*1.3-i*.12)*PI),'#fffbeb',1,.2)}}
};
})();
