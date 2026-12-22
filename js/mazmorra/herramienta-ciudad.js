// 🛠️ HERRAMIENTA TEMPORAL: retocar los choques, las puertas y el inicio de la ciudad encima de la imagen.
// Los cambios se guardan como borrador en el navegador (la ciudad ya los usa al momento) y con "Descargar" sacas
// ciudad-datos.js para sustituir el de js/mazmorra/. Cuando esté a tu gusto, este archivo se puede borrar.
const HerramientaCiudad=(()=>{
  function abrir(cont,volver){
    const d=JSON.parse(JSON.stringify(CiudadMD.datos())),g=CiudadMD.decodifica(d),Cd=d.celda;
    cont.innerHTML='';
    const top=document.createElement('div');top.style.cssText='display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0;font-size:13px';
    top.innerHTML=`<button data-a="volver">← Volver</button><b>🛠️ Ciudad</b>
      <select data-a="modo"><option value="bloq">🟥 Pintar bloqueado</option><option value="libre">🟩 Pintar libre</option><option value="puerta">🚪 Mover puerta</option><option value="inicio">⭐ Mover inicio</option><option value="mover">✋ Solo mirar (desplazar)</option></select>
      <select data-a="pincel"><option value="1">Pincel 1</option><option value="2" selected>Pincel 2</option><option value="4">Pincel 4</option><option value="8">Pincel 8</option></select>
      <select data-a="puerta">${d.puertas.map(p=>`<option value="${p.id}">${p.ic} ${p.n}</option>`).join('')}</select>
      <button data-a="menos">🔍−</button><button data-a="mas">🔍+</button>
      <button data-a="bajar" style="background:#7c3aed;color:#fff">💾 Descargar ciudad-datos.js</button>
      <button data-a="borrar">↺ Volver al archivo</button>`;
    const info=document.createElement('div');info.style.cssText='font-size:12px;opacity:.8;margin-bottom:6px';
    info.textContent='Rojo = no se pisa. Los cambios se guardan solos como borrador (la ciudad ya los usa). Descarga el archivo cuando esté bien y sustituye js/mazmorra/ciudad-datos.js.';
    const caja=document.createElement('div');caja.style.cssText='overflow:auto;max-height:72vh;border:2px solid #334155;border-radius:10px;background:#000';
    const cv=document.createElement('canvas');cv.style.cssText='display:block;image-rendering:pixelated';caja.append(cv);
    cont.append(top,info,caja);
    const $q=s=>top.querySelector(`[data-a="${s}"]`);
    let zoom=Math.max(.5,Math.min(2,(cont.clientWidth||800)/d.ancho)),pint=false;
    const img=new Image();img.src=typeof asset==='function'?asset(d.img):d.img;img.onload=dibuja;
    function dibuja(){
      cv.width=Math.round(d.ancho*zoom);cv.height=Math.round(d.alto*zoom);
      const c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.setTransform(zoom,0,0,zoom,0,0);
      if(img.complete)c.drawImage(img,0,0);
      c.fillStyle='rgba(255,0,0,.42)';
      for(let j=0;j<g.fil;j++)for(let i=0;i<g.cols;i++)if(g.m[j*g.cols+i])c.fillRect(i*Cd,j*Cd,Cd,Cd);
      c.font='14px system-ui';c.textAlign='center';c.textBaseline='middle';
      for(const p of d.puertas){c.fillStyle='rgba(0,255,0,.35)';c.beginPath();c.arc(p.x,p.y,28,0,7);c.fill();c.fillStyle='#fff';c.fillText(p.ic,p.x,p.y)}
      c.fillStyle='#fde047';c.beginPath();c.arc(d.inicio.x,d.inicio.y,6,0,7);c.fill();
    }
    const guarda=()=>{d.bloq=CiudadMD.codifica(g.m);try{localStorage.setItem(CiudadMD.BORRADOR,JSON.stringify(d))}catch(e){}};
    function aplica(ev){
      const r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)/zoom,y=(ev.clientY-r.top)/zoom,modo=$q('modo').value;
      if(modo==='puerta'){const p=d.puertas.find(p=>p.id===$q('puerta').value);p.x=Math.round(x);p.y=Math.round(y)}
      else if(modo==='inicio'){d.inicio={x:Math.round(x),y:Math.round(y)}}
      else{const n=+$q('pincel').value,i0=Math.floor(x/Cd-n/2+.5),j0=Math.floor(y/Cd-n/2+.5);
        for(let j=j0;j<j0+n;j++)for(let i=i0;i<i0+n;i++)if(i>=0&&j>=0&&i<g.cols&&j<g.fil)g.m[j*g.cols+i]=modo==='bloq'?1:0}
      dibuja();
    }
    const tactil=()=>{cv.style.touchAction=$q('modo').value==='mover'?'auto':'none'};tactil();
    $q('modo').onchange=tactil;
    cv.onpointerdown=ev=>{if($q('modo').value==='mover')return;ev.preventDefault();pint=true;cv.setPointerCapture(ev.pointerId);aplica(ev)};
    cv.onpointermove=ev=>{if(pint&&['bloq','libre'].includes($q('modo').value))aplica(ev)};
    cv.onpointerup=cv.onpointercancel=()=>{if(pint){pint=false;guarda()}};
    $q('menos').onclick=()=>{zoom=Math.max(.25,zoom/1.5);dibuja()};
    $q('mas').onclick=()=>{zoom=Math.min(4,zoom*1.5);dibuja()};
    $q('volver').onclick=volver;
    $q('borrar').onclick=()=>{if(confirm('¿Descartar el borrador y volver a ciudad-datos.js?')){localStorage.removeItem(CiudadMD.BORRADOR);abrir(cont,volver)}};
    $q('bajar').onclick=()=>{guarda();
      const txt="// MUNDO MISTERIOSO · Datos de la ciudad: zonas bloqueadas (agua, acantilados, edificios), puertas y punto de inicio.\n// Generado con la herramienta temporal 🛠️. bloq = rachas alternas de celdas libres/bloqueadas (empezando por libres), fila a fila.\nconst CIUDAD_DATOS="+JSON.stringify(d)+";\n";
      const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/javascript'}));a.download='ciudad-datos.js';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
  }
  return{abrir};
})();
