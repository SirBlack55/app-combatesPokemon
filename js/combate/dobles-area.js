// 2v2 · ATAQUES EN ÁREA. Va DESPUÉS de dobles.js. Datos de qué ataques dan a varios: Pokémon Showdown (campo "target").
//  · AREA_RIV: dan a los DOS rivales. AREA_TODOS: a los dos rivales y TAMBIÉN al aliado (Terremoto, Surf, Explosión...).
//  · Como en los juegos, si alcanzan a más de uno hacen el 75 % a cada uno (AREA_CFG.mult).
//  · Funciona solo, con cualquier animación (también las custom): el golpe al objetivo se reparte a los demás afectados. Los archivos de ataques
//    no tienen que hacer nada; si quieren, pueden dibujar algo extra sobre los demás (opcional, solo visual).
//  · Los de estado en área (Gruñido, Malicioso, Paralizador...) también afectan a los dos rivales.
const AREA_CFG={mult:.75};
const AREA_RIV=new Set('acid air-cutter astral-barrage bleakwind-storm blizzard breaking-swipe bubble burning-jealousy clanging-scales clangorous-soulblaze core-enforcer dazzling-gleam diamond-storm disarming-voice dragon-energy electroweb eruption fiery-wrath glacial-lance glaciate heat-wave hyper-voice icy-wind incinerate lands-wrath make-it-rain matcha-gotcha mortal-spin muddy-water nihil-light origin-pulse overdrive powder-snow precipice-blades razor-leaf razor-wind relic-song rock-slide sandsear-storm shell-trap snarl splishy-splash springtide-storm struggle-bug swift thousand-arrows thousand-waves twister water-spout wildbolt-storm'.split(' ')),AREA_TODOS=new Set('boomburst brutal-swing bulldoze discharge earthquake explosion lava-plume magnitude mind-blown misty-explosion parabolic-charge petal-blizzard searing-shot self-destruct sludge-wave sparkling-aria surf synchronoise'.split(' '));
const AREA_EST_RIV=new Set('captivate cotton-spore dark-void growl heal-block leer poison-gas string-shot sweet-scent tail-whip venom-drench'.split(' ')),AREA_EST_TODOS=new Set('corrosive-gas teeter-dance'.split(' '));
// A quién más alcanza el golpe que va a "tg"
function alcanceArea(o,tg,k){const L=mons.filter(x=>x!==o&&x!==tg&&!x.dead&&!(x.enter>0)&&(x.side!==o.side||AREA_TODOS.has(k)||AREA_EST_TODOS.has(k)));return L}
{const h0=hit;hit=function(tg,dm,t,o,e){const k=o&&o.last&&o.last.key;
 if(!dob()||!k||!(AREA_RIV.has(k)||AREA_TODOS.has(k))||!tg||tg===o||(e&&e.area)||o.areaN===o.atkN)return h0(tg,dm,t,o,e);
 o.areaN=o.atkN;const L=alcanceArea(o,tg,k);if(!L.length)return h0(tg,dm,t,o,e);   // solo uno al alcance: daño normal
 const r=h0(tg,dm*AREA_CFG.mult,t,o,e);
 for(const x of L){if(x.dead)continue;imp(x.x,x.y,t,2.5);ring(x.x,x.y,TCOL[t]||'#fff',70,.4,5);h0(x,dm*AREA_CFG.mult,t,o,{...(e||{}),area:1})}
 return r}}
// (m.atkN, la cuenta de ataques para repartir una sola vez por ataque, la lleva dobles-ataques.js)
{const s0=applySt;applySt=function(m,tg,p){const r=s0(m,tg,p);
 if(dob()&&p&&!p._area&&tg&&tg!==m&&(AREA_EST_RIV.has(p.key)||AREA_EST_TODOS.has(p.key)))for(const x of alcanceArea(m,tg,p.key))if(!x.dead)s0(m,x,{...p,_area:1});
 return r}}
