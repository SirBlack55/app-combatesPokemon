// MUNDO MISTERIOSO · Sprites y retratos del PMD Sprite Repository (SpriteCollab, de PMDCollab).
// Se cargan online por número de Pokédex (igual que la PokéAPI): sprite/0004/AnimData.xml + Walk-Anim.png, Attack-Anim.png...
// Cada hoja tiene 8 filas (direcciones: S, SE, E, NE, N, NO, O, SO) y una columna por fotograma. Las duraciones van en fotogramas de 1/60 s.
// Créditos: sprites.pmdcollab.org (los artistas piden que se les dé crédito).
const SpritesMD=(()=>{
  const BASE='https://raw.githubusercontent.com/PMDCollab/SpriteCollab/master/';
  const ANIMS=['Idle','Walk','Attack','Hurt','Sleep','Shoot','Charge'];   // las que usa el modo (si falta alguna se usa otra)
  const num=id=>String(id).padStart(4,'0');
  const cache={};
  const cargaImg=src=>new Promise(ok=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>ok(null);im.src=src});
  // solo='Walk' baja nada más esa animación (la marcha del Idle lleva seis Pokémon a la vez)
  function cargar(id,solo){
    const clave=solo&&!cache[id]?id+solo:id;if(cache[clave])return cache[clave];
    return cache[clave]=(async()=>{
      const r=await fetch(BASE+'sprite/'+num(id)+'/AnimData.xml');if(!r.ok)throw new Error(r.status);
      const xml=new DOMParser().parseFromString(await r.text(),'text/xml'),anims={},copia={};
      for(const a of xml.querySelectorAll('Anim')){
        const nom=a.querySelector('Name').textContent,cp=a.querySelector('CopyOf');
        if(cp){copia[nom]=cp.textContent;continue}
        const n=s=>+((a.querySelector(s)||{}).textContent||0);
        anims[nom]={fw:n('FrameWidth'),fh:n('FrameHeight'),dur:[...a.querySelectorAll('Duration')].map(d=>+d.textContent),golpe:n('HitFrame')};
      }
      for(const[k,v]of Object.entries(copia))if(anims[v])anims[k]={...anims[v],src:anims[v].src||v};
      const sp={id,anims,img:{}};
      await Promise.all((solo&&anims[solo]?[solo]:ANIMS).filter(k=>anims[k]).map(async k=>{sp.img[k]=await cargaImg(BASE+'sprite/'+num(id)+'/'+(anims[k].src||k)+'-Anim.png')}));
      if(!sp.img.Walk&&!sp.img.Idle)throw new Error('sin imágenes');
      return sp;
    })().catch(()=>null);
  }
  // Fotograma de una animación a los t segundos. Devuelve {im,sx,sy,fw,fh,fin} o null.
  const ALT={Idle:'Walk',Shoot:'Attack',Charge:'Attack',Sleep:'Idle',Hurt:'Idle',Attack:'Walk',Walk:'Idle'};
  function fotograma(sp,anim,dir,t,bucle){
    let k=anim,n=0;while(sp&&!(sp.img[k]&&sp.anims[k])&&n++<4)k=ALT[k];
    if(!sp||!sp.img[k])return null;
    const A=sp.anims[k],total=A.dur.reduce((a,b)=>a+b,0);
    let f=Math.floor(t*60),fin=false;
    if(bucle)f%=total;else if(f>=total){f=total-1;fin=true}
    let i=0;while(i<A.dur.length-1&&f>=A.dur[i]){f-=A.dur[i];i++}
    const fila=sp.img[k].height>A.fh?dir:0;   // algunas animaciones solo tienen una dirección
    return{im:sp.img[k],sx:i*A.fw,sy:fila*A.fh,fw:A.fw,fh:A.fh,fin};
  }
  const duracion=(sp,anim)=>{const A=sp&&sp.anims[anim];return A?A.dur.reduce((a,b)=>a+b,0)/60:0};
  const retrato=id=>BASE+'portrait/'+num(id)+'/Normal.png';
  return{cargar,fotograma,duracion,retrato,num};
})();
