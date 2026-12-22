// Cadena Virulenta (malignant-chain) — como en La Máscara Turquesa y El Disco Índigo (Pecharunt): se abren tres portales de
// veneno, uno junto al Pokémon y dos a los lados del rival, y de cada uno sale disparada una cadena morada; se le
// enroscan por todo el cuerpo, se tensan y le inyectan el veneno en latidos que recorren los eslabones hasta reventar
// (puede envenenar gravemente: lo pone el motor).
(()=>{
const ABRE=.35,LLEGA=.24,ENROLLA=.3,TENSA=.42,GOLPE=ABRE+LLEGA+ENROLLA,BUM=GOLPE+TENSA,DUR=BUM+.75;
// eslabones a lo largo de una lista de puntos
function cadena(P,a,lat){if(P.length<2||a<=0)return;let q=0,k=0;cx.save();cx.globalAlpha=clamp01(a);cx.lineJoin='round';for(let i=1;i<P.length;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i],L=Math.hypot(x1-x0,y1-y0),an=Math.atan2(y1-y0,x1-x0);while(q<=L){const s=L?q/L:0,x=lerp(x0,x1,s),y=lerp(y0,y1,s),pu=lat==null?0:Math.max(0,1-Math.abs(((k*.09-lat)%1+1)%1-.5)*5);cx.save();cx.translate(x,y);cx.rotate(an);const f=1+pu*.4;
   for(const [w,c] of [[6.4,'#2e1065'],[3.4,pu>.25?'#f0abfc':'#a21caf'],[1.1,pu>.25?'#fff':'#e879f9']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();if(k%2){cx.moveTo(-6*f,0);cx.lineTo(6*f,0)}else cx.ellipse(0,0,7.6*f,4.8*f,0,0,7);cx.stroke()}cx.restore();q+=9.5;k++}q-=L}cx.restore()}
function portal(x,y,k,a){if(k<=0||a<=0)return;aura(x,y,40*k,26*k,'#6b21a8',.7*a);cx.save();cx.globalAlpha=clamp01(a);cx.fillStyle='#14021f';cx.strokeStyle='#d946ef';cx.lineWidth=3;cx.beginPath();cx.ellipse(x,y,24*k,14*k,0,0,7);cx.fill();cx.stroke();cx.strokeStyle='#a3e635';cx.lineWidth=2;for(let i=0;i<3;i++){const an=T*7+i*2.1;cx.beginPath();cx.ellipse(x,y,Math.max(.1,(18-i*4)*k),Math.max(.1,(10-i*2.4)*k),0,an,an+1.7);cx.stroke()}cx.restore()}
CUSTOM['malignant-chain']={
 mv:{cu:'malignant-chain',r:290,c:1},
 fallback:()=>({n:'Cadena Virulenta',key:'malignant-chain',p:100,cd:4.6,c:1,r:290,u:0,t:'poison',cat:'spe',acc:100,sty:'orb',cu:'malignant-chain'}),
 start(m,tg,p){m.sc={id:'malignant-chain',t:0};nuevaFx('malignant-chain',m,tg,{life:DUR,p,x:tg.x,y:tg.y,px:m.x,py:m.y-30,l1:tg.x>AW-190?-1:1})},
 run(m,dt,s){const tg=m.tg;if(tg)m.a=turn(m.a,Math.atan2(tg.y-m.y,tg.x-m.x),dt*8);m.sqz=s.t<ABRE?.25*s.t/ABRE:s.t<GOLPE?-.1:.1+.06*Math.sin(s.t*30);return s.t>=GOLPE+.12||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(e.t<ABRE&&!o.dead){const C=cen(o);e.px=C.x+Math.cos(o.a)*30;e.py=C.y+Math.sin(o.a)*18}if(t&&!t.dead){e.x=t.x;e.y=t.y-(t.z||0)}
  if(e.t>=ABRE+LLEGA&&e.t<BUM&&t&&!t.dead){t.kx=t.ky=0;if(e.t>GOLPE)t.x+=Math.sin(T*95)*.9}
  if(e.t>=ABRE+LLEGA&&!e.ag){e.ag=1;shk=Math.max(shk,6);chispas(e.x,e.y-34,'#e879f9',10,220)}
  if(e.t>=GOLPE&&!e.ok){e.ok=1;shk=Math.max(shk,12);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12}}
  if(e.ok&&e.t<BUM&&Math.random()<.5)pt({x:e.x+R(-24,24),y:e.y-R(4,60),vx:R(-14,14),vy:-R(30,80),l:.7,c:Math.random()<.5?'#a3e635':'#c084fc',s:R(3,6),sh:'o'});
  if(e.t>=BUM&&!e.bo){e.bo=1;shk=Math.max(shk,14);destello(e.x,e.y-34,'#f5d0fe',56);onda(e.x,e.y-34,'#a21caf',120);if(t&&!t.dead)t.flash=.1;for(let i=0;i<26;i++){const a=R(0,7),v=R(120,360);pt({x:e.x,y:e.y-34,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,gy:320,l:R(.5,.9),c:['#a21caf','#e879f9','#a3e635','#2e1065'][i%4],s:R(4,7),sh:i%3?'c':'o'})}}},
 portales(e){return[[e.px,e.py],[e.x+92*e.l1,e.y+26],[e.x-78*e.l1,e.y-86]]},
 vueltas(e,tras){const u=clamp01((e.t-ABRE-LLEGA)/ENROLLA);if(u<=0||e.t>=BUM)return;const ap=e.t>GOLPE?1-.16*suave((e.t-GOLPE)/.15)-.04*Math.sin(T*40):1;for(let j=0;j<4;j++){const q=clamp01(u*4-j);if(q<=0)continue;const y=e.y-8-j*15,rx=(34-Math.abs(j-1.3)*3)*ap,ry=9,rot=(j%2?1:-1)*.2,P=[];const a0=tras?PI:0;for(let i=0;i<=12;i++){const b=a0+i/12*PI;if((b-a0+(tras?PI:0))/(PI*2)>q)break;const X=Math.cos(b)*rx,Y=Math.sin(b)*ry;P.push([e.x+X*Math.cos(rot)-Y*Math.sin(rot),y+X*Math.sin(rot)+Y*Math.cos(rot)])}cadena(P,1,e.t>GOLPE?(e.t-GOLPE)*3+j*.2:null)}},
 esuelo(e){const f=clamp01((BUM+.25-e.t)/.25),k=suave(e.t/.25);this.portales(e).forEach((p,i)=>portal(p[0],p[1],suave((e.t-i*.06)/.22),f*k));if(e.t>GOLPE*.8){aura(e.x,e.y+6,60*suave((e.t-GOLPE*.8)/.2),25,'#581c87',.55*clamp01((DUR-e.t)/.4))}this.vueltas(e,true)},
 edraw(e){if(e.t>ABRE&&e.t<BUM){const u=suave((e.t-ABRE)/LLEGA),te=e.t>GOLPE,P0=this.portales(e);P0.forEach((p,i)=>{const X=e.x+[-Math.sign(e.x-e.px)*26||-26,28*e.l1,-26*e.l1][i],Y=e.y-[34,14,58][i],c=te?0:34*(1-suave((e.t-ABRE-LLEGA)/ENROLLA)),mx=(p[0]+X)/2,my=(p[1]+Y)/2+c,P=[];const n=22;for(let j=0;j<=n*u;j++){const s=j/n,vb=te?Math.sin(s*20+T*70)*1.6*Math.sin(s*PI):Math.sin(s*9-T*16)*6*Math.sin(s*PI);P.push([(1-s)*(1-s)*p[0]+2*s*(1-s)*mx+s*s*X,(1-s)*(1-s)*p[1]+2*s*(1-s)*my+s*s*Y+vb])}cadena(P,1,te?(e.t-GOLPE)*3:null);if(u<1&&P.length){const L=P[P.length-1],M=P[Math.max(0,P.length-3)],an=Math.atan2(L[1]-M[1],L[0]-M[0]);cx.save();cx.translate(L[0],L[1]);cx.rotate(an);cx.fillStyle='#e879f9';cx.strokeStyle='#2e1065';cx.lineWidth=2;cx.beginPath();cx.moveTo(18,0);cx.lineTo(-4,-9);cx.lineTo(1,0);cx.lineTo(-4,9);cx.closePath();cx.fill();cx.stroke();cx.restore()}});this.vueltas(e,false);
   if(te){const q=(e.t-GOLPE)/TENSA;aura(e.x,e.y-34,44*q+10,48*q+10,'#c026d3',.5*q)}}
  if(e.bo){const u=(e.t-BUM)/.6;if(u<1){const q=suave(u*2.4);for(let i=0;i<11;i++){const b=i/11*PI*2+.3,r=20+q*68;aura(e.x+Math.cos(b)*r,e.y-34+Math.sin(b)*r*.75,(30-u*8),(27-u*8),['#7e22ce','#a21caf','#65a30d'][i%3],.75*(1-u))}elipse(e.x,e.y-34,26+q*86,'#f0abfc',1-u,8*(1-u)+1,.8);
    // calavera de humo venenoso
    const a=Math.sin(clamp01(u*1.15)*PI),y=e.y-74-u*34,s=1+u*.35;cx.save();cx.translate(e.x,y);cx.scale(s,s);cx.globalAlpha=.9*a;cx.fillStyle='#f5d0fe';cx.strokeStyle='#581c87';cx.lineWidth=2.4;cx.lineJoin='round';cx.beginPath();cx.moveTo(-10,14);cx.lineTo(-10,7);cx.bezierCurveTo(-24,2,-20,-21,0,-21);cx.bezierCurveTo(20,-21,24,2,10,7);cx.lineTo(10,14);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#581c87';for(const sg of [-1,1]){cx.beginPath();cx.ellipse(sg*7.5,-5,4.6,5.4,sg*.2,0,7);cx.fill()}cx.beginPath();cx.moveTo(0,0);cx.lineTo(-2.4,5);cx.lineTo(2.4,5);cx.closePath();cx.fill();cx.lineWidth=1.6;for(const q2 of [-4,0,4]){cx.beginPath();cx.moveTo(q2,9);cx.lineTo(q2,14);cx.stroke()}cx.restore()}}}
};
})();
