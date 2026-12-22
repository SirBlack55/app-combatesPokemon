// MUNDO MISTERIOSO · Ciudad: movimiento libre (sin casillas) con tu líder y tu compañero siguiéndote.
// Teclado: flechas/WASD (8 direcciones) · Mayús = correr · E / Intro / Espacio = entrar. Móvil: joystick (al borde corres) y botones.
// Los choques usan una rejilla invisible de CIUDAD_DATOS (celdas de 8 px) que se retoca con la herramienta 🛠️.
const CiudadMD=(()=>{
  const ANDAR=78,CORRER=150,RADIO_PUERTA=28,BORRADOR='ciudad-borrador-v1';
  let C=null;
  // ---- datos ----
  function datos(){
    let d=typeof CIUDAD_DATOS!=='undefined'?CIUDAD_DATOS:null;
    try{const b=JSON.parse(localStorage.getItem(BORRADOR)||'null');if(b&&b.bloq)d=b}catch(e){}   // borrador de la herramienta
    return d;
  }
  const decodifica=d=>{const cols=Math.ceil(d.ancho/d.celda),fil=Math.ceil(d.alto/d.celda),m=new Uint8Array(cols*fil);let i=0,v=0;
    for(const n of d.bloq.split(',').map(Number)){m.fill(v,i,i+n);i+=n;v^=1}return{m,cols,fil}};
  const codifica=(m)=>{const r=[];let v=0,n=0;for(const x of m){if(x===v)n++;else{r.push(n);v=x;n=1}}r.push(n);return r.join(',')};
  // ---- abrir ----
  function abrir(cont,o){   // o = {lider, compa, sp, spC, puerta (dónde aparecer), alEntrar(id), menu()}
    cerrar();
    const d=datos();if(!d){cont.append(document.createTextNode('Falta ciudad-datos.js'));return}
    const g=decodifica(d),raiz=document.createElement('div');raiz.className='md-juego';
    raiz.innerHTML=`<div class="md-hud"><span>🏝️ Ciudad</span><span style="opacity:.75;font-weight:500">Acércate a una puerta y pulsa Entrar</span><button class="cm" style="margin-left:auto;padding:4px 10px">☰ Menú</button></div>
      <div class="md-cw"><canvas style="width:100%;background:#0b4a6f;border-radius:12px;touch-action:none"></canvas>
        <button class="ce" style="display:none;position:absolute;left:50%;bottom:12px;transform:translateX(-50%);padding:10px 18px;background:#7c3aed;color:#fff;border-color:#6d28d9;font-weight:700"></button></div>
      <div class="cc" style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:10px">
        <div class="cj" style="width:120px;height:120px;border-radius:50%;background:#1e293b;border:2px solid #334155;position:relative;touch-action:none;flex:none">
          <div class="ck" style="position:absolute;width:50px;height:50px;border-radius:50%;background:#475569;left:35px;top:35px"></div></div>
        <button class="cr" style="padding:14px 18px;touch-action:none">🏃 Correr</button>
      </div>
      <div class="md-teclas">Flechas/WASD: moverte · Mayús: correr · E, Intro o Espacio: entrar</div>`;
    cont.append(raiz);
    const cv=raiz.querySelector('canvas'),bEnt=raiz.querySelector('.ce');
    if(!matchMedia('(hover:none)').matches)raiz.querySelector('.cc').style.display='none';   // joystick solo en pantallas táctiles
    raiz.querySelector('.cm').onclick=()=>o.menu&&o.menu();
    const p0=(d.puertas.find(p=>p.id===o.puerta))||null,ini=p0?{x:p0.sx??p0.x,y:p0.sy??p0.y+14}:d.inicio;   // sx,sy = dónde aparecer al salir de esa puerta
    const img=new Image();img.src=typeof asset==='function'?asset(d.img):d.img;
    C={o,d,g,cv,g2:cv.getContext('2d'),img,raiz,bEnt,x:ini.x,y:ini.y,dir:0,t:0,mov:false,corre:false,teclas:new Set(),joy:{x:0,y:0},corrBtn:false,
      hist:[],cx:ini.x,cy:ini.y,cerca:null,activo:true,tAnt:0,compa:{x:ini.x,y:ini.y-1,dir:0,t:0,mov:false}};
    if(choca(C.x,C.y))busca:for(let r=4;r<120;r+=4)for(let a=0;a<16;a++){const x=ini.x+Math.cos(a/8*Math.PI)*r,y=ini.y+Math.sin(a/8*Math.PI)*r;if(!choca(x,y)){C.x=C.cx=x;C.y=C.cy=y;break busca}}   // aparece en un sitio libre
    C.compa.x=C.x;C.compa.y=C.y-1;
    for(let i=0;i<12;i++)C.hist.push({x:C.x,y:C.y});
    bEnt.onclick=entrar;
    // joystick
    const jb=raiz.querySelector('.cj'),jk=raiz.querySelector('.ck');let jid=null;
    const jmov=ev=>{const r=jb.getBoundingClientRect(),R=r.width/2,dx=ev.clientX-r.left-R,dy=ev.clientY-r.top-R,l=Math.hypot(dx,dy),k=Math.min(1,l/(R-10));
      C.joy=l>4?{x:dx/l*k,y:dy/l*k}:{x:0,y:0};jk.style.left=(35+C.joy.x*(R-25))+'px';jk.style.top=(35+C.joy.y*(R-25))+'px'};
    jb.onpointerdown=ev=>{ev.preventDefault();jid=ev.pointerId;jb.setPointerCapture(jid);jmov(ev)};
    jb.onpointermove=ev=>{if(ev.pointerId===jid)jmov(ev)};
    jb.onpointerup=jb.onpointercancel=()=>{jid=null;C.joy={x:0,y:0};jk.style.left=jk.style.top='35px'};
    const cr=raiz.querySelector('.cr');cr.onpointerdown=ev=>{ev.preventDefault();C.corrBtn=true};cr.onpointerup=cr.onpointerleave=cr.onpointercancel=()=>{C.corrBtn=false};
    window.addEventListener('keydown',abajo);window.addEventListener('keyup',arriba);window.addEventListener('blur',suelta);
    requestAnimationFrame(bucle);
  }
  function cerrar(){if(!C)return;C.activo=false;window.removeEventListener('keydown',abajo);window.removeEventListener('keyup',arriba);window.removeEventListener('blur',suelta);C=null}
  const suelta=()=>{if(C)C.teclas.clear()};
  const MOV={ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,KeyW:1,KeyA:1,KeyS:1,KeyD:1};
  function abajo(ev){
    if(!C||/INPUT|TEXTAREA|SELECT/.test((ev.target||{}).tagName||''))return;
    if(MOV[ev.code]||ev.code==='ShiftLeft'||ev.code==='ShiftRight'){ev.preventDefault();C.teclas.add(ev.code);return}
    if(ev.code==='KeyE'||ev.code==='Enter'||ev.code==='Space'){ev.preventDefault();if(!ev.repeat)entrar()}
  }
  function arriba(ev){if(C)C.teclas.delete(ev.code)}
  function entrar(){if(C&&C.cerca){const id=C.cerca.id,o=C.o;o.alEntrar&&o.alEntrar(id)}}

  // ---- física ----
  const bloq=(x,y)=>{const{g,d}=C,i=Math.floor(x/d.celda),j=Math.floor(y/d.celda);return i<0||j<0||i>=g.cols||j>=g.fil||g.m[j*g.cols+i]===1};
  const choca=(x,y)=>bloq(x-5,y-3)||bloq(x+5,y-3)||bloq(x-5,y+3)||bloq(x+5,y+3);   // caja de los pies (10×6 px)
  const dirDe=(vx,vy)=>{const a=Math.atan2(vy,vx),k=Math.round(a/(Math.PI/4));return[2,1,0,7,6,5,4,3][(k+8)%8]};   // E,SE,S,SO,O,NO,N,NE → filas del sprite
  function actualiza(dt){
    const t=C.teclas;let vx=0,vy=0;
    if(t.has('ArrowLeft')||t.has('KeyA'))vx--;if(t.has('ArrowRight')||t.has('KeyD'))vx++;
    if(t.has('ArrowUp')||t.has('KeyW'))vy--;if(t.has('ArrowDown')||t.has('KeyS'))vy++;
    let k=Math.hypot(vx,vy);if(k){vx/=k;vy/=k;k=1}
    if(!k&&(C.joy.x||C.joy.y)){vx=C.joy.x;vy=C.joy.y;k=Math.hypot(vx,vy)}
    C.corre=t.has('ShiftLeft')||t.has('ShiftRight')||C.corrBtn||k>.92;
    C.mov=k>.15;
    if(C.mov){
      const v=(C.corre?CORRER:ANDAR)*Math.min(1,k*1.15)*dt,ux=vx/k,uy=vy/k;
      C.dir=dirDe(ux,uy);
      const nx=C.x+ux*v;if(!choca(nx,C.y))C.x=nx;   // por ejes: así se desliza por las paredes
      const ny=C.y+uy*v;if(!choca(C.x,ny))C.y=ny;
      const u=C.hist[C.hist.length-1];if(Math.hypot(C.x-u.x,C.y-u.y)>=2){C.hist.push({x:C.x,y:C.y});if(C.hist.length>60)C.hist.shift()}
    }
    C.t+=dt*(C.mov?(C.corre?1.8:1):1);
    // compañero: va por el camino del líder, unos 22 px por detrás
    const cp=C.compa,obj=C.hist[Math.max(0,C.hist.length-12)],dx=obj.x-cp.x,dy=obj.y-cp.y,dd=Math.hypot(dx,dy);
    cp.mov=dd>1.5;if(cp.mov){const v=Math.min(dd,(C.corre?CORRER:ANDAR)*1.1*dt);cp.x+=dx/dd*v;cp.y+=dy/dd*v;cp.dir=dirDe(dx,dy)}
    cp.t+=dt*(cp.mov?(C.corre?1.8:1):1);
    // puerta cercana
    let cerca=null,md=RADIO_PUERTA;for(const p of C.d.puertas){const q=Math.hypot(p.x-C.x,p.y-C.y);if(q<md){md=q;cerca=p}}
    if(cerca!==C.cerca){C.cerca=cerca;C.bEnt.style.display=cerca?'block':'none';if(cerca)C.bEnt.textContent=`${cerca.ic} Entrar: ${cerca.n}`}
  }
  // ---- dibujo ----
  function bucle(ahora){
    if(!C||!C.activo)return;
    if(!document.body.contains(C.cv)){cerrar();return}
    const dt=Math.min(.05,(ahora-(C.tAnt||ahora))/1000);C.tAnt=ahora;
    actualiza(dt);dibuja(dt);requestAnimationFrame(bucle);
  }
  function dibuja(dt){
    const{cv,g2:g,d,img}=C,dpr=window.devicePixelRatio||1,w=cv.parentElement.clientWidth||600,cssH=Math.round(Math.min(window.innerHeight*.62,w*.8));
    if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(cssH*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(cssH*dpr);cv.style.height=cssH+'px'}
    const z=cv.width/(w<560?250:400),vw=cv.width/z,vh=cv.height/z;
    C.cx+=(C.x-C.cx)*Math.min(1,dt*10);C.cy+=(C.y-C.cy)*Math.min(1,dt*10);
    const cx=Math.max(vw/2,Math.min(d.ancho-vw/2,C.cx)),cy=Math.max(vh/2,Math.min(d.alto-vh/2,C.cy));
    g.setTransform(1,0,0,1,0,0);g.fillStyle='#0b4a6f';g.fillRect(0,0,cv.width,cv.height);
    g.setTransform(z,0,0,z,cv.width/2-cx*z,cv.height/2-cy*z);g.imageSmoothingEnabled=false;
    if(img.complete&&img.naturalWidth)g.drawImage(img,0,0);
    // iconos encima de las puertas
    const m=g.getTransform(),tt=performance.now()/1000;
    const quien=[{x:C.compa.x,y:C.compa.y,dir:C.compa.dir,t:C.compa.t,mov:C.compa.mov,sp:C.o.spC,id:C.o.compa,lid:false},{x:C.x,y:C.y,dir:C.dir,t:C.t,mov:C.mov,sp:C.o.sp,id:C.o.lider,lid:true}].filter(q=>q.id).sort((a,b)=>a.y-b.y);
    for(const q of quien){
      g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(q.x,q.y+1,7,3,0,0,7);g.fill();
      const f=q.sp&&SpritesMD.fotograma(q.sp,q.mov?'Walk':'Idle',q.dir,q.t,true);
      if(f)g.drawImage(f.im,f.sx,f.sy,f.fw,f.fh,Math.round(q.x-f.fw/2),Math.round(q.y-4-f.fh/2),f.fw,f.fh);
      else{g.fillStyle=q.lid?'#fbbf24':'#38bdf8';g.beginPath();g.arc(q.x,q.y-6,6,0,7);g.fill()}
    }
    g.save();g.setTransform(1,0,0,1,0,0);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';
    for(const p of d.puertas){const cerca=C.cerca===p,s=(cerca?15:11)*m.a,y=p.y-30-(cerca?Math.sin(tt*5)*3:0);
      g.globalAlpha=cerca?1:.85;g.font=`${Math.round(s)}px system-ui,sans-serif`;g.fillText(p.ic,m.a*p.x+m.e,m.d*y+m.f)}
    g.restore();
  }
  function aviso(t){   // mensaje corto encima del mapa
    if(!C)return;let b=C.raiz.querySelector('.cav');
    if(!b){b=document.createElement('div');b.className='cav';b.style.cssText='position:absolute;left:50%;top:12px;transform:translateX(-50%);background:#0f172aee;border:2px solid #fbbf24;border-radius:10px;padding:8px 14px;font-weight:700;color:#fff;max-width:90%;text-align:center;pointer-events:none';C.raiz.querySelector('.md-cw').append(b)}
    b.textContent=t;b.style.display='block';clearTimeout(b._t);b._t=setTimeout(()=>{b.style.display='none'},2600);
  }
  return{abrir,cerrar,datos,decodifica,codifica,BORRADOR,aviso};
})();
