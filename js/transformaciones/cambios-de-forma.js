// CAMBIOS DE FORMA en combate: Greninja Ash, Zygarde Completo, Wishiwashi Banco, Palafin Heroico y Ultra-Necrozma. Va DESPUÉS de tera-coronas.js.
// Usan la escena de mega.js con los colores, el emblema y los textos que cada uno ya tenía en TEMAS (js/combate/megas.js y movimientos-z-exclusivos.js).
// Un tema nuevo en TEMAS sale aquí solo; TITULO es el rótulo grande.
(()=>{
const{tr,sale}=TRF,mx=TeraCorona.mx,CY=-104;
const TITULO={ash:'Greninja Ash',completo:'Zygarde Completo',banco:'Wishiwashi Banco',heroe:'Palafin Heroico',ultra:'Ultra-Necrozma'};
const _m={};
function material(k){if(_m[k])return _m[k];const H=TEMAS[k],c=H.col,b=c[0],o='#02030a',v=c.filter(x=>x!=='#ffffff');
 return _m[k]={cols:v,fondo:[mx(b,o,.68),mx(b,o,.87),'#010207'],esfera:['#ffffff',mx(b,'#ffffff',.45),b,mx(b,o,.62)],halo:b,luz:'#ffffff',tono:b,sol:[b,v[1]||b],trozo:i=>v[i%v.length],sinHilos:1,sinPiedra:1,contraste:k==='ultra'?.8:.3,colTitulo:[b,'#ffffff',b],colFrase:mx(b,'#ffffff',.6),
  frase:(A,n)=>H.s1(n),titulo:(A,n)=>TITULO[k]||n,sub:(A,n)=>H.s2(n),
  antes(A,t){if(!H.antes)return;cx.save();try{H.antes(t*2.3/3.05,{cambio:2.3},CY)}finally{cx.restore()}cx.globalAlpha=1},   // sus dibujos de antes (torbellino, hexágonos, banco de peces…)
  emblema(A,t,u){if(!H.emblema)return;cx.save();cx.globalAlpha=sale(tr(u,.05,.45))*.95;const s=1.25*(.6+.4*sale(tr(u,.05,.5)));cx.translate(0,CY);cx.scale(s,s);cx.translate(0,-CY);try{H.emblema(t,Math.min(1,u),CY)}finally{cx.restore()}cx.globalAlpha=1}}}
TRF.escena('forma',TRF.escenaMega);
const marca=A=>{if(A&&A.tema&&A.tema!=='__z'&&TEMAS[A.tema]&&!A.esc){A.esc='forma';A.mat=material(A.tema)}};
{const c0=cinematica;cinematica=function(m,f,t,op){const r=c0(m,f,t,op);marca(MEGA_ANIM);return r}}
if(typeof ultraestallido==='function'){const u0=ultraestallido;ultraestallido=function(m){const r=u0(m);if(r)marca(MEGA_ANIM);return r};TRF.MAT['necrozma-ultra']=material('ultra')}
})();
