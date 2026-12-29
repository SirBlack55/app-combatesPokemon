// SONIDO DEL JUEGO · 2) los efectos. SFX.nombre(n,x): n = tamaño de 0 a 1 (más grande: más grave, más largo y más fuerte), x = sitio en el campo.
// Se construyen con las dos piezas de motor.js. Para cambiar cómo suena algo, aquí.
const SFX=(()=>{
let nv=1;
// Cuánto se sube o baja cada efecto para que todos se oigan parecido (medidos uno a uno)
const NIVEL={pum:1.58,boom:1.12,bofeton:1.41,corte:1.12,mordisco:1.12,crujido:1.26,roca:0.79,metal:0.79,clac:1,tambor:1,fuego:1.41,agua:0.71,burbuja:1.41,rayo:1.26,trueno:1.12,viento:1.26,hielo:1.41,cristal:0.79,hoja:1.78,veneno:2.82,tierra:1.58,psique:1,espectro:0.79,sombra:1,brillo:2.51,enjambre:1.58,rugido:1.58,aullido:0.89,risa:3.98,habla:2.6,muelle:2,pop:1.58,campana:1.12,bip:1.41,tic:4.47,silbato:1.26,silbido:1.78,laser:1.12,beso:3.55,siseo:1.58,motor:1.58,raspa:3.55,chirrido:2.24,arrastra:4.47,nota:3.16,tachan:1.78,estornudo:1.26,sube:3.98,baja:4.47,cura:2.82,barrera:2.51,critico:1.26,fallo:4.47,nada:3.16,sale:2.51,vuelve:1.41,cae:1.58,choque:1,dash:3.55,carga:2.51,clic:2.82,abre:2.51,moneda:1.58,nivel:2,escalera:5.62};
const az=(a,b)=>a+Math.random()*(b-a),T_=(x,v,f,o)=>Snd.toca(x,v*nv,f,o),mez=(a,b,n)=>a+(b-a)*n;
const F={
 // ---- golpes ----
 pum:(n,x)=>T_(x,.5+.4*n,s=>{s.tono({f:mez(210,130,n),f2:mez(70,38,n),d:mez(.13,.4,n),v:.75});s.ruido({f:mez(1500,700,n),f2:180,d:mez(.07,.25,n),v:.45,filtro:'lowpass'})},{eco:n>.6}),
 boom:(n,x)=>T_(x,.6+.4*n,s=>{s.tono({f:mez(140,95,n),f2:28,d:mez(.4,1.1,n),v:.85});s.tono({f:mez(90,60,n),f2:24,d:mez(.5,1.3,n),v:.4,tipo:'triangle'});s.ruido({f:2600,f2:90,d:mez(.35,1.1,n),v:.6,filtro:'lowpass'});s.ruido({f:4200,f2:900,d:.09,v:.35});
  for(let i=0;i<2+n*4;i++)s.ruido({t:az(.1,.3+.5*n),f:az(250,900),d:az(.05,.14),v:.22})},{eco:1}),
 bofeton:(n,x)=>T_(x,.6+.3*n,s=>{s.ruido({f:mez(2600,1700,n),f2:500,q:.7,d:mez(.06,.12,n),v:.75});s.tono({f:320,f2:110,d:.07,v:.45})}),
 corte:(n,x)=>T_(x,.5+.35*n,s=>{s.ruido({f:mez(3800,2400,n),f2:9000,q:1.6,d:mez(.11,.24,n),v:.55,a:.02});s.tono({f:2500,f2:5200,d:.09,v:.1,tipo:'triangle',t:.03})}),
 mordisco:(n,x)=>T_(x,.6+.3*n,s=>{for(const t of[0,.055]){s.ruido({t,f:900+t*9000,q:2,d:.05,v:.7});s.tono({t,f:220,f2:80,d:.07,v:.5,tipo:'square',lp:900})}}),
 crujido:(n,x)=>T_(x,.5+.4*n,s=>{const k=3+n*7|0;for(let i=0;i<k;i++)s.ruido({t:i*mez(.02,.035,n)*az(.6,1.5),f:az(700,3400)*(1-n*.35),q:3,d:az(.02,.06),v:az(.35,.8)});s.tono({f:mez(170,85,n),f2:45,d:mez(.09,.3,n),v:.5})},{eco:n>.7}),
 roca:(n,x)=>T_(x,.55+.4*n,s=>{for(let i=0;i<4+n*6;i++)s.ruido({t:i*.04*az(.5,1.4),f:az(180,900),q:1.2,d:az(.05,.13),v:az(.4,.8),filtro:'bandpass'});s.tono({f:110,f2:36,d:mez(.2,.6,n),v:.65})},{eco:n>.6}),
 metal:(n,x)=>T_(x,.4+.3*n,s=>{const f=mez(900,330,n)*az(.94,1.06);for(const[k,v]of[[1,.32],[2.76,.22],[5.4,.13],[8.9,.07]])s.tono({f:f*k,d:mez(.16,.75,n)/(1+k*.07),v});s.ruido({f:5200,d:.03,v:.5})},{eco:n>.5}),
 clac:(n,x)=>T_(x,.55+.3*n,s=>{s.ruido({f:mez(2700,1300,n),q:3,d:.035,v:.9});s.tono({f:mez(900,420,n),f2:mez(500,170,n),d:mez(.03,.08,n),v:.45,tipo:'square',lp:2600})}),
 tambor:(n,x)=>T_(x,.7,s=>{s.tono({f:mez(170,110,n),f2:mez(85,50,n),d:mez(.18,.4,n),v:.85});s.ruido({f:700,d:.03,v:.35})}),
 // ---- elementos ----
 fuego:(n,x)=>T_(x,.5+.4*n,s=>{s.ruido({f:mez(500,260,n),f2:mez(1700,1200,n),q:.6,d:mez(.3,.9,n),v:.65,a:.05});for(let i=0;i<4+n*8;i++)s.ruido({t:az(.03,mez(.25,.8,n)),f:az(1800,5200),q:4,d:.018,v:az(.2,.5)})},{eco:n>.7}),
 agua:(n,x)=>T_(x,.5+.4*n,s=>{s.ruido({f:mez(2400,1500,n),f2:350,q:.5,d:mez(.18,.7,n),v:.6,a:.012});for(let i=0;i<3+n*7;i++){const f=az(380,1100);s.tono({t:az(.02,mez(.12,.5,n)),f,f2:f*az(1.4,2.2),d:az(.03,.07),v:.16})}},{eco:n>.7}),
 burbuja:(n,x)=>T_(x,.5+.2*n,s=>{for(let i=0;i<1+n*4;i++){const f=az(260,620);s.tono({t:i*az(.05,.09),f,f2:f*2.1,d:.075,v:.4})}}),
 rayo:(n,x)=>T_(x,.42+.3*n,s=>{const k=3+n*6|0;for(let i=0;i<k;i++)s.tono({t:i*mez(.018,.03,n),f:az(320,2600),f2:az(120,1500),d:mez(.03,.07,n),v:.2,tipo:'sawtooth'});s.ruido({f:6500,f2:2600,q:.7,d:mez(.12,.4,n),v:.4,filtro:'highpass',trem:mez(70,42,n)})},{eco:n>.6}),
 trueno:(n,x)=>{F.rayo(n,x);T_(x,.75+.25*n,s=>{s.ruido({f:7500,f2:700,q:.4,d:.13,v:.8});s.tono({f:120,f2:26,d:mez(.6,1.4,n),v:.8,t:.03});for(let i=0;i<6+n*6;i++)s.ruido({t:.05+i*az(.05,.12),f:az(80,330),q:.6,d:az(.12,.32),v:.55*(1-i/14),filtro:'lowpass'})},{eco:1})},
 viento:(n,x)=>T_(x,.4+.35*n,s=>{s.ruido({f:mez(900,420,n),f2:mez(2300,1500,n),q:1.3,d:mez(.22,.8,n),v:.6,a:mez(.05,.22,n)});if(n>.5)s.ruido({f:260,f2:700,q:1,d:.7,v:.4,a:.2})}),
 hielo:(n,x)=>T_(x,.4+.3*n,s=>{const b=az(1500,1900);for(let i=0;i<4+n*6;i++)s.tono({t:i*az(.018,.045),f:b*[1,1.26,1.5,1.89,2.24,2.52][i%6],d:mez(.12,.35,n),v:.14,tipo:'triangle'});s.ruido({f:6800,f2:9500,q:1,d:mez(.1,.3,n),v:.25})},{eco:1}),
 cristal:(n,x)=>T_(x,.5+.35*n,s=>{s.ruido({f:5200,q:.6,d:.08,v:.8,filtro:'highpass'});for(let i=0;i<7+n*9;i++)s.tono({t:az(0,mez(.14,.5,n)),f:az(2200,6200),d:az(.05,.2),v:az(.05,.16),tipo:'triangle'})},{eco:1}),
 hoja:(n,x)=>T_(x,.42+.3*n,s=>{for(let i=0;i<2+n*4;i++)s.ruido({t:i*.05,f:az(3600,5600),f2:az(5200,8200),q:1.5,d:mez(.08,.14,n),v:.45,a:.018})}),
 veneno:(n,x)=>T_(x,.5+.25*n,s=>{for(let i=0;i<3+n*3;i++){const f=az(130,280);s.tono({t:i*.055,f,f2:f*1.9,d:.09,v:.35,tipo:'triangle',fm:1.5,im:1.6})}s.ruido({f:900,f2:400,q:2,d:.22,v:.25})}),
 tierra:(n,x)=>T_(x,.6+.4*n,s=>{s.tono({f:62,f2:34,d:mez(.35,1,n),v:.8,vib:17,pr:9});s.ruido({f:320,f2:110,q:.7,d:mez(.35,1,n),v:.7,filtro:'lowpass',trem:21})},{eco:n>.6}),
 psique:(n,x)=>T_(x,.34+.25*n,s=>{const f=mez(560,330,n);for(const d of[-9,9])s.tono({f,f2:f*1.7,d:mez(.35,.9,n),v:.24,vib:7.5,pr:f*.07,det:d,a:.05});s.tono({f:f*2.02,f2:f*1.2,d:mez(.3,.8,n),v:.12,a:.08})},{eco:1}),
 espectro:(n,x)=>T_(x,.38+.3*n,s=>{const f=mez(620,430,n);s.tono({f,f2:f*.42,d:mez(.45,1,n),v:.34,vib:6,pr:f*.08,a:.07});s.tono({f:f*1.5,f2:f*.6,d:mez(.4,.9,n),v:.13,vib:5,pr:20,a:.09});s.ruido({f:1300,f2:480,q:3,d:.5,v:.16,a:.12})},{eco:1}),
 sombra:(n,x)=>T_(x,.45+.3*n,s=>{s.tono({f:mez(210,130,n),f2:48,d:mez(.3,.75,n),v:.4,tipo:'sawtooth',lp:900,lp2:160,det:-14});s.tono({f:mez(222,137,n),f2:51,d:mez(.3,.75,n),v:.4,tipo:'sawtooth',lp:900,lp2:160});s.ruido({f:500,f2:140,d:.3,v:.25})},{eco:n>.5}),
 brillo:(n,x)=>T_(x,.34+.2*n,s=>{const b=[1047,1319,1568,2093,2637,3136];for(let i=0;i<4+n*4;i++)s.tono({t:i*.04,f:b[i%6]*(i>5?2:1),d:.2,v:.15,tipo:'triangle'})},{eco:1}),
 enjambre:(n,x)=>T_(x,.34+.22*n,s=>{s.tono({f:mez(260,185,n),d:mez(.25,.7,n),v:.35,tipo:'sawtooth',vib:27,pr:46,lp:2200,a:.03});s.tono({f:mez(390,240,n),d:mez(.22,.6,n),v:.18,tipo:'square',vib:33,pr:40,lp:2600,a:.03})}),
 // ---- voces y cosas ----
 rugido:(n,x)=>T_(x,.5+.45*n,s=>{const f=mez(190,82,n),d=mez(.35,1.1,n);s.tono({f:f*.8,f2:f*1.25,df:d*.3,d,v:.42,tipo:'sawtooth',vib:mez(34,25,n),pr:f*.3,lp:1500,lp2:420,a:.05});s.tono({f:f*1.5,f2:f,d:d*.9,v:.22,tipo:'square',vib:29,pr:f*.24,lp:1200,a:.05});s.ruido({f:mez(1100,650,n),f2:320,q:.8,d,v:.4,a:.05,trem:31})},{eco:n>.5}),
 aullido:(n,x)=>T_(x,.42+.25*n,s=>{const d=mez(.5,1.1,n);s.tono({f:300,f2:640,df:d*.35,d,v:.4,tipo:'triangle',vib:5.5,pr:14,a:.08});s.tono({f:602,f2:1280,df:d*.35,d,v:.12,vib:5.5,pr:26,a:.1})},{eco:1}),
 risa:(n,x)=>T_(x,.45,s=>{for(let i=0;i<4;i++)s.tono({t:i*.095,f:mez(520,230,n)*(1-i*.05),f2:mez(400,170,n),d:.075,v:.4,tipo:'p25',lp:2400})},{eco:n>.6}),
 habla:(n,x,txt_)=>T_(x,.3,s=>{const L=(txt_||'aeo').replace(/[^a-zñ]/g,'').slice(0,14);let j=0;for(let i=0;i<L.length;i+=2){const f=mez(560,300,n)*(1+((L.charCodeAt(i)*7)%9-4)*.045);s.tono({t:j++*.062,f,f2:f*1.05,d:.05,v:.4,tipo:'p25',lp:2600})}}),
 muelle:(n,x)=>T_(x,.5,s=>s.tono({f:mez(260,150,n),f2:mez(640,420,n),d:mez(.22,.42,n),v:.5,tipo:'triangle',vib:mez(26,17,n),pr:80})),
 pop:(n,x)=>T_(x,.5+.2*n,s=>{s.tono({f:mez(420,240,n),f2:mez(1250,760,n),d:.06,v:.6});s.ruido({f:2300,d:.02,v:.3})}),
 campana:(n,x)=>T_(x,.36,s=>{const f=mez(1980,880,n);for(const[k,v]of[[1,.34],[2.4,.13],[4.1,.07]])s.tono({f:f*k,d:mez(.45,1.2,n)/k**.4,v})},{eco:1}),
 bip:(n,x)=>T_(x,.3,s=>{s.tono({f:1320,d:.07,v:.4,tipo:'square',lp:4000})}),
 tic:(n,x)=>T_(x,.4,s=>s.ruido({f:4300,q:4,d:.02,v:.8})),
 silbato:(n,x)=>T_(x,.3,s=>s.tono({f:2350,d:.35,v:.4,tipo:'square',vib:36,pr:170,lp:5000})),
 silbido:(n,x)=>T_(x,.34,s=>s.tono({f:mez(1900,1300,n),f2:mez(620,380,n),d:mez(.18,.42,n),v:.36,tipo:'triangle'})),
 laser:(n,x)=>T_(x,.36+.2*n,s=>{s.tono({f:mez(2700,1700,n),f2:mez(420,160,n),d:mez(.13,.36,n),v:.34,tipo:'p25',lp:6000});s.tono({f:mez(1350,850,n),f2:120,d:mez(.12,.3,n),v:.26,tipo:'sawtooth',lp:3000})},{eco:n>.6}),
 beso:(n,x)=>T_(x,.42,s=>{s.ruido({f:2500,f2:5400,q:3,d:.06,v:.55,a:.03});s.tono({f:900,f2:1900,d:.05,v:.3,t:.045})}),
 siseo:(n,x)=>T_(x,.34+.15*n,s=>s.ruido({f:mez(6200,4200,n),q:.9,d:mez(.18,.55,n),v:.45,a:.04})),
 motor:(n,x)=>T_(x,.4+.3*n,s=>{s.tono({f:mez(85,55,n),f2:mez(150,95,n),d:mez(.3,.8,n),v:.45,tipo:'sawtooth',lp:mez(1500,900,n),vib:23,pr:12,a:.05});s.ruido({f:480,q:.8,d:mez(.3,.8,n),v:.35,trem:26,a:.05})}),
 raspa:(n,x)=>T_(x,.4+.2*n,s=>{for(let i=0;i<4;i++)s.ruido({t:i*.028,f:1700+i*320,q:3,d:.03,v:.55})}),
 chirrido:(n,x)=>T_(x,.28+.12*n,s=>{s.tono({f:mez(1700,900,n),f2:mez(2500,1350,n),d:mez(.18,.4,n),v:.28,tipo:'sawtooth',vib:44,pr:120,lp:4500})}),
 arrastra:(n,x)=>T_(x,.4,s=>s.ruido({f:420,f2:1100,q:1,d:mez(.2,.4,n),v:.5,a:.06})),
 nota:(n,x)=>T_(x,.32,s=>{const e=[523,587,659,784,880,1047],i=Math.random()*4|0;s.tono({f:e[i],d:.24,v:.34,tipo:'p25',lp:4000});s.tono({t:.11,f:e[i+2],d:.26,v:.3,tipo:'p25',lp:4000})}),
 tachan:(n,x)=>T_(x,.4,s=>{for(const f of[523,659,784])s.tono({f,d:.12,v:.2,tipo:'p25'});for(const f of[698,880,1047,1397])s.tono({t:.13,f,d:.6,v:.18,tipo:'p25'})},{eco:1}),
 estornudo:(n,x)=>T_(x,.5,s=>{s.ruido({f:1400,f2:2600,q:1.4,d:.12,v:.25,a:.08});s.ruido({t:.13,f:3600,f2:900,q:.7,d:.16,v:.75});s.tono({t:.13,f:620,f2:240,d:.12,v:.35,tipo:'p25'})}),
 // ---- cosas del combate ----
 sube:(n,x)=>T_(x,.3,s=>{for(let i=0;i<5;i++)s.tono({t:i*.045,f:392*Math.pow(2,i*3/12),d:.09,v:.34,tipo:'p25',lp:4200})}),
 baja:(n,x)=>T_(x,.3,s=>{for(let i=0;i<5;i++)s.tono({t:i*.055,f:587*Math.pow(2,-i*3/12),d:.1,v:.34,tipo:'p25',lp:3000})}),
 cura:(n,x)=>T_(x,.34,s=>{[523,659,784,1047,1319].forEach((f,i)=>s.tono({t:i*.065,f,d:.28,v:.24,tipo:'triangle'}));s.tono({t:.1,f:1568,f2:2093,d:.5,v:.06,a:.1})},{eco:1}),
 barrera:(n,x)=>T_(x,.34,s=>{s.tono({f:420,f2:840,d:.4,v:.26,tipo:'triangle',a:.03});s.tono({f:1260,f2:1680,d:.45,v:.13,a:.06});s.ruido({f:3000,f2:7000,q:2,d:.3,v:.15,a:.08})},{eco:1}),
 critico:(n,x)=>T_(x,.6,s=>{s.ruido({f:6000,f2:1800,q:.6,d:.1,v:.8});s.tono({f:1700,f2:260,d:.16,v:.4,tipo:'square',lp:5000})},{eco:1}),
 fallo:(n,x)=>T_(x,.3,s=>s.ruido({f:2100,f2:800,q:1.4,d:.2,v:.6,a:.05})),
 nada:(n,x)=>T_(x,.36,s=>{s.tono({f:170,d:.09,v:.5,tipo:'square',lp:700});s.tono({t:.11,f:140,d:.12,v:.5,tipo:'square',lp:600})}),
 sale:(n,x)=>T_(x,.42,s=>{s.tono({f:300,f2:1300,d:.09,v:.5});s.ruido({t:.05,f:900,f2:5200,q:.8,d:.32,v:.4,a:.02});s.tono({t:.07,f:880,f2:1760,d:.26,v:.13,tipo:'triangle'})},{eco:1}),
 vuelve:(n,x)=>T_(x,.36,s=>{s.ruido({f:4600,f2:700,q:.8,d:.28,v:.4,a:.03});s.tono({f:1300,f2:260,d:.22,v:.35})}),
 cae:(n,x)=>T_(x,.5,s=>{s.tono({f:640,f2:72,d:.62,v:.42,tipo:'p25',lp:3000,lp2:300});s.tono({t:.52,f:90,f2:40,d:.3,v:.6});s.ruido({t:.52,f:500,d:.14,v:.4,filtro:'lowpass'})},{eco:1}),
 choque:(n,x)=>{F.metal(.55,x);T_(x,.8,s=>{s.ruido({f:5200,f2:500,q:.4,d:.28,v:.8});s.tono({f:180,f2:36,d:.6,v:.75})},{eco:1})},
 dash:(n,x)=>T_(x,.36,s=>s.ruido({f:620,f2:3200,q:1.2,d:.18,v:.6,a:.06})),
 carga:(n,x)=>T_(x,.4,s=>{s.tono({f:110,f2:880,d:mez(.6,1.6,n),v:.26,tipo:'sawtooth',lp:500,lp2:4200,a:.2});s.tono({f:220,f2:1764,d:mez(.6,1.6,n),v:.14,tipo:'triangle',a:.25});s.ruido({f:400,f2:5200,q:1.2,d:mez(.6,1.6,n),v:.22,a:.4})},{eco:1}),
 // ---- menús ----
 clic:()=>T_(null,.4,s=>{s.tono({f:880,f2:1180,d:.045,v:.35,tipo:'p25',lp:4500})},{bus:'menus'}),
 abre:()=>T_(null,.36,s=>{s.tono({f:660,d:.05,v:.35,tipo:'p25'});s.tono({t:.05,f:990,d:.09,v:.35,tipo:'p25'})},{bus:'menus'}),
 moneda:()=>T_(null,.36,s=>{s.tono({f:1175,d:.06,v:.35,tipo:'square',lp:5000});s.tono({t:.06,f:1568,d:.26,v:.35,tipo:'square',lp:5000})},{bus:'menus'}),
 nivel:()=>T_(null,.42,s=>{[523,659,784,1047].forEach((f,i)=>s.tono({t:i*.08,f,d:i>2?.45:.1,v:.32,tipo:'p25'}));s.tono({t:.24,f:784,d:.45,v:.2,tipo:'p25'})},{bus:'menus'}),
 escalera:()=>T_(null,.4,s=>{for(let i=0;i<5;i++)s.ruido({t:i*.09,f:900-i*110,q:2,d:.05,v:.6})},{bus:'menus'}),
};
for(const k in F){const f=F[k],g=NIVEL[k]||1;F[k]=(n,x,l)=>{const a=nv;nv=g;f(n,x,l);nv=a}}
// Sonido de cada tipo: el que hace al lanzarse y el que acompaña al golpe
const TIPO={normal:'bofeton',fire:'fuego',water:'agua',elec:'rayo',leaf:'hoja',ice:'hielo',fighting:'bofeton',poison:'veneno',ground:'tierra',flying:'viento',psychic:'psique',bug:'enjambre',rock:'roca',ghost:'espectro',dragon:'rugido',dark:'sombra',steel:'metal',fairy:'brillo',stellar:'brillo'};
// Rayos sostenidos de cada tipo: [tonos],[ruidos]
const RAYO={
 fire:{tonos:[{f:70,v:.3,tipo:'sawtooth',vib:19,pr:12}],ruidos:[{f:700,v:.7,q:.5},{f:2600,v:.22}]},
 water:{tonos:[{f:190,v:.08,vib:11,pr:50}],ruidos:[{f:1300,v:.75,q:.4},{f:4200,v:.18}]},
 elec:{tonos:[{f:120,v:.24,tipo:'sawtooth',vib:47,vt:'square',pr:60},{f:961,v:.09,tipo:'square',vib:31,vt:'square',pr:430}],ruidos:[{f:5200,v:.24,filtro:'highpass'}]},
 ice:{tonos:[{f:1568,v:.09,tipo:'triangle',vib:9,pr:30},{f:2093,v:.07,tipo:'triangle',vib:7,pr:40},{f:131,v:.15}],ruidos:[{f:6800,v:.28}]},
 psychic:{tonos:[{f:392,v:.17,vib:8,pr:40},{f:590,v:.12,vib:6.4,pr:55}],ruidos:[{f:2100,v:.1,q:3}]},
 dark:{tonos:[{f:82,v:.3,tipo:'sawtooth',vib:7,pr:7},{f:87,v:.22,tipo:'sawtooth'}],ruidos:[{f:420,v:.35}]},
 ghost:{tonos:[{f:330,v:.17,vib:5,pr:34},{f:88,v:.25,tipo:'triangle'}],ruidos:[{f:900,v:.2,q:3}]},
 dragon:{tonos:[{f:78,v:.32,tipo:'sawtooth',vib:27,pr:16},{f:156,v:.14,tipo:'square'}],ruidos:[{f:800,v:.42}]},
 fairy:{tonos:[{f:1047,v:.09,tipo:'triangle',vib:10,pr:30},{f:1319,v:.08,tipo:'triangle',vib:12,pr:36},{f:262,v:.12}],ruidos:[{f:5200,v:.12}]},
 leaf:{tonos:[{f:131,v:.2,tipo:'triangle'},{f:523,v:.07,tipo:'triangle',vib:9,pr:20}],ruidos:[{f:3200,v:.42,q:.5}]},
 steel:{tonos:[{f:220,v:.14,tipo:'square'},{f:607,v:.08,vib:40,pr:20}],ruidos:[{f:3600,v:.32}]},
 base:{tonos:[{f:110,v:.26,tipo:'sawtooth',vib:21,pr:10},{f:440,v:.07,tipo:'square',vib:13,pr:18}],ruidos:[{f:1800,v:.36,q:.5}]}};
return{...F,TIPO,RAYO,
 // Un golpe: potencia n (0-1), tipo y eficacia
 golpe(n,x,tipo,ef){if(ef===0)return F.nada(0,x);const flojo=ef<1,k=flojo?n*.45:ef>1?Math.min(1,n+.2):n;F.pum(k,x);if(!flojo){const f=F[TIPO[tipo]]||F.bofeton;f(Math.max(.1,k*.75),x);if(ef>1)Snd.toca(x,.5,s=>{s.ruido({f:4600,f2:1500,q:.6,d:.14,v:.6});s.tono({f:980,f2:1480,d:.11,v:.22,tipo:'p25',t:.02})},{eco:1})}},
 lanza(tipo,n,x){(F[TIPO[tipo]]||F.dash)(Math.max(0,n*.35),x)}};
})();
