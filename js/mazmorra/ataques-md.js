// MUNDO MISTERIOSO · Qué hace cada ataque en las mazmorras (datos PUROS: sin DOM ni red).
// AtaquesMD.convertir(d) pasa un ataque de la PokéAPI al formato del motor y le escribe la descripción (m.d) a partir de lo que
// de verdad hace aquí. La lógica está en efectos-md.js. Si cambias algo de este archivo, sube VERSION: los ataques se guardan en el navegador.
//   EXTRA[id] = efectos de los ataques con daño que el conversor de la arena no trae (se copian en m.x)
//   ESTADO[id] = efecto de un ataque de estado · [descripción, efecto]
const AtaquesMD=(()=>{
  const VERSION=3;
  const YO=['user','users-field','user-or-ally','user-and-allies','ally','all-allies','fainting-pokemon'],
        SALA=['all-opponents','all-other-pokemon','opponents-field','entire-field','all-pokemon'],
        GRUPO=['user-and-allies','all-allies'],MELEE=['slash','bite','punch','kick','whip','hit'];

  // ---------- Ataques con daño ----------
  const EXTRA={};
  const E=(ns,o)=>{for(const n of ns.split(' '))EXTRA[n]={...EXTRA[n],...o}};
  E('hyper-beam giga-impact blast-burn hydro-cannon frenzy-plant rock-wrecker roar-of-time prismatic-laser meteor-assault eternabeam',{recarga:1});
  E('storm-throw frost-breath wicked-blow surging-strikes flower-trick',{critico:1});
  E('high-jump-kick jump-kick axe-kick supercell-slam',{choca:.5});
  E('false-swipe hold-back',{deja1:1});
  E('chip-away sacred-sword darkest-lariat',{ignora:1});
  E('feint hyperspace-hole hyperspace-fury phantom-force shadow-force hyper-drill mighty-cleave',{rompeProt:1});
  E('future-sight doom-desire',{tarda:2});
  E('spectral-thief',{robaStats:1});
  E('mind-blown steel-beam chloroblast',{gasta:.5});E('struggle',{gasta:.25});
  E('flame-burst',{salpica:16});
  E('burn-up',{pierde:'fire'});E('double-shock',{pierde:'elec'});
  E('revelation-dance',{miTipo:1});E('flying-press',{tipo2:'flying'});E('freeze-dry',{fuerte:'water'});
  E('pay-day make-it-rain',{dinero:5});
  E('fell-stinger',{alMatar:{atk:3}});
  E('snore',{dormido:1});
  E('beat-up',{equipo:1});
  E('thief covet',{roba:1});
  E('pollen-puff',{curaAliado:.5});
  E('pursuit',{huye:2});E('round',{coro:1});E('fusion-flare',{pareja:'fusion-bolt'});E('fusion-bolt',{pareja:'fusion-flare'});
  E('tri-attack',{azar:['par','brn','frz'],pct:20});E('dire-claw',{azar:['psn','par','slp'],pct:50});
  E('belch',{baya:1});E('gigaton-hammer blood-moon',{noSeguido:1});E('rage',{rabia:1});
  E('fake-out first-impression',{primero:1});E('sucker-punch thunderclap',{siAtaca:1});E('upper-hand',{siPrioridad:1});
  E('eerie-spell',{pp:3});E('glaive-rush',{vulnerable:1});E('salt-cure',{sal:1});E('tera-starstorm',{});
  E('psyblade',{campo:'elec',mul:1.5});E('grassy-glide',{});E('grav-apple',{gravedad:1.5});
  E('stone-axe',{pon:'rocas'});E('ceaseless-edge',{pon:'puas'});
  E('alluring-voice',{siSubio:'cnf'});E('burning-jealousy',{siSubio:'brn'});
  E('psychic-noise',{vol:'hblock',t:2});E('plasma-fists',{plasma:1});
  E('sappy-seed',{vol:'seed'});
  E('flame-wheel sacred-fire flare-blitz scald fusion-flare steam-eruption burn-up pyro-ball scorching-sands matcha-gotcha',{deshiela:1});
  E('fickle-beam',{doble:30});E('jaw-lock',{losDos:1});
  E('glitzy-glow',{pone:'lscreen'});E('baddy-bad',{pone:'reflect'});E('freezy-frost',{reinicia:1});E('sparkly-swirl',{curaGrupo:1});
  E('genesis-supernova max-mindstorm',{te:'psy'});E('max-lightning',{te:'elec'});E('max-starfall',{te:'mist'});E('max-overgrowth',{te:'leaf'});
  E('max-flare',{cl:'sun'});E('max-geyser',{cl:'rain'});E('max-rockfall',{cl:'sand'});E('max-hailstorm',{cl:'hail'});E('splintered-stormshards',{quitaCampo:1});
  for(const[k,s]of Object.entries({knuckle:'atk',ooze:'spa',airstream:'spe',quake:'spd',steelspike:'def'}))E('max-'+k,{subeGrupo:{[s]:1}});
  for(const[k,s]of Object.entries({flutterby:'spa',strike:'spe',phantasm:'def',wyrmwind:'atk',darkness:'spd'}))E('max-'+k,{bajaTodos:{[s]:-1}});
  // Efectos secundarios que la PokéAPI deja en blanco (novena generación y Hisui)
  const SEC={'psyshield-bash':{ss:{def:1},ps:100},'springtide-storm':{so:{atk:-1},ps:30},'mystical-power':{ss:{spa:1},ps:100},'wave-crash':{dr:-33},
    'mountain-gale':{f:30},'headlong-rush':{ss:{def:-1,spd:-1},ps:100},'esper-wing':{ss:{spe:1},ps:100},'bitter-malice':{so:{atk:-1},ps:100},
    'triple-arrows':{f:30,so:{def:-1},ps:50},'bleakwind-storm':{so:{spe:-1},ps:30},'wildbolt-storm':{a:'par',pa:20},'sandsear-storm':{a:'brn',pa:20},
    'axe-kick':{a:'cnf',pa:30},'bitter-blade':{dr:50},'mortal-spin':{x:'spin',a:'psn',pa:100},'blazing-torque':{a:'brn',pa:30},'wicked-torque':{a:'slp',pa:10},
    'noxious-torque':{a:'psn',pa:30},'combat-torque':{a:'par',pa:30},'magical-torque':{a:'cnf',pa:30},'malignant-chain':{a:'tox',pa:50},
    'matcha-gotcha':{dr:50,a:'brn',pa:20},'secret-power':{a:'par',pa:30},'burning-jealousy':undefined,'scale-shot':{ss:{spe:1,def:-1},ps:100},'sappy-seed':undefined};
  const GOLPES={'triple-dive':[3,3],'twin-beam':[2,2],'tachyon-cutter':[2,2],'population-bomb':[1,10]};
  const CRITALTO=['esper-wing','triple-arrows','aqua-cutter','ivy-cudgel'];
  const DT2={fly:{k:'inv',v:'sky'},'focus-punch':{k:'carga',foco:1},'beak-blast':{k:'carga',quema:1},'shell-trap':{k:'carga',trampa:1}};
  // Lo que depende de cosas que en las mazmorras no existen (habilidades, objetos equipados)
  const NO=['fling','natural-gift','poltergeist'];

  // ---------- Ataques de estado ----------
  const ESTADO={};
  const X=(ns,d,ef)=>{for(const n of ns.split(' '))ESTADO[n]=[d,ef]};
  X('protect detect max-guard','Bloquea todos los ataques hasta tu próximo turno. Falla más si se repite.',{pr:'protect'});
  X('endure','Hasta tu próximo turno, ningún golpe te deja con menos de 1 PS. Falla más si se repite.',{pr:'endure'});
  X('kings-shield','Bloquea los ataques hasta tu próximo turno; a quien te toque le baja el Ataque.',{pr:'king'});
  X('spiky-shield','Bloquea los ataques hasta tu próximo turno; quien te toque pierde 1/8 de sus PS.',{pr:'spiky'});
  X('baneful-bunker','Bloquea los ataques hasta tu próximo turno; quien te toque se envenena.',{pr:'bunker'});
  X('obstruct','Bloquea los ataques hasta tu próximo turno; a quien te toque le baja mucho la Defensa.',{pr:'obstruct'});
  X('silk-trap','Bloquea los ataques hasta tu próximo turno; a quien te toque le baja la Velocidad.',{pr:'silk'});
  X('burning-bulwark','Bloquea los ataques hasta tu próximo turno; quien te toque se quema.',{pr:'bulwark'});
  X('wide-guard','Protege a tu grupo de los ataques de sala hasta tu próximo turno.',{gu:'wide'});
  X('quick-guard','Protege a tu grupo de los ataques con prioridad hasta tu próximo turno.',{gu:'quick'});
  X('mat-block','Protege a tu grupo de los ataques con daño hasta tu próximo turno.',{gu:'mat'});
  X('crafty-shield','Protege a tu grupo de los ataques de estado hasta tu próximo turno.',{gu:'crafty'});
  X('sunny-day','Sol durante 20 turnos: el Fuego pega un 50 % más y el Agua la mitad.',{cl:'sun'});
  X('rain-dance','Lluvia durante 20 turnos: el Agua pega un 50 % más y el Fuego la mitad.',{cl:'rain'});
  X('sandstorm','Tormenta de arena durante 20 turnos: hiere a todos menos Roca, Tierra y Acero.',{cl:'sand'});
  X('hail','Granizo durante 20 turnos: hiere a todos menos a los de Hielo.',{cl:'hail'});
  X('snowscape','Nieve durante 20 turnos: sube un 50 % la Defensa de los de Hielo.',{cl:'snow'});
  X('chilly-reception','Nieve durante 20 turnos y cambia su sitio con un compañero.',{cl:'snow',sw:'yo'});
  X('electric-terrain','20 turnos: lo Eléctrico pega un 30 % más y nadie en el suelo se duerme.',{te:'elec'});
  X('grassy-terrain','20 turnos: lo Planta pega un 30 % más y los que están en el suelo recuperan PS.',{te:'leaf'});
  X('misty-terrain','20 turnos: lo Dragón pega la mitad y no hay estados alterados para los que están en el suelo.',{te:'mist'});
  X('psychic-terrain','20 turnos: lo Psíquico pega un 30 % más y no funcionan los ataques con prioridad.',{te:'psy'});
  X('trick-room','20 turnos: los Pokémon lentos actúan más que los rápidos.',{sa:'trick'});
  X('wonder-room','20 turnos: la Defensa y la Defensa Especial de todos se intercambian.',{sa:'wonder'});
  X('gravity','20 turnos: nadie flota (lo de Tierra da a todos) y los ataques aciertan más.',{sa:'grave'});
  X('water-sport','20 turnos: los ataques de Fuego hacen un tercio.',{dep:'water'});
  X('mud-sport','20 turnos: los ataques Eléctricos hacen un tercio.',{dep:'mud'});
  X('spikes','Pone púas a tu alrededor: hieren al rival que las pise (hasta 3 capas).',{ha:'puas'});
  X('toxic-spikes','Pone púas tóxicas a tu alrededor: envenenan al rival que las pise (con 2 capas, gravemente).',{ha:'toxicas'});
  X('stealth-rock','Pone rocas a tu alrededor: hieren al rival que las pise, según su debilidad a Roca.',{ha:'rocas'});
  X('sticky-web','Pone redes a tu alrededor: bajan la Velocidad del rival que las pise.',{ha:'red'});
  X('defog','Baja la Evasión del rival y quita todas las púas, rocas y redes del piso.',{o:{eva:-1},limpia:1});
  X('tidy-up','+1 Ataque y Velocidad, y quita todas las púas, rocas, redes y sustitutos.',{s:{atk:1,spe:1},limpia:2});
  X('court-change','Las púas, rocas y redes del piso cambian de bando.',{cc:1});
  X('substitute','Gasta 1/4 de sus PS y crea un señuelo que recibe los golpes.',{sb:.25});
  X('shed-tail','Gasta la mitad de sus PS, le pasa un señuelo a un compañero y cambia de sitio con él.',{sb:.5,pasa:1,sw:'yo'});
  X('taunt','4 turnos sin poder usar ataques de estado.',{v:'taunt',t:4,of:1});
  X('torment','No puede usar dos veces seguidas el mismo ataque.',{v:'torment',t:12,of:1});
  X('encore','3 turnos repitiendo su último ataque.',{v:'encore',t:3,of:1});
  X('disable','4 turnos sin poder usar su último ataque.',{v:'disable',t:4,of:1});
  X('heal-block','5 turnos sin poder recuperar PS.',{v:'hblock',t:5,of:1});
  X('attract','Enamora al rival: la mitad de las veces no actúa.',{v:'inf',t:8,of:1});
  X('nightmare','Mientras duerma, el rival pierde 1/4 de sus PS cada turno.',{v:'nmare',t:8,of:1});
  X('mean-look block spider-web','El rival no puede moverse de su casilla durante 8 turnos.',{v:'net',t:8,of:1});
  X('fairy-lock','Ni tú ni los rivales a la vista podéis moveros de la casilla durante 2 turnos.',{v:'net',t:2,todos:1});
  X('octolock','El rival no puede moverse y cada turno pierde Defensa y Defensa Especial.',{v:'octo',t:5,of:1});
  X('perish-song','Todos los que la oyen, tú incluido, se debilitan en 3 turnos (los jefes no).',{v:'perish',t:3,todos:1});
  X('telekinesis','3 turnos flotando: no puede esquivar y lo de Tierra no le afecta.',{v:'levit',t:3,tele:1,of:1});
  X('miracle-eye foresight odor-sleuth','Quita al rival sus inmunidades de tipo y sus subidas de Evasión.',{v:'ident',t:20,of:1});
  X('ingrain','Recupera 1/16 de sus PS cada turno, pero no puede moverse de la casilla.',{v:'raiz',t:15,yo:1});
  X('aqua-ring','Recupera 1/16 de sus PS cada turno durante 15 turnos.',{v:'regen',t:15,yo:1});
  X('safeguard','Tu grupo no puede sufrir estados alterados durante 10 turnos.',{v:'safe',t:10,yo:1,g:1});
  X('mist','A tu grupo no le pueden bajar las estadísticas durante 10 turnos.',{v:'mist',t:10,yo:1,g:1});
  X('lucky-chant','Tu grupo no recibe golpes críticos durante 10 turnos.',{v:'lucky',t:10,yo:1,g:1});
  X('reflect','Tu grupo recibe la mitad de daño físico durante 10 turnos.',{v:'reflect',t:10,yo:1,g:1});
  X('light-screen','Tu grupo recibe la mitad de daño especial durante 10 turnos.',{v:'lscreen',t:10,yo:1,g:1});
  X('aurora-veil','Tu grupo recibe la mitad de daño durante 10 turnos. Solo funciona con granizo o nieve.',{v:'aveil',t:10,yo:1,g:1,nieve:1});
  X('tailwind','Tu grupo actúa el doble de rápido durante 8 turnos.',{v:'tail',t:8,yo:1,g:1});
  X('magic-coat','Hasta tu próximo turno, devuelve los ataques de estado a quien los lance.',{v:'mcoat',t:2,yo:1});
  X('destiny-bond','Si te debilitan antes de tu próximo turno, el que lo haga también cae (los jefes no).',{v:'dbond',t:2,yo:1});
  X('grudge','Si te debilitan antes de tu próximo turno, ese ataque se queda sin PP.',{v:'grudge',t:2,yo:1});
  X('wish','En 2 turnos recupera la mitad de sus PS.',{v:'wish',t:2,yo:1});
  X('magnet-rise','5 turnos flotando: lo de Tierra no le afecta.',{v:'levit',t:5,yo:1});
  X('imprison','Los rivales a la vista no pueden usar los ataques que tú tienes durante 10 turnos.',{v:'sello',t:10,yo:1});
  X('follow-me rage-powder','Los rivales van a por ti hasta tu próximo turno.',{v:'foco',t:2,yo:1});
  X('spotlight','Los rivales van a por tu compañero más cercano durante 2 turnos.',{v:'foco',t:2,al:1});
  X('electrify','El próximo ataque del rival será de tipo Eléctrico.',{v:'elect',t:2,of:1});
  X('ion-deluge','Durante 2 turnos los ataques de tipo Normal son Eléctricos.',{sa:'plasma',t:2});
  X('powder','Si el rival usa un ataque de Fuego en su próximo turno, explota y pierde 1/4 de sus PS.',{v:'polvora',t:2,of:1});
  X('focus-energy','Durante 20 turnos, la mitad de tus golpes son críticos.',{v:'critico',t:20,yo:1});
  X('dragon-cheer','Durante 20 turnos, la mitad de los golpes de tu grupo son críticos.',{v:'critico',t:20,yo:1,g:1});
  X('laser-focus','Tu próximo ataque será crítico seguro.',{v:'lf',t:3,yo:1});
  X('lock-on mind-reader','Tu próximo ataque no puede fallar.',{v:'lk',t:3,yo:1});
  X('charge','+1 Defensa Especial y el próximo ataque Eléctrico hace el doble.',{s:{spd:1},v:'cargado',t:3,yo:1});
  X('helping-hand','El próximo ataque de tu compañero más cercano hace un 50 % más.',{v:'mano',t:3,al:1});
  X('heal-bell aromatherapy','Cura los estados alterados de tu grupo.',{cur:1,g:1});
  X('refresh','Cura su estado alterado.',{cur:1});
  X('take-heart','Cura los estados alterados y sube Ataque Especial y Defensa Especial de tu grupo.',{cur:1,s:{spa:1,spd:1},g:1});
  X('lunar-blessing','Tu grupo recupera 1/4 de los PS y se cura los estados alterados.',{h:.25,cur:1,g:1});
  X('jungle-healing','Tu grupo recupera 1/4 de los PS y se cura los estados alterados.',{h:.25,cur:1,g:1});
  X('life-dew','Tu grupo recupera 1/4 de los PS.',{h:.25,g:1});
  X('heal-pulse','Tu compañero más herido recupera la mitad de los PS.',{h:.5,al:2});
  X('floral-healing','Tu compañero más herido recupera la mitad de los PS (2/3 en campo de hierba).',{h:.5,al:2,hierba:1});
  X('purify','Cura el estado de un compañero y, si lo tenía, recupera la mitad de sus propios PS.',{puri:1});
  X('psych-up','Copia los cambios de estadísticas del rival.',{pu:1});
  X('haze','Quita los cambios de estadísticas de todos los que están a la vista.',{hz:1});
  X('pain-split','Suma los PS de los dos y los reparte a partes iguales.',{pd:1});
  X('belly-drum','Gasta la mitad de sus PS y pone el Ataque al máximo.',{s:{atk:6},cost:.5});
  X('fillet-away','Gasta la mitad de sus PS: +2 Ataque, Ataque Especial y Velocidad.',{s:{atk:2,spa:2,spe:2},cost:.5});
  X('clangorous-soul','Gasta 1/3 de sus PS y sube todas sus estadísticas.',{s:{atk:1,def:1,spa:1,spd:1,spe:1},cost:.33});
  X('curse','Fantasma: gasta la mitad de sus PS y maldice al rival (1/4 de PS cada turno). Otros: +1 Ataque y Defensa, −1 Velocidad.',{cu:1});
  X('memento','Baja mucho el Ataque y el Ataque Especial del rival, y el que lo usa se debilita.',{o:{atk:-2,spa:-2},kam:1});
  X('healing-wish lunar-dance','Se debilita, y el compañero más cercano recupera todos los PS y se cura.',{kam:1,hw:1});
  X('spite','Quita 4 PP al último ataque del rival.',{sp:4});
  X('mirror-move','Usa el último ataque del rival.',{cp:1});
  X('copycat','Usa el último ataque que se haya usado.',{cp:2});
  X('me-first','Usa el último ataque con daño del rival, un 50 % más fuerte.',{cp:3});
  X('mimic','Cambia este ataque por el último del rival hasta el siguiente piso.',{mi:1});
  X('sketch','Aprende para siempre el último ataque del rival.',{mi:2});
  X('metronome','Usa un ataque al azar.',{mt:1});
  X('assist','Usa al azar un ataque de tus compañeros.',{as:1});
  X('sleep-talk','Dormido, usa al azar uno de sus otros ataques.',{st:1});
  X('soak','Convierte al rival en tipo Agua.',{ty:'water'});
  X('magic-powder','Convierte al rival en tipo Psíquico.',{ty:'psychic'});
  X('forests-curse','Añade el tipo Planta al rival.',{ta:'leaf'});
  X('trick-or-treat','Añade el tipo Fantasma al rival.',{ta:'ghost'});
  X('conversion','Cambia su tipo al de su primer ataque.',{cv:1});
  X('conversion-2','Cambia su tipo a uno que resista el último ataque recibido.',{cv:2});
  X('camouflage','Cambia a tipo Normal, o al del campo activo.',{cv:3});
  X('reflect-type','Copia los tipos del rival.',{rt:1});
  X('roar whirlwind','Lanza al rival hasta 10 casillas hacia atrás.',{sw:'rival',n:10});
  X('teleport','Se teletransporta a otra sala.',{tele:1});
  X('ally-switch','Cambia su sitio con un compañero.',{sw:'yo'});
  X('baton-pass','Cambia su sitio con un compañero y le pasa sus cambios de estadísticas.',{sw:'yo',releva:1});
  X('parting-shot','Baja el Ataque y el Ataque Especial del rival y cambia su sitio con un compañero.',{o:{atk:-1,spa:-1},sw:'yo'});
  X('acupressure','+2 a una estadística al azar.',{ac:1});
  X('heart-swap','Intercambia todos los cambios de estadísticas con el rival.',{sx:'heart'});
  X('guard-swap','Intercambia los cambios de Defensa y Defensa Especial con el rival.',{sx:'guard'});
  X('power-swap','Intercambia los cambios de Ataque y Ataque Especial con el rival.',{sx:'power'});
  X('speed-swap','Intercambia la Velocidad (y sus cambios) con el rival.',{sx:'speed'});
  X('power-trick','Intercambia su Ataque y su Defensa.',{sx:'ptrick'});
  X('power-shift','Intercambia su Ataque con su Defensa y su Ataque Especial con su Defensa Especial.',{sx:'pshift'});
  X('power-split','Suma el Ataque y el Ataque Especial de los dos y los reparte.',{sx:'psplit'});
  X('guard-split','Suma la Defensa y la Defensa Especial de los dos y las reparte.',{sx:'gsplit'});
  X('topsy-turvy','Da la vuelta a los cambios de estadísticas del rival.',{sx:'topsy'});
  X('psycho-shift','Le pasa su estado alterado al rival.',{sx:'trans'});
  X('flower-shield','+1 Defensa a todos los de tipo Planta que estén a la vista.',{ts:{def:1}});
  X('rototiller','+1 Ataque y Ataque Especial a todos los de tipo Planta que estén a la vista.',{ts:{atk:1,spa:1}});
  X('victory-dance','+1 Ataque, Defensa y Velocidad.',{s:{atk:1,def:1,spe:1}});
  X('shelter','+2 Defensa.',{s:{def:2}});
  X('geomancy','+2 Ataque Especial, Defensa Especial y Velocidad.',{s:{spa:2,spd:2,spe:2}});
  X('no-retreat','Sube todas sus estadísticas, pero no puede moverse de la casilla durante 8 turnos.',{s:{atk:1,def:1,spa:1,spd:1,spe:1},v:'net',t:8,yo:1});
  X('tar-shot','−1 Velocidad y el Fuego le hace el doble.',{o:{spe:-1},v:'brea',t:20,of:1});
  X('stuff-cheeks','Se come una Baya de la mochila: +2 Defensa.',{comeBaya:1,s:{def:2}});
  X('venom-drench','Si el rival está envenenado, −1 Ataque, Ataque Especial y Velocidad.',{o:{atk:-1,spa:-1,spe:-1},siVeneno:1});
  X('revival-blessing','Un compañero caído vuelve con la mitad de los PS.',{rv:1});
  X('stockpile','Guarda una reserva (hasta 3): +1 Defensa y Defensa Especial cada una.',{stk:1});
  X('swallow','Gasta la reserva y recupera 1/4, 1/2 o todos los PS.',{swl:1});
  X('strength-sap','Baja el Ataque del rival y recupera tantos PS como Ataque tenía.',{o:{atk:-1},savia:1});
  X('leech-seed','Cada 2 turnos le quita PS al rival y te los da (los de Planta son inmunes).',{v:'seed',t:20,of:1});
  X('yawn','El rival se dormirá al acabar su próximo turno.',{v:'yawn',t:2,of:1});
  X('transform','Se transforma en el rival hasta el siguiente piso: aspecto, tipos, estadísticas y ataques.',{tf:1});
  X('coaching','+1 Ataque y Defensa a tus compañeros.',{s:{atk:1,def:1},al:3});
  X('decorate','+2 Ataque y Ataque Especial a tu compañero más cercano.',{s:{atk:2,spa:2},al:1});
  X('aromatic-mist','+1 Defensa Especial a tu compañero más cercano.',{s:{spd:1},al:1});
  X('after-you','Tu compañero más cercano actúa otra vez.',{ay:1});
  X('instruct','Tu compañero más cercano repite su último ataque.',{ay:2});
  X('quash','El rival pierde su próximo turno.',{qu:1});
  X('counter','Hasta tu próximo turno, devuelve el doble del daño físico que recibas.',{contra:{cat:'phy',m:2}});
  X('mirror-coat','Hasta tu próximo turno, devuelve el doble del daño especial que recibas.',{contra:{cat:'spe',m:2}});
  X('metal-burst comeuppance','Hasta tu próximo turno, devuelve una vez y media el daño que recibas.',{contra:{cat:'any',m:1.5}});
  X('bide','Aguanta 2 turnos sin atacar y luego devuelve el doble del daño recibido.',{venga:2});
  X('splash celebrate hold-hands happy-hour','Pero no pasa nada.',{nada:1});
  const DESTINO_YO=k=>['cl','te','sa','dep','ha','limpia','cc','hz','ts','contra','venga'].some(c=>k[c]!=null);

  // ---------- Conversión ----------
  const N1={slp:'dormir',frz:'congelar',par:'paralizar',psn:'envenenar',tox:'envenenar gravemente',brn:'quemar',cnf:'confundir'};
  const LB={atk:'Ataque',def:'Defensa',spa:'Ataque Especial',spd:'Defensa Especial',spe:'Velocidad',acc:'Precisión',eva:'Evasión'};
  const N3={slp:'Duerme',frz:'Congela',par:'Paraliza',psn:'Envenena',tox:'Envenena gravemente',brn:'Quema',cnf:'Confunde'};
  // A quién alcanzan aunque esté escondido (Excavar, Buceo, Vuelo...) y cuáles le hacen el doble
  const ESCONDIDO={dig:['earthquake','magnitude','fissure'],dive:['surf','whirlpool'],sky:['gust','twister','thunder','hurricane','sky-uppercut','smack-down','thousand-arrows']},
    DOBLE_ESC=['earthquake','magnitude','surf','whirlpool','gust','twister'];
  const stats=o=>{const g={};for(const[k,v]of Object.entries(o))(g[v]=g[v]||[]).push(LB[k]);return Object.entries(g).map(([v,l])=>(v>0?'+':'−')+Math.abs(v)+' '+(l.length>1?l.slice(0,-1).join(', ')+' y '+l[l.length-1]:l[0])).join(', ')};
  const POT={peso:'Más fuerte cuanto más pesa el rival.',pesoRel:'Más fuerte cuanto más pesas tú que el rival.',gyro:'Más fuerte cuanto más lento eres que el rival.',electro:'Más fuerte cuanto más rápido eres que el rival.',
    flail:'Más fuerte cuantos menos PS te quedan.',castigo:'Más fuerte cuantas más subidas tenga el rival.',psRival:'Más fuerte cuantos más PS le quedan al rival.',hardpress:'Más fuerte cuantos más PS le quedan al rival.',psAtq:'Más fuerte cuantos más PS te quedan.',
    magnitud:'La potencia sale al azar, de 10 a 150.',presente:'La potencia sale al azar; a veces cura al rival.',stk:'Gasta la reserva: 100 de potencia por cada una.',brine:'Hace el doble si al rival le queda la mitad de los PS o menos.',fija:'',
    poder:'+20 de potencia por cada subida de estadísticas que tengas.',cutter:'Dobla su potencia cada vez que lo repites (hasta 160).',eco:'Más fuerte cada turno seguido que se usa (hasta 200).',lash:'Hace el doble si te acaban de bajar alguna estadística.',
    ira:'+50 de potencia por cada golpe recibido (hasta 350).',respetos:'+50 de potencia por cada compañero caído.',primero:'Hace el doble si el rival no acaba de atacar.',despues:'Hace el doble si el rival acaba de atacar.',fallo:'Hace el doble si tu ataque anterior falló.',
    aliado:'Hace el doble si acaba de caer un compañero.',eficaz:'Un tercio más si es súper eficaz.',sol:'Con sol pega un 50 % más en vez de debilitarse.',rollout:'Dobla su potencia cada turno que acierta.',pp:'Más fuerte cuantos menos PP le quedan.'};
  const REQ={any:'el rival tiene un estado alterado',psn:'el rival está envenenado',self:'tienes un estado alterado',par:'el rival está paralizado',slp:'el rival está dormido'};
  const CLIMA={sun:'sol',rain:'lluvia',sand:'tormenta de arena',hail:'granizo',snow:'nieve'},CAMPO={elec:'campo eléctrico',leaf:'campo de hierba',mist:'campo de niebla',psy:'campo psíquico'};

  function describe(m){   // solo ataques con daño: una frase por cada cosa que hace
    const o=[],s=m.sec||{},x=m.x||{},f=m.fx||{},p=(pct,t,v)=>pct>=100||!pct?v+' siempre.':`${pct} % de ${t}.`;
    if(m.dt)o.push(m.dt.k==='inv'?{dig:'Se mete bajo tierra',dive:'Se sumerge',sky:'Sube al cielo',ghost:'Desaparece'}[m.dt.v]+' un turno (casi nada le da) y ataca al siguiente.'
      :m.dt.foco?'Se concentra un turno y ataca al siguiente; si le hacen daño, pierde el ataque.':m.dt.quema?'Calienta el pico un turno y ataca al siguiente; si le tocan mientras tanto, quema.'
      :m.dt.trampa?'Prepara la trampa un turno; solo ataca si le dan un golpe físico.':'Se carga un turno y ataca al siguiente'+(m.dt.s?' ('+stats(m.dt.s)+' al cargar)':'')+(m.dt.sun?'; con sol, al momento':m.dt.rain?'; con lluvia, al momento':'')+'.');
    if(m.rep)o.push(m.key==='uproar'?'Ataca 3 turnos seguidos; nadie cerca puede dormirse.':m.rep.conf?'Ataca 2 o 3 turnos seguidos y acaba confuso.':'Ataca hasta 5 turnos seguidos mientras acierte.');
    if(f.k==='fijo')o.push({'sonic-boom':'Quita 20 PS siempre.','dragon-rage':'Quita 40 PS siempre.',psywave:'Quita entre medio nivel y nivel y medio de PS.'}[m.key]||'Quita tantos PS como tu nivel.');
    if(f.k==='mitad')o.push('Quita la mitad de los PS que le queden al rival.');if(f.k==='igualar')o.push('Deja al rival con los mismos PS que tú (si tiene más).');
    if(f.k==='ohko')o.push('Debilita de un golpe. Falla si el rival tiene más nivel que tú.');
    if(f.k==='kamik')o.push('El que lo usa se debilita.');if(f.k==='gambito')o.push('Quita tantos PS como te queden y te debilitas.');
    if(f.k==='dormido')o.push('Solo funciona si el rival está dormido.');if(f.k==='sinc')o.push('Solo afecta a quien comparte tipo contigo.');if(f.k==='ultimo')o.push('Solo funciona si ya has usado todos tus otros ataques.');
    if(f.k==='wb')o.push(f.tipo==='clima'?'Con clima cambia de tipo y hace el doble.':'Con un campo activo cambia de tipo y hace el doble.');
    if(f.k==='stat')o.push(f.od?'Se calcula con la Defensa del rival.':f.ua?'Usa el Ataque del rival.':f.as?'Usa tu Defensa en vez de tu Ataque.':'Usa tu Ataque o tu Ataque Especial, el que sea mayor.');
    if(f.k==='pot')o.push(f.f==='estado'?`Hace el doble si ${REQ[f.req]}.`:f.f==='danado'?(f.qui==='yo'?'Hace el doble si acaban de hacerte daño.':'Hace el doble si al rival ya le han hecho daño este turno.'):f.f==='terreno'?`Con ${CAMPO[f.te]} hace ${f.mul===2?'el doble':'un 50 % más'}.`:POT[f.f]||'');
    if(m.ramp)o.push('Tres golpes, cada uno más fuerte.');else if(x.equipo)o.push('Un golpe por cada miembro de tu equipo.');else if(m.hits)o.push(m.hits[0]===m.hits[1]?`Da ${m.hits[0]} golpes.`:`Da de ${m.hits[0]} a ${m.hits[1]} golpes.`);
    if(m.pr>0&&m.alc==='frente')o.push('Prioridad: llega a 2 casillas.');else if(m.pr>0)o.push('Prioridad.');
    if(x.primero)o.push('Solo funciona la primera vez contra cada rival.');if(x.siAtaca)o.push('Solo funciona si el rival acaba de usar un ataque con daño.');if(x.siPrioridad)o.push('Solo funciona si el rival acaba de usar un ataque con prioridad.');
    if(x.dormido)o.push('Solo funciona estando dormido.');if(x.baya)o.push('Solo funciona si te has comido una Baya en esta expedición.');if(x.noSeguido)o.push('No se puede usar dos veces seguidas.');
    if(x.critico)o.push('Siempre es crítico.');else if(m.cr)o.push('Suele ser crítico.');
    if(!m.acc&&!m.dt&&f.k!=='ohko')o.push('No falla nunca.');
    if(s.a)o.push(s.a==='trap'?'Lo atrapa: pierde PS y no puede moverse durante 5 turnos.':s.a==='net'?(x.losDos?'Ninguno de los dos puede moverse de la casilla durante 5 turnos.':'El rival no puede moverse de la casilla durante 5 turnos.'):s.a==='sil'?'El rival no puede usar ataques de sonido durante 2 turnos.':N1[s.a]?p(s.pa,N1[s.a],N3[s.a]):'');
    if(x.azar)o.push(`${x.pct} % de ${x.azar.map(k=>N1[k]).join(', ').replace(/, ([^,]*)$/,' o $1')}.`);
    if(s.f)o.push(p(s.f,'hacer retroceder','Hace retroceder'));
    if(s.so)o.push((s.ps<100?s.ps+' %: ':'')+stats(s.so)+' al rival.');if(s.ss)o.push((s.ps<100?s.ps+' %: ':'')+stats(s.ss)+' propio.'.replace('propio','para ti'));
    if(s.dr>0)o.push(`Recupera el ${s.dr} % del daño.`);if(s.dr<0)o.push(`Pierde PS: el ${-s.dr} % del daño que hace.`);
    if(s.sw==='yo')o.push('Después cambia su sitio con un compañero; si está solo, salta hacia atrás.');if(s.sw==='rival')o.push('Lanza al rival hasta 5 casillas hacia atrás.');
    if(s.x)o.push({spin:'Te libra de púas, ataduras y drenadoras.',rompe:'Rompe Reflejo, Pantalla de Luz y Velo Aurora.',smog:'Quita los cambios de estadísticas del rival.',baja:'Baja al suelo a los que vuelan: lo de Tierra les dará.',cura:'Cura la quemadura del rival.',terreno:m.key==='steel-roller'?'Solo funciona con un campo activo, y lo quita.':'Quita el campo activo.'}[s.x]);
    const T={recarga:'Después pierde un turno descansando.',choca:'Si falla, pierde la mitad de sus PS.',deja1:'Nunca deja al rival con menos de 1 PS.',ignora:'Ignora los cambios de estadísticas del rival.',rompeProt:'Atraviesa las protecciones y las rompe.',tarda:'Golpea dos turnos después.',
      robaStats:'Antes de pegar, le roba al rival sus subidas de estadísticas.',salpica:'Salpica a los rivales de al lado (1/16 de sus PS).',miTipo:'Es de tu mismo tipo.',roba:'Le roba un objeto al rival, si lleva alguno.',curaAliado:'Si no hay rival a tiro, cura la mitad de los PS a un compañero.',
      huye:'Hace el doble si el rival acaba de moverse.',coro:'Hace el doble si un compañero lo ha usado en este turno.',rabia:'Mientras lo repitas, cada golpe que recibas te sube el Ataque.',vulnerable:'Hasta tu próximo turno, recibes el doble de daño.',sal:'Cada 2 turnos le quita PS (el doble a Agua y Acero).',
      plasma:'Durante 2 turnos los ataques de tipo Normal son Eléctricos.',curaGrupo:'Cura los estados de tu grupo.',reinicia:'Quita los cambios de estadísticas de todos.',quitaCampo:'Quita el campo activo.',deshiela:'Te descongela.'};
    for(const k in T)if(x[k])o.push(T[k]);
    if(x.gasta)o.push(x.gasta===.25?'Pierde 1/4 de sus PS.':'Pierde la mitad de sus PS.');if(x.pierde)o.push(`Solo si eres de tipo ${x.pierde==='fire'?'Fuego':'Eléctrico'}, y dejas de serlo.`);
    if(x.tipo2)o.push('También cuenta como tipo Volador.');if(x.fuerte)o.push('Súper eficaz contra Agua.');if(x.dinero)o.push('Recoges monedas (5 por nivel).');if(x.alMatar)o.push('Si debilita al rival, +3 Ataque.');
    if(x.pareja)o.push('Hace el doble si se acaba de usar '+(x.pareja==='fusion-bolt'?'Rayo Fusión':'Llama Fusión')+'.');if(x.pp)o.push('Quita 3 PP al último ataque del rival.');if(x.campo)o.push('Un 50 % más con campo eléctrico.');if(x.gravedad)o.push('Un 50 % más con Gravedad.');
    if(x.pon)o.push(`Deja ${x.pon==='rocas'?'rocas':'púas'} alrededor del rival.`);if(x.siSubio)o.push(`Si al rival le ha subido alguna estadística este turno, lo ${x.siSubio==='cnf'?'confunde':'quema'}.`);
    if(x.vol==='seed')o.push('Planta drenadoras en el rival.');if(x.vol==='hblock')o.push('El rival no puede recuperar PS durante 2 turnos.');if(x.doble)o.push('A veces (30 %) hace el doble.');
    if(x.pone)o.push(x.pone==='lscreen'?'Pone Pantalla de Luz.':'Pone Reflejo.');if(x.cl)o.push('Trae '+CLIMA[x.cl]+'.');if(x.te)o.push('Pone '+CAMPO[x.te]+'.');if(x.subeGrupo)o.push(stats(x.subeGrupo)+' a tu grupo.');if(x.bajaTodos)o.push(stats(x.bajaTodos)+' a los rivales a la vista.');
    if(m.key==='thunder'||m.key==='hurricane')o.push('Con lluvia no falla; con sol acierta la mitad.');if(m.key==='blizzard')o.push('Con granizo o nieve no falla.');
    for(const[v,l]of Object.entries(ESCONDIDO))if(l.includes(m.key))o.push('Da a los que están '+{dig:'bajo tierra',dive:'sumergidos',sky:'en el cielo'}[v]+(DOBLE_ESC.includes(m.key)?', con el doble de daño.':'.'));
    return o.filter(Boolean).join(' ')||'Solo hace daño.';
  }
  const describeEstado=(m,tgt)=>{const e=m.ef,o=[],q=e.g?' a tu grupo':'';
    if(m.key==='rest')return'Recupera todos los PS y duerme 2 turnos.';
    if(e.h)o.push(m.key==='shore-up'?'Recupera la mitad de los PS (2/3 con tormenta de arena).':['morning-sun','synthesis','moonlight'].includes(m.key)?'Recupera la mitad de los PS (2/3 con sol, 1/4 con otro clima).':`Recupera ${e.h===.5?'la mitad':e.h===.25?'1/4':Math.round(e.h*100)+' %'} de los PS.`);
    if(e.s)o.push(stats(e.s)+(q||'')+'.'+(m.key==='growth'?' El doble con sol.':m.key==='defense-curl'?' Rodar y Bola Hielo harán el doble.':m.key==='autotomize'?' Pesa la mitad.':''));
    if(e.o)o.push(stats(e.o)+(m.alc==='sala'?' a los rivales a la vista.':' al rival.'));
    if(e.a)o.push(N3[e.a.k]+(m.alc==='sala'?' a los rivales a la vista.':' al rival.'));
    return o.join(' ')};

  // d = ataque de la PokéAPI; mv = lo que devuelve conv(d) (conversor.js)
  function convertir(d,mv){
    const key=d.name,tgt=(d.target||{}).name||'',X_=ESTADO[key],m={key,n:(d.names.find(x=>x.language.name==='es')||{name:key}).name,pp:d.pp||10,usable:false};
    if(!mv&&!X_)return m;
    const t=mv?mv.t:'normal',sta=!!X_||(mv&&mv.cat==='sta');
    Object.assign(m,{t,cat:sta?'sta':mv.cat,p:sta?0:d.power||mv.p||0,acc:d.accuracy||0});
    if(typeof SONIDO!=='undefined'&&SONIDO.includes(key))m.son=1;
    if(d.priority>0)m.pr=d.priority;
    if(!sta){   // con daño (potencia real de los juegos: el conversor la retoca para la arena)
      m.usable=m.p>0&&!NO.includes(key);
      m.alc=SALA.includes(tgt)?'sala':mv.cat==='phy'&&MELEE.includes(mv.sty)?'frente':mv.sty==='beam'?'rayo':'proyectil';
      if(key==='future-sight'||key==='doom-desire')m.alc='rayo';
      if(m.pr&&m.alc==='frente')m.rng=2;
      const sec=key in SEC?SEC[key]:mv.sec;if(sec)m.sec=sec;
      const hits=GOLPES[key]||mv.hits||((d.meta||{}).max_hits>1&&key!=='beat-up'?[d.meta.min_hits||d.meta.max_hits,d.meta.max_hits]:null);if(hits)m.hits=hits;
      const cr=(d.meta||{}).crit_rate||(CRITALTO.includes(key)?1:0);if(cr)m.cr=cr;
      const dt=DT2[key]||mv.dt;if(dt)m.dt=dt;if(mv.rep)m.rep=mv.rep;if(mv.ramp)m.ramp=1;
      if(key==='electro-shot')delete m.sec;   // el +1 At. Esp. es al cargar
      const fx=key==='trump-card'?{k:'pot',f:'pp'}:mv.fx;if(fx&&fx.k)m.fx=fx;
      if(EXTRA[key]&&Object.keys(EXTRA[key]).length)m.x=EXTRA[key];
      m.d=describe(m);
    }else{
      const YA=typeof ESTADOS_MD!=='undefined'?ESTADOS_MD:{};
      let ef;
      if(X_)ef={...X_[1]};
      else{const e=mv.ef||{},a=e.a&&YA[e.a.k]?{k:e.a.k,yo:e.a.yo}:null;ef={h:e.h,s:e.s,o:e.o,a};if(GRUPO.includes(tgt))ef.g=1;for(const k in ef)if(!ef[k])delete ef[k]}
      m.ef=ef;m.usable=!!X_||(!(typeof EFX!=='undefined'&&EFX[key])&&!!(ef.h||ef.s||ef.o||ef.a));
      m.alc=ef.todos?'sala':X_&&(ef.yo||ef.al||DESTINO_YO(ef)&&!ef.o||ef.cu||ef.cp===2)?'yo':YO.includes(tgt)?'yo':SALA.includes(tgt)?'sala':'frente';
      m.d=X_?X_[0]:m.usable?describeEstado(m,tgt):'Depende de habilidades u objetos equipados, que en las mazmorras no existen.';
    }
    if(!m.usable&&!sta)m.d='Depende de un objeto equipado, y en las mazmorras no existen.';
    return m;
  }
  return{VERSION,EXTRA,ESTADO,ESCONDIDO,DOBLE_ESC,convertir,CLIMA,CAMPO};
})();
if(typeof module!=='undefined')module.exports=AtaquesMD;
