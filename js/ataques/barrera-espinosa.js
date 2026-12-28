// Barrera Espinosa (spiky-shield) — como en los juegos y el anime (Chesnaught): el Pokémon se encoge y a su alrededor se cierran unas placas verdes de caparazón como las de un armadillo, «¡clac, clac!»; de cada placa salen pinchos enormes. Con cada golpe bloqueado los
// pinchos de ese lado se estiran de golpe, y si lo han tocado pinchan al atacante, «¡AY!» (el que lo toca se hiere: lo pone el motor en campo.js).
(()=>{
const NP=9,CV=['#14532d','#16a34a','#86efac'];
function pincho(x,y,L,w,an,a){if(a<=0||L<3)return;cx.save();cx.translate(x,y);cx.rotate(an);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.fillStyle='#fef3c7';cx.strokeStyle='#451a03';cx.lineWidth=2.6;cx.beginPath();cx.moveTo(-3,-w);cx.lineTo(L,0);cx.lineTo(-3,w);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#d97706';cx.beginPath();cx.moveTo(-3,0);cx.lineTo(L*.86,0);cx.lineTo(-3,w*.8);cx.closePath();cx.fill();cx.restore()}
CUSTOM['spiky-shield']={
mv:{cu:'spiky-shield'},
 fallback:()=>({n:'Barrera Espinosa',key:'spiky-shield',p:0,cd:12.6,c:1,r:999,u:0,t:'leaf',cat:'sta',ef:EFX['spiky-shield'],acc:0,cu:'spiky-shield'}),
 visual(m,tg,p,antes){if(!m.prot||m.prot===antes)return;m.prot.vis=1;m.sc={id:'spiky-shield',t:0};nuevaFx('spiky-shield',m,tg,{life:3,pr:m.prot,x:m.x,y:m.y,s:tg&&tg.x<m.x?-1:1})},
 start(){},
 run(m,dt,s){const t=s.t;m.sqz=t<.12?-.14*t/.12:t<.34?.2*clamp01((.34-t)/.2):0;const f=t>=.36||m.dead;if(f)m.sqz=0;return f},
 a(e){return Math.min(1,e.life/.3)},
 eup(e,dt){const o=e.o;e.t+=dt;const on=!o.dead&&o.prot&&o.prot===e.pr;if(!on&&e.fin==null)e.fin=e.t;if(e.fin!=null)e.life=o.dead?0:Math.max(0,.3-(e.t-e.fin));else e.life=3;if(!o.dead){e.x=o.x;e.y=o.y}const h=o.pbT,gol=h!=null&&h!==e.hv&&T-h<.2;if(gol){e.hv=h;e.gT=e.t;e.gA=o.pbA||0;e.n=(e.n||0)+1;e.co=o.pxT===h;shk=Math.max(shk,7)}for(let i=0;i<2;i++)if(e.t>.05+i*.12&&(e.c||0)<=i){e.c=i+1;shk=Math.max(shk,6);txt.push({x:e.x+(i?38:-38),y:e.y-108,s:'¡clac!',c:'#dcfce7',l:.3,sm:1});onda(e.x,e.y-30,'#4ade80',90+i*50)}if(gol){const a=e.gA,X=e.x+Math.cos(a)*56,Y=e.y-34+Math.sin(a)*46;destello(X,Y,'#fff',48);onda(X,Y,'#84cc16',110);if(e.co)txt.push({x:X+Math.cos(a)*30,y:Y-40,s:'¡AY!',c:'#fecaca',l:.55});for(let i=0;i<12;i++){const b=a+R(-.9,.9);pt({x:X,y:Y,vx:Math.cos(b)*R(90,260),vy:Math.sin(b)*R(80,220),l:R(.3,.5),c:i%2?'#fef3c7':'#4ade80',s:R(3,6),sh:'v',r:b})}}},
 // placas y pinchos: del = mitad de delante
 cupula(e,del){const a=this.a(e),d=e.gT==null?9:e.t-e.gT,ga=e.gA||0;for(let j=0;j<2;j++)for(let i=0;i<NP;i++){const b=i/NP*PI*2+(j?PI/NP:0)+.2,z=Math.sin(b);if((z>0)!==!!del)continue;const k=suave((e.t-.02-(i%3)*.03-j*.06)/.14);if(k<=0)continue;const r=(j?46:60)*k,x=e.x+Math.cos(b)*r,y=e.y-(j?62:24)+z*r*.42,an=Math.atan2(z*.75-(j?.8:.12),Math.cos(b));let q=Math.cos(b)*Math.cos(ga)+z*Math.sin(ga);const ex=q>.4?Math.exp(-d*7)*44*q:0;pincho(x+Math.cos(an)*9,y+Math.sin(an)*9,(26+j*3)*k*(1+.07*Math.sin(T*7+i))+ex,8,an,a);cx.save();cx.translate(x,y);cx.globalAlpha=a*(del?.95:.8);cx.lineJoin='round';cx.strokeStyle=CV[0];cx.lineWidth=2.8;cx.fillStyle=CV[1];const w=(j?17:22)*k*(.72+.28*Math.abs(z)),h=(j?19:23)*k;cx.beginPath();for(let n=0;n<6;n++)cx.lineTo(Math.cos(n*PI/3+PI/6)*w,Math.sin(n*PI/3+PI/6)*h);cx.closePath();cx.fill();cx.stroke();cx.fillStyle=CV[2];cx.beginPath();cx.ellipse(-w*.25,-h*.35,w*.36,h*.2,-.4,0,7);cx.fill();cx.restore()}},
 esuelo(e){const a=this.a(e)*clamp01(e.t/.12);aura(e.x,e.y+6,84*a,38*a,'#14532d',.8);const u=(e.t*1.2)%1;elipse(e.x,e.y+7,40+u*50,'#86efac',(1-u)*a,5,.42);this.cupula(e,0)},
 edraw(e){this.cupula(e,1);const a=this.a(e),k=suave((e.t-.14)/.12);if(k>0){pincho(e.x,e.y-92,34*k,10,-PI/2,a);const d=e.gT==null?9:e.t-e.gT;if(d<.25)estrella4(e.x+Math.cos(e.gA)*60,e.y-34+Math.sin(e.gA)*48,72*(1-d*2),'#fff',1-d/.25,.3)}}
};
})();
