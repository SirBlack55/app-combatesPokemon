// Contraataque (counter) — como en los juegos y el anime (Wobbuffet, Lucario, Hitmonlee): el Pokémon planta los pies y se pone en guardia, con los brazos cruzados y un aro de energía que gira despacio; si le llega un
// golpe físico, lo aguanta y lo devuelve en un puñetazo el doble de fuerte (el daño de vuelta lo pone el motor).
(()=>{
const DUR=.95;
function puno(x,y,s,an,a,C){if(a<=0||s<.05)return;cx.save();cx.translate(x,y);cx.rotate(an);if(Math.cos(an)<0)cx.scale(1,-1);cx.scale(s,s);cx.globalAlpha=clamp01(a);cx.lineJoin='round';cx.strokeStyle=C[0];cx.lineWidth=2.6;cx.fillStyle=C[1];cx.beginPath();cx.roundRect(-20,-18,33,36,11);cx.fill();cx.stroke();cx.fillStyle=C[2];for(let i=0;i<4;i++){cx.beginPath();cx.roundRect(5,-19.5+i*9.6,17,9.8,4.6);cx.fill();cx.stroke()}cx.beginPath();cx.roundRect(-13,3,24,10,5);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();cx.ellipse(-7,-11,8,3.2,-.2,0,7);cx.fill();cx.restore()}
const CO=['#450a0a','#f97316','#ffedd5'];
CUSTOM['counter']={
 mv:{cu:'counter'},
 fallback:()=>({n:'Contraataque',key:'counter',p:0,cd:14,c:1,r:999,u:0,t:'fighting',cat:'sta',ef:EFX['counter']||{c:{k:'contra',cat:'phy',m:2,t:2},d:'Devuelve x2 el daño físico recibido (2 s)'},acc:0,cu:'counter'}),
 visual(m){m.sc={id:'counter',t:0};nuevaFx('counter',m,null,{life:DUR,x:m.x,y:m.y});for(const q of ents)if(q.cu==='_guardia'&&q.o===m)q.life=0;nuevaFx('_guardia',m,null,{deco:true,life:9,x:m.x,y:m.y,cn:m.cnt})},
 start(){},
 run(m,dt,s){m.sqz=.18*Math.sin(clamp01(s.t/.3)*PI);const f=s.t>=.45||m.dead;if(f)m.sqz=0;return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=0;return}e.x=o.x;e.y=o.y;if(e.t>=.16&&!e.pi){e.pi=1;shk=Math.max(shk,7);escombros(e.x,e.y+4,'#78716c',7,190);humo(e.x,e.y+6,'#d6d3d1',4,14)}if(e.t>=.3&&!e.ok){e.ok=1;const C=cen(o);destello(C.x,C.y,'#fff7ed',50);onda(C.x,C.y,'#f97316',100);luz(o.x,o.y,'#f97316',150,.45)}},
 esuelo(e){const k=clamp01(e.t/.2)*clamp01((DUR-e.t)/.3);aura(e.x,e.y+6,68*k,30*k,'#7c2d12',.7);if(e.ok){const u=(e.t-.3)/.5;if(u<1)elipse(e.x,e.y+6,24+suave(u)*82,'#fdba74',1-u,7*(1-u)+1,.42)}},
 edraw(e){const o=e.o;if(!o.dead)copiaSprite(o,o.x,o.y,.5*Math.sin(clamp01(e.t/DUR)*PI),'brightness(1.5) sepia(1) saturate(5) hue-rotate(-15deg)')}
};
// La guardia que se queda mientras espera el golpe, y el puñetazo de vuelta (decoración)
CUSTOM['_guardia']={mv:{},fallback:()=>null,start(){},run(){return true},
 eup(e,dt){const o=e.o;e.t+=dt;if(e.fin!=null){e.fin-=dt;e.life=Math.max(0,e.fin);return}e.life=9;const c=o.cnt;if(c&&c===e.cn){e.x=o.x;e.y=o.y-(o.z||0);e.ul=c.l;const t=o.tg;if(t)e.s=t.x<o.x?-1:1;return}
  if(e.ul>.05&&!o.dead&&e.cn&&e.t>.05){e.fin=.6;e.dev=1;const t=o.tg;e.A={x:e.x,y:e.y-34};e.B=t?cen(t):{x:e.x+200*(e.s||1),y:e.y-34};shk=Math.max(shk,17);hs=Math.max(hs,.06);destello(e.A.x,e.A.y,'#fff7ed',56);destello(e.B.x,e.B.y,'#fff',86);onda(e.B.x,e.B.y,'#f97316',150);txt.push({x:e.B.x,y:e.B.y-58,s:'¡Devuelto!',c:'#fed7aa',l:.8,sm:1});for(let i=0;i<26;i++){const a=R(0,7);pt({x:e.B.x,y:e.B.y,vx:Math.cos(a)*R(100,340),vy:Math.sin(a)*R(90,290),l:R(.3,.6),c:['#f97316','#fff','#fde047'][i%3],s:R(3,6),sh:'v',r:a})}}else e.fin=.2},
 aro(e,del){const k=suave(e.t/.3)*(e.fin!=null?clamp01(e.fin/.2):1);if(e.dev||k<=0)return;cx.save();cx.lineCap='round';for(let i=0;i<4;i++){const b=T*2.6+i*PI/2,z=Math.sin(b+.5);if((z>=0)!==del)continue;for(const [w,c] of [[10,'#7c2d12'],[6,'#f97316'],[2.4,'#ffedd5']]){cx.globalAlpha=.95*k;cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.ellipse(e.x,e.y-26,48*k,19*k,0,b,b+1);cx.stroke()}}cx.restore()},
 esuelo(e){this.aro(e,false)},
 edraw(e){this.aro(e,true);const s=e.s||1;if(!e.dev){const k=suave(e.t/.3)*(e.fin!=null?clamp01(e.fin/.2):1);for(const q of [-1,1])puno(e.x+s*20-q*5,e.y-30+q*7,.72*k,-PI/2+q*s*.7,1,CO);return}
  const d=.6-e.fin,v=clamp01(d/.09),u=clamp01((d-.09)/.45),x=lerp(e.A.x,e.B.x,v),y=lerp(e.A.y,e.B.y,v),an=Math.atan2(e.B.y-e.A.y,e.B.x-e.A.x);cx.save();cx.lineCap='round';for(const [w,c] of [[44,'#7c2d12'],[28,'#f97316'],[10,'#fff7ed']]){cx.globalAlpha=.8*(1-u);cx.strokeStyle=c;cx.lineWidth=w*(1-u);cx.beginPath();cx.moveTo(lerp(e.A.x,e.B.x,u),lerp(e.A.y,e.B.y,u));cx.lineTo(x,y);cx.stroke()}cx.restore();puno(x-Math.cos(an)*14,y-Math.sin(an)*14,1.7,an,1-u*1.3,CO);if(v>=1&&u<1)estrella4(e.B.x,e.B.y,98*(1-u*.4),'#fff',1-u,.35)}};
})();
