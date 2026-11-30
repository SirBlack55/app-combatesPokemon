// Maxinsecto (bicho) · Unas alas de energía verde gigantes se cierran sobre el rival. Efecto: −1 At. Esp. al rival.
MAX_A.bug={dur:1.5,golpe:.95,flash:'#d9f99d',
 draw(e){maxInicio(e,'#a3e635');const t=e.t;if(t<.5||t>1.3)return;const u=t<.95?zSuave((t-.5)/.45):1,a=t>1.1?Math.max(0,(1.3-t)/.2):1,ab=(1-u)*1.1;
  for(const s of[-1,1]){cx.save();cx.translate(e.X,e.Y-20);cx.scale(s,1);cx.rotate(-ab);cx.globalAlpha=.75*a;
   const g=cx.createLinearGradient(0,0,150,-80);g.addColorStop(0,'#65a30d');g.addColorStop(1,'rgba(217,249,157,.5)');cx.fillStyle=g;
   cx.beginPath();cx.moveTo(0,0);cx.bezierCurveTo(60,-150,170,-110,150,-20);cx.bezierCurveTo(130,30,60,30,0,0);cx.fill();cx.strokeStyle='#ecfccb';cx.lineWidth=3;cx.stroke();
   cx.beginPath();cx.moveTo(10,-5);cx.lineTo(120,-70);cx.moveTo(20,0);cx.lineTo(130,-10);cx.stroke();cx.restore()}},
 impacto(e){blast(e.X,e.Y,'#84cc16',210,50);ring(e.X,e.Y,'#d9f99d',220,.8,8);imp(e.X,e.Y,'bug',4.5)}};
maxRegistra('bug');
