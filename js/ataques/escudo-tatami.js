// Escudo Tatami (mat-block) — como en los juegos y el anime (Greninja): el Pokémon da un pisotón de ninja en el borde de una esterilla, «¡HAI!», y del suelo se levantan de golpe tres tatamis que quedan de pie delante de él (y delante de su compañero en 2
// contra 2); con cada golpe bloqueado el tatami tiembla, suelta paja y se le clava un shuriken. Solo funciona nada más entrar (lo pone el motor; en el laboratorio, siempre).
(()=>{
function tatami(x,y,w,h,ab,a,gi){if(a<=0||ab<=.02)return;cx.save();cx.translate(x,y);cx.transform(1,gi||0,0,1,0,0);cx.scale(1,ab);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.strokeStyle='#1a2e05';cx.lineWidth=3;cx.fillStyle='#a3b18a';cx.beginPath();cx.rect(-w/2,-h,w,h);cx.fill();cx.stroke();cx.strokeStyle='rgba(74,93,35,.5)';cx.lineWidth=1.6;for(let i=1;i<9;i++){cx.beginPath();cx.moveTo(-w/2,-h+i*h/9);cx.lineTo(w/2,-h+i*h/9);cx.stroke()}cx.fillStyle='#14532d';cx.fillRect(-w/2,-h,6,h);cx.fillRect(w/2-6,-h,6,h);cx.fillStyle='#fbbf24';for(let i=0;i<5;i++){cx.fillRect(-w/2+1.4,-h+6+i*h/5,3,5);cx.fillRect(w/2-4.4,-h+6+i*h/5,3,5)}cx.restore()}
function shur(x,y,r,g,a){if(a<=0)return;cx.save();cx.translate(x,y);cx.rotate(g);cx.globalAlpha=clamp01(a);cx.fillStyle='#cbd5e1';cx.strokeStyle='#0f172a';cx.lineWidth=2.2;cx.lineJoin='round';cx.beginPath();for(let i=0;i<8;i++){const b=i*PI/4,q=i%2?r*.36:r;cx.lineTo(Math.cos(b)*q,Math.sin(b)*q)}cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#0f172a';cx.beginPath();cx.arc(0,0,r*.16,0,7);cx.fill();cx.restore()}
CUSTOM['mat-block']={
mv:{cu:'mat-block'},
 fallback:()=>({n:'Escudo Tatami',key:'mat-block',p:0,cd:12.6,c:1,r:999,u:0,t:'fighting',cat:'sta',ef:EFX['mat-block'],acc:0,cu:'mat-block'}),
 // Como las demás barreras: solo aparece si la protección se ha activado de verdad, y vive lo que dure
 visual(m,tg,p,antes){if(!m.prot||m.prot===antes)return;m.sc={id:'mat-block',t:0};nuevaFx('mat-block',m,tg,{life:3,pr:m.prot,x:m.x,y:m.y,s:tg&&tg.x<m.x?-1:1,al:(typeof dob==='function'&&dob()&&aliadoDe(m))||null,K:[]})},
 start(){},
 run(m,dt,s){const t=s.t;m.z=t<.12?22*Math.sin(t/.12*PI):0;m.sqz=t>.12&&t<.36?.26*clamp01((.36-t)/.15):0;const f=t>=.4||m.dead;if(f)m.z=m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;const on=!o.dead&&o.prot&&o.prot===e.pr;if(!on&&e.fin==null)e.fin=e.t;if(e.fin!=null){e.life=Math.max(0,.35-(e.t-e.fin));if(o.dead)e.life=0;}else e.life=3;if(!o.dead){e.x=o.x;e.y=o.y}if(o.tg&&!o.tg.dead&&!e.gi)e.s=o.tg.x<e.x?-1:1;
  if(e.t>=.12&&!e.a1){e.a1=1;e.gi=1;shk=Math.max(shk,8);humo(e.x+e.s*30,e.y+8,'#d9f99d',7,16);onda(e.x+e.s*30,e.y+4,'#a3e635',120);txt.push({x:e.x,y:e.y-112,s:'¡HAI!',c:'#ecfccb',l:.5});for(let i=0;i<14;i++)pt({x:e.x+e.s*40+R(-20,20),y:e.y+R(-30,30),vx:R(-60,60),vy:-R(60,230),gy:420,l:R(.4,.8),c:i%2?'#d9c98a':'#a3b18a',s:R(3,6),sh:'v'})}
  const h=o.pbT;if(h!=null&&h!==e.hv&&T-h<.2){e.hv=h;e.gT=e.t;shk=Math.max(shk,7);e.K.push({y:R(-62,-16),z:R(-24,24),g:R(0,2)});const X=e.x+e.s*46;destello(X,e.y-36,'#fff',44);txt.push({x:X,y:e.y-104,s:'¡toc!',c:'#ecfccb',l:.4,sm:1});for(let i=0;i<10;i++)pt({x:X,y:e.y-36,vx:e.s*R(30,190),vy:R(-160,40),gy:420,l:.5,c:'#d9c98a',s:R(3,5),sh:'v'})}},
 P(e){const L=[[e.x,e.y]];const a=e.al;if(a&&!a.dead&&a.prot)L.push([a.x,a.y]);return L},
 esuelo(e){const k=clamp01(e.t/.12)*Math.min(1,e.life/.3);for(const [x,y] of this.P(e)){aura(x,y+6,62*k,28*k,'#365314',.7);cx.save();cx.globalAlpha=.45*k;cx.fillStyle='#1a2e05';for(let i=-1;i<2;i++){cx.beginPath();cx.ellipse(x+e.s*(48-Math.abs(i)*8),y+10+i*24,18,6,0,0,7);cx.fill()}cx.restore()}},
 edraw(e){const f=Math.min(1,e.life/.3),g=e.gT!=null?Math.exp(-(e.t-e.gT)*9)*Math.sin((e.t-e.gT)*55):0;this.P(e).forEach(([x,y],n)=>{for(let i=-1;i<2;i++){const u=clamp01((e.t-.12-(i+1)*.05-n*.06)/.14),ab=(u+.22*Math.sin(u*PI))*(e.fin!=null?f:1);tatami(x+e.s*(48-Math.abs(i)*8)+g*4,y+14+i*24,40,84,ab,1,g*.1)}if(!n)for(const q of e.K)shur(x+e.s*(54)+g*4,y+q.y+q.z*.3,14,q.g,f)});const u=(e.t-.12)/.3;if(u>0&&u<1)estrella4(e.x+e.s*46,e.y-34,88*(1-u*.4),'#fff',1-u,.3)}
};
})();
