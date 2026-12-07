// Juego Sucio (foul-play): el Pokémon se funde con su sombra, la sombra corre por el suelo hasta el rival, aparece a su
// espalda y le asesta dos tajos oscuros en cruz con chispas moradas (usa la fuerza del rival: eso lo hace el motor).
(()=>{
const HUNDE=.25,CORRE=.3,DUR=1.5;
CUSTOM['foul-play']={
 mv:{cu:'foul-play',r:340,tk:0,est:'contacto'},
 fallback:()=>({n:'Juego Sucio',key:'foul-play',p:95,cd:4,c:1,r:340,u:0,tk:0,t:'dark',cat:'phy',acc:100,sty:'hit',cu:'foul-play',est:'contacto'}),
 start(m,tg,p){m.sc={id:'foul-play',t:0,p,x0:m.x,y0:m.y};nuevaFx('foul-play',m,tg,{life:DUR,p})},
 run(m,dt,s){const t=s.t,tg=m.tg;if(m.dead){m.invA=null;return true}
  if(t<HUNDE){m.invA=1-t/HUNDE*.85;m.sqz=.3*t/HUNDE;return false}
  if(t<HUNDE+CORRE){if(!tg||tg.dead){m.invA=null;return true}if(s.x1==null){const dx=tg.x-m.x,dy=tg.y-m.y,L=Math.hypot(dx,dy)||1;s.xa=m.x;s.ya=m.y;s.x1=tg.x+dx/L*40;s.y1=tg.y+dy/L*10}
   const u=suave((t-HUNDE)/CORRE);m.x=lerp(s.xa,s.x1,u);m.y=lerp(s.ya,s.y1,u);m.invA=.15;m.inv='sombra';return false}
  if(!s.h){s.h=1;m.inv=null;m.invA=null;m.sqz=0;if(tg&&!tg.dead){m.a=Math.atan2(tg.y-m.y,tg.x-m.x);golpe(tg,m,s.p);const C=cen(tg);shk=Math.max(shk,11);imp(C.x,C.y,'dark',1.4);s.go={x:C.x,y:C.y,T0:T};
    for(let i=0;i<16;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(150,330),vy:Math.sin(a)*R(150,330),l:R(.3,.6),c:i%2?'#a855f7':'#1e1b4b',s:R(3,5),sh:'v',g:i%2})}}}
  return t>=HUNDE+CORRE+.5},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){o.inv=null;o.invA=null;e.life=0;return}if(o.sc&&o.sc.go)e.go=o.sc.go;
  if(e.t>HUNDE&&e.t<HUNDE+CORRE)for(let i=0;i<2;i++)pt({x:o.x+R(-14,14),y:o.y+R(-2,8),vx:R(-20,20),vy:-R(20,70),l:R(.4,.7),c:i?'#4c1d95':'#1e1b4b',s:R(4,7)})},
 esuelo(e){const o=e.o;if(e.t<HUNDE+CORRE+.05){const a=e.t<HUNDE?e.t/HUNDE:1;cx.globalAlpha=.75*a;cx.drawImage(humoSpr('#1e1b4b'),o.x-40,o.y-12,80,30);aura(o.x,o.y+4,34,14,'#7c3aed',.5*a)}},
 edraw(e){const g=e.go;if(!g)return;
  [0,.1].forEach((q,i)=>{const u=(T-g.T0-q)/.35;if(u<0||u>1)return;cx.save();cx.translate(g.x,g.y);cx.rotate(i?-.8:.8);cx.lineCap='round';
   for(const [lw,c] of [[14,'rgba(30,27,75,.75)'],[6,'#a855f7'],[2,'#f5d0fe']]){cx.globalAlpha=1-u;cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.moveTo(-46*clamp01(u*4),0);cx.lineTo(46*clamp01(u*4),0);cx.stroke()}cx.restore()});
  const u=(T-g.T0)/.5;if(u>0&&u<1)aura(g.x,g.y,40+u*40,40+u*40,'#3b0764',(1-u)*.5)}
};
})();
