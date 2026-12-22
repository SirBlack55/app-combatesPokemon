// Giro Vil (brutal-swing) — como en Sol y Luna: el Pokémon gira con violencia sobre sí mismo y golpea a todo lo que
// tiene alrededor (los rivales, los dos en 2v2) con un torbellino de energía oscura: anillos negros y morados que barren
// el suelo con fuerza.
(()=>{
const CARGA=.2,GIRO=.4,DUR=1.4,RAD=110;
CUSTOM['brutal-swing']={
 mv:{cu:'brutal-swing',est:'area'},
 fallback:()=>({n:'Giro Vil',key:'brutal-swing',p:60,cd:3.2,c:1,r:200,u:0,t:'dark',cat:'phy',acc:100,sty:'storm',cu:'brutal-swing'}),
 start(m,tg,p){m.sc={id:'brutal-swing',t:0,a0:m.a};nuevaFx('brutal-swing',m,tg,{life:DUR,p})},
 run(m,dt,s){if(s.t<CARGA){m.sqz=.25*s.t/CARGA}else if(s.t<CARGA+GIRO){m.sqz=0;m.a=s.a0+(s.t-CARGA)/GIRO*PI*4;m.tilt=Math.sin(s.t*30)*.1}else{m.a=s.a0;m.tilt=0}return s.t>=CARGA+GIRO+.05||m.dead},
 eup(e,dt){const o=e.o,t=e.tg;e.t+=dt;e.life=DUR-e.t;if(o.dead&&!e.ok){e.life=0;return}if(!o.dead){e.x=o.x;e.y=o.y}
  if(e.t>=CARGA+GIRO*.4&&!e.ok){e.ok=1;shk=Math.max(shk,10);if(t&&!t.dead){golpe(t,o,e.p);t.flash=.12;const C=cen(t);imp(C.x,C.y,'dark',1.5)}humo(e.x,e.y,'#57534e',4,16)}},
 esuelo(e){if(e.x==null||e.t<CARGA)return;const u=clamp01((e.t-CARGA)/(DUR-CARGA));elipse(e.x,e.y+2,30+u*RAD*1.3,'#4c1d95',(1-u)*.8,8*(1-u)+1,.4)},
 edraw(e){if(e.x==null||e.t<CARGA)return;const u=clamp01((e.t-CARGA)/GIRO),f=e.t<CARGA+GIRO?1:clamp01(1-(e.t-CARGA-GIRO)/.4);if(f<=0)return;const cy=e.y-16;
  cx.save();cx.lineCap='round';for(let j=0;j<3;j++){const an=-u*PI*4-j*PI*2/3,r=RAD*(.55+j*.12);for(const [lw,c] of [[20,'rgba(15,10,30,.5)'],[8,j%2?'#7c3aed':'#1e1b4b'],[2.5,'#ddd6fe']]){cx.globalAlpha=f*(1-j*.15);cx.strokeStyle=c;cx.lineWidth=lw;cx.beginPath();cx.ellipse(e.x,cy,r,r*.5,0,an,an+1.6);cx.stroke()}}cx.restore();aura(e.x,cy,RAD*.7,RAD*.4,'#1e1b4b',.3*f)}
};
})();
