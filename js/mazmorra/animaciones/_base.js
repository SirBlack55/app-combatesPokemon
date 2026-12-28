// MUNDO MISTERIOSO · Animaciones propias de ataques en las mazmorras.
// Cada ataque va en su propio archivo y se registra en ANIM_MD con la clave del ataque de la PokéAPI (p. ej. 'ember').
// Formato: ANIM_MD.clave = {golpe: segundos hasta que llega al objetivo (el juego espera esto antes del daño),
//                           dur: segundos que dura todo el efecto, dibuja(g, f, t)}
//   g = contexto del canvas (coordenadas del mapa en píxeles, 24 px por casilla)
//           llega (opcional): segundos en que el dibujo toca al objetivo o la pared (ahí saltan los trocitos de piedra)
//           salto (opcional, solo ataques de contacto): casillas que se lanza el cuerpo hacia delante y vuelve (0.38 si no se pone)
//   f = {x0,y0,x1,y1 (centro del atacante y del objetivo, en px), dx,dy (dirección), nv (nivel del ataque), hay (true si hay objetivo), pared (true si choca con un muro: x1,y1 es el borde del muro)}
//       objs: en los ataques de sala, lista de [x,y] de todos los alcanzados
//   t = segundos desde que empezó
// Los ataques sin archivo usan el efecto sencillo de siempre.
const ANIM_MD={};
const AnimMD={
  ELEC:{r:'#a85000',a:'#ffd018',c:'#fff490',b:'#ffffff'},   // colores de los ataques eléctricos: contorno, amarillo, claro, blanco
  cuerpo:(f,t,golpe,salto)=>{const k=t<golpe?Math.sin(t/golpe*Math.PI)*Math.min(salto,f.pared?.38:1)*24:0;return[f.x0+f.dx*k,f.y0+f.dy*k]},   // dónde está el atacante durante su salto
  azar:i=>{let h=Math.imul(i^0x9e3779b9,2654435761)>>>0;h^=h>>>15;h=Math.imul(h,2246822507)>>>0;return(h^h>>>13)/4294967296},   // azar fijo (siempre igual)
  brillo(g,x,y,r,col,a){   // halo redondo que se suma a lo de debajo (modo "lighter")
    const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');
    g.globalAlpha=a;g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();
  },
  // --- Pixel art (el estilo de este modo): dibujos hechos con letras, cada letra es un color de la paleta y '.' es transparente ---
  sprite(filas,pal){   // devuelve un canvas pequeño con el dibujo; se crea una sola vez por ataque
    const c=document.createElement('canvas');c.width=Math.max(...filas.map(f=>f.length));c.height=filas.length;const g=c.getContext('2d');
    filas.forEach((f,y)=>[...f].forEach((l,x)=>{if(pal[l]){g.fillStyle=pal[l];g.fillRect(x,y,1,1)}}));return c;
  },
  pon(g,s,x,y,espejo){   // lo pinta centrado en x y con la base en y, siempre en píxeles enteros
    x=Math.round(x-s.width/2);y=Math.round(y-s.height);
    if(espejo){g.save();g.translate(x+s.width,y);g.scale(-1,1);g.drawImage(s,0,0);g.restore()}else g.drawImage(s,x,y);
  },
  punto(g,x,y,col,n=1){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),n,n)},   // chispa de n×n píxeles
  estrella(R,puntas,giro,cols){   // sprite de golpe en forma de estrella; cols = [contorno, borde, centro]
    const c=document.createElement('canvas'),g=c.getContext('2d'),n=R+1;c.width=c.height=n*2+1;
    const dentro=(x,y,k)=>{const a=(Math.atan2(y,x)+giro)*puntas/Math.PI/2,d=Math.abs(a-Math.round(a))*2;return Math.hypot(x,y)<=R*k*(1-.58*d)};   // d: 0 en la punta, 1 en el valle
    for(let y=-n;y<=n;y++)for(let x=-n;x<=n;x++){
      const q=dentro(x,y,.55)?2:dentro(x,y,.9)?1:[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>dentro(x+a,y+b,.9))?0:-1;
      if(q>=0){g.fillStyle=cols[q];g.fillRect(x+n,y+n,1,1)}}
    return c;
  },
  bola(g,x,y,r,col){g.fillStyle=col;x=Math.round(x);y=Math.round(y);for(let j=-Math.floor(r);j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j)+.45);g.fillRect(x-w,y+j,w*2+1,j+1<=r?1.5:1)}},   // (las filas se pisan un poco para que no se vean rayas) círculo relleno de píxeles
  luz(g,x,y,r,col,a,pl=1){   // resplandor que suma luz, en tres escalones para que se apague hacia fuera; pl < 1 lo aplasta como si estuviera en el suelo
    if(r<1||a<=0)return;g.save();g.globalCompositeOperation='screen';g.fillStyle=col;x=Math.round(x);y=Math.round(y);
    for(const[k,q]of[[1,.28],[.78,.42],[.54,.6]]){const R=r*k;g.globalAlpha=Math.min(1,a*q);for(let j=-Math.floor(R*pl);j<=R*pl;j++){const w=Math.round(Math.sqrt(Math.max(0,R*R-j*j/pl/pl)));g.fillRect(x-w,y+j,w*2+1,1)}}
    g.restore();
  },
  anillo(g,x,y,r,pl,capas,sem=0,amp=0){   // aro (o elipse si pl < 1); con amp > 0 el borde es dentado
    const n=2*Math.max(7,Math.round(r/3)),P=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,q=r+(amp?(i%2?1:-1)*(amp*.3+AnimMD.azar(sem*31+i%n)*amp):0);P.push([x+Math.cos(a)*q,y+Math.sin(a)*q*pl])}
    AnimMD.linea(g,P,capas);
  },
  restos(g,x,y,F,n,capas,R=10){for(let j=0;j<n;j++){const a=(j/n+AnimMD.azar(F*3+j)*.3)*Math.PI*2;AnimMD.chispa(g,x+Math.cos(a)*R,y+Math.sin(a)*R*.9,F*5+j+30,capas,4)}},   // chispas que quedan recorriendo el cuerpo
  zigzag(ax,ay,bx,by,sem,amp=5,paso=9){   // puntos de un rayo de a hasta b; cada semilla da una forma distinta
    const L=Math.hypot(bx-ax,by-ay)||1,ux=(bx-ax)/L,uy=(by-ay)/L,n=Math.max(2,Math.round(L/paso)),P=[];
    for(let i=0;i<=n;i++){const o=i===0||i===n?0:(i%2?1:-1)*(sem%2?1:-1)*(amp*.4+AnimMD.azar(sem*37+i)*amp),k=i/n;P.push([ax+ux*L*k-uy*o,ay+uy*L*k+ux*o])}
    return P;
  },
  chispa(g,x,y,sem,capas,tam=5){   // chispa eléctrica suelta, centrada en x,y
    const m=AnimMD.azar(sem*7+1)<.5?-1:1,k=tam/5,p=AnimMD.azar(sem*7+2)<.5?[[-1,-5],[2,-1],[-2,1],[1,5]]:[[-5,1],[-1,-2],[1,2],[5,-1]];
    AnimMD.linea(g,p.map(([a,b])=>[x+a*m*k,y+b*k]),capas);
  },
  linea(g,pts,capas){   // línea quebrada de píxeles; capas = [[color,grosor],...] de fuera (contorno) a dentro (núcleo)
    const P=[];for(let i=1;i<pts.length;i++){const[ax,ay]=pts[i-1],[bx,by]=pts[i],n=Math.max(1,Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay))));
      for(let k=0;k<=n;k++)P.push([Math.round(ax+(bx-ax)*k/n),Math.round(ay+(by-ay)*k/n)])}
    for(const[col,w]of capas){g.fillStyle=col;const d=w>>1;for(const[x,y]of P)g.fillRect(x-d,y-d,w,w)}
  },
};
