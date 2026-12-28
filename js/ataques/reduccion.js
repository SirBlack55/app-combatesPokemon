// Reducción (minimize) — como en los juegos y el anime (Muk, Clefairy, Starmie): el Pokémon tiembla y va encogiendo a tirones, ¡plin, plin, plin!, dejando su silueta de antes en el aire, hasta quedarse diminuto; echa una
// carrerita alrededor y vuelve a su tamaño (sube mucho la Evasión: lo pone el motor cuando ya es diminuto).
(()=>{
const G=[.2,.42,.64],FIN=.72,VUELVE=1.32,DUR=1.85,ES=[1,.72,.48,.27];
const acota=(v,a,b)=>Math.max(a,Math.min(b,v));
CUSTOM['minimize']={
 da:FIN,mv:{cu:'minimize'},
 fallback:()=>({n:'Reducción',key:'minimize',p:0,cd:12.6,c:1,r:999,u:0,t:'normal',cat:'sta',ef:EFX['minimize']||{s:{eva:2},d:'+2 Evasión'},acc:0,cu:'minimize'}),
 visual(m){m.sc={id:'minimize',t:0,x:m.x,y:m.y};nuevaFx('minimize',m,null,{life:DUR,x:m.x,y:m.y,F:[]})},
 start(){},
 esc(t){let n=0;for(const g of G)if(t>=g)n++;let v=ES[n];if(n){const u=clamp01((t-G[n-1])/.1);v=lerp(ES[n-1],ES[n],suave(u))+.07*Math.sin(u*PI)*-1}if(t>VUELVE)v=lerp(ES[3],1,suave((t-VUELVE)/.2))+.14*Math.sin(clamp01((t-VUELVE)/.32)*PI);return v},
 run(m,dt,s){const t=s.t;m.escFx=this.esc(t);if(t<FIN)m.x=s.x+Math.sin(t*95)*1.4;else if(t<VUELVE){const u=(t-FIN)/(VUELVE-FIN),b=u*PI*4;m.x=acota(s.x+Math.sin(b)*48,LIM.x0,LIM.x1);m.y=acota(s.y+(1-Math.cos(b))*-9+Math.sin(b*2)*6,LIM.y0,LIM.y1);m.a=Math.cos(b)<0?PI:0;m.z=5*Math.abs(Math.sin(t*34))}else{m.x=s.x;m.y=s.y;m.z=0}const f=t>=VUELVE+.33||m.dead;if(f){m.escFx=1;m.z=0}return f},
 eup(e,dt){const o=e.o;e.t+=dt;e.life=DUR-e.t;if(o.dead){e.life=Math.min(e.life,.1);return}for(let i=0;i<3;i++)if(e.t>=G[i]&&(e.n||0)<=i){e.n=i+1;e.F.push({k:ES[i],t:T});onda(e.x,e.y-34*ES[i],'#67e8f9',96-i*20);destello(e.x,e.y-34*ES[i],'#ecfeff',44-i*9);txt.push({x:e.x+[-22,20,0][i],y:e.y-92+i*18,s:'¡plin!',c:'#a5f3fc',l:.5,sm:1});for(let j=0;j<8;j++){const a=R(0,7);pt({x:e.x+Math.cos(a)*46*ES[i],y:e.y-34*ES[i]+Math.sin(a)*46*ES[i],vx:-Math.cos(a)*90,vy:-Math.sin(a)*90,l:.32,c:j%2?'#67e8f9':'#fff',s:R(3,4.6),sh:'s',g:1})}}if(e.t>FIN&&e.t<VUELVE&&Math.random()<.5)pt({x:o.x+R(-5,5),y:o.y+5,vx:R(-20,20),vy:-R(8,40),l:.3,c:'#e7e5e4',s:R(3,5)});if(e.t>=VUELVE&&!e.vu){e.vu=1;const C=cen(o);destello(C.x,C.y,'#ecfeff',58);onda(C.x,C.y,'#22d3ee',108);for(let i=0;i<14;i++){const a=R(0,7);pt({x:C.x,y:C.y,vx:Math.cos(a)*R(60,190),vy:Math.sin(a)*R(60,160),l:R(.35,.6),c:i%2?'#67e8f9':'#fff',s:R(3,5),sh:'s',g:1})}}},
 esuelo(e){const o=e.o,k=clamp01(e.t/.15)*clamp01((DUR-e.t)/.35);aura(e.x,e.y+6,60*k,27*k,'#155e75',.6);if(e.t<FIN)for(let i=0;i<2;i++){const u=1-((e.t*2.2+i/2)%1);elipse(e.x,e.y+6,12+u*66,'#a5f3fc',(1-u)*k,4,.42)}for(const f of e.F){const u=(T-f.t)/.5;if(u<1&&!o.dead){cx.save();cx.translate(e.x,e.y);cx.scale(f.k*(1+u*.12),f.k*(1+u*.12));cx.translate(-e.x,-e.y);copiaSprite(o,e.x,e.y,.5*(1-u),'brightness(1.7) sepia(1) saturate(4) hue-rotate(140deg)');cx.restore()}}},
 edraw(e){const o=e.o;if(o.dead)return;if(e.t>FIN&&e.t<VUELVE){const X=o.x,Y=o.y-24;cx.save();cx.lineCap='round';cx.globalAlpha=.9;for(let i=0;i<4;i++){const b=i*PI/2+PI/4,r=20+3*Math.sin(T*16);for(const [w,c] of [[5,'#155e75'],[2.4,'#ecfeff']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.moveTo(X+Math.cos(b)*(r+9),Y+10+Math.sin(b)*(r+9));cx.lineTo(X+Math.cos(b)*r,Y+10+Math.sin(b)*r);cx.stroke()}}cx.restore()}if(e.vu){const u=(e.t-VUELVE)/.35,C=cen(o);if(u<1)estrella4(C.x,C.y,72*(1-u*.4),'#ecfeff',1-u,.3)}}
};
})();
