// Hipnosis (hypnosis) — como en los juegos y el anime (Drowzee, Gengar): los ojos del Pokémon se encienden, delante de él gira una
// espiral hipnótica y va mandando anillos ondulados hacia el rival; la espiral se le queda dando vueltas encima, él la
// sigue con la cabeza y se queda dormido (el sueño lo pone el motor).
(()=>{
const ABRE=.35,VUELO=.55,LLEGA=ABRE+VUELO+.15,DUR=LLEGA+1.15;
function espiral(x,y,r,rot,a,k){if(r<2||a<=0)return;cx.save();cx.translate(x,y);cx.scale(1,k||1);cx.rotate(rot);cx.globalAlpha=clamp01(a)*.8;cx.fillStyle='#3b0764';cx.beginPath();cx.arc(0,0,r,0,7);cx.fill();cx.globalAlpha=clamp01(a);cx.lineCap='round';for(let b=0;b<3;b++){cx.fillStyle=['#f472b6','#c084fc','#f9a8d4'][b];cx.beginPath();const n=22;for(let i=0;i<=n;i++){const u=i/n,q=b*PI*2/3+u*PI*2.4;cx.lineTo(Math.cos(q)*r*u,Math.sin(q)*r*u)}for(let i=n;i>=0;i--){const u=i/n,q=b*PI*2/3+u*PI*2.4+.62;cx.lineTo(Math.cos(q)*r*u,Math.sin(q)*r*u)}cx.closePath();cx.fill()}cx.strokeStyle='#fae8ff';cx.lineWidth=2.4;cx.beginPath();cx.arc(0,0,r,0,7);cx.stroke();cx.restore()}
function anillo(x,y,r,f,a){if(a<=0||r<1)return;cx.save();cx.lineJoin='round';for(const [w,c] of [[7,'#581c87'],[3.4,'#f472b6'],[1.2,'#fdf2f8']]){cx.globalAlpha=clamp01(a);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();for(let i=0;i<=36;i++){const b=i/36*PI*2,q=r*(1+.09*Math.sin(b*6+f));cx.lineTo(x+Math.cos(b)*q*.62,y+Math.sin(b)*q)}cx.closePath();cx.stroke()}cx.restore()}
CUSTOM['hypnosis']={
 da:LLEGA,mv:{cu:'hypnosis',r:320},
 fallback:()=>({n:'Hipnosis',key:'hypnosis',p:0,cd:12.6,c:1,r:320,u:0,t:'psychic',cat:'sta',ef:{a:{k:'slp',yo:0},d:'Duerme'},acc:60,cu:'hypnosis'}),
 visual(m,tg){m.sc={id:'hypnosis',t:0};nuevaFx('hypnosis',m,tg,{life:DUR,x0:m.x,y0:m.y-34,sg:tg.x>=m.x?1:-1,x:tg.x,y:tg.y})},
 start(){},
 run(m,dt,s){const t=s.t;if(m.tg)m.a=turn(m.a,Math.atan2(m.tg.y-m.y,m.tg.x-m.x),dt*10);m.tilt=t<ABRE+VUELO?.09*Math.sin(t*9):0;m.z=6*suave(t/.25)*clamp01((ABRE+VUELO+.15-t)/.2);const f=t>=ABRE+VUELO+.15||m.dead;if(f){m.tilt=0;m.z=0}return f},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(!t||t.dead||(o.dead&&e.t<ABRE)){if(t&&e.ti)t.tilt=0;e.life=0;return}if(!o.dead&&e.t<LLEGA){const C=cen(o);e.x0=C.x+e.sg*34;e.y0=C.y-2}e.x=t.x;e.y=t.y-34-(t.z||0);
  const d=e.t-LLEGA;if(d>=0&&!e.ok){e.ok=1;onda(e.x,e.y,'#c084fc',90);luz(e.x,e.y+34,'#a855f7',140,.6)}if(d>-.35&&d<.8&&!t.sc&&!t.lw&&!t.lunge){e.ti=1;t.tilt=.24*Math.sin((d+.35)*8)*clamp01((.8-d)/.25)}else if(e.ti){e.ti=0;t.tilt=0}},
 esuelo(e){const n=suave(e.t/.3)*clamp01((DUR-e.t)/.4);cx.save();cx.globalAlpha=.36*n;cx.fillStyle='#1a0533';cx.fillRect(-600,-600,AW+1200,AH+1200);cx.restore();const k=suave((e.t-LLEGA+.3)/.35)*clamp01((DUR-e.t)/.35);espiral(e.x,e.y+40,64*k,T*2.6,.75*k,.42)},
 edraw(e){const o=e.o,k=suave(e.t/ABRE)*clamp01((LLEGA+.1-e.t)/.2);if(!o.dead&&k>0){aura(e.x0,e.y0,50*k,50*k,'#7e22ce',.6);espiral(e.x0,e.y0,31*k*(1+.05*Math.sin(T*12)),-T*7,k)}
  for(let i=0;i<5;i++){const u=(e.t-ABRE*.7-i*.1)/VUELO;if(u<=0||u>=1)continue;anillo(lerp(e.x0,e.x,u),lerp(e.y0,e.y,u)+Math.sin(u*PI*2+i)*5,lerp(13,39,u),T*14+i,Math.sin(clamp01(u*1.15)*PI)*1.1)}
  const d=e.t-LLEGA,t=e.tg;if(d>-.25&&t&&!t.dead){const q=suave((d+.25)/.3)*clamp01((DUR-e.t)/.3);copiaSprite(t,t.x,t.y,.4*q*(.7+.3*Math.sin(T*8)),'sepia(1) saturate(5) hue-rotate(230deg)');for(const s of [-1,1]){const b=T*3+(s>0?PI:0);espiral(e.x+Math.cos(b)*25,e.y-44+Math.sin(b)*8,10.5*q,T*9*s,q)}for(let i=0;i<3;i++){const u=(d*.9+i/3)%1;if(d<.2)continue;cx.save();cx.globalAlpha=Math.sin(u*PI)*q;cx.font=`900 ${14+u*12}px system-ui`;cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='#3b0764';cx.fillStyle='#f5d0fe';const X=e.x+20+u*28,Y=e.y-30-u*40;cx.strokeText('Z',X,Y);cx.fillText('Z',X,Y);cx.restore()}}}
};
})();
