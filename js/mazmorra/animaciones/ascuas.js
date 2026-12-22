// ASCUAS (ember) en pixel art: llamitas que salen de la boca dejando brasas y prenden una llamarada en el objetivo.
// Más llamitas según el nivel del ataque (3 en Nv 1, hasta 5 en Nv 5).
(()=>{
  const PAL={r:'#a82010',o:'#e85018',n:'#f89028',a:'#f8d840',b:'#fff8d0'};   // contorno, rojo, naranja, amarillo, blanco
  let S=null;
  const crea=()=>{const s=f=>AnimMD.sprite(f,PAL);return{
    grande:[s([   // llama grande, 2 fotogramas (con espejo salen 4)
      '....r......',
      '....rr.....',
      '....ror....',
      '...roor.r..',
      '.r.ronr.rr.',
      '.rrronorror',
      '.roronnooor',
      'roornnnnoor',
      'ronnaannnor',
      'ronaaaannor',
      'ronabbaanor',
      'roonbbbanor',
      '.roonbanor.',
      '..rrooorr..']),s([
      '......r....',
      '.....rr....',
      '....ror....',
      '.r..roor...',
      '.rr.ronr...',
      '.rorronorr.',
      '.roornnoror',
      'roonnnnnoor',
      'ronnnaannor',
      'ronaaaaanor',
      'ronabbbanor',
      'roonbbaanor',
      '.roonabnor.',
      '..rrooorr..'])],
    media:[s([
      '...r...',
      '..rr.r.',
      '..rorr.',
      '.ronor.',
      'ronanor',
      'roabaor',
      'roabbor',
      '.roaor.',
      '..rrr..']),s([
      '....r..',
      '.r.rr..',
      '.rror..',
      '.ronor.',
      'ronanor',
      'roabaor',
      'robbaor',
      '.roaor.',
      '..rrr..'])],
    mini:[s([
      '..r..',
      '.ror.',
      'ronor',
      'roaor',
      '.rrr.'])],
    brasa:[s([
      '.o.',
      'oao',
      '.o.'])]}};
  const VUELO=.26,PASO=1/14;   // 14 fotogramas por segundo, como un sprite animado
  ANIM_MD.ember={
    golpe:.42,llega:.31,dur:.95,
    dibuja(g,f,t){
      S=S||crea();
      const n=Math.min(5,2+Math.ceil(f.nv/2)+(f.nv>=5?1:0)),{x0,y0,x1,y1,dx,dy}=f,F=Math.floor(t/PASO);
      const llama=(tam,x,y,i)=>{const L=S[tam],k=F+i;AnimMD.pon(g,L[k%L.length],x,y,(k>>1)%2)};
      const bx=x0+dx*9,by=y0+dy*7,largo=Math.hypot(x1-bx,y1-by)||1,px=-(y1-by)/largo,py=(x1-bx)/largo;
      g.save();g.globalAlpha=1;g.imageSmoothingEnabled=false;
      if(t<.1)llama(t<.05?'brasa':'mini',bx,by+1,0);   // chispazo en la boca
      for(let i=0;i<n;i++){
        const sal=.05+i*.065,q=(t-sal)/VUELO,lado=(i%2?1:-1)*(2+AnimMD.azar(i)*5);
        const pos=k=>({x:bx+(x1-bx)*k+px*Math.sin(k*Math.PI)*lado,y:by+(y1-by)*k+py*Math.sin(k*Math.PI)*lado-Math.sin(k*Math.PI)*6});
        // brasas que se quedan por el camino y se apagan
        for(let b=1;b<5;b++){const k=b/5,ed=t-sal-k*VUELO;if(ed<=0||ed>.2)continue;
          const p=pos(k);if(ed<.07)llama('mini',p.x,p.y+2,b);else if(ed<.13)llama('brasa',p.x,p.y+1,b);else AnimMD.punto(g,p.x,p.y-2,PAL.o)}
        if(q>0&&q<1){const p=pos(q);llama('media',p.x,p.y+4,i)}
        // chispas al llegar
        const e=t-sal-VUELO;
        if(e>0&&e<.28)for(let c=0;c<5;c++){const k=Math.floor(e/PASO)*PASO/.28,a=AnimMD.azar(i*31+c)*Math.PI*2,v=9+AnimMD.azar(i*17+c)*10;
          AnimMD.punto(g,x1+Math.cos(a)*v*k,y1-4+Math.sin(a)*v*k-10*k+16*k*k,k<.4?PAL.a:k<.75?PAL.n:PAL.r,k<.5?2:1)}
      }
      // llamarada en el objetivo: crece, arde y se apaga
      const ini=.05+VUELO,arde=[[-7,5,0],[7,6,.06],[0,9,.12]];
      if(f.hay||f.pared)for(let j=0;j<(f.hay?3:2);j++){   // en una pared, solo dos llamas
        const[ox,oy,r]=arde[j],e=t-ini-r,fin=.95-ini-r-(2-j)*.04;if(e<0||e>fin)continue;
        const tam=e<PASO?'mini':e<PASO*2?'media':e<fin-PASO*2?'grande':e<fin-PASO?'media':'mini';
        llama(tam,x1+ox,y1+oy,j)}
      g.restore();
    }
  };
})();
