// QUÉ ATAQUE APRENDE CADA POKÉMON Y A QUÉ NIVEL (las 1.025 especies). Lo usan la Aventura y el Mundo Misterioso.
// Generado por docs/datos/ataques-por-nivel.py con las tablas de la PokéAPI. Para cambiar lo que aprende uno se puede tocar su línea, pero al volver a generarlo se pierde.
// Una línea por Pokémon: su número y sus ataques, cada uno con el nivel delante. En la 19 (Rattata), 1tackle = Placaje desde el principio y 31double-edge = Doble Filo al nivel 31.
//   0 = lo aprende al evolucionar a él · * = no lo aprende solo, pero lo puede recordar desde ese nivel
//  · PorNivel.lista(19)          todos, en orden: [{n: nivel, k: clave, r: true si es de recordar}…]
//  · PorNivel.sabe(19,12)        las claves de los que ya puede tener a ese nivel, del más antiguo al más nuevo
//  · PorNivel.salvaje(19,5)      los que lleva uno salvaje, de un entrenador o recién conseguido: los cuatro últimos, sin perder nunca el que más pega de los que sabe
//  · PorNivel.mejores(19,12)     los cuatro que más le convienen de todos los que sabe
//  · PorNivel.nuevos(19,5,8)     los que aprende al pasar del nivel 5 al 8 · PorNivel.alEvolucionar(20) los que aprende al convertirse en Raticate
//  · PorNivel.siguiente(19,5)    el próximo: {n, k}, o null si ya no aprende más · PorNivel.pega('tackle') ¿hace daño por sí solo?
// sabe, salvaje, mejores, nuevos, alEvolucionar y siguiente admiten al final una función vale(clave): los ataques que no existen en un modo, allí no cuentan.
// Va DESPUÉS de pokeapi.js, pokedex.js y ataques-datos.js.
const PorNivel=(()=>{
const F=new Map(),H=new Map();for(const l of `1 1tackle 1growl 3vine-whip 6growth 9leech-seed 12razor-leaf 15poison-powder 15sleep-powder 18seed-bomb 21take-down 24sweet-scent 27synthesis 30worry-seed 33power-whip 36solar-beam
2 1tackle 1growl 3vine-whip 6growth 9leech-seed 12razor-leaf 15poison-powder 15sleep-powder 20seed-bomb 25take-down 30sweet-scent 35synthesis 40worry-seed 45power-whip 50solar-beam
3 0petal-blizzard 1tackle 1growl 3vine-whip 6growth 9leech-seed 12razor-leaf 15sleep-powder 15poison-powder 20seed-bomb 25take-down 30sweet-scent 37synthesis *39petal-dance 44worry-seed 51power-whip 58solar-beam
4 1scratch 1growl 4ember 8smokescreen 12dragon-breath 17fire-fang 20slash 24flamethrower 28scary-face 32fire-spin 36inferno 40flare-blitz
5 1scratch 1growl 4ember 8smokescreen 12dragon-breath 19fire-fang 24slash 30flamethrower 32fire-spin 37scary-face 48inferno 54flare-blitz
6 0air-slash 1scratch 1growl 4ember 8smokescreen 12dragon-breath 19fire-fang *24dragon-claw 24slash 30flamethrower *32heat-wave 39scary-face 46fire-spin 54inferno 62flare-blitz
7 1tackle 1tail-whip 3water-gun 6withdraw 9rapid-spin 12bite 15water-pulse 18protect 21rain-dance 24aqua-tail 27shell-smash 30iron-defense 33hydro-pump 36wave-crash
8 1tackle 1tail-whip 3water-gun 6withdraw 9rapid-spin 12bite 15water-pulse 20protect 25rain-dance 30aqua-tail 35shell-smash 40iron-defense 45hydro-pump 50wave-crash
9 0flash-cannon 1tackle 1tail-whip 3water-gun 6withdraw 9rapid-spin 12bite 15water-pulse 20protect 25rain-dance 30aqua-tail 35shell-smash 42iron-defense 49hydro-pump 56wave-crash
10 1tackle 1string-shot 9bug-bite
11 0harden 1tackle 1string-shot 9bug-bite
12 0gust 1harden 1tackle 1string-shot 4supersonic 8confusion 9bug-bite 12poison-powder 12stun-spore 12sleep-powder 16psybeam 20whirlwind 24air-slash 28safeguard 32bug-buzz 36tailwind 40rage-powder 44quiver-dance
13 1poison-sting 1string-shot 9bug-bite
14 0harden 1poison-sting 1string-shot 9bug-bite
15 0fury-attack 1string-shot 1harden 9bug-bite 11fury-cutter 14laser-focus 17poison-sting 20focus-energy 23venoshock 26assurance 29toxic-spikes 32pin-missile 35poison-jab 38agility 41endeavor 44fell-stinger
16 1tackle 5sand-attack 9gust 13quick-attack 17whirlwind 21twister 25feather-dance 29agility 33wing-attack 37roost 41tailwind 45aerial-ace 49air-slash 53hurricane
17 1tackle 5sand-attack 9gust 13quick-attack 17whirlwind 22twister 27feather-dance 32agility 37wing-attack 42roost 47tailwind 52aerial-ace 57air-slash 62hurricane
18 1tackle 5sand-attack 9gust 13quick-attack 17whirlwind 22twister 27feather-dance 32agility 38wing-attack 44roost 50tailwind 56aerial-ace 62air-slash 68hurricane
19 1tackle 1tail-whip 4quick-attack 7focus-energy 10bite 13laser-focus 16take-down 19assurance 22crunch 25sucker-punch 28super-fang 31double-edge 34endeavor
20 0scary-face 1tackle 1tail-whip 4quick-attack 7focus-energy 10bite 13laser-focus 16take-down 19assurance *20swords-dance 24crunch 29sucker-punch 34super-fang 39double-edge 44endeavor
21 1peck 1growl 4leer 8assurance 11fury-attack 15aerial-ace 18wing-attack 22take-down 25agility 29focus-energy 32roost 36drill-peck
22 1peck 1growl 4leer 8assurance 11fury-attack 15aerial-ace 18wing-attack *20pluck 23take-down 27agility 32focus-energy 36roost 41drill-peck 45drill-run
23 1wrap 1leer 4poison-sting 9bite 12glare 17screech 20acid 25swallow 25stockpile 25spit-up 28acid-spray 33sludge-bomb 36gastro-acid 38belch 41haze 44coil 49gunk-shot
24 0crunch 1wrap 1leer 4poison-sting 9bite 12glare 17screech *20fire-fang *20ice-fang *20thunder-fang 20acid 27swallow 27stockpile 27spit-up 32acid-spray 39sludge-bomb 44gastro-acid 48belch 51haze 56coil 63gunk-shot
25 1nuzzle 1nasty-plot 1charm 1sweet-kiss 1play-nice 1quick-attack 1tail-whip 1thunder-shock 1growl 4thunder-wave 8double-team 12electro-ball 16feint 20spark 24agility 28iron-tail 32discharge 36thunderbolt 40light-screen 44thunder
26 0thunder-punch 1nasty-plot 1charm 1sweet-kiss 1play-nice 1nuzzle 1quick-attack 1thunder-shock 1growl 1tail-whip 4thunder-wave 8double-team 12electro-ball 16feint 20spark 24agility 28iron-tail 32discharge 36thunderbolt 40light-screen 44thunder
27 1scratch 1defense-curl 3poison-sting 6sand-attack 9rollout 12fury-cutter 15rapid-spin 18bulldoze 21swift 24fury-swipes 27agility 30slash 33dig 36gyro-ball 39swords-dance 42sandstorm 45earthquake
28 1scratch 1defense-curl 3poison-sting 6sand-attack 9rollout 12fury-cutter 15rapid-spin 18bulldoze *21crush-claw 21swift 26fury-swipes 27agility 31sand-tomb 36slash 41dig 46gyro-ball 51swords-dance 56sandstorm 61earthquake
29 1growl 1poison-sting 5scratch 10tail-whip 15fury-swipes 20toxic-spikes 25double-kick 30bite 35helping-hand 40toxic 45flatter 50crunch 55earth-power
30 1growl 1poison-sting 5scratch 10tail-whip 15fury-swipes 22toxic-spikes 29double-kick 36bite 43helping-hand 50toxic 57flatter 64crunch 71earth-power
31 0superpower 1growl 1poison-sting 5scratch 10tail-whip 15fury-swipes 22toxic-spikes 29double-kick 36bite 43helping-hand 50toxic 57flatter 64crunch 71earth-power
32 1leer 1poison-sting 5peck 10focus-energy 15fury-attack 20toxic-spikes 25double-kick 30horn-attack 35helping-hand 40toxic 45flatter 50poison-jab 55earth-power
33 1leer 1poison-sting 5peck 10focus-energy 15fury-attack 22toxic-spikes 29double-kick 36horn-attack 43helping-hand 50toxic 57flatter 64poison-jab 71earth-power
34 0megahorn 1leer 1poison-sting 5peck 10focus-energy 15fury-attack 22toxic-spikes 29double-kick 36horn-attack 43helping-hand 50toxic 57flatter 64poison-jab 71earth-power
35 1pound 1growl 1sing 1defense-curl 1disarming-voice 1splash 1sweet-kiss 1charm 1copycat 4stored-power 8encore 12after-you 16life-dew 20metronome 24moonlight 28gravity 32meteor-mash 36follow-me 40cosmic-power 44moonblast 48healing-wish
36 1pound 1growl 1sing 1defense-curl 1disarming-voice 1splash 1sweet-kiss 1charm 1copycat 4stored-power 8encore 12after-you 16life-dew 20metronome 24moonlight 28gravity 32meteor-mash 36follow-me 40cosmic-power 44moonblast 48healing-wish
37 1tail-whip 1ember 4disable 8quick-attack 12spite 16incinerate 20confuse-ray 24will-o-wisp 28extrasensory 32flamethrower 36imprison 40fire-spin 44safeguard 48inferno 52fire-blast
38 1ember 1tail-whip 4disable 8quick-attack 12spite 16incinerate 20confuse-ray 24will-o-wisp 28extrasensory 32flamethrower 36imprison 40fire-spin 44safeguard 48inferno 52fire-blast
39 1disarming-voice 1copycat 1sweet-kiss 1defense-curl 1charm 1sing 1disable 1pound 4echoed-voice 8covet 12stockpile 12spit-up 12swallow 16round 20rest 24body-slam 28mimic 32gyro-ball 36hyper-voice 44double-edge
40 1copycat 1disarming-voice 1pound 1sweet-kiss 1defense-curl 1disable 1sing 1charm 4echoed-voice 8covet 12stockpile 12swallow 12spit-up 16round 20rest 24body-slam 28mimic 28play-rough 32gyro-ball 36hyper-voice 44double-edge
41 1absorb 1supersonic 5astonish 10mean-look 15poison-fang 20quick-guard 25air-cutter 30bite 35haze 40venoshock 45confuse-ray 50air-slash 55leech-life
42 1absorb 1supersonic 5astonish 10mean-look 15poison-fang *20screech 20quick-guard 27air-cutter 34bite 41haze 48venoshock 55confuse-ray 62air-slash 69leech-life
43 1absorb 1growth 4acid 8sweet-scent 12mega-drain 14poison-powder 16stun-spore 18sleep-powder 20giga-drain 24toxic 28moonblast 32grassy-terrain 36moonlight 40petal-dance
44 1absorb 1growth 4acid 8sweet-scent 12mega-drain 14poison-powder 16stun-spore 18sleep-powder 20giga-drain 26toxic 32moonblast 38grassy-terrain 44moonlight 50petal-dance
45 0petal-blizzard 1absorb 1growth 4acid 8sweet-scent 12mega-drain 14poison-powder 16stun-spore 18sleep-powder 20giga-drain 26toxic 32moonblast 38grassy-terrain 44moonlight 50petal-dance
46 1scratch 6stun-spore 6poison-powder 11absorb 17fury-cutter 22spore 27slash 33growth 38giga-drain 43aromatherapy 49rage-powder 54x-scissor
47 1scratch 6stun-spore 6poison-powder 11absorb 17fury-cutter *20cross-poison 22spore 29slash 37growth 44giga-drain 51aromatherapy 59rage-powder 66x-scissor
48 1tackle 1disable 5supersonic 11confusion 13poison-powder 17psybeam 23stun-spore 25bug-buzz 29sleep-powder 35leech-life 37zen-headbutt 41poison-fang 47psychic
49 0air-slash 1tackle 1disable 5supersonic 11confusion 13poison-powder 17psybeam *20quiver-dance 23stun-spore 25bug-buzz 29sleep-powder 37leech-life 41zen-headbutt 47poison-fang 55psychic
50 1scratch 1sand-attack 4growl 8astonish 12mud-slap 16bulldoze 20sucker-punch 24slash 28sandstorm 32dig 36earth-power 40earthquake 44fissure
51 0sand-tomb 1scratch 1sand-attack 4growl 8astonish 12mud-slap 16bulldoze *20night-slash 20sucker-punch *24tri-attack 24slash 30sandstorm 36dig 42earth-power 48earthquake 54fissure
52 1growl 1fake-out 4feint 8scratch 12pay-day 16bite 20taunt 24assurance 29fury-swipes 32screech 36slash 40nasty-plot 44play-rough
53 0power-gem 1growl 1fake-out 4feint 8scratch 12pay-day 16bite *20switcheroo 20taunt 24assurance 31fury-swipes 36screech 42slash 48nasty-plot 54play-rough
54 1scratch 1tail-whip 3water-gun 6confusion 9fury-swipes 12water-pulse 15disable 18zen-headbutt 21screech 24aqua-tail 27soak 30psych-up 34amnesia 39wonder-room
55 1scratch 1tail-whip 3water-gun 6confusion 9fury-swipes 12water-pulse 15disable 18zen-headbutt *20aqua-jet 21screech 24aqua-tail 27soak 30psych-up 36amnesia 40hydro-pump 45wonder-room
56 1scratch 1leer 1focus-energy 1covet 5fury-swipes 8low-kick 12seismic-toss 17swagger 22cross-chop 26assurance 29thrash 33close-combat 36screech 40stomping-tantrum 44outrage 48final-gambit
57 1covet 1scratch 1leer 1focus-energy 5fury-swipes 8low-kick 15seismic-toss 17swagger *20fling 22cross-chop 26assurance 30thrash 35rage-fist 39close-combat 44screech 48stomping-tantrum 53outrage 57final-gambit
58 1leer 1ember 4howl 8bite 12flame-wheel 16helping-hand 20agility 24fire-fang 28retaliate 32crunch 36take-down 40flamethrower 44roar 48play-rough 52reversal 56flare-blitz
59 0extreme-speed 1ember 1leer 4howl 8bite 12flame-wheel 16helping-hand 20agility 24fire-fang 28retaliate 32crunch 36take-down 40flamethrower 44roar 48play-rough 52reversal 56flare-blitz
60 1water-gun 1hypnosis 6pound 12mud-shot 18bubble-beam 24rain-dance 30body-slam 36earth-power 42hydro-pump 48belly-drum 54double-edge
61 1water-gun 1hypnosis 6pound 12mud-shot 18bubble-beam 24rain-dance 32body-slam 40earth-power 48hydro-pump 56belly-drum 66double-edge
62 0dynamic-punch 1water-gun 1hypnosis 6pound 12mud-shot 18bubble-beam 24rain-dance 32body-slam 40earth-power 48hydro-pump 56belly-drum 66double-edge
63 1teleport
64 0confusion 1teleport 5psybeam 10reflect 15ally-switch *20kinesis *20disable 20psycho-cut 25recover 30psyshock 35psychic 40role-play 45future-sight 50calm-mind
65 1confusion 1teleport 5psybeam 10reflect 15ally-switch *20kinesis *20disable 20psycho-cut 25recover 30psyshock 35psychic 40role-play 45future-sight 50calm-mind
66 1low-kick 1leer 4focus-energy 8revenge 12low-sweep 16knock-off 20scary-face 24vital-throw 29strength 32dual-chop 36bulk-up 40seismic-toss 44dynamic-punch 48cross-chop 52double-edge
67 1low-kick 1leer 4focus-energy 8revenge 12low-sweep 16knock-off 20scary-face 24vital-throw 31strength 36dual-chop 42bulk-up 48seismic-toss 54dynamic-punch 60cross-chop 66double-edge
68 1low-kick 1leer 4focus-energy 8revenge 12low-sweep 16knock-off *20wide-guard 20scary-face 24vital-throw 31strength 36dual-chop 42bulk-up 48seismic-toss 54dynamic-punch 60cross-chop 66double-edge
69 1vine-whip 7growth 11wrap 13sleep-powder 15poison-powder 17stun-spore 23acid 27knock-off 29sweet-scent 35gastro-acid 39razor-leaf 41poison-jab 47slam 52power-whip
70 1vine-whip 7growth 11wrap 13sleep-powder 15poison-powder 17stun-spore 24acid 29knock-off 32sweet-scent 39gastro-acid 44razor-leaf 47poison-jab 54slam 58power-whip
71 0leaf-storm 1vine-whip 7growth 11wrap 13sleep-powder 15poison-powder 17stun-spore 24acid 29knock-off 32sweet-scent 39gastro-acid 44razor-leaf 44leaf-blade 47poison-jab 54slam 58power-whip
72 1poison-sting 1water-gun 4acid 8wrap 12supersonic 16water-pulse 20screech 24bubble-beam 28hex 32acid-armor 36poison-jab 40surf 44sludge-wave 48hydro-pump
73 1poison-sting 1water-gun 4acid 8wrap 12supersonic 16water-pulse *20reflect-type 20screech 24bubble-beam 28hex 34acid-armor 40poison-jab 46surf 52sludge-wave 58hydro-pump
74 1tackle 1defense-curl 6rock-polish 10rollout 12bulldoze 16rock-throw 18smack-down 24self-destruct 28stealth-rock 30rock-blast 34earthquake 36explosion 40double-edge 42stone-edge
75 1tackle 1defense-curl 6rock-polish 10rollout 12bulldoze 16rock-throw 18smack-down 24self-destruct 30stealth-rock 34rock-blast 40earthquake 44explosion 50double-edge 54stone-edge
76 1tackle 1defense-curl 6rock-polish 10rollout 16rock-throw 18smack-down *20heavy-slam 22bulldoze 24self-destruct 30stealth-rock 34rock-blast 40earthquake 44explosion 50double-edge 54stone-edge
77 1tackle 1growl 5tail-whip 10ember 15flame-charge 20agility 25flame-wheel 30stomp 35fire-spin 41take-down 45inferno 50fire-blast 55flare-blitz
78 0smart-strike 1tackle 1growl 5tail-whip 10ember 15flame-charge *20quick-attack 20agility *24poison-jab 25flame-wheel 30stomp 35fire-spin *39megahorn 43take-down 49inferno 56fire-blast 63flare-blitz
79 1tackle 1curse 3growl 6water-gun 9yawn 12confusion 15disable 18water-pulse 21headbutt 24zen-headbutt 27amnesia 30surf 33slack-off 36psychic 39psych-up 42rain-dance 45heal-pulse
80 1tackle 1curse 3growl 6water-gun 9yawn 12confusion 15disable 18water-pulse *20withdraw 21headbutt 24zen-headbutt 27amnesia 30surf 33slack-off 36psychic 41psych-up 46rain-dance 51heal-pulse
81 1tackle 1thunder-shock 4supersonic 8thunder-wave 12electro-ball 16gyro-ball 20spark 24screech 28magnet-rise 32flash-cannon 36discharge 40metal-sound 44light-screen 48lock-on 52zap-cannon
82 0tri-attack 1tackle 1thunder-shock 4supersonic 8thunder-wave 12electro-ball 16gyro-ball *20electric-terrain 20spark 24screech 28magnet-rise 34flash-cannon 40discharge 46metal-sound 52light-screen 58lock-on 64zap-cannon
83 1peck 1sand-attack 5leer 10fury-cutter 15cut 20aerial-ace 25air-cutter 30knock-off 35false-swipe 40slash 45swords-dance 50air-slash 55leaf-blade 60agility 65brave-bird
84 1growl 1peck 5quick-attack 9fury-attack 14pluck 19double-hit 23agility 27uproar 30acupressure 33swords-dance 36drill-peck 39endeavor 43thrash
85 0tri-attack 1growl 1peck 5quick-attack 12fury-attack 15pluck 19double-hit 23agility 27uproar 30acupressure 34swords-dance 38drill-peck 43endeavor 50thrash
86 1headbutt 3growl 7charm 11icy-wind 13encore 17ice-shard 21rest 23aqua-ring 27aurora-beam 31aqua-jet 33brine 37take-down 41dive 43aqua-tail 47ice-beam 51safeguard 53snowscape
87 0sheer-cold 1headbutt 3growl 7charm 11icy-wind 13encore 17ice-shard 21rest 23aqua-ring 27aurora-beam 31aqua-jet 33brine 39take-down 45dive 49aqua-tail 55ice-beam 61safeguard 65snowscape
88 1pound 1poison-gas 4harden 7mud-slap 12disable 15sludge 18mud-shot 21minimize 26toxic 29sludge-bomb 32sludge-wave 37screech 40gunk-shot 43acid-armor 46belch 48memento
89 1pound 1poison-gas 4harden 7mud-slap 12disable 15sludge 18mud-shot 21minimize 26toxic 29sludge-bomb 32sludge-wave 37screech 40gunk-shot 46acid-armor 52belch 57memento
90 1tackle 1water-gun 4withdraw 8ice-shard 12leer 16whirlpool 20supersonic 24aurora-beam 28protect 32razor-shell 36iron-defense 40ice-beam 44shell-smash 48hydro-pump
91 0icicle-spear 1water-gun 1tackle 4withdraw 8ice-shard 12leer 16whirlpool *20toxic-spikes *20spikes 20supersonic 24aurora-beam *26icicle-crash 28protect 32razor-shell 36iron-defense 40ice-beam 44shell-smash 48hydro-pump
92 1confuse-ray 1lick 4hypnosis 8mean-look 12payback 16spite 20curse 24hex 28night-shade 32sucker-punch 36dark-pulse 40shadow-ball 44destiny-bond 48dream-eater
93 0shadow-punch 1confuse-ray 1lick 4hypnosis 8mean-look 12payback 16spite 20curse 24hex 30night-shade 36sucker-punch 42dark-pulse 48shadow-ball 54destiny-bond 60dream-eater
94 1shadow-punch 1confuse-ray 1lick 4hypnosis 8mean-look 12payback 16spite *20reflect-type *20perish-song 20curse 24hex 30night-shade 36sucker-punch 42dark-pulse 48shadow-ball 54destiny-bond 60dream-eater
95 1tackle 1harden 1bind 1rock-throw 4smack-down 8rock-polish 12dragon-breath 16curse 20rock-slide 24screech 28sand-tomb 32stealth-rock 36slam 40sandstorm 44dig 48iron-tail 52stone-edge 56double-edge
96 1pound 1hypnosis 5disable 9confusion 13headbutt 17poison-gas 21psybeam 25psych-up 29zen-headbutt 33swagger 37psychic 41nasty-plot 45psyshock 49future-sight
97 1pound 1hypnosis 5disable 9confusion 13headbutt 17poison-gas *20switcheroo 21psybeam 25psych-up 32zen-headbutt 37swagger 42psychic 47nasty-plot 51psyshock 56future-sight
98 1water-gun 1leer 4harden 8metal-claw 12mud-shot 16protect 20bubble-beam 24stomp 29flail 32razor-shell 36slam 40swords-dance 44crabhammer 48guillotine
99 1water-gun 1leer 4harden 8metal-claw 12mud-shot 16protect *20wide-guard 20bubble-beam 24stomp 31flail *35hammer-arm 36razor-shell 42slam 48swords-dance 54crabhammer 60guillotine
100 1charge 1tackle 4thunder-shock 6eerie-impulse 9spark 11rollout 13screech 16charge-beam 20swift 22electro-ball 26self-destruct 29light-screen 34magnet-rise 37discharge 41explosion 46gyro-ball 50mirror-coat
101 1charge 1tackle 4thunder-shock 6eerie-impulse 9spark 11rollout 13screech 16charge-beam *20magnetic-flux 20swift 22electro-ball 26self-destruct 29light-screen 36magnet-rise 41discharge 47explosion 54gyro-ball 58mirror-coat
102 1absorb 1hypnosis 5reflect 10leech-seed 15mega-drain 20confusion 25synthesis 30bullet-seed 35giga-drain 40extrasensory 45uproar 50worry-seed 55solar-beam
103 0stomp 1hypnosis 1absorb 5reflect 10leech-seed 15mega-drain 20confusion *24seed-bomb *24psyshock 25synthesis 30bullet-seed 35giga-drain *39wood-hammer 40extrasensory *41leaf-storm 45uproar 50worry-seed 55solar-beam
104 1mud-slap 1growl 4tail-whip 8false-swipe 12headbutt 16retaliate 20fling 24stomping-tantrum 29bone-rush 32focus-energy 36endeavor 40bonemerang 44thrash 48double-edge
105 1mud-slap 1growl 4tail-whip 8false-swipe 12headbutt 16retaliate 20fling 24stomping-tantrum 31bone-rush 36focus-energy 42endeavor 48bonemerang 54thrash 60double-edge
106 0brick-break 1fake-out 1tackle 1helping-hand 1focus-energy 1low-sweep 4double-kick 8low-kick 12endure 16sucker-punch 21wide-guard 24blaze-kick 28feint 32mega-kick 36close-combat 40reversal 44high-jump-kick 50axe-kick
107 0drain-punch 1feint 1tackle 1helping-hand 1fake-out 1focus-energy 4mach-punch 8vacuum-wave 12detect 16bullet-punch 21quick-guard 24thunder-punch 24ice-punch 24fire-punch 28agility 32mega-punch 36close-combat 40counter 44focus-punch
108 1lick 1defense-curl 6rollout 12supersonic 18wrap 24disable 30stomp 36knock-off 42screech 48slam 54power-whip 60belly-drum
109 1tackle 1poison-gas 4smog 8smokescreen 12clear-smog 16assurance 20sludge 24haze 28self-destruct 32sludge-bomb 36toxic 40belch 44explosion 48memento 52destiny-bond
110 0double-hit 1tackle 1poison-gas 4smog 8smokescreen 12clear-smog 16assurance 20sludge 24haze 28self-destruct *32heat-wave 32sludge-bomb 38toxic 44belch 50explosion 56memento 62destiny-bond
111 1tackle 1tail-whip 5smack-down 10bulldoze 15horn-attack 20scary-face 25stomp 30rock-blast 35drill-run 40take-down 45earthquake 50stone-edge 55megahorn 60horn-drill
112 0hammer-arm 1tackle 1tail-whip 5smack-down 10bulldoze 15horn-attack 20scary-face 25stomp 30rock-blast 35drill-run 40take-down 47earthquake 54stone-edge 61megahorn 68horn-drill
113 1charm 1copycat 1covet 1disarming-voice 1sweet-kiss 1pound 1defense-curl 4tail-whip 8echoed-voice 12life-dew 16sing 20fling 24take-down 28heal-pulse 32helping-hand 36light-screen 40double-edge 44soft-boiled 48last-resort 52healing-wish
114 1absorb 1bind 4stun-spore 8growth 12mega-drain 16vine-whip 20poison-powder 24ancient-power 28knock-off 32giga-drain 36sleep-powder 40slam 44tickle 48power-whip 52ingrain 56grassy-terrain
115 1pound 1tail-whip 4growl 8fake-out 12bite 16stomp 20focus-energy 24headbutt 28sucker-punch 32double-hit 36crunch 40endure 44reversal 48outrage 52last-resort
116 1leer 1water-gun 5smokescreen 10twister 15focus-energy 20dragon-breath 25bubble-beam 30agility 35water-pulse 40dragon-pulse 45hydro-pump 50dragon-dance 55rain-dance
117 1leer 1water-gun 5smokescreen 10twister 15focus-energy 20dragon-breath 25bubble-beam 30agility 37water-pulse 44dragon-pulse 51hydro-pump 58dragon-dance 65rain-dance
118 1peck 1tail-whip 5supersonic 10water-pulse 15horn-attack 20agility 25aqua-ring 30flail 35waterfall 40soak 45megahorn 50horn-drill
119 1peck 1tail-whip 5supersonic 10water-pulse 15horn-attack 20agility 25aqua-ring 30flail 37waterfall 44soak 51megahorn 58horn-drill
120 1tackle 1harden 4water-gun 8confuse-ray 12rapid-spin 16minimize 20swift 24psybeam 28brine 32light-screen 36power-gem 40psychic 44surf 48recover 52cosmic-power 56hydro-pump
121 1tackle 1harden 4water-gun 8confuse-ray 12rapid-spin 16minimize 20swift 24psybeam 28brine 32light-screen 36power-gem 40psychic 44surf 48recover 52cosmic-power 56hydro-pump
122 1quick-guard 1wide-guard 1power-swap 1guard-swap 1pound 1copycat 1baton-pass 1encore 12confusion 16role-play 20protect 24recycle 28psybeam 32mimic 36light-screen 36reflect 36safeguard 40sucker-punch 44dazzling-gleam 48psychic 52teeter-dance
123 1leer 1quick-attack 4fury-cutter 8false-swipe 12wing-attack 16double-team 20double-hit 24slash 28focus-energy 32agility 36air-slash 40x-scissor 44swords-dance
124 1sweet-kiss 1lick 1pound 1powder-snow 1copycat 12confusion 16covet 20sing 24fake-tears 28ice-punch 34psychic 40lovely-kiss 46mean-look 52perish-song 58blizzard
125 1leer 1thunder-shock 1quick-attack 1charge 12swift 16shock-wave 20thunder-wave 24screech 28thunder-punch 34discharge 40low-kick 46thunderbolt 52light-screen 58thunder 64giga-impact
126 1leer 1ember 1smokescreen 1smog 12clear-smog 16flame-wheel 20confuse-ray 24scary-face 28fire-punch 34lava-plume 40low-kick 46flamethrower 52sunny-day 58fire-blast 64hyper-beam
127 1vice-grip 1harden 4focus-energy 8bind 12seismic-toss 16bug-bite 20storm-throw 24double-hit 28vital-throw 32x-scissor 36strength 40swords-dance 44submission 48guillotine 52superpower
128 1tackle 1tail-whip 5work-up 10payback 15assurance 20horn-attack 25scary-face 30zen-headbutt 35raging-bull 40rest 45swagger 50thrash 55double-edge 60giga-impact
129 1splash 15tackle 25flail
130 0bite 1splash 4whirlpool 8ice-fang 12brine 15tackle 16scary-face *20leer *20twister 21waterfall 24crunch 25flail 28rain-dance 32aqua-tail 36dragon-dance 40hydro-pump 44hurricane 48thrash 52hyper-beam
131 1growl 1water-gun 5sing 10mist 15life-dew 20ice-shard 25confuse-ray 30water-pulse 35brine 40body-slam 45ice-beam 50rain-dance 55hydro-pump 60perish-song 65sheer-cold
132 1transform
133 1tackle 1tail-whip 1growl 1helping-hand 1covet 5sand-attack 10quick-attack 15baby-doll-eyes 20swift 25bite 30copycat 35baton-pass 40take-down 45charm 50double-edge 55last-resort
134 0water-gun 1tackle 1tail-whip 1growl 1covet 1helping-hand 5sand-attack 10quick-attack 15baby-doll-eyes 20swift 20haze 25bite 25water-pulse 30copycat 30aurora-beam 35baton-pass 35aqua-ring 40take-down 40muddy-water 45charm 45acid-armor 50double-edge 50hydro-pump 55last-resort
135 0thunder-shock 1helping-hand 1covet 1growl 1tail-whip 1tackle 5sand-attack 10quick-attack 15baby-doll-eyes 20swift 20thunder-wave 25bite 25double-kick 30copycat 30thunder-fang 35baton-pass 35pin-missile 40take-down 40discharge 45charm 45agility 50double-edge 50thunder 55last-resort
136 0ember 1tackle 1tail-whip 1growl 1covet 1helping-hand 5sand-attack 10quick-attack 15baby-doll-eyes 20swift 20smog 25bite 30copycat 30fire-fang 35baton-pass 35fire-spin 40take-down 40lava-plume 45charm 45scary-face 50double-edge 50flare-blitz 55last-resort
137 1tackle 1conversion 5recycle 10magnet-rise 15thunder-shock 20psybeam 25conversion-2 30agility 35recover 40discharge 45tri-attack 50double-edge 55lock-on 60zap-cannon
138 1bind 1withdraw 5rollout 10sand-attack 15water-gun 20leer 25mud-shot 30ancient-power 35brine 41protect 45rock-blast 50surf 55shell-smash 60hydro-pump
139 0crunch 1bind 1withdraw 5rollout 10sand-attack 15water-gun 20leer 25mud-shot 30ancient-power 35brine 43protect 49rock-blast 56surf 63shell-smash 70hydro-pump
140 1absorb 1harden 5scratch 10sand-attack 15aqua-jet 20leer 25mud-shot 30ancient-power 35brine 41protect 45leech-life 50liquidation 55metal-sound 60stone-edge
141 0slash 1absorb 1harden 5scratch 10sand-attack 15aqua-jet *20night-slash *20feint 20leer 25mud-shot 30ancient-power 35brine 43protect 49leech-life 56liquidation 63metal-sound 70stone-edge
142 1bite 1ancient-power 5supersonic 10wing-attack 15scary-face 20rock-slide 25roar 30crunch 35iron-head 40take-down 45stone-edge 50agility 55hyper-beam 60giga-impact
143 1tackle 1swallow 1screech 1defense-curl 1metronome 1lick 1fling 1recycle 1stockpile 1flail 1covet 1block 12yawn 16bite 20snore 20sleep-talk 20rest 24crunch 28body-slam 32heavy-slam 36amnesia 40high-horsepower 43last-resort 44hammer-arm 48belly-drum 52belch 56giga-impact
144 1gust 1mist 5powder-snow 10reflect 15ice-shard 20agility 25ancient-power 30tailwind 35freeze-dry 40roost 45ice-beam 50snowscape 55hurricane 60haze 65blizzard 70sheer-cold
145 1peck 1thunder-wave 5thunder-shock 10light-screen 15pluck 20agility 25ancient-power 30charge 35drill-peck 40roost 45discharge 50rain-dance 55thunder 60detect 65magnetic-flux 70zap-cannon
146 1gust 1leer 5ember 10safeguard 15wing-attack 20agility 25ancient-power 30incinerate 35air-slash 40roost 45heat-wave 50sunny-day 55hurricane 60endure 65overheat 70sky-attack
147 1wrap 1leer 5twister 10thunder-wave 15dragon-tail 20agility 25slam 31aqua-tail 35dragon-rush 40safeguard 45rain-dance 50dragon-dance 55outrage 60hyper-beam
148 1wrap 1leer 5twister 10thunder-wave 15dragon-tail 20agility 25slam 33aqua-tail 39dragon-rush 46safeguard 53rain-dance 60dragon-dance 67outrage 74hyper-beam
149 0hurricane 1wrap 1leer 5twister 10thunder-wave 15dragon-tail *20roost *20wing-attack 20agility *21fire-punch *21thunder-punch *24extreme-speed 25slam 33aqua-tail 39dragon-rush 46safeguard 53rain-dance 62dragon-dance 67outrage 80hyper-beam
150 1disable 1confusion 1swift 1life-dew 8ancient-power 16psycho-cut 24safeguard 32amnesia 40aura-sphere 48psychic 56power-swap 56guard-swap 64mist 72psystrike 80recover 88future-sight
151 1pound 1reflect-type 10amnesia 20baton-pass 30ancient-power 40life-dew 50nasty-plot 60metronome 70imprison 80transform 90aura-sphere 100psychic
152 1tackle 1growl 6razor-leaf 9poison-powder 12synthesis 17reflect 20magical-leaf 23leech-seed 28sweet-scent 31light-screen 34body-slam 39safeguard 42giga-drain 45solar-beam
153 1tackle 1growl 6razor-leaf 9poison-powder 12synthesis 18reflect 22magical-leaf 26leech-seed 32sweet-scent 36light-screen 40body-slam 46safeguard 50giga-drain 54solar-beam
154 0petal-dance 1tackle 1growl 6razor-leaf 9poison-powder 12synthesis 18reflect 22magical-leaf 26leech-seed *28petal-blizzard 34sweet-scent 40light-screen 46body-slam 54safeguard 60giga-drain 65solar-beam
155 1tackle 1leer 6smokescreen 10ember 13quick-attack 19flame-wheel 22defense-curl 28flame-charge 31swift 37lava-plume 40flamethrower 46inferno 49rollout 55double-edge 58overheat 64eruption
156 1tackle 1leer 6smokescreen 10ember 13quick-attack 20flame-wheel 24defense-curl 31swift 35flame-charge 42lava-plume 46flamethrower 53inferno 57rollout 64double-edge 68overheat 75eruption
157 1tackle 1leer 6smokescreen 10ember 13quick-attack *20gyro-ball 20flame-wheel 24defense-curl 31swift 35flame-charge 43lava-plume 48flamethrower 56inferno 61rollout 64double-edge 74overheat 75eruption
158 1scratch 1leer 6water-gun 9bite 13scary-face 19ice-fang 22flail 27crunch 30slash 33screech 37thrash 41aqua-tail 45superpower 50hydro-pump
159 1scratch 1leer 6water-gun 13bite 15scary-face 21ice-fang 24flail 30crunch 34slash 37screech 42thrash 47aqua-tail 50superpower 55hydro-pump
160 1scratch 1leer 6water-gun 13bite 15scary-face *20agility 21ice-fang 24flail 32crunch 37slash 44screech 51thrash 59aqua-tail 65superpower 70hydro-pump
161 1scratch 4defense-curl 7quick-attack 13fury-swipes 16helping-hand 19follow-me 25slam 28rest 31sucker-punch 36amnesia 39baton-pass 42double-edge 47hyper-voice
162 0agility 1scratch 4defense-curl 7quick-attack 13fury-swipes 17helping-hand *20coil 21follow-me 28slam 32rest 36sucker-punch 42amnesia 46baton-pass 50double-edge 56hyper-voice
163 1growl 1peck 3tackle 6echoed-voice 9confusion 12reflect 15defog 18air-slash 21extrasensory 24take-down 27uproar 30roost 33moonblast 36hypnosis 39dream-eater
164 1growl 1peck 3tackle 6echoed-voice 9confusion 12reflect 15defog 18air-slash 23extrasensory 28take-down 33uproar 38roost *43sky-attack 43moonblast 48hypnosis 53dream-eater
165 1tackle 5supersonic 8swift 12light-screen 12reflect 12safeguard 15mach-punch 19roost 22struggle-bug 26baton-pass 29agility 33bug-buzz 36air-slash 40double-edge
166 1tackle 5supersonic 8swift 12light-screen 12reflect 12safeguard 15mach-punch 20roost 24struggle-bug 29baton-pass 33agility 38bug-buzz 42air-slash 47double-edge
167 1poison-sting 1string-shot 5absorb 8infestation 12scary-face 15night-shade 19shadow-sneak 22fury-swipes 26sucker-punch 29agility 33pin-missile 36psychic 40poison-jab 44cross-poison 47sticky-web 51toxic-thread
168 0swords-dance 1poison-sting 1string-shot 5absorb 8infestation 12scary-face 15night-shade 19shadow-sneak *20fell-stinger *20bug-bite *20focus-energy 23fury-swipes 28sucker-punch 31agility 35pin-missile 41psychic 46poison-jab 50cross-poison 54sticky-web 59toxic-thread
169 0cross-poison 1absorb 1supersonic 5astonish 10mean-look 15poison-fang *20tailwind *20toxic *20screech 20quick-guard 27air-cutter 34bite 41haze 48venoshock 55confuse-ray 62air-slash 69leech-life
170 1supersonic 1water-gun 4electro-ball 8thunder-wave 12bubble-beam 16confuse-ray 20spark 24charge 28discharge 32aqua-ring 36flail 40take-down 44hydro-pump
171 0swallow 0spit-up 0stockpile 1supersonic 1water-gun 4electro-ball 8thunder-wave 12bubble-beam 16confuse-ray *20eerie-impulse 20spark 24charge 30discharge 36aqua-ring 42flail 48take-down 54hydro-pump
172 1tail-whip 1thunder-shock 4play-nice 8sweet-kiss 12nuzzle 16nasty-plot 20charm
173 1pound 1splash 1copycat 4sing 8sweet-kiss 12disarming-voice 16encore 20charm
174 1pound 1sing 1copycat 4defense-curl 8sweet-kiss 12disarming-voice 16disable 20charm
175 1growl 1pound 4sweet-kiss 8life-dew 12charm 16ancient-power 20yawn 24metronome 28after-you 32double-edge 36safeguard 40follow-me 44baton-pass 48last-resort 52wish
176 0fairy-wind 1growl 1pound 1sweet-kiss 1life-dew 12charm 16ancient-power 20yawn 24metronome 28after-you 32double-edge 36safeguard 40follow-me 44baton-pass 48last-resort 52wish
177 1peck 1leer 5stored-power 10teleport 15confuse-ray 20night-shade 26psycho-shift 30power-swap 35guard-swap 35psychic 40wish 45future-sight
178 0air-slash 1peck 1leer 5stored-power 10teleport 15confuse-ray *20tailwind 20night-shade 28psycho-shift 34power-swap 35guard-swap 41psychic 48wish 55future-sight
179 1tackle 1growl 4thunder-wave 8thunder-shock 11cotton-spore 15charge 18take-down 22electro-ball 25confuse-ray 29power-gem 32discharge 36cotton-guard 39dazzling-gleam 43light-screen 46thunder
180 1tackle 1growl 8thunder-shock 9thunder-wave 11cotton-spore 16charge 20take-down 25electro-ball 29confuse-ray 34power-gem 38discharge 43cotton-guard 47dazzling-gleam 52light-screen 56thunder
181 0thunder-punch 1tackle 1growl 8thunder-shock 9thunder-wave 11cotton-spore 16charge *20magnetic-flux 20take-down *21fire-punch 25electro-ball *26dragon-pulse 29confuse-ray 35power-gem *39zap-cannon 40discharge 46cotton-guard 51dazzling-gleam 57light-screen 62thunder
182 0petal-blizzard 1absorb 1growth 4acid 8sweet-scent 12mega-drain 14poison-powder 16stun-spore 18sleep-powder 20giga-drain *20quiver-dance 26toxic 32moonblast 38grassy-terrain 44moonlight 50petal-dance
183 1tackle 1helping-hand 1tail-whip 1water-gun 1rollout 1defense-curl 6bubble-beam 9charm 15bounce 19aqua-tail 21play-rough 24slam 24aqua-ring 27rain-dance 30hydro-pump 33double-edge 36superpower
184 1tackle 1helping-hand 1tail-whip 1water-gun 1rollout 1defense-curl 6bubble-beam 9charm 15bounce 21aqua-tail 24slam 25play-rough 30aqua-ring 35rain-dance 40hydro-pump 45double-edge 50superpower
185 0slam 1copycat 1flail 1fake-tears 1rock-throw 12block 16mimic 20rock-tomb 24tearful-look 28sucker-punch 32rock-slide 35stone-edge 35hammer-arm 36low-kick 39wood-hammer 40counter 44double-edge 48head-smash
186 0bounce 1water-gun 1hypnosis 6pound 12mud-shot 18bubble-beam 24rain-dance 32body-slam 40earth-power 48hydro-pump 56belly-drum 66double-edge
187 1splash 1tackle 4tail-whip 6absorb 8fairy-wind 10poison-powder 10stun-spore 10sleep-powder 12bullet-seed 15synthesis 19leech-seed 22mega-drain 24acrobatics 27cotton-spore 29u-turn 32giga-drain 35bounce 38memento
188 1splash 4tail-whip 6absorb 8tackle 10fairy-wind 12poison-powder 12stun-spore 12sleep-powder 15synthesis 15bullet-seed 20leech-seed 24mega-drain 28acrobatics 31cotton-spore 34u-turn 37giga-drain 41bounce 44memento
189 1splash 4tail-whip 6absorb 8tackle 10fairy-wind 12poison-powder 12stun-spore 12sleep-powder 15synthesis 15bullet-seed 20leech-seed 24mega-drain 30acrobatics 35cotton-spore 39u-turn 43giga-drain 49bounce 55memento
190 1scratch 1tail-whip 4sand-attack 8astonish 11baton-pass 15tickle 18fury-swipes 22swift 25screech 29agility 32double-hit 36fling 39nasty-plot 43last-resort
191 1tackle 1growth 7absorb 10mega-drain 16razor-leaf 19worry-seed 22giga-drain 25endeavor 28synthesis 31solar-beam 34double-edge 36sunny-day 39seed-bomb
192 1tackle 1growth 4ingrain 7absorb 10mega-drain 13leech-seed 16razor-leaf 19worry-seed *20pound 22giga-drain 25endeavor 25bullet-seed 28synthesis 28petal-dance 31solar-beam 34double-edge 39seed-bomb 39sunny-day 43leaf-storm 50petal-blizzard
193 1tackle 6quick-attack 11double-team 14air-cutter 17detect 22supersonic 27uproar 30bug-bite 33ancient-power 38hypnosis 43wing-attack 46screech 49u-turn 54air-slash 57bug-buzz
194 1tail-whip 1water-gun 4rain-dance 8mud-shot 12mist 12haze 16slam 21yawn 24aqua-tail 28muddy-water 32amnesia 36toxic 40earthquake
195 1tail-whip 1water-gun 4rain-dance 8mud-shot 12mist 12haze 16slam 23yawn 28aqua-tail 34muddy-water 40amnesia 46toxic 52earthquake
196 0confusion 1tackle 1tail-whip 1growl 1covet 1helping-hand 5sand-attack 10quick-attack 15baby-doll-eyes 20swift 25bite 25psybeam 30copycat 30morning-sun 35baton-pass 35power-swap 40take-down 40psychic 45charm 45psych-up 50double-edge 50future-sight 55last-resort
197 0snarl 1tackle 1tail-whip 1growl 1covet 1helping-hand 5sand-attack 10quick-attack 15baby-doll-eyes 20swift 20confuse-ray 25bite 25assurance 30copycat 30moonlight 35baton-pass 35guard-swap 40take-down 40dark-pulse 45charm 45screech 50double-edge 50mean-look 55last-resort
198 1peck 1astonish 5gust 11haze 15wing-attack 21night-shade 25assurance 31taunt 35mean-look 40foul-play 50sucker-punch 55torment 60quash
199 1curse 1tackle 3growl 6water-gun 9yawn 12confusion 15disable 18water-pulse *20nasty-plot *20swagger 21headbutt 24zen-headbutt *24power-gem 27amnesia 30surf 33slack-off 36psychic 39psych-up 42rain-dance 45heal-pulse
200 1growl 1confusion 10astonish 14confuse-ray 19mean-look 23hex 28psybeam 32pain-split 37payback 41shadow-ball 46perish-song 50power-gem
201 1hidden-power
202 0counter 0mirror-coat 0safeguard 0destiny-bond 1splash 1charm 1encore 1amnesia
203 1tackle 1growl 1astonish 1power-swap 1guard-swap 5confusion 10assurance 14stomp 19psybeam 23agility 28double-hit 32twin-beam 37crunch 41baton-pass 46nasty-plot 50psychic
204 1tackle 1protect 9bug-bite 17rapid-spin 20rollout 23curse 24self-destruct 28take-down 28spikes 31payback 34explosion 39iron-defense 42gyro-ball 45double-edge
205 0heavy-slam 1protect 1tackle 9bug-bite 17rapid-spin *20magnet-rise *20toxic-spikes 20rollout 23curse 24self-destruct 28take-down 28spikes 32payback 36explosion *39zap-cannon 42iron-defense 46gyro-ball 50double-edge
206 1defense-curl 1flail 4mud-slap 8rollout 12glare 16screech 20ancient-power 24drill-run 28yawn 32hyper-drill 36roost 40dragon-rush 44coil 48double-edge 52endeavor
207 1poison-sting 4sand-attack 7harden 10knock-off 13quick-attack 16fury-cutter 19poison-tail 22acrobatics 27slash 30u-turn 35screech 40x-scissor 45crabhammer 50swords-dance
208 1tackle 1harden 1bind 1rock-throw 4smack-down 8rock-polish 8autotomize 12dragon-breath 16curse *20thunder-fang *20ice-fang *20fire-fang 20rock-slide *24crunch 24screech 28sand-tomb 32stealth-rock 36slam 40sandstorm 44dig 48iron-tail 52stone-edge 56double-edge 60magnet-rise
209 1tackle 1tail-whip 1growl 1scary-face 1charm 1thunder-fang 1ice-fang 1fire-fang 7bite 13lick 19headbutt 25roar 31last-resort 37play-rough 43payback 49crunch
210 1tackle 1tail-whip 1growl 1ice-fang 1scary-face 1fire-fang 1charm 1thunder-fang 7bite 13lick 19headbutt 27roar 35last-resort *39outrage 43play-rough 51payback 59crunch
211 1tackle 1poison-sting 4harden 8water-gun 12fell-stinger 16minimize 20spikes 24brine 28poison-jab 32pin-missile 36toxic-spikes 40stockpile 40spit-up 44toxic 48aqua-tail 52acupressure 56destiny-bond
212 0bullet-punch 1leer 1quick-attack 4fury-cutter 8false-swipe 12wing-attack 12metal-claw 16double-team 20double-hit 24slash 28focus-energy 32agility 32iron-defense 36air-slash 36iron-head 40x-scissor 44swords-dance
213 1withdraw 1wrap 5rollout 10struggle-bug 15rock-throw 20safeguard 25rest 30bug-bite 35power-split 35guard-split 40rock-slide 45gastro-acid 50sticky-web 55power-trick 60stone-edge 65shell-smash
214 1tackle 1leer 1arm-thrust 5fury-attack 10endure 15aerial-ace 20horn-attack 25counter 30brick-break 35pin-missile 40throat-chop 45thrash 50swords-dance 55megahorn 60close-combat
215 1scratch 1leer 6taunt 12quick-attack 18metal-claw 24icy-wind 30fury-swipes 36hone-claws 42beat-up 48agility 54screech 60slash
216 1scratch 1lick 1covet 1fling 1baby-doll-eyes 8fury-swipes 13payback 17sweet-scent 22slash 25play-nice 29play-rough 33charm 37rest 37snore 41thrash
217 1fling 1baby-doll-eyes 1scratch 1lick 1covet 8fury-swipes 13payback 17sweet-scent *20leer *20fake-tears 22slash 25play-nice 29play-rough 33charm 35scary-face 41rest 41snore 48high-horsepower 56thrash 64hammer-arm
218 1smog 1yawn 6ember 8rock-throw 13harden 20clear-smog 22ancient-power 27incinerate 29rock-slide 34lava-plume 36amnesia 41body-slam 43recover 48flamethrower 50earth-power
219 0shell-smash 1smog 1yawn 6ember 8rock-throw 13harden 20clear-smog 22ancient-power 27incinerate 29rock-slide 34lava-plume 36amnesia 43body-slam 47recover 50earth-power 54flamethrower
220 1tackle 1mud-slap 5powder-snow 10flail 15ice-shard 20mist 25endure 30icy-wind 35amnesia 40take-down 45earthquake 50blizzard
221 0ice-fang 1tackle 1mud-slap 5powder-snow 10flail 15ice-shard *20ancient-power 20mist 25endure 30icy-wind 37amnesia 44take-down 51earthquake 58blizzard 65thrash
222 1tackle 1harden 5water-gun 10aqua-ring 15endure 20ancient-power 25bubble-beam 30flail 35life-dew 40power-gem 45earth-power 50recover 55mirror-coat
223 1water-gun 1helping-hand 4water-pulse 8focus-energy 12psybeam 16aurora-beam 20bubble-beam 24lock-on 28bullet-seed 32ice-beam 36hydro-pump 40soak 44hyper-beam
224 0octazooka 1helping-hand 1water-gun 4water-pulse 8focus-energy 12psybeam 16aurora-beam *20rock-blast *20wrap 20bubble-beam 24lock-on 30bullet-seed 36ice-beam *39gunk-shot 42hydro-pump 48soak 54hyper-beam
225 1present 25drill-peck
226 1psybeam 1bullet-seed 1roost 1tackle 1water-gun 1supersonic 1wing-attack 12water-pulse 16wide-guard 20agility 24bubble-beam 28headbutt 32air-slash 36aqua-ring 40bounce 44take-down 48hydro-pump
227 1leer 1peck 4sand-attack 8fury-attack 12metal-claw 16agility 20wing-attack 24slash 28steel-wing 32payback 36drill-peck 40metal-sound 44spikes 48iron-defense 52brave-bird
228 1leer 1ember 4howl 8smog 13roar 16bite 20incinerate 25beat-up 28fire-fang 32torment 37comeuppance 40foul-play 44flamethrower 49crunch 52nasty-plot 56inferno
229 1leer 1ember 4howl 8smog 13roar 16bite *20thunder-fang 20incinerate 26beat-up 30fire-fang 35torment 41comeuppance 45foul-play 50flamethrower 52nasty-plot 56crunch 62inferno
230 1leer 1water-gun 5smokescreen 10twister 15focus-energy *20whirlpool *20yawn 20dragon-breath 25bubble-beam 30agility 37water-pulse 44dragon-pulse 51hydro-pump 58dragon-dance 65rain-dance 72wave-crash
231 1tackle 1growl 1defense-curl 6flail 10rollout 15bulldoze 19endure 24slam 28take-down 33charm 37last-resort 42double-edge
232 0fury-attack 1tackle 1growl 1defense-curl 6flail 6rapid-spin 10rollout 15bulldoze 15assurance 19endure 19knock-off *20horn-attack *20thunder-fang *20fire-fang 24slam 28take-down 30stomping-tantrum 33charm 37last-resort 37scary-face 42double-edge 43earthquake 50giga-impact
233 1tackle 1conversion 5recycle 10magnet-rise 15thunder-shock *20defense-curl 20psybeam 25conversion-2 30agility 35recover 40discharge 45tri-attack 50double-edge 55lock-on 60zap-cannon 60hyper-beam
234 1tackle 3leer 7astonish 10hypnosis 13stomp 16sand-attack 21take-down 23confuse-ray 27calm-mind 32role-play 37zen-headbutt 49imprison 55double-edge
235 1sketch
236 1tackle 1focus-energy 1fake-out 1helping-hand
237 0triple-kick 1tackle 1feint 1helping-hand 1focus-energy 1fake-out 4quick-attack 8gyro-ball 12detect 16rapid-spin 21wide-guard 21quick-guard 24sucker-punch 28agility 32dig 36close-combat 40counter 44endeavor
238 1lick 1pound 4powder-snow 8copycat 12confusion 16covet 20sing 24fake-tears 28ice-punch 32psychic 36sweet-kiss 40mean-look 44perish-song 48blizzard
239 1leer 1quick-attack 4thunder-shock 8charge 12swift 16shock-wave 20thunder-wave 24screech 28thunder-punch 32discharge 36low-kick 40thunderbolt 44light-screen 48thunder
240 1leer 1smog 4ember 8smokescreen 12clear-smog 16flame-wheel 20confuse-ray 24scary-face 28fire-punch 32lava-plume 36low-kick 40flamethrower 44sunny-day 48fire-blast
241 1tackle 1growl 5rollout 10defense-curl 15stomp 20heal-bell 25headbutt 30zen-headbutt 35milk-drink 40body-slam 45play-rough 50charm 55high-horsepower
242 1charm 1copycat 1covet 1disarming-voice 1sweet-kiss 1pound 1defense-curl 4tail-whip 8echoed-voice 12life-dew 16sing 20fling 24take-down 28heal-pulse 32helping-hand 36light-screen 40double-edge 44soft-boiled 48last-resort 52healing-wish
243 1leer 1charge 1thunder-shock 1quick-attack 6spark 12bite 18calm-mind 24extreme-speed 24roar 30thunder-fang 36howl 42crunch 48extrasensory 54discharge 60reflect 66rain-dance 72thunder 78zap-cannon
244 1stomp 1leer 1ember 1smokescreen 6flame-wheel 12bite 18calm-mind 24roar 30fire-fang 36scary-face 42crunch 48extrasensory 54lava-plume 60swagger 66sunny-day 72fire-blast 78eruption
245 1gust 1leer 1mist 1water-gun 6water-pulse 12bite 18calm-mind 24roar 30ice-fang 36tailwind 42crunch 48extrasensory 54surf 60mirror-coat 66rain-dance 72hydro-pump 78blizzard
246 1tackle 1leer 3rock-throw 6payback 9bite 12scary-face 15rock-slide 18stomping-tantrum 21screech 24smack-down 27crunch 31earthquake 33stone-edge 36thrash 39sandstorm 42hyper-beam
247 0iron-defense 1tackle 1leer 3rock-throw 6payback 9bite 12scary-face 15rock-slide 18stomping-tantrum 21screech 24smack-down 27crunch 33earthquake 37stone-edge 42thrash 47sandstorm 52hyper-beam
248 1tackle 1leer 1iron-defense 3rock-throw 6payback 9bite 12scary-face 15rock-slide 18stomping-tantrum *20fire-fang *20ice-fang *20thunder-fang 21screech *24dark-pulse 24smack-down 27crunch 33earthquake 37stone-edge 42thrash 47sandstorm 52hyper-beam 59giga-impact
249 1gust 1whirlwind 1ancient-power 1weather-ball 9mist 18safeguard 27calm-mind 36extrasensory 45recover 54aeroblast 63rain-dance 72hydro-pump 81future-sight 90sky-attack
250 1gust 1whirlwind 1ancient-power 1weather-ball 9life-dew 18safeguard 27calm-mind 36extrasensory 45recover 54sacred-fire 63sunny-day 72fire-blast 81future-sight 90sky-attack 99overheat
251 1confusion 1heal-bell 10magical-leaf 20baton-pass 30ancient-power 40life-dew 50leech-seed 60recover 70future-sight 80healing-wish 90leaf-storm 100perish-song
252 1pound 1leer 3leafage 6quick-attack 9mega-drain 12detect 15quick-guard 18assurance 21giga-drain 24slam 27double-team 30energy-ball 33screech 36endeavor 39leaf-storm
253 1pound 1leer 3leafage 6quick-attack 9mega-drain 12detect 15quick-guard 20assurance 25giga-drain 30energy-ball 30slam 35double-team 40leaf-blade 45screech 50endeavor 55leaf-storm
254 1pound 1leer 3leafage 6quick-attack 9mega-drain 12detect 15quick-guard 20assurance 25giga-drain 30energy-ball 30slam 35double-team 40leaf-blade 45screech 50endeavor 56leaf-storm
255 1scratch 1growl 3ember 6quick-attack 9flame-charge 12detect 15sand-attack 18aerial-ace 21slash 24bounce 27focus-energy 30flamethrower 33feather-dance 36reversal 39flare-blitz
256 0double-kick 1scratch 1growl 3ember 6quick-attack 9flame-charge 12detect 15sand-attack 20aerial-ace 25slash 30flamethrower 30bounce 33feather-dance 35focus-energy 40blaze-kick 45bulk-up 50reversal 55flare-blitz
257 1scratch 1double-kick 1growl 3ember 6quick-attack 9flame-charge 12detect 15sand-attack 20aerial-ace 25slash 30flamethrower 30bounce 33feather-dance 35focus-energy 40blaze-kick 45bulk-up 50reversal 56flare-blitz 63brave-bird
258 1tackle 1growl 3water-gun 6rock-smash 9rock-throw 12protect 15supersonic 18water-pulse 21rock-slide 24take-down 27amnesia 30surf 33screech 36endeavor 39hydro-pump
259 0mud-shot 1tackle 1growl 3water-gun 6rock-smash 9rock-throw 12protect 15supersonic 20water-pulse 25rock-slide 30surf 30take-down 35amnesia 40muddy-water 45screech 50endeavor 55hydro-pump
260 1tackle 1growl 1mud-shot 3water-gun 6rock-smash 9rock-throw 12protect 15supersonic 20water-pulse 25rock-slide 30surf 30take-down 35amnesia 42muddy-water 49screech 56endeavor 63hydro-pump
261 1tackle 4howl 7sand-attack 10bite 13leer 16roar 19swagger 22assurance 25scary-face 28taunt 31crunch 34yawn 36take-down 40sucker-punch 44play-rough
262 0snarl 1tackle 7sand-attack 10bite 13howl 13leer 16roar *20fire-fang *20ice-fang *20thunder-fang *20thief 20swagger 24assurance 28scary-face 31crunch 36taunt 44yawn 48take-down 52sucker-punch 56play-rough
263 1tackle 1growl 3sand-attack 6tail-whip 9covet 12headbutt 15baby-doll-eyes 18pin-missile 21rest 24take-down 27fling 30flail 33belly-drum 36double-edge
264 0slash 1tackle 1growl 3sand-attack 6tail-whip 9covet 12headbutt 15baby-doll-eyes 15hone-claws 18pin-missile 18fury-swipes *20switcheroo 23rest 28take-down 33fling 38flail 43belly-drum 48double-edge
265 1tackle 1string-shot 5poison-sting 15bug-bite
266 0harden 1tackle 1string-shot 5poison-sting 15bug-bite
267 0gust 1tackle 1string-shot 1harden 5poison-sting 12absorb 15bug-bite 15stun-spore 17morning-sun 20air-cutter 22mega-drain 25leech-life 27attract 30whirlwind 32giga-drain 35bug-buzz 37protect 40quiver-dance
268 0harden 1tackle 1string-shot 5poison-sting 15bug-bite
269 0gust 1tackle 1string-shot 1harden 5poison-sting 12confusion 15bug-bite 15poison-powder 17moonlight 20venoshock 22psybeam 25leech-life 27light-screen 30whirlwind 32toxic 35bug-buzz 37protect 40quiver-dance
270 1growl 1astonish 3absorb 6water-gun 9mist 12mega-drain 16flail 20bubble-beam 24leech-seed 28giga-drain 33rain-dance 38zen-headbutt 43energy-ball
271 1growl 1astonish 3absorb 6water-gun 9mist 12mega-drain 16flail 18fury-swipes *20teeter-dance *20knock-off *20fake-out 24bubble-beam 30leech-seed 33rain-dance 36giga-drain 50zen-headbutt 57energy-ball 64hydro-pump
272 1growl 1astonish 3absorb 6water-gun 9mist 12mega-drain 16flail 18fury-swipes *20teeter-dance *20knock-off *20fake-out 24bubble-beam 30leech-seed 33rain-dance 36giga-drain 50zen-headbutt 57energy-ball 64hydro-pump
273 1tackle 1harden 3absorb 6astonish 9growth 12rollout 15mega-drain 18payback 21headbutt 24sunny-day 27synthesis 30sucker-punch 33explosion
274 0razor-leaf 1tackle 1harden 3absorb 6astonish 9growth 12rollout 18mega-drain *20swagger *20air-cutter *20fake-out *20torment 21headbutt 24payback 30synthesis 33explosion 36sunny-day 43extrasensory 50sucker-punch 57leaf-blade
275 0razor-leaf 1tackle 1harden 3absorb 6astonish 9growth 12rollout 18mega-drain *20swagger *20fake-out *20torment *20air-cutter 21headbutt 24payback 30synthesis 33explosion 36sunny-day *37hurricane 43extrasensory 50sucker-punch 57leaf-blade
276 1peck 1growl 5focus-energy 9quick-attack 13wing-attack 17double-team 21aerial-ace 25quick-guard 29agility 33air-slash 37endeavor 41brave-bird 45reversal
277 1peck 1growl 5focus-energy 9quick-attack 13wing-attack 17double-team *20pluck 21aerial-ace 27quick-guard 33agility 39air-slash 45endeavor 51brave-bird 57reversal
278 1growl 1water-gun 5quick-attack 10supersonic 15wing-attack 20water-pulse 26agility 30air-slash 35mist 40roost 45hurricane
279 1growl 1water-gun 5quick-attack 10supersonic 15wing-attack *20tailwind *20protect *20soak 20water-pulse 26agility 28stockpile 28spit-up 28swallow 30air-slash 34fling 41mist 48roost 55hurricane 62hydro-pump
280 1growl 1disarming-voice 3double-team 6confusion 9hypnosis 12draining-kiss 15teleport 18psybeam 21life-dew 24charm 27calm-mind 30psychic 33heal-pulse 36dream-eater 39future-sight
281 1growl 1disarming-voice 3double-team 6confusion 9hypnosis 12draining-kiss 15teleport 18psybeam 23life-dew 28charm 33calm-mind 38psychic 43heal-pulse 48dream-eater 53future-sight
282 0dazzling-gleam 1growl 1disarming-voice 3double-team 6confusion 9hypnosis 12draining-kiss 15teleport 18psybeam *20misty-terrain *20healing-wish *21mystical-fire 23life-dew 28charm 28wish 35calm-mind 42psychic 43heal-pulse 49moonblast 56dream-eater 63future-sight
283 1water-gun 6quick-attack 9sweet-scent 14soak 17bubble-beam 22agility 25mist 25haze 35baton-pass 38sticky-web
284 1water-gun 6quick-attack 9sweet-scent 14soak 17bubble-beam 17gust *20whirlwind 22agility 22scary-face 22air-cutter 25mist 25haze 26stun-spore 32air-slash 35baton-pass 38sticky-web 38giga-drain 44bug-buzz 52quiver-dance
285 1tackle 1absorb 5stun-spore 8leech-seed 12mega-drain 15headbutt 19poison-powder 26giga-drain 29growth 33toxic 36seed-bomb 40spore
286 0mach-punch 1tackle 1absorb 5stun-spore 8leech-seed 12mega-drain 15headbutt 19poison-powder 19feint 22counter 26giga-drain 28force-palm 29growth 33toxic 33worry-seed 39brick-break 40spore 44seed-bomb 50dynamic-punch 55focus-punch
287 1scratch 1yawn 6encore 9slack-off 14headbutt 17amnesia 22covet 25throat-chop 30counter 33flail 38play-rough
288 1yawn 1scratch 6encore 9slack-off 14headbutt 14fury-swipes 17amnesia 17endure *20focus-energy 22covet 23slash 27throat-chop *28uproar 33flail 33counter 37focus-punch 38play-rough 43reversal
289 0swagger 1scratch 1yawn 6encore 9slack-off 14headbutt 14fury-swipes 17endure 17amnesia *20focus-energy *20sucker-punch 23slash 23covet 27throat-chop *28uproar 33counter 37focus-punch 38play-rough 39flail 43reversal 45fling 52mega-kick 63hammer-arm
290 1sand-attack 1scratch 5harden 10false-swipe 15mud-slap 21absorb 25metal-claw 30fury-swipes 35mind-reader 40dig
291 0double-team 0screech 0fury-cutter 1sand-attack 1scratch 5harden 10false-swipe 15mud-slap 15agility *20baton-pass *20aerial-ace 23absorb 25metal-claw 29bug-bite 36fury-swipes 40dig 43mind-reader 50slash 57swords-dance 64x-scissor
292 1scratch 1sand-attack 5harden 10false-swipe 15mud-slap 15confuse-ray *20shadow-claw *20grudge 23absorb 25metal-claw 29shadow-sneak 36fury-swipes 40dig 43mind-reader 50shadow-ball 57spite 64phantom-force
293 1astonish 1pound 5echoed-voice 10howl 15rest 15sleep-talk 21stomp 25roar 30supersonic 35uproar 40screech 45hyper-voice
294 0bite 1astonish 1pound 5echoed-voice 10howl 15rest 15sleep-talk 23stomp 29roar 36supersonic 43uproar 50screech 57hyper-voice
295 0crunch 1bite 1astonish 1pound 5echoed-voice 10howl 15rest 15sleep-talk *20ice-fang *20fire-fang *20thunder-fang 23stomp 29roar 36supersonic 45uproar 54screech 63hyper-voice 72boomburst 81hyper-beam
296 1tackle 1focus-energy 4sand-attack 7arm-thrust 10fake-out 13force-palm 16whirlwind 19knock-off 22bulk-up 25belly-drum 28detect 31seismic-toss 34focus-punch 37endure 40close-combat 43reversal 46heavy-slam
297 1tackle 1focus-energy 4sand-attack 7arm-thrust 10fake-out 13force-palm 16whirlwind 19knock-off *20brine 22bulk-up 26belly-drum 30detect 34seismic-toss 38focus-punch 42endure 46close-combat 50reversal 54heavy-slam 60headlong-rush
298 1tail-whip 1water-gun 1splash 3helping-hand 6bubble-beam 9charm 15bounce 24slam
299 1tackle 4harden 7block 10rock-throw 13thunder-wave 16rest 19spark 22rock-slide 25power-gem 28rock-blast 31discharge 34sandstorm 37earth-power 40stone-edge 43zap-cannon 43lock-on
300 1fake-out 1growl 1tail-whip 4tackle 7sing 10attract 13disarming-voice 16fury-swipes 19copycat 22payback 25charm 31facade 34covet 37heal-bell 40double-edge 43baby-doll-eyes 46play-rough
301 1fake-out 1growl 1tail-whip 4tackle 7sing 10attract 13disarming-voice 16fury-swipes 19copycat 22payback 25charm 31facade 34covet 37heal-bell 40double-edge 43baby-doll-eyes 46play-rough
302 1scratch 1leer 3astonish 9shadow-sneak 12fake-out 15disable 18detect 21night-shade 24fury-swipes 27knock-off 30quash 33shadow-claw 36mean-look 39power-gem 42zen-headbutt 45shadow-ball 48foul-play
303 1astonish 1growl 4fairy-wind 8baton-pass 12bite 16stockpile 16swallow 16spit-up 20sucker-punch 24iron-defense 28crunch 32sweet-scent 36iron-head 40taunt 44fake-tears 48play-rough
304 1tackle 1harden 4metal-claw 8rock-tomb 12roar 16headbutt 20protect 24rock-slide 28iron-head 33metal-sound 36take-down 40autotomize 44iron-tail 48iron-defense 52heavy-slam 56double-edge 60metal-burst
305 1tackle 1harden 4metal-claw 8rock-tomb 12roar 16headbutt 20protect 24rock-slide 28iron-head 35metal-sound 40take-down 46autotomize 52iron-tail 58iron-defense 64heavy-slam 70double-edge 76metal-burst
306 1tackle 1harden 4metal-claw 8rock-tomb 12roar 16headbutt 20protect 24rock-slide 28iron-head 35metal-sound 40take-down 48autotomize 56iron-tail 64iron-defense 72heavy-slam 80double-edge 88metal-burst
307 1confusion 1work-up 9detect 12endure 15feint 17force-palm 20psybeam 23calm-mind 25zen-headbutt 28high-jump-kick 31psych-up 33acupressure 36power-trick 39reversal 41recover 44counter
308 1work-up 1confusion 9detect 12endure 15feint 17force-palm 20psybeam *21fire-punch *21ice-punch *21thunder-punch 23calm-mind 25zen-headbutt 28high-jump-kick 31psych-up 33acupressure 36power-trick 39reversal 47recover 53counter 53axe-kick
309 1tackle 1thunder-wave 4leer 8howl 12quick-attack 16shock-wave 20bite 24thunder-fang 28roar 32discharge 36charge 40wild-charge 44thunder
310 1tackle 1thunder-wave 4leer 8howl 12quick-attack 16shock-wave *20fire-fang 20bite 24thunder-fang 30roar 36discharge 42charge 48wild-charge 54thunder 60electric-terrain
311 1quick-attack 1play-nice 1growl 1thunder-wave 4helping-hand 7spark 10encore 13switcheroo 16swift 19electro-ball 22copycat 26charge 31discharge 34baton-pass 37agility 40last-resort 43thunder 46nasty-plot 49entrainment
312 1quick-attack 1play-nice 1growl 1thunder-wave 4helping-hand 7spark 10encore 13switcheroo 16swift 19electro-ball 22copycat 26charge 31discharge 34baton-pass 37agility 40last-resort 43thunder 46nasty-plot 49entrainment
313 1tackle 5double-team 8confuse-ray 12quick-attack 15struggle-bug 19moonlight 22tail-glow 26protect 29zen-headbutt 33helping-hand 36bug-buzz 40play-rough 43double-edge 47infestation
314 1tackle 1play-nice 5sweet-scent 9charm 12quick-attack 15struggle-bug 19moonlight 22wish 26encore 29flatter 33zen-headbutt 36helping-hand 40bug-buzz 43play-rough 47infestation
315 0poison-sting 1absorb 1growth 1stun-spore 1worry-seed 5mega-drain 10leech-seed 15magical-leaf 20toxic-spikes 25sweet-scent 30giga-drain 35synthesis 40toxic 45petal-blizzard 50aromatherapy 55ingrain 60petal-dance
316 1pound 5yawn 8poison-gas 10sludge 12amnesia 17acid-spray 20encore 25toxic 28stockpile 28spit-up 28swallow 33sludge-bomb 36gastro-acid 41belch 44pain-split 49gunk-shot
317 0body-slam 1pound 5yawn 8poison-gas 10sludge 12amnesia 17acid-spray 20encore 25toxic 30stockpile 30spit-up 30swallow 37sludge-bomb 42gastro-acid 44pain-split 49gunk-shot 49belch
318 1aqua-jet 1leer 4poison-fang 8focus-energy 12scary-face 16bite 20ice-fang 24screech 28swagger 32crunch 36agility 40liquidation 44take-down
319 0slash 1aqua-jet 1leer 4poison-fang 8focus-energy 12scary-face 16bite *20night-slash 20ice-fang 24screech 28swagger 34crunch 40agility 46liquidation 52take-down
320 1splash 3growl 6astonish 12water-gun 15mist 18water-pulse 21heavy-slam 24brine 27whirlpool 30dive 33bounce 36body-slam 39rest 42amnesia 45hydro-pump 48water-spout
321 1splash 3growl 6astonish 12water-gun 15mist 18water-pulse *20soak *20noble-roar 21heavy-slam 24brine 27whirlpool 30dive 33bounce 36body-slam 39rest 44amnesia 49hydro-pump 54water-spout
322 1tackle 1growl 5ember 8focus-energy 12bulldoze 15incinerate 19amnesia 22lava-plume 26earth-power 29curse 31take-down 40earthquake 43flamethrower 47double-edge
323 0rock-slide 1tackle 1growl 5ember 8focus-energy 12bulldoze 15incinerate 19amnesia *20fissure 22lava-plume 26earth-power 29curse 31take-down 39yawn 43flamethrower *45eruption 46earthquake 47double-edge
324 1ember 1smog 4withdraw 8rapid-spin 12smokescreen 16clear-smog 20flame-wheel 24protect 28lava-plume 32body-slam 36iron-defense 40flamethrower 44curse 48heat-wave 52amnesia 56inferno 60shell-smash 64eruption
325 1splash 7confusion 10growl 14psybeam 18psych-up 22confuse-ray 29rest 29power-gem 33snore 38psyshock 40payback 44psychic 50bounce
326 0teeter-dance 1splash 7confusion 10growl 14psybeam 18psych-up 22confuse-ray 26zen-headbutt 29power-gem 35rest 35snore *39belch 42psyshock 46payback 52psychic 60bounce
327 1tackle 5copycat 10teeter-dance 14psybeam 19hypnosis 23body-slam 28sucker-punch 37uproar 41psych-up 46double-edge 50flail 55thrash
328 1sand-attack 1astonish 8bite 12mud-slap 16sand-tomb 20bulldoze 24dig 28crunch 32sandstorm 36earth-power 40earthquake 44superpower 48fissure
329 0dragon-breath 1astonish 1sand-attack 8bite 12mud-slap 16sand-tomb 20bulldoze 20dragon-tail 24dig 24screech 28crunch 28bug-buzz 32sandstorm 38earth-power 44superpower 44earthquake 48fissure 50uproar 56dragon-rush 62boomburst
330 0dragon-claw 1astonish 1sand-attack 1dragon-breath 8bite 12mud-slap 16sand-tomb *20supersonic 20bulldoze 20dragon-tail 24dig 24screech 28crunch 28bug-buzz 32sandstorm 38earth-power 44superpower 44earthquake 48fissure 52uproar 60dragon-rush 68boomburst
331 1poison-sting 1leer 4absorb 7growth 10leech-seed 13sand-attack 16bullet-seed 19power-trip 22ingrain 26payback 30spikes 34sucker-punch 38pin-missile 42energy-ball 46cotton-spore 50sandstorm 54destiny-bond
332 0spiky-shield 1poison-sting 1leer 4absorb 7growth 10leech-seed 13sand-attack 16bullet-seed 19power-trip 22ingrain 26payback 30spikes 35sucker-punch 38pin-missile 44energy-ball 49cotton-spore 54destiny-bond 54sandstorm
333 1growl 1peck 4disarming-voice 8mist 12fury-attack 16round 20dragon-breath 24safeguard 28sing 32cotton-guard 36take-down 40moonblast 44perish-song
334 0dragon-pulse 1growl 1peck 4disarming-voice 8mist 12fury-attack 16round *20pluck 20dragon-breath 24safeguard 28sing 32cotton-guard 38take-down 44moonblast 50perish-song 56sky-attack
335 1scratch 1leer 5quick-attack 8fury-cutter 12metal-claw 15hone-claws 19slash 22power-trip 26crush-claw 29false-swipe 33switcheroo 36detect 40x-scissor 43taunt 47swords-dance 50close-combat
336 1wrap 1swagger 4bite 6lick 9poison-tail 11feint 14screech 19glare 21poison-fang 24venoshock 29gastro-acid 31poison-jab 34haze 39crunch 41belch 44coil 46sludge-bomb
337 1moonlight 1tackle 1harden 1confusion 1rock-throw 5hypnosis 10rock-polish 15rock-slide 20psyshock 25cosmic-power 30psychic 32moonblast 35stone-edge 40future-sight 45magic-room 50explosion
338 1morning-sun 1tackle 1harden 1confusion 1rock-throw 5hypnosis 10rock-polish 15rock-slide 20zen-headbutt 25cosmic-power 30psychic 35stone-edge 39flare-blitz 40solar-beam 45wonder-room 50explosion
339 1water-gun 1mud-slap 6rest 6snore 12water-pulse 18amnesia 24aqua-tail 31muddy-water 36earthquake 42future-sight 48fissure
340 0thrash 1water-gun 1mud-slap 6rest 6snore 12water-pulse 18amnesia *20tickle *24zen-headbutt 24aqua-tail 33muddy-water *39belch 40earthquake 48future-sight 56fissure
341 1water-gun 1harden 4leer 8taunt 12bubble-beam 16knock-off 20double-hit 24protect 28night-slash 32razor-shell 36swords-dance 40crunch 44crabhammer 48endeavor 52guillotine
342 0swift 1water-gun 1harden 4leer 8taunt 12bubble-beam 16knock-off 20double-hit 24protect 28night-slash 34razor-shell 40swords-dance 46crunch 52crabhammer 58endeavor 64guillotine
343 1harden 1mud-slap 3rapid-spin 6confusion 9rock-tomb 12power-trick 15psybeam 18ancient-power 21imprison 24cosmic-power 27extrasensory 30earth-power 33self-destruct 36guard-split 36power-split 39sandstorm 42explosion
344 0hyper-beam 1harden 1mud-slap 3rapid-spin 6confusion 9rock-tomb 12power-trick 15psybeam 18ancient-power *20teleport 21imprison 24cosmic-power 27extrasensory 30earth-power 33self-destruct 38guard-split 38power-split 43sandstorm 48explosion
345 1wrap 1astonish 4acid 8confuse-ray 12ingrain 16ancient-power 20mega-drain 24brine 28amnesia 32gastro-acid 36giga-drain 41stockpile 41spit-up 41swallow 44energy-ball
346 1wrap 1astonish 4acid 8confuse-ray 12ingrain 16ancient-power *20leech-seed 20mega-drain 24brine 28amnesia 32gastro-acid 36giga-drain 43stockpile 43spit-up 43swallow 48energy-ball
347 1fury-cutter 1harden 4water-gun 8smack-down 12metal-claw 16ancient-power 20bug-bite 24brine 28slash 32crush-claw 36rock-blast 41protect 44x-scissor
348 1fury-cutter 1harden 4water-gun 8smack-down 12metal-claw 16ancient-power 20bug-bite 24brine 28slash 32crush-claw 36rock-blast 43protect 48x-scissor
349 1splash 15tackle 25flail
350 0water-pulse 1splash 4disarming-voice 8twister 12aqua-ring 15tackle 16attract *20wrap *20water-gun 20life-dew 24dragon-tail 25flail 28recover 32aqua-tail 36safeguard 40surf 44rain-dance 48coil 52hydro-pump
351 1tackle 10water-gun 10ember 10powder-snow 15headbutt 20rain-dance 20sunny-day 20hail 25weather-ball 35hydro-pump 35fire-blast 35blizzard 45hurricane
352 1thief 1tail-whip 1astonish 1lick 1scratch 4bind 7shadow-sneak 10feint 13fury-swipes 16disable 18psybeam 21ancient-power 25slash 30detect 33shadow-claw 38screech 42substitute 46sucker-punch 50foul-play
353 1astonish 4screech 7night-shade 10spite 16will-o-wisp 19shadow-sneak 22hex 26curse 30shadow-ball 34role-play 38sucker-punch 42trick 48phantom-force
354 0knock-off 1astonish 4screech 7night-shade 10spite 16will-o-wisp 19shadow-sneak 22hex 26curse 30shadow-ball 34role-play 40sucker-punch 46trick 53phantom-force
355 1leer 1astonish 4disable 8shadow-sneak 12confuse-ray 16night-shade 20payback 24will-o-wisp 28mean-look 32hex 36curse 40shadow-ball 44future-sight
356 0shadow-punch 1leer 1astonish 4disable 8shadow-sneak 12confuse-ray 16night-shade *20bind *20gravity 20payback *21fire-punch *21ice-punch *21thunder-punch 24will-o-wisp 28mean-look 32hex 36curse 42shadow-ball 48future-sight
357 1gust 1leer 1growth 1razor-leaf 6sweet-scent 10stomp 16magical-leaf 21whirlwind 30wide-guard 36air-slash 41leaf-storm 41body-slam 46outrage 50synthesis 56solar-beam
358 1wrap 1growl 1confusion 1astonish 1healing-wish 13yawn 16stored-power 19take-down 22extrasensory 27heal-bell 32uproar 37safeguard 42double-edge 47heal-pulse
359 1quick-attack 1leer 5double-team 10knock-off 15detect 20taunt 25slash 30night-slash 35focus-energy 40sucker-punch 45swords-dance 50future-sight 55perish-song
360 1counter 1mirror-coat 1safeguard 1destiny-bond 1splash 1charm 1encore 1amnesia
361 1headbutt 1powder-snow 1astonish 5leer 10double-team 15ice-shard 20protect 25icy-wind 30frost-breath 35bite 40ice-fang 45snowscape 50weather-ball 55crunch 60blizzard
362 0freeze-dry 1headbutt 1powder-snow 1astonish 5leer 10double-team 15ice-shard *20sheer-cold 20protect 25icy-wind 30frost-breath 35bite 40ice-fang 47snowscape 54weather-ball 61crunch 68blizzard
363 1rollout 1defense-curl 4growl 8water-gun 12powder-snow 16rest 20snore 24brine 28aurora-beam 33encore 36body-slam 40surf 44blizzard 48hail 52sheer-cold
364 0swagger 1rollout 1defense-curl 4growl 8water-gun 12powder-snow 16rest 20snore 24brine 28aurora-beam 35encore 40body-slam 46surf 52blizzard 58hail 64sheer-cold
365 1swagger 1rollout 1defense-curl 4growl 8water-gun 12powder-snow 16rest *20ice-fang 20snore *24crunch 24brine 28aurora-beam 35encore 40body-slam 48surf 56blizzard 64hail 72sheer-cold
366 1water-gun 1whirlpool 1iron-defense 50shell-smash
367 1whirlpool 1water-gun 1iron-defense 5screech 9scary-face 11rain-dance 14water-pulse 16ice-fang 19brine *20bite 23sucker-punch 26dive 29baton-pass 34crunch 39aqua-tail 45coil 50shell-smash 50hydro-pump
368 1whirlpool 1water-gun 1iron-defense 5rain-dance 9agility 11draining-kiss 14water-pulse 16amnesia 19aqua-ring *20confusion 23safeguard 26dive 29baton-pass 34psychic 39aqua-tail 45coil 50shell-smash 50hydro-pump
369 1tackle 1harden 5water-gun 10ancient-power 15yawn 20dive 25take-down 30aqua-tail 35rest 40flail 45hydro-pump 50double-edge 55head-smash
370 1tackle 1charm 4water-gun 7agility 13wish 17water-pulse 20attract 22draining-kiss 26flail 31sweet-kiss 34take-down 37baby-doll-eyes 40aqua-ring 42soak 46hydro-pump 49safeguard
371 1leer 1ember 5bite 10dragon-breath 15headbutt 20scary-face 25crunch 31dragon-claw 35zen-headbutt 40focus-energy 45flamethrower 50outrage 55double-edge
372 0protect 1leer 1ember 5bite 10dragon-breath 15headbutt 20scary-face 25crunch 33dragon-claw 39zen-headbutt 46focus-energy 53flamethrower 60outrage 67double-edge
373 0fly 1ember 1leer 1protect 5bite 10dragon-breath 15headbutt *20roost *20dragon-tail *20dual-wingbeat 20scary-face 25crunch 33dragon-claw 39zen-headbutt 46focus-energy 55flamethrower 60outrage 73double-edge
374 1tackle
375 0confusion 0metal-claw 1tackle 12magnet-rise 18flash-cannon *20bullet-punch *20hone-claws 24zen-headbutt 26take-down 34psychic 42scary-face 50meteor-mash 58iron-defense 66agility 74hyper-beam
376 0hammer-arm 1tackle 1confusion 1metal-claw 12magnet-rise 18flash-cannon *20hone-claws *20bullet-punch 24zen-headbutt 26take-down 34psychic 42scary-face 52meteor-mash 62iron-defense 72agility 82hyper-beam
377 1rock-throw 1charge-beam 6bulldoze 12ancient-power 18stomp 24rock-slide 30curse 36iron-defense 42hammer-arm 48stone-edge 54superpower 60lock-on 66zap-cannon 72hyper-beam 78explosion
378 1icy-wind 1charge-beam 6bulldoze 12ancient-power 18stomp 24ice-beam 30curse 36amnesia 42hammer-arm 48blizzard 54superpower 60lock-on 66zap-cannon 72hyper-beam 78explosion
379 1metal-claw 1charge-beam 6bulldoze 12ancient-power 18stomp 24flash-cannon 24iron-head 30curse 36amnesia 36iron-defense 42hammer-arm 48heavy-slam 54superpower 60lock-on 66zap-cannon 72hyper-beam 78explosion
380 1charm 1stored-power 5helping-hand 10recover 15confusion 20tailwind 25dragon-breath 30wish 35mist-ball 40zen-headbutt 45dragon-pulse 50heal-pulse 55reflect-type 60psychic 65guard-split 70healing-wish
381 1dragon-dance 1stored-power 5helping-hand 10recover 15confusion 20tailwind 25dragon-breath 30ally-switch 35luster-purge 40zen-headbutt 45dragon-pulse 50heal-pulse 55simple-beam 60psychic 65power-split 70memento
382 1scary-face 1ancient-power 1water-pulse 18calm-mind 26body-slam 27muddy-water 28aqua-tail 36ice-beam 37origin-pulse 45sheer-cold 54aqua-ring 72hydro-pump 81double-edge 90water-spout
383 1scary-face 1ancient-power 1mud-shot 18bulk-up 24lava-plume 27earthquake 28earth-power 36hammer-arm 39precipice-blades 45fissure 54rest 72fire-blast 81solar-beam 90eruption
384 1scary-face 1twister 1ancient-power 18dragon-dance 21air-slash 24crunch 27extreme-speed 36dragon-pulse 39dragon-ascent 45hyper-voice 54rest 63fly 72hurricane 81outrage 90hyper-beam
385 1confusion 1wish 7swift 21life-dew 28zen-headbutt 35gravity 42psychic 49meteor-mash 56healing-wish 63rest 70future-sight 77double-edge 84cosmic-power 91last-resort 98doom-desire
386 1wrap 1leer 7night-shade 13teleport 19knock-off 25psyshock 31psychic 37gravity 43skill-swap 49zen-headbutt 55cosmic-power 61recover 67psycho-boost 73hyper-beam
387 1tackle 5withdraw 9absorb 13razor-leaf 17curse 21bite 25mega-drain 29leech-seed 33synthesis 37crunch 41giga-drain 45leaf-storm
388 1tackle 5withdraw 9absorb 13razor-leaf 17curse 22bite 27mega-drain 32leech-seed 37synthesis 42crunch 47giga-drain 52leaf-storm
389 0earthquake 1tackle 5withdraw 9absorb 13razor-leaf 17curse 22bite 27mega-drain 33leech-seed *39wood-hammer 39synthesis 45crunch 51giga-drain 57leaf-storm 63headlong-rush
390 1scratch 1leer 7ember 9taunt 15fury-swipes 17flame-wheel 23nasty-plot 25torment 31facade 33fire-spin 39acrobatics 41slack-off 47flamethrower
391 0mach-punch 1scratch 1leer 7ember 9taunt 16fury-swipes 19flame-wheel 23nasty-plot 26feint 29torment 31facade 36close-combat 39fire-spin 46acrobatics 47flamethrower 49slack-off 56flare-blitz
392 1scratch 1leer 1mach-punch 7ember 9taunt 16fury-swipes 19flame-wheel 23nasty-plot 26feint 29torment 31facade 36close-combat 42fire-spin 47flamethrower 49slack-off 52acrobatics 56flare-blitz 58calm-mind 65raging-fury
393 1pound 4growl 8water-gun 11charm 15peck 18bubble-beam 22swagger 25fury-attack 29brine 32whirlpool 36mist 39drill-peck 43hydro-pump
394 0metal-claw 1pound 4growl 8water-gun 11charm 15peck 19bubble-beam *20tackle 24swagger 28fury-attack 33brine 37whirlpool 42mist 46drill-peck 50hydro-pump
395 0aqua-jet 1pound 1metal-claw 4growl 8water-gun 11charm 11swords-dance 15peck 19bubble-beam *20tackle 24swagger 28fury-attack 33brine 39whirlpool 46mist 52drill-peck 59hydro-pump 66wave-crash
396 1tackle 1growl 5quick-attack 9wing-attack 13double-team 17endeavor 21whirlwind 25aerial-ace 29take-down 33agility 37brave-bird 41final-gambit
397 1tackle 1growl 5quick-attack 9wing-attack 13double-team 18endeavor 23whirlwind 28aerial-ace 33take-down 38agility 43brave-bird 48final-gambit
398 0close-combat 1tackle 1growl 5quick-attack 9wing-attack 13double-team 18endeavor 23whirlwind 28aerial-ace 33take-down 41agility 49brave-bird 57final-gambit
399 1tackle 1growl 5defense-curl 9rollout 13headbutt 17taunt 21yawn 25crunch 29take-down 33super-fang 37swords-dance 41amnesia 45superpower 49curse
400 0water-gun 1tackle 1growl 5defense-curl 9rollout 13headbutt 18taunt *20aqua-jet 23yawn 28crunch 33take-down 38super-fang 43swords-dance 48amnesia 53superpower 58curse
401 1tackle 1growl 6struggle-bug 16bug-bite
402 0fury-cutter 1tackle 1growl 6struggle-bug 14absorb 16bug-bite 18sing 22focus-energy 26slash 30x-scissor 34screech 36fell-stinger 38taunt 42night-slash 44sticky-web 46bug-buzz 50perish-song
403 1tackle 1leer 4thunder-shock 8charge 12bite 16spark 20roar 24volt-switch 28scary-face 32thunder-wave 36crunch 40discharge 44swagger 48wild-charge
404 1tackle 1leer 4thunder-shock 8charge 12bite 18spark 24roar 31volt-switch 36scary-face 42thunder-wave 48crunch 54discharge 60swagger 68wild-charge
405 1tackle 1leer 4thunder-shock 8charge 12bite 18spark *20electric-terrain 24roar 33volt-switch 40scary-face 48thunder-wave 56crunch 64discharge 72swagger 80wild-charge
406 1absorb 1growth 1stun-spore 1worry-seed
407 1poison-sting 1absorb 1growth 1stun-spore 1worry-seed 5mega-drain 10leech-seed 15magical-leaf *20grassy-terrain *20venom-drench 20toxic-spikes 25sweet-scent 30giga-drain 35synthesis 40toxic 45petal-blizzard 50aromatherapy 55ingrain 60petal-dance
408 1headbutt 1leer 6focus-energy 10rock-smash 15take-down 19scary-face 24assurance 28slam 33ancient-power 37zen-headbutt 42screech 46head-smash
409 0endeavor 1headbutt 1leer 6focus-energy 10rock-smash 15take-down 19scary-face 24assurance 28slam 36ancient-power 43zen-headbutt 51screech 58head-smash
410 1tackle 1protect 6taunt 10metal-sound 15take-down 19iron-defense 24swagger 28ancient-power 33endure 37metal-burst 42iron-head 46heavy-slam
411 0block 1tackle 1protect 6taunt 10metal-sound 15take-down 19iron-defense 24swagger 28ancient-power 36endure 43metal-burst 51iron-head 58heavy-slam
412 1protect 10tackle 15bug-bite 20string-shot
413 0quiver-dance 10tackle 10protect 15bug-bite *20sucker-punch 20string-shot 23confusion 26razor-leaf 29growth 32psybeam 35infestation 38flail 41attract 44psychic 47leaf-storm 50bug-buzz
414 0quiver-dance 10tackle 10protect 15bug-bite 20string-shot 23confusion 26gust 29poison-powder 32psybeam 35roost 38struggle-bug 41air-slash 44psychic 47lunge 50bug-buzz
415 1gust 1sweet-scent 1bug-bite 1struggle-bug
416 0slash 1sweet-scent 1struggle-bug 1bug-bite 1gust 4fury-cutter 8aromatic-mist 12fell-stinger 16fury-swipes *20confuse-ray *20poison-sting 20swagger 24roost 28air-slash 32power-gem 36toxic 40attack-order 40defend-order 44destiny-bond
417 1growl 1thunder-shock 5quick-attack 9charm 13spark 17endure 19nuzzle 21swift 25electro-ball 29sweet-kiss 33thunder-wave 37super-fang 41discharge 45last-resort 49thunder
418 1tackle 4growl 7soak 11quick-attack 15water-gun 18bite 21swift 24aqua-jet 27double-hit 31whirlpool 35liquidation 38aqua-tail 41agility 45hydro-pump 49wave-crash
419 1tackle 4growl 7soak 11quick-attack 15water-gun 18bite *20ice-fang 21swift *24crunch 24aqua-jet 29double-hit 35whirlpool 41liquidation 46aqua-tail 51agility 57hydro-pump 62wave-crash
420 1morning-sun 1tackle 5leafage 10growth 15helping-hand 20magical-leaf 26leech-seed 30take-down 35petal-blizzard 40worry-seed 45solar-beam
421 0sunny-day 1morning-sun 1tackle 5leafage 10growth 15helping-hand *20flower-shield 20magical-leaf 28leech-seed 34take-down 41petal-blizzard 48worry-seed 55solar-beam 62petal-dance
422 1water-gun 1mud-slap 5harden 10recover 15water-pulse 20ancient-power 25body-slam 31muddy-water 35earth-power 40rain-dance 45memento
423 1water-gun 1mud-slap 5harden 10recover 15water-pulse 20ancient-power 25body-slam 33muddy-water 39earth-power 46rain-dance 53memento
424 1scratch 1tail-whip 4sand-attack 8astonish 11baton-pass 15tickle 18fury-swipes 22swift 25screech 29agility 32double-hit 36fling 39nasty-plot 43last-resort
425 1minimize 1astonish 4gust 8focus-energy 12payback 16hex 20shadow-ball 24stockpile 24spit-up 24swallow 29self-destruct 32destiny-bond 36baton-pass 40tailwind 44explosion
426 0phantom-force 1astonish 1minimize 4gust 8focus-energy 12payback 16hex *20strength-sap 20shadow-ball 24spit-up 24swallow 24stockpile 31self-destruct 36destiny-bond 42baton-pass 48tailwind 54explosion
427 1splash 1pound 4defense-curl 8baby-doll-eyes 12after-you 16quick-attack 20double-kick 24charm 28baton-pass 32headbutt 36agility 40entrainment 44flatter 48bounce 52healing-wish
428 1splash 1pound 4defense-curl 8baby-doll-eyes 12after-you 16quick-attack *20mirror-coat *20magic-coat 20double-kick 24charm 28baton-pass 32headbutt 36agility 40entrainment 44flatter 48bounce 52healing-wish 56high-jump-kick
429 1confusion 1growl 10astonish 14confuse-ray 19mean-look *20spite *20magical-leaf *21mystical-fire 23hex 28psybeam *28phantom-force 32pain-split 37payback 41shadow-ball 46perish-song 50power-gem
430 1peck 1astonish 5gust 11haze 15wing-attack *20night-slash 21night-shade 25assurance 25swagger 31taunt 35mean-look 35nasty-plot 45foul-play 50sucker-punch 55torment 55dark-pulse 60quash 65comeuppance
431 1fake-out 5scratch 8growl 13hypnosis 17aerial-ace 20fury-swipes 25charm 29taunt 32retaliate 37slash 41sucker-punch 44attract 48hone-claws 50play-rough
432 0swagger 1fake-out 5scratch 8growl 13hypnosis 17aerial-ace 20fury-swipes 25charm 29taunt 32retaliate 37slash 41sucker-punch 45body-slam 50play-rough 52attract 60hone-claws
433 1wrap 4growl 7astonish 10confusion 13yawn 16last-resort 19entrainment 32uproar
434 1scratch 1poison-gas 3feint 6smokescreen 9acid-spray 12fury-swipes 15focus-energy 18bite 21venoshock 24screech 27toxic 30sucker-punch 33memento 36night-slash 39belch 42explosion
435 0flamethrower 1scratch 1poison-gas 3feint 6smokescreen 9acid-spray 12fury-swipes 15focus-energy 18bite 21venoshock 24screech 27toxic 30sucker-punch 33memento 38night-slash 43belch 48explosion
436 1tackle 1confusion 4confuse-ray 8payback 12imprison 16gyro-ball 20hypnosis 24safeguard 28extrasensory 32heavy-slam 36iron-defense 40metal-sound 44future-sight
437 0block 1tackle 1confusion 4confuse-ray 8payback 12imprison 16gyro-ball *20weather-ball *20sunny-day 20hypnosis 24safeguard 28extrasensory 32heavy-slam 38iron-defense 44metal-sound 50future-sight 56rain-dance
438 1fake-tears 1copycat 4flail 8rock-throw 12block 16mimic 20rock-tomb 24tearful-look 28sucker-punch 32rock-slide 36low-kick 40counter 44double-edge
439 1pound 1copycat 4baton-pass 8encore 12confusion 16role-play 20protect 24recycle 28psybeam 32mimic 36light-screen 36reflect 36safeguard 40sucker-punch 44dazzling-gleam 48psychic 52teeter-dance
440 1pound 1copycat 4defense-curl 8sweet-kiss 12disarming-voice 16covet 20charm
441 1confide 5peck 9growl 13sing 17fury-attack 21chatter 25taunt 29round 33mimic 37echoed-voice 41roost 45uproar 49parting-shot 50feather-dance 57hyper-voice
442 1night-shade 1confuse-ray 5shadow-sneak 10spite 15payback 20nasty-plot 25hex 30memento 35sucker-punch 40curse 45shadow-ball 50dark-pulse 55hypnosis 60dream-eater
443 1tackle 1sand-tomb 6sand-attack 12dragon-breath 18bulldoze 25bite 30slash 36dragon-claw 42dig 48sandstorm 54take-down 60dragon-rush
444 1tackle 1sand-tomb 6sand-attack 12dragon-breath 18bulldoze 27bite 34slash 42dragon-claw 50dig 58sandstorm 66take-down 74dragon-rush
445 0crunch 1tackle 1sand-tomb 6sand-attack 12dragon-breath 18bulldoze 27bite 34slash 42dragon-claw 52dig 62sandstorm 72take-down 82dragon-rush
446 1tackle 1lick 4defense-curl 8recycle 12covet 16bite 20stockpile 20swallow 24screech 28body-slam 32fling 36amnesia 40metronome 44flail 48belly-drum 52last-resort
447 1quick-attack 1endure 4feint 8metal-claw 12counter 16work-up 20rock-smash 24vacuum-wave 28screech 32quick-guard 36force-palm 40swords-dance 44helping-hand 48copycat 52final-gambit 56reversal
448 0aura-sphere 1copycat 1feint 1helping-hand 1rock-smash 1metal-claw 1vacuum-wave 1detect 1reversal 1screech 1quick-attack 1final-gambit 1life-dew 12counter 16work-up 20force-palm 24calm-mind 28metal-sound 32quick-guard 36bone-rush 40swords-dance 44heal-pulse 48meteor-mash 52dragon-pulse 56extreme-speed 60close-combat
449 1sand-attack 1tackle 4bite 8yawn 12sand-tomb 16dig 20crunch 24sandstorm 28take-down 32roar 36rest 40earthquake 44double-edge 48fissure 52slack-off
450 1sand-attack 1tackle 4bite 8yawn 12sand-tomb 16dig *20fire-fang *20thunder-fang *20ice-fang 20crunch 24sandstorm 28take-down 32roar 38rest 44earthquake 50double-edge 56fissure 62slack-off
451 1poison-sting 1leer 3hone-claws 6fell-stinger 9poison-fang 12bite 15toxic-spikes 18bug-bite 21venoshock 24knock-off 27scary-face 30pin-missile 33toxic 36night-slash 39cross-poison 42x-scissor 45acupressure 48crunch
452 1poison-sting 1leer 3hone-claws 6fell-stinger 9poison-fang 12bite 15toxic-spikes 18bug-bite *20thunder-fang *20ice-fang *20fire-fang 21venoshock 24knock-off 27scary-face 30pin-missile 33toxic 36night-slash 39cross-poison 44x-scissor 49acupressure 54crunch
453 1poison-sting 1mud-slap 4astonish 8taunt 12flatter 16low-kick 20venoshock 24sucker-punch 28swagger 32poison-jab 36toxic 40nasty-plot 44sludge-bomb 48belch
454 1poison-sting 1mud-slap 4astonish 8taunt 12flatter 16low-kick 20venoshock 24sucker-punch 28swagger 32poison-jab 36toxic 42nasty-plot 48sludge-bomb 54belch
455 1bind 1growth 7bite 11vine-whip 17sweet-scent 21ingrain 27grass-knot 31leaf-tornado 37stockpile 37spit-up 37swallow 41crunch 47seed-bomb 50power-whip
456 1pound 6water-gun 13rain-dance 17gust 22water-pulse 26attract 29safeguard 33aqua-ring 38whirlpool 42u-turn 45bounce 49tailwind 54soak
457 1pound 6water-gun 13rain-dance 17gust 22water-pulse 26attract 29safeguard 35aqua-ring 42whirlpool 48u-turn 53bounce 54soak 59tailwind
458 1tackle 1water-gun 4supersonic 8wing-attack 12water-pulse 16wide-guard 20agility 24bubble-beam 28headbutt 32air-slash 36aqua-ring 40bounce 44take-down 48hydro-pump
459 1leer 1powder-snow 5leafage 10mist 15ice-shard 20razor-leaf 25icy-wind 30swagger 35ingrain 41wood-hammer 45blizzard 50sheer-cold
460 0ice-punch 1leer 1powder-snow 5leafage 10mist 15ice-shard *20aurora-veil 20razor-leaf 25icy-wind 30swagger 35ingrain 43wood-hammer 49blizzard 56sheer-cold
461 1scratch 1leer 6taunt 12quick-attack 18metal-claw *20assurance *20ice-shard 24icy-wind 30fury-swipes 36hone-claws 42beat-up 42fling 48agility 48nasty-plot 54screech 60slash 60night-slash 66dark-pulse
462 1tackle 1thunder-shock 4supersonic 8thunder-wave 12electro-ball 16gyro-ball *20electric-terrain *20mirror-coat *20magnetic-flux 20spark 24tri-attack 24screech 28magnet-rise 34flash-cannon 40discharge 46metal-sound 52light-screen 58lock-on 64zap-cannon
463 1lick 1defense-curl 6rollout 12supersonic 18wrap 24disable 30stomp 36knock-off 42screech 48slam 54power-whip 60belly-drum
464 1tackle 1tail-whip 5smack-down 10bulldoze 15horn-attack 20scary-face 25stomp 30rock-blast 35hammer-arm 35drill-run 40take-down 47earthquake 54stone-edge 61megahorn 68horn-drill 75rock-wrecker
465 1absorb 1bind 4stun-spore 8growth 12mega-drain 16vine-whip *20block 20poison-powder 24ancient-power 28knock-off 32giga-drain 36sleep-powder 40slam 44tickle 48power-whip 52ingrain 56grassy-terrain
466 1leer 1thunder-shock 1quick-attack 1charge 12swift 16shock-wave 20thunder-wave 24screech 28thunder-punch 34discharge 40low-kick 46thunderbolt 52light-screen 58thunder 64giga-impact
467 1leer 1ember 1smokescreen 1smog 12clear-smog 16flame-wheel 20confuse-ray 24scary-face 28fire-punch 34lava-plume 40low-kick 46flamethrower 52sunny-day 58fire-blast 64hyper-beam
468 0air-slash 1fairy-wind 1growl 1pound 1sweet-kiss 1life-dew 12charm 16ancient-power 20yawn *24aura-sphere *24extreme-speed *24tri-attack 24metronome 28after-you 32double-edge 36safeguard 40follow-me *43sky-attack 44baton-pass 48last-resort 52wish
469 1tackle 11double-team 14air-cutter 14quick-attack 17detect *20night-slash 22supersonic 27uproar 30bug-bite 33ancient-power 38hypnosis 38feint 43wing-attack 43slash 46screech 49u-turn 54air-slash 57bug-buzz
470 0razor-leaf 1tackle 1tail-whip 1growl 1covet 1helping-hand 5sand-attack 10quick-attack 15baby-doll-eyes 20swift 20leech-seed 25bite 25magical-leaf 30copycat 30synthesis 35baton-pass 35sunny-day 40take-down 40giga-drain 45charm 45swords-dance 50double-edge 50leaf-blade 55last-resort
471 0icy-wind 1tackle 1tail-whip 1growl 1covet 1helping-hand 5sand-attack 10quick-attack 15baby-doll-eyes 20swift 20ice-shard 25bite 30copycat 30ice-fang 35baton-pass 35snowscape 40take-down 40freeze-dry 45charm 45mirror-coat 50double-edge 50blizzard 55last-resort
472 1poison-sting 4sand-attack 7harden 13quick-attack 16fury-cutter 19poison-tail 19knock-off *20thunder-fang *20ice-fang *20fire-fang 22acrobatics *24poison-jab 27slash 27night-slash 30u-turn 35screech 40x-scissor 45crabhammer 50swords-dance
473 0double-hit 1tackle 1mud-slap 1ice-fang 5powder-snow 10flail 15ice-shard *20ancient-power 20mist 25endure 30icy-wind 37amnesia 44take-down 51earthquake 58blizzard 65thrash
474 1conversion 1tackle 5recycle 10magnet-rise 15thunder-shock *20nasty-plot *20trick-room *20defense-curl 20psybeam 25conversion-2 30agility 35recover 40discharge 45tri-attack 50double-edge 55lock-on 60zap-cannon 65hyper-beam
475 0slash 1disarming-voice 1growl 3double-team 6confusion 9hypnosis 9helping-hand 12draining-kiss 12feint 15teleport 18psybeam 18aerial-ace *20night-slash *20imprison *20fury-cutter *20leer *20aqua-cutter 23life-dew 23false-swipe *28sacred-sword 28charm *28leaf-blade 28protect 33calm-mind 35swords-dance 38psychic 42psycho-cut 48dream-eater 49heal-pulse 53future-sight 56wide-guard 56quick-guard 63close-combat
476 0tri-attack 1tackle 4harden 7block 10rock-throw 13thunder-wave 16rest 19spark *20magnetic-flux *20magnet-rise *20gravity *20wide-guard *20iron-defense 22rock-slide 25power-gem 28rock-blast 31discharge 34sandstorm 37earth-power 40stone-edge 43zap-cannon 43lock-on
477 1leer 1shadow-punch 1astonish 4disable 8shadow-sneak 12confuse-ray 16night-shade *20bind *20gravity 20payback *21fire-punch *21ice-punch *21thunder-punch 24will-o-wisp 28mean-look 32hex 36curse 42shadow-ball 48future-sight 54destiny-bond
478 0hex 1astonish 1headbutt 1powder-snow 5leer 10double-team 15ice-shard *20destiny-bond 20protect 20draining-kiss 25icy-wind 30frost-breath 35bite 35confuse-ray 40ice-fang 45snowscape 47will-o-wisp 50weather-ball 54aurora-veil 55crunch 61shadow-ball 68blizzard
479 1double-team 1astonish 5thunder-shock 10confuse-ray 15charge 20electro-ball 25thunder-wave 30shock-wave 35hex 40substitute 45trick 50discharge 55uproar
480 1confusion 1rest 7swift 14endure 21psybeam 28imprison 35extrasensory 42amnesia 49psychic 56yawn 63future-sight 70flail 77memento 84mystical-power
481 1confusion 1rest 7swift 14protect 21psybeam 28imprison 35extrasensory 42charm 49psychic 56flatter 63future-sight 70copycat 77healing-wish 84mystical-power
482 1confusion 1rest 7swift 14detect 21psybeam 28imprison 35extrasensory 42nasty-plot 49psychic 56uproar 63future-sight 70last-resort 77explosion 84mystical-power
483 1scary-face 1metal-claw 8dragon-breath 16ancient-power 24slash 32flash-cannon 40dragon-claw 48aura-sphere 56power-gem 64metal-burst 72earth-power 80iron-tail 88roar-of-time
484 1scary-face 1water-pulse 8dragon-breath 16ancient-power 24slash 32aqua-ring 48aura-sphere 56power-gem 64aqua-tail 72earth-power 80spacial-rend 88hydro-pump
485 1leer 1fire-spin 6metal-claw 12ancient-power 18fire-fang 24scary-face 30iron-head 36crunch 42lava-plume 48metal-sound 54earth-power 60heat-wave 66stone-edge 72magma-storm
486 1pound 1confuse-ray 6payback 12facade 18stomp 24protect 30knock-off 36mega-punch 42body-press 48wide-guard 54zen-headbutt 60heavy-slam 66hammer-arm 72giga-impact 78crush-grip
487 1shadow-sneak 1defog 7dragon-breath 14ancient-power 21hex 28slash 35scary-face 42shadow-claw 49pain-split 56aura-sphere 63dragon-claw 70earth-power 77shadow-force 84destiny-bond
488 1confusion 1double-team 6mist 12aurora-beam 18psybeam 24ally-switch 30slash 36psycho-cut 42moonlight 48safeguard 54psychic 60moonblast 66future-sight 72lunar-dance 72lunar-blessing
489 1water-gun 9charm 16supersonic 24bubble-beam 31acid-armor 39whirlpool 46water-pulse 54aqua-ring 61dive 69rain-dance 75take-heart
490 1water-gun 1tail-glow 1heart-swap 9charm 16supersonic 24bubble-beam 31acid-armor 39whirlpool 46water-pulse 54aqua-ring 61dive 69rain-dance 76take-heart
491 1disable 11quick-attack 20hypnosis 29sucker-punch 38night-shade 47double-team 57haze 66dark-void 75nasty-plot 84dream-eater 93dark-pulse
492 1growth 10magical-leaf 19leech-seed 28synthesis 37sweet-scent 46play-rough 55worry-seed 64grassy-terrain 73energy-ball 82sweet-kiss 91healing-wish 100seed-flare
493 1seismic-toss 1cosmic-power 10gravity 20earth-power 30hyper-voice 40extreme-speed 50healing-wish 60future-sight 70recover 80hyper-beam 90perish-song 100judgment
494 1quick-attack 1flame-charge 1confusion 1focus-energy 7work-up 14incinerate 21stored-power 28headbutt 35endure 42zen-headbutt 45v-create 49inferno 56reversal 63searing-shot 70double-edge 77flare-blitz 84overheat 91final-gambit
495 1tackle 4leer 7vine-whip 10wrap 13growth 16magical-leaf 19leech-seed 22mega-drain 25slam 28leaf-blade 31coil 34giga-drain 37gastro-acid 40leaf-storm
496 1tackle 4leer 7vine-whip 10wrap 13growth 16magical-leaf 20leech-seed 24mega-drain 28slam 32leaf-blade 36coil 40giga-drain 44gastro-acid 48leaf-storm
497 1tackle 4leer 7vine-whip 10wrap 13growth 16magical-leaf 20leech-seed 24mega-drain 28slam 32leaf-blade 38coil 44giga-drain 50gastro-acid 56leaf-storm
498 1tackle 3tail-whip 7ember 9endure 13defense-curl 15flame-charge 19smog 21rollout 25take-down 27heat-crash 31assurance 33flamethrower 37head-smash 39roar 43flare-blitz
499 0arm-thrust 1tackle 3tail-whip 7ember 9endure 13defense-curl 15flame-charge 20smog 23rollout 28take-down 31heat-crash 36assurance 39flamethrower 44head-smash 47roar 52flare-blitz
500 1tackle 1arm-thrust 3tail-whip 7ember 9endure 13defense-curl 15flame-charge 20smog 23rollout 28take-down 31heat-crash 38assurance 43flamethrower 50head-smash 55roar 62flare-blitz
501 1tackle 5tail-whip 7water-gun 11soak 13focus-energy 17razor-shell 19fury-cutter 23water-pulse 25aerial-ace 29aqua-jet 31encore 35aqua-tail 37retaliate 41swords-dance 43hydro-pump
502 1tackle 5tail-whip 7water-gun 11soak 13focus-energy 18razor-shell 21fury-cutter 26water-pulse 29aerial-ace 34aqua-jet 37encore 42aqua-tail 45retaliate 50swords-dance 53hydro-pump
503 0slash 1tackle 5tail-whip 7water-gun 11soak 13focus-energy 18razor-shell 21fury-cutter 26water-pulse 29aerial-ace 34aqua-jet *39megahorn 39encore 46aqua-tail 51retaliate 58swords-dance 63hydro-pump
504 1tackle 3leer 6bite 8bide 11detect 13sand-attack 16crunch 18hypnosis 21super-fang 23after-you 26focus-energy 28work-up 31hyper-fang 33nasty-plot 36mean-look 38baton-pass 41slam
505 0confuse-ray 1tackle 3leer 6bite 8bide 11detect 13sand-attack 16crunch 18hypnosis *20rototiller *20low-kick 22super-fang 25after-you 28work-up 29focus-energy 32psych-up 36hyper-fang 39nasty-plot 43mean-look 46baton-pass 50slam
506 1tackle 1leer 4work-up 8bite 12retaliate 17baby-doll-eyes 20play-rough 24crunch 28take-down 32helping-hand 36reversal 40roar 44last-resort 48giga-impact
507 1tackle 1leer 4work-up 8bite 12retaliate 19baby-doll-eyes 24play-rough 30crunch 36take-down 42helping-hand 48reversal 54roar 60last-resort 66giga-impact
508 1tackle 1leer 4work-up 8bite 12retaliate 19baby-doll-eyes *20ice-fang *20fire-fang *20thunder-fang 24play-rough 30crunch 38take-down 46helping-hand 54reversal 62roar 70last-resort 78giga-impact
509 1scratch 1growl 4sand-attack 5fake-out 12fury-swipes 16torment 21assurance 24hone-claws 28sucker-punch 32nasty-plot 36night-slash 40play-rough
510 1scratch 1growl 4sand-attack 5fake-out 12fury-swipes 16torment 23assurance 28hone-claws 34sucker-punch 40nasty-plot 46night-slash 52play-rough
511 1scratch 1play-nice 4leer 7lick 10vine-whip 13fury-swipes 16leech-seed 19bite 22seed-bomb 25torment 28fling 31acrobatics 34grass-knot 37recycle 40natural-gift 43crunch
512 1scratch 1play-nice 4leer 7lick 10vine-whip 13fury-swipes 16leech-seed 19bite 22seed-bomb 25torment 28fling 31acrobatics 34grass-knot 37recycle 40natural-gift 43crunch
513 1scratch 1play-nice 4leer 7lick 10incinerate 13fury-swipes 16yawn 19bite 22flame-burst 25amnesia 28fling 31acrobatics 34fire-blast 37recycle 40natural-gift 43crunch
514 1scratch 1play-nice 4leer 7lick 10incinerate 13fury-swipes 16yawn 19bite 22flame-burst 25amnesia 28fling 31acrobatics 34fire-blast 37recycle 40natural-gift 43crunch
515 1scratch 1play-nice 4leer 7lick 10water-gun 13fury-swipes 16water-sport 19bite 22scald 25taunt 28fling 31acrobatics 34brine 37recycle 40natural-gift 43crunch
516 1scratch 1play-nice 4leer 7lick 10water-gun 13fury-swipes 16water-sport 19bite 22scald 25taunt 28fling 31acrobatics 34brine 37recycle 40natural-gift 43crunch
517 1stored-power 1defense-curl 4hypnosis 8psybeam 12imprison 16moonlight 20magic-coat 24zen-headbutt 28calm-mind 32yawn 36psychic 40moonblast 44dream-eater 48future-sight 52wonder-room
518 1stored-power 1defense-curl 4hypnosis 8psybeam 12imprison 16moonlight *20psychic-terrain 20magic-coat 24zen-headbutt 28calm-mind 32yawn 36psychic 40moonblast 44dream-eater 48future-sight 52wonder-room
519 1gust 1growl 4leer 8quick-attack 12taunt 16air-cutter 20swagger 24feather-dance 28detect 32air-slash 36roost 40tailwind 44sky-attack
520 1gust 1growl 4leer 8quick-attack 12taunt 16air-cutter 20swagger 26feather-dance 34detect 38air-slash 44roost 50tailwind 56sky-attack
521 1gust 1growl 4leer 8quick-attack 12taunt 16air-cutter 20swagger 26feather-dance 36detect 42air-slash 50roost 58tailwind 66sky-attack
522 1quick-attack 4tail-whip 8charge 11shock-wave 15thunder-wave 18flame-charge 22spark 25stomp 29discharge 33agility 35wild-charge 40thrash
523 1quick-attack 4tail-whip 8charge 11shock-wave 15thunder-wave 18flame-charge 25spark 31stomp 36discharge 42agility 47wild-charge 53thrash
524 1sand-attack 1tackle 4harden 8stealth-rock 12mud-slap 16smack-down 20iron-defense 24headbutt 28rock-slide 32rock-blast 36sandstorm 40stone-edge 44explosion
525 0power-gem 1sand-attack 1tackle 4harden 8stealth-rock 12mud-slap 16smack-down 20iron-defense 24headbutt 30rock-slide 36rock-blast 42sandstorm 48stone-edge 54explosion
526 1sand-attack 1tackle 4harden 8stealth-rock 12mud-slap 16smack-down 20iron-defense 24power-gem 24headbutt 30rock-slide 36rock-blast 42sandstorm 48stone-edge 54explosion
527 1gust 1attract 5confusion 10endeavor 15air-cutter 20imprison 25assurance 30amnesia 35air-slash 40psychic 45calm-mind 50future-sight 55simple-beam
528 1gust 1attract 5confusion 10endeavor 15air-cutter 20imprison 25assurance 30amnesia 35air-slash 40psychic 45calm-mind 50future-sight 55simple-beam
529 1mud-slap 1rapid-spin 4scratch 8hone-claws 12fury-swipes 16metal-claw 20sandstorm 24crush-claw 28rock-slide 32dig 36swords-dance 40drill-run 44earthquake 48fissure
530 0horn-drill 1mud-slap 1rapid-spin 4scratch 8hone-claws 12fury-swipes 16metal-claw 20sandstorm 24crush-claw 28rock-slide 34dig 40swords-dance 46drill-run 52earthquake 58fissure
531 1pound 1play-nice 4disarming-voice 9baby-doll-eyes 12helping-hand 16growl 20zen-headbutt 24life-dew 28after-you 32take-down 36simple-beam 40hyper-voice 44heal-pulse 48double-edge 52entrainment 56misty-terrain 60last-resort
532 1pound 1leer 4low-kick 8rock-throw 12focus-energy 16bulk-up 20rock-slide 24slam 28scary-face 32dynamic-punch 36hammer-arm 40stone-edge 44superpower 48focus-punch
533 1pound 1leer 4low-kick 8rock-throw 12focus-energy 16bulk-up 20rock-slide 24slam 30scary-face 36dynamic-punch 42hammer-arm 48stone-edge 54superpower 60focus-punch
534 1pound 1leer 4low-kick 8rock-throw 12focus-energy 16bulk-up 20rock-slide 24slam 30scary-face 36dynamic-punch 42hammer-arm 48stone-edge 54superpower 60focus-punch
535 1echoed-voice 1growl 4acid 8supersonic 12mud-shot 16round 20bubble-beam 24flail 28uproar 32aqua-ring 36hyper-voice 40muddy-water 44rain-dance 48hydro-pump
536 1echoed-voice 1growl 4acid 8supersonic 12mud-shot 16round 20bubble-beam 24flail 30uproar 37aqua-ring 42hyper-voice 48muddy-water 54rain-dance 60hydro-pump
537 0drain-punch 1echoed-voice 1growl 4acid 8supersonic 12mud-shot 16round *20gastro-acid 20bubble-beam 24flail 30uproar 39aqua-ring 46hyper-voice 54muddy-water 62rain-dance 70hydro-pump
538 1bind 1leer 5focus-energy 10circle-throw 15wide-guard 20revenge 25bulk-up 30storm-throw 35vital-throw 40seismic-toss 45endure 50reversal 55superpower
539 1rock-smash 1leer 5focus-energy 10double-kick 15quick-guard 20low-sweep 25bulk-up 30retaliate 35brick-break 40counter 45endure 50reversal 55close-combat
540 1tackle 1string-shot 8bug-bite 15razor-leaf 22struggle-bug 29endure 31sticky-web 36bug-buzz 43flail
541 0protect 1tackle 1string-shot 8bug-bite 15razor-leaf 22struggle-bug 29endure 31sticky-web 36bug-buzz 43flail
542 0protect 0slash 1tackle 1string-shot 8bug-bite 15razor-leaf *20false-swipe 22struggle-bug 29endure 29fell-stinger 31sticky-web 32helping-hand 36bug-buzz 36leaf-blade 39x-scissor 43flail 43entrainment 46swords-dance 50leaf-storm
543 1poison-sting 1defense-curl 4rollout 8protect 12poison-tail 16screech 20bug-bite 24venoshock 28take-down 32agility 36toxic 40venom-drench 44double-edge
544 0iron-defense 1poison-sting 1defense-curl 4rollout 8protect 12poison-tail 16screech 20bug-bite 26venoshock 32take-down 38agility 44toxic 50venom-drench 56double-edge
545 1iron-defense 1poison-sting 1defense-curl 4rollout 8protect 12poison-tail 16screech *20baton-pass 20bug-bite 26venoshock 34take-down 42agility 50toxic 58venom-drench 66double-edge 74megahorn
546 1helping-hand 1absorb 3fairy-wind 6stun-spore 12mega-drain 15razor-leaf 18growth 21poison-powder 24giga-drain 27charm 30leech-seed 33cotton-spore 36energy-ball 39sunny-day 42endeavor 45cotton-guard 48solar-beam
547 1helping-hand 1absorb 3fairy-wind 6stun-spore 12mega-drain 15razor-leaf 18growth *20tailwind *20memento *20gust 21poison-powder 24giga-drain 27charm 30leech-seed *32moonblast 33cotton-spore 36energy-ball *37hurricane 39sunny-day 42endeavor 45cotton-guard 48solar-beam
548 1absorb 1growth 3helping-hand 6stun-spore 9mega-drain 12charm 15magical-leaf 18sleep-powder 21giga-drain 24leech-seed 27after-you 30energy-ball 33synthesis 36sunny-day 39entrainment 42leaf-storm
549 0petal-dance 1growth 1absorb 3helping-hand 6stun-spore 9mega-drain 12charm 15magical-leaf 18sleep-powder *20quiver-dance *20teeter-dance 21giga-drain 24leech-seed 27after-you *28petal-blizzard 30energy-ball 33synthesis 36sunny-day 39entrainment 42leaf-storm
550 1tail-whip 1water-gun 4tackle 8flail 12aqua-jet 16bite 20scary-face 24headbutt 28soak 32crunch 36take-down 40final-gambit 44wave-crash 48thrash 52double-edge 56head-smash
551 1leer 1power-trip 3sand-attack 6hone-claws 9sand-tomb 12scary-face 15bite 18torment 21dig 24swagger 27crunch 30sandstorm 33foul-play 36earthquake 39thrash
552 1leer 1power-trip 3sand-attack 6hone-claws 9sand-tomb 12scary-face 15bite 18torment 21dig 24swagger 27crunch 32sandstorm 35foul-play 42earthquake 47thrash
553 1leer 1power-trip 3sand-attack 6hone-claws 9sand-tomb 12scary-face 15bite 18torment 21dig 24swagger 27crunch 32sandstorm 35foul-play 44earthquake 51thrash 58outrage
554 1ember 1tackle 4taunt 8bite 12incinerate 16work-up 20fire-fang 24headbutt 28fire-punch 32uproar 36belly-drum 40flare-blitz 44thrash 48superpower
555 0hammer-arm 1ember 1tackle 4taunt 8bite 12incinerate 16work-up 20fire-fang 24headbutt 28fire-punch 32uproar 38belly-drum 44flare-blitz 50thrash 56superpower
556 1spiky-shield 1peck 1absorb 1after-you 1ingrain 4growth 8mega-drain 12leech-seed 16sucker-punch 20pin-missile 24giga-drain 28sweet-scent 32synthesis 36petal-blizzard 40cotton-spore 44sunny-day 48solar-beam 52acupressure 56petal-dance 60cotton-guard
557 1fury-cutter 1sand-attack 4withdraw 8smack-down 12bug-bite 16flail 20slash 24rock-slide 28stealth-rock 32rock-blast 36x-scissor 40rock-polish 44shell-smash 48rock-wrecker
558 1fury-cutter 1sand-attack 4withdraw 8smack-down 12bug-bite 16flail 20slash 24rock-slide 28stealth-rock 32rock-blast 38x-scissor 44rock-polish 50shell-smash 56rock-wrecker
559 1leer 1low-kick 4payback 8headbutt 12sand-attack 16facade 20torment 24beat-up 28scary-face 32brick-break 36swagger 40crunch 44high-jump-kick 48focus-punch 52head-smash
560 1leer 1low-kick 4payback 8headbutt 12sand-attack 16facade 20torment 24beat-up 28scary-face 32brick-break 36swagger 42crunch 48high-jump-kick 54focus-punch 60head-smash
561 1gust 1confusion 5gravity 10hypnosis 15air-cutter 20psybeam 25whirlwind 30cosmic-power 35air-slash 40psychic 45tailwind 50light-screen 50reflect 55sky-attack 60skill-swap
562 1astonish 1protect 4haze 8night-shade 12disable 16will-o-wisp 20crafty-shield 24hex 28mean-look 32grudge 36curse 40shadow-ball 44dark-pulse 48power-split 48guard-split 52destiny-bond
563 0shadow-claw 1astonish 1protect 4haze 8night-shade 12disable 16will-o-wisp *20scary-face 20crafty-shield 24hex 28mean-look 32grudge 38curse 44shadow-ball 50dark-pulse 56power-split 56guard-split 62destiny-bond
564 1water-gun 1withdraw 3protect 6aqua-jet 9smack-down 12ancient-power 15bite 18wide-guard 21brine 24rock-slide 27crunch 30curse 33iron-defense 36aqua-tail 39rain-dance 42hydro-pump 45shell-smash
565 1water-gun 1withdraw 3protect 6aqua-jet 9smack-down 12ancient-power 15bite 18wide-guard 21brine 24rock-slide 27crunch 30curse 33iron-defense 36aqua-tail 41rain-dance 46hydro-pump 51shell-smash
566 1quick-attack 1leer 3rock-throw 6wing-attack 9dragon-breath 12ancient-power 15pluck 18quick-guard 21u-turn 24rock-slide 27scary-face 30crunch 33agility 36tailwind 39dragon-claw 42thrash 45endeavor
567 1quick-attack 1leer 3rock-throw 6wing-attack 9dragon-breath 12ancient-power 15pluck 18quick-guard 21u-turn 24rock-slide 27scary-face 30crunch 33agility 36tailwind 41dragon-claw 46thrash 51endeavor
568 1pound 1poison-gas 3recycle 6acid-spray 9amnesia 12clear-smog 15toxic-spikes 18sludge 21stockpile 21swallow 24take-down 27sludge-bomb 30toxic 33belch 37pain-split 39gunk-shot 42explosion
569 1pound 1poison-gas 3recycle 6acid-spray 9amnesia 12clear-smog 15toxic-spikes 18sludge *20metal-claw 21stockpile 21swallow 24take-down 24body-slam 27sludge-bomb 30toxic 33belch 39pain-split 43gunk-shot 48explosion
570 1scratch 1leer 4torment 8hone-claws 12fury-swipes 16scary-face 20taunt 24knock-off 28fake-tears 32agility 36imprison 40night-daze 44nasty-plot 48foul-play
571 0night-slash 1scratch 1leer 4torment 8hone-claws 12fury-swipes 16scary-face *20u-turn 20taunt 24knock-off 28fake-tears 34agility 40imprison 46night-daze 52nasty-plot 58foul-play
572 1pound 1baby-doll-eyes 4helping-hand 8echoed-voice 12sing 16charm 20swift 24encore 28after-you 32tail-slap 36tickle 40slam 44hyper-voice 48last-resort
573 1baby-doll-eyes 1pound 4helping-hand 8echoed-voice 12sing 16charm 20swift *20bullet-seed 24encore 28after-you 32tail-slap 36tickle 40slam 44hyper-voice 48last-resort
574 1pound 1confusion 4play-nice 8tickle 12psybeam 16charm 20psyshock 24hypnosis 28fake-tears 33psych-up 36psychic 40flatter 44future-sight 48magic-room
575 1pound 1confusion 4play-nice 8tickle 12psybeam 16charm 20psyshock 24hypnosis 28fake-tears 35psych-up 36psychic 46flatter 52future-sight 58magic-room
576 1pound 1confusion 4play-nice 8tickle 12psybeam 16charm 20psyshock 24hypnosis 28fake-tears 35psych-up 40psychic 48flatter 56future-sight 64magic-room
577 1confusion 1protect 4recover 8endeavor 12psybeam 16charm 20psyshock 24light-screen 24reflect 28ally-switch 33pain-split 36psychic 40skill-swap 44future-sight 48wonder-room
578 1confusion 1protect 4recover 8endeavor 12psybeam 16charm 20psyshock 24light-screen 24reflect 28ally-switch 35pain-split 40psychic 46skill-swap 52future-sight 58wonder-room
579 0hammer-arm 1confusion 1protect 4recover 8endeavor 12psybeam 16charm 20psyshock 24light-screen 24reflect 28ally-switch 35pain-split 40psychic 48skill-swap 56future-sight 64wonder-room
580 1water-gun 6defog 9wing-attack 13water-pulse 15aerial-ace 19bubble-beam 21feather-dance 24aqua-ring 27air-slash 30roost 34rain-dance 37tailwind 41brave-bird 46hurricane
581 1water-gun 6defog 9wing-attack 13water-pulse 15aerial-ace 19bubble-beam 21feather-dance 24aqua-ring 27air-slash 30roost 34rain-dance 40tailwind 47brave-bird 55hurricane
582 1astonish 1harden 4taunt 8mist 12icy-wind 16avalanche 20hail 24icicle-spear 28uproar 32acid-armor 36mirror-coat 40ice-beam 44blizzard 48sheer-cold
583 1astonish 1harden 4taunt 8mist 12icy-wind 16avalanche 20hail 24icicle-spear 28uproar 32acid-armor 38mirror-coat 44ice-beam 50blizzard 56sheer-cold
584 1astonish 1harden 4taunt 8mist 12icy-wind 16avalanche *20weather-ball *20freeze-dry 20hail 24icicle-spear *26icicle-crash 28uproar 32acid-armor 38mirror-coat 44ice-beam 52blizzard 60sheer-cold
585 1tackle 4growl 7sand-attack 10double-kick 13leech-seed 16bullet-seed 20take-down 24zen-headbutt 28energy-ball 32charm 37double-edge 42solar-beam
586 0horn-leech 1tackle 4growl 7sand-attack 10double-kick 13leech-seed 16bullet-seed 20take-down 24zen-headbutt 28energy-ball 36charm *39megahorn 44double-edge 52solar-beam
587 1nuzzle 1tail-whip 5double-team 10quick-attack 15thunder-shock 20charge 25acrobatics 30spark 35encore 40volt-switch 45light-screen 50discharge 55agility
588 1peck 1leer 4fury-cutter 8endure 12false-swipe 16acid-spray 20headbutt 24flail 28scary-face 32x-scissor 36swords-dance 40take-down 44bug-buzz 48double-edge
589 1peck 1leer 4fury-cutter 8endure 12false-swipe 16acid-spray *20fell-stinger *20quick-guard 20headbutt 24flail 24reversal 28scary-face 28iron-defense 32x-scissor 36swords-dance 40take-down 40iron-head 44bug-buzz 48double-edge 48giga-impact 52metal-burst
590 1absorb 1astonish 4growth 8stun-spore 12mega-drain 16synthesis 20clear-smog 24sweet-scent 28giga-drain 32ingrain 36toxic 40rage-powder 44solar-beam 48spore
591 1absorb 1astonish 4growth 8stun-spore 12mega-drain 16synthesis 20clear-smog 24sweet-scent 28giga-drain 32ingrain 36toxic 42rage-powder 48solar-beam 54spore
592 1absorb 1water-gun 4poison-sting 8night-shade 12water-pulse 16rain-dance 20hex 24brine 28recover 32shadow-ball 36whirlpool 41hydro-pump 44destiny-bond 48water-spout
593 1absorb 1water-gun 4poison-sting 8night-shade 12water-pulse 16rain-dance *20acid-armor 20hex 24brine 28recover 32shadow-ball 36whirlpool 43hydro-pump 48destiny-bond 54water-spout
594 1pound 1play-nice 5aqua-ring 9aqua-jet 13helping-hand 13wide-guard 21protect 25water-pulse 29healing-wish 33soak 37wish 41brine 45safeguard 49whirlpool 55hydro-pump
595 1absorb 1fury-cutter 4electroweb 8bug-bite 12string-shot 16thunder-wave 20electro-ball 24agility 28sucker-punch 32slash 37discharge 40screech 44gastro-acid 48bug-buzz
596 0sticky-web 1absorb 1fury-cutter 4electroweb 8bug-bite 12string-shot 16thunder-wave 20electro-ball 24agility 28sucker-punch 32slash 39discharge 44screech 50gastro-acid 56bug-buzz
597 1tackle 1harden 5metal-claw 10pin-missile 15ingrain 20flash-cannon 25iron-head 30self-destruct 35iron-defense 41curse 45gyro-ball 50explosion
598 0power-whip 1tackle 1harden 5metal-claw 10pin-missile 15ingrain 20flash-cannon 25iron-head 30self-destruct 35iron-defense 43curse 49gyro-ball 56explosion
599 1thunder-shock 1vice-grip 4bind 8charge 12charge-beam 16metal-sound 20autotomize 24discharge 28screech 32gear-grind 36lock-on 40shift-gear 44zap-cannon 48hyper-beam
600 1thunder-shock 1vice-grip 4bind 8charge 12charge-beam 16metal-sound 20autotomize 24discharge 28screech 32gear-grind 36lock-on 42shift-gear 48zap-cannon 54hyper-beam
601 1thunder-shock 1vice-grip 4bind 8charge 12charge-beam 16metal-sound *20gear-up *20magnetic-flux 20autotomize 24discharge 28screech 32gear-grind 36lock-on 42shift-gear 48zap-cannon 56hyper-beam 64electric-terrain
602 1tackle 1thunder-wave 1spark 1charge-beam
603 0crunch 1tackle 1thunder-wave 1spark 1charge-beam 9bind 19acid *20headbutt 29discharge 44thunderbolt 49acid-spray 54coil 59wild-charge 64gastro-acid 69zap-cannon 74thrash
604 1tackle 1thunder-wave 1spark 1charge-beam 9bind 19acid *20headbutt *21crush-claw 24crunch 29discharge 44thunderbolt 49acid-spray 54coil 59wild-charge 64gastro-acid 69zap-cannon 74thrash
605 1confusion 1growl 6imprison 12teleport 18psybeam 24power-split 24guard-split 30headbutt 36zen-headbutt 43recover 48calm-mind 54wonder-room 60psychic
606 1confusion 1growl 6imprison 12teleport 18psybeam *20psychic-terrain 24power-split 24guard-split 30headbutt 36zen-headbutt 45recover 52calm-mind 60wonder-room 68psychic
607 1smog 1astonish 4ember 8minimize 12confuse-ray 16hex 20will-o-wisp 24fire-spin 28night-shade 32curse 36shadow-ball 40inferno 44imprison 48pain-split 52overheat 56memento
608 1smog 1astonish 4ember 8minimize 12confuse-ray 16hex 20will-o-wisp 24fire-spin 28night-shade 32curse 36shadow-ball 40inferno 46imprison 52pain-split 58overheat 64memento
609 1smog 1astonish 4ember 8minimize 12confuse-ray 16hex 20will-o-wisp 24fire-spin 28night-shade 32curse 36shadow-ball 40inferno 46imprison 52pain-split 58overheat 64memento
610 1scratch 1leer 3bite 6false-swipe 9assurance 12taunt 15slash 18dragon-claw 21scary-face 24crunch 27dragon-dance 30breaking-swipe 33focus-energy 36dragon-pulse 39swords-dance 42outrage 45guillotine 48giga-impact
611 1scratch 1leer 3bite 6false-swipe 9assurance 12taunt 15slash 18dragon-claw 21scary-face 24crunch 27dragon-dance 30breaking-swipe 33focus-energy 36dragon-pulse 41swords-dance 46outrage 51guillotine 56giga-impact
612 1scratch 1leer 3bite 6false-swipe 9assurance 12taunt 15slash 18dragon-claw 21scary-face 24crunch 27dragon-dance 30breaking-swipe 33focus-energy 36dragon-pulse 41swords-dance 46outrage 53guillotine 60giga-impact
613 1growl 1powder-snow 3endure 6fury-swipes 9icy-wind 12play-nice 15brine 18frost-breath 21slash 24flail 27charm 30snowscape 33thrash 36rest 39blizzard 42sheer-cold
614 0icicle-crash 1growl 1powder-snow 3endure 6fury-swipes 9icy-wind 12play-nice 15brine 18frost-breath *20aqua-jet 21slash 24flail 27charm 27swagger 30snowscape 33thrash 36rest 41blizzard 46sheer-cold 51superpower
615 1bind 1ice-shard 4confuse-ray 8rapid-spin 12icy-wind 16mist 16haze 20ancient-power 24aurora-beam 28slash 32night-slash 36freeze-dry 40light-screen 40reflect 44recover 48ice-beam 52acid-armor 56solar-beam 60sheer-cold
616 1absorb 1protect 4acid 8curse 12mega-drain 16struggle-bug 20yawn 24acid-armor 28giga-drain 32guard-swap 36body-slam 40recover 44bug-buzz 48final-gambit
617 1protect 1absorb 4acid 8curse 12mega-drain 16struggle-bug *20water-shuriken 20yawn *20double-team *20acid-spray *20quick-attack 20swift 24acid-armor 24agility 28giga-drain 32guard-swap 32power-swap 36body-slam 36u-turn 40recover 44bug-buzz 48final-gambit 52toxic
618 1mud-slap 1tackle 1water-gun 1thunder-shock 5endure 10mud-shot 15revenge 20charge 25sucker-punch 30electric-terrain 35bounce 40muddy-water 45discharge 50flail 55fissure
619 1pound 1detect 5fake-out 10reversal 15fury-swipes 20quick-guard 25force-palm 30u-turn 35drain-punch 40hone-claws 45aura-sphere 51bounce 55calm-mind 60high-jump-kick
620 1pound 1detect 5fake-out 10reversal 15fury-swipes 20quick-guard 20wide-guard 25force-palm 30u-turn 35drain-punch 40hone-claws 45aura-sphere 53bounce 59calm-mind 66high-jump-kick
621 1scratch 1leer 5bite 10dragon-tail 15metal-claw 20scary-face 25slash 30dragon-claw 35hone-claws 40crunch 45iron-head 50outrage 55superpower
622 1mud-slap 1astonish 4defense-curl 8pound 12shadow-punch 16curse 20night-shade 24stomping-tantrum 28iron-defense 32mega-punch 36shadow-ball 40heavy-slam 44phantom-force 48hammer-arm 52earthquake 56dynamic-punch
623 1mud-slap 1astonish 4defense-curl 8pound 12shadow-punch 16curse 20night-shade 24stomping-tantrum 28iron-defense *32high-horsepower 32mega-punch 36shadow-ball 40heavy-slam 46phantom-force 52hammer-arm 58earthquake 64dynamic-punch
624 1scratch 1leer 5fury-cutter 10metal-claw 15torment 20scary-face 25assurance 30metal-sound 35slash 40night-slash 45iron-defense 50retaliate 55iron-head 60swords-dance 65guillotine
625 1scratch 1leer 5fury-cutter 10metal-claw 15torment *20metal-burst 20scary-face 25assurance 30metal-sound 35slash 40night-slash 45iron-defense 50retaliate 57iron-head 64swords-dance 71guillotine
626 1tackle 1leer 5focus-energy 10fury-attack 15revenge 20scary-face 25horn-attack 30reversal 35throat-chop 40head-charge 45swords-dance 50megahorn 55giga-impact
627 1leer 1peck 6hone-claws 12wing-attack 18tailwind 24scary-face 30aerial-ace 36slash 42whirlwind 48crush-claw 55air-slash 60defog 66thrash 72brave-bird
628 0superpower 1leer 1peck 6hone-claws 12wing-attack 18tailwind 24scary-face 30aerial-ace 36slash 42whirlwind *43sky-attack 48crush-claw 57air-slash 64defog 72brave-bird 72thrash
629 1gust 1leer 6flatter 12pluck 18tailwind 24knock-off 30iron-defense 36whirlwind 42air-slash 48dark-pulse 54nasty-plot 60defog 66attract 72brave-bird
630 0bone-rush 1gust 1leer 6flatter 12pluck 18tailwind *20toxic 24knock-off 30iron-defense 36whirlwind 42air-slash *43sky-attack 48dark-pulse 57nasty-plot 64defog 72attract 80brave-bird
631 1lick 1tackle 5fury-swipes 10incinerate 15bug-bite 20stockpile 20swallow 20spit-up 25slash 30bind 35fire-lash 40hone-claws 45amnesia 50fire-spin 55inferno 60flare-blitz
632 1fury-cutter 1sand-attack 4vice-grip 8metal-claw 12beat-up 16bug-bite 20bite 24agility 28dig 32x-scissor 36crunch 40metal-sound 44iron-head 48entrainment 52iron-defense 56guillotine
633 1tackle 1focus-energy 4dragon-breath 8bite 12roar 16assurance 20headbutt 24work-up 28slam 32crunch 36scary-face 40dragon-pulse 44body-slam 48hyper-voice 52dragon-rush 56nasty-plot 60outrage
634 1tackle 1focus-energy 4dragon-breath 8bite 12roar 16assurance *20double-hit 20headbutt 24work-up 28slam 32crunch 36scary-face 40dragon-pulse 44body-slam 48hyper-voice 54dragon-rush 60nasty-plot 66outrage
635 1tackle 1focus-energy 4dragon-breath 8bite 12roar 16assurance *20double-hit 20headbutt *24tri-attack 24work-up 28slam 32crunch 36scary-face 40dragon-pulse 44body-slam 48hyper-voice 54dragon-rush 60nasty-plot 68outrage 76hyper-beam
636 1ember 1string-shot 6flame-charge 12struggle-bug 18flame-wheel 30screech 36leech-life 42bug-buzz 48take-down 54amnesia 60double-edge 66flare-blitz
637 0quiver-dance 1ember 1string-shot 6flame-charge 12struggle-bug 18flame-wheel *20fire-spin *20gust *20whirlwind *24fiery-dance 24bug-bite 30screech 36leech-life 42bug-buzz 48take-down 48heat-wave 54amnesia 60double-edge 62hurricane 66flare-blitz 70fire-blast 78rage-powder
638 1leer 1quick-attack 1helping-hand 1work-up 7metal-claw 14quick-guard 21double-kick 28retaliate 35metal-burst 42take-down 49sacred-sword 56swords-dance 63iron-head 70close-combat
639 1leer 1quick-attack 1helping-hand 1work-up 7smack-down 14quick-guard 21double-kick 28retaliate 35rock-slide 42take-down 49sacred-sword 56swords-dance 63stone-edge 70close-combat
640 1leer 1quick-attack 1helping-hand 1work-up 7magical-leaf 14quick-guard 21double-kick 28retaliate 35giga-drain 42synthesis 49sacred-sword 56swords-dance 63leaf-blade 70close-combat
641 1gust 1astonish 5leer 10swagger 15bite 20air-cutter 25agility 30tailwind 35air-slash 40crunch 45extrasensory 50uproar 55hammer-arm 60rain-dance 65hurricane 70thrash 77bleakwind-storm
642 1thunder-shock 1astonish 5leer 10swagger 15bite 20shock-wave 25agility 30charge 35volt-switch 40crunch 45discharge 50uproar 55hammer-arm 60rain-dance 65thunder 70thrash 75wildbolt-storm
643 1dragon-breath 1ancient-power 1fire-fang 1noble-roar 8slash 16crunch 24extrasensory 32dragon-pulse 40flamethrower 48fusion-flare 56hyper-voice 64fire-blast 72imprison 80outrage 88blue-flare
644 1dragon-breath 1ancient-power 1thunder-fang 1noble-roar 8slash 16crunch 24zen-headbutt 32dragon-claw 40thunderbolt 48fusion-bolt 56hyper-voice 64thunder 72imprison 80outrage 88bolt-strike
645 1smack-down 1sand-tomb 5leer 10block 15bulldoze 20rock-tomb 30imprison 35rock-slide 40earth-power 45extrasensory 50stone-edge 55hammer-arm 60sandstorm 65earthquake 70outrage 75fissure 80sandsear-storm
646 1dragon-breath 1ancient-power 1noble-roar 1freeze-dry 8slash 16endeavor 24dragon-pulse 32ice-beam 40hyper-voice 48scary-face 56blizzard 64imprison 72outrage 80glaciate 88sheer-cold
647 1leer 1helping-hand 1aqua-jet 1work-up 7bubble-beam 14quick-guard 21double-kick 26secret-sword 28retaliate 35aqua-tail 42take-down 49sacred-sword 56swords-dance 63hydro-pump 70close-combat
648 1sing 1confusion 1quick-attack 1round 21teeter-dance 26acrobatics 31psybeam 36echoed-voice 43u-turn 50relic-song 57psychic 64hyper-voice 71role-play 78close-combat 85perish-song
649 1fury-cutter 1quick-attack 7screech 14metal-claw 21fell-stinger 28flame-charge 35metal-sound 42x-scissor 49magnet-rise 56bug-buzz 63simple-beam 70zap-cannon 77lock-on 84techno-blast 91self-destruct
650 1vine-whip 1growl 8rollout 11bite 15leech-seed 18pin-missile 27take-down 32seed-bomb 35mud-shot 42body-slam 45pain-split 48wood-hammer
651 1vine-whip 1growl 8rollout 11bite 15leech-seed 24pin-missile 29take-down 32seed-bomb 35mud-shot 38bulk-up 43body-slam 47pain-split 53wood-hammer
652 0spiky-shield 1growl 1vine-whip 8rollout 11bite 15leech-seed *20feint *20tackle 24pin-missile 29take-down *35hammer-arm 35seed-bomb 41mud-shot 48bulk-up 54body-slam 60pain-split 66wood-hammer 78giga-impact
653 1scratch 1tail-whip 5ember 11howl 14flame-charge 17psybeam 20fire-spin 25light-screen 31psyshock 35flamethrower 38will-o-wisp 41psychic 43sunny-day 48fire-blast
654 1scratch 1tail-whip 5ember 11howl 14flame-charge 18psybeam 22fire-spin 28light-screen 36psyshock 41flamethrower 45will-o-wisp 49psychic 52sunny-day 56magic-room 59fire-blast
655 0mystical-fire 1scratch 1tail-whip 5ember 11howl 14flame-charge 18psybeam *20switcheroo *20role-play 22fire-spin *24shadow-ball 28light-screen 38psyshock *39future-sight 45flamethrower 51will-o-wisp 57psychic 62sunny-day 68magic-room 74fire-blast
656 1pound 1growl 5water-gun 8quick-attack 10lick 14water-pulse 18smokescreen 21round 25fling 29smack-down 35substitute 39bounce 43double-team 48hydro-pump
657 1pound 1growl 5water-gun 8quick-attack 10lick 14water-pulse 19smokescreen 23round 28fling 33smack-down 40substitute 45bounce 50double-team 56hydro-pump
658 0water-shuriken 1pound 1growl 5water-gun 8quick-attack 10lick 14water-pulse 19smokescreen *20night-slash *20role-play *20haze 23round 23shadow-sneak 28fling 28spikes 33smack-down 33aerial-ace 42substitute 45bounce 49extrasensory 56double-team 68hydro-pump
659 1mud-slap 1leer 3tackle 6laser-focus 9quick-attack 12mud-shot 15flail 18double-kick 21bulldoze 24dig 27bounce 30take-down 33swords-dance 36earthquake 39super-fang
660 1mud-slap 1leer 3tackle 6laser-focus 9quick-attack 12mud-shot 15flail 18double-kick 23bulldoze 28dig 33bounce 38take-down 43swords-dance 48earthquake 53super-fang 58hammer-arm
661 1growl 1peck 5quick-attack 10ember 15flail 20acrobatics 25agility 30aerial-ace 35tailwind 40steel-wing 45roost 50fly
662 0flame-charge 1growl 1peck 5quick-attack 10ember 15flail *20feint 22acrobatics 29agility 36aerial-ace 43tailwind 50steel-wing 57roost 64fly
663 1growl 1peck 1flame-charge 5quick-attack 10ember 15flail *20feint 22acrobatics 29agility 38aerial-ace *39flare-blitz 47tailwind 56steel-wing 65roost 74fly 83brave-bird
664 1tackle 1string-shot 6stun-spore 15bug-bite
665 0protect 1tackle 1string-shot 6stun-spore 15bug-bite *20harden
666 0protect 0gust 1tackle 1string-shot 6stun-spore 12light-screen 15bug-bite 17psybeam *20harden *20poison-powder *20sleep-powder *20struggle-bug 21supersonic 25draining-kiss 31safeguard 35bug-buzz 45quiver-dance 50hurricane
667 1tackle 1leer 5ember 8work-up 11headbutt 15noble-roar 20take-down 23fire-fang 28endeavor 33echoed-voice 36flamethrower 39crunch 43hyper-voice 46incinerate 50overheat
668 1tackle 1leer 5ember 8work-up 11headbutt 15noble-roar 20take-down 23fire-fang 28endeavor 33echoed-voice 38flamethrower 42crunch *45hyper-beam 48hyper-voice 51incinerate 57overheat
669 1vine-whip 1tackle 6fairy-wind 10safeguard 15razor-leaf 20wish 22magical-leaf 24grassy-terrain 28petal-blizzard 33synthesis 37misty-terrain 41moonblast 45petal-dance 48solar-beam
670 1vine-whip 1tackle 6fairy-wind 10safeguard 15razor-leaf 20wish 25magical-leaf 27grassy-terrain 33petal-blizzard 38synthesis 43misty-terrain 46moonblast 51petal-dance 58solar-beam
671 1vine-whip 1tackle 6fairy-wind 10safeguard 15razor-leaf 20wish *20grass-knot *20disarming-voice 25magical-leaf 27grassy-terrain 33petal-blizzard 38synthesis 43misty-terrain 46moonblast 51petal-dance 58solar-beam
672 1tackle 1growth 7vine-whip 9tail-whip 12leech-seed 13razor-leaf 16worry-seed 20synthesis 22take-down 26bulldoze 30seed-bomb 34bulk-up 38double-edge 42horn-leech 45leaf-blade
673 0aerial-ace 1growth 1tackle 7vine-whip 9tail-whip 12leech-seed 13razor-leaf 16worry-seed 20synthesis 22take-down 26bulldoze 30seed-bomb 34bulk-up *35earthquake 40double-edge 47horn-leech 55leaf-blade 58milk-drink
674 1tackle 1leer 4arm-thrust 8taunt 12circle-throw 16low-sweep 20work-up 24slash 28vital-throw 33crunch 36body-slam 40parting-shot 44entrainment
675 0night-slash 1tackle 1leer 4arm-thrust 8taunt 12circle-throw 16low-sweep *20bullet-punch 20work-up 24slash 28vital-throw 35crunch 40body-slam 46parting-shot 52entrainment 58hammer-arm
676 1tackle 1growl 5sand-attack 9baby-doll-eyes 12headbutt 15tail-whip 22bite 27odor-sleuth 33retaliate 35take-down 38charm 42sucker-punch 48cotton-guard
677 1scratch 1leer 3fake-out 6disarming-voice 9confusion 18covet 21psybeam 30light-screen 30reflect 33psyshock
678 1scratch 1leer 3fake-out 6disarming-voice 9confusion 12helping-hand 15charm 18covet *20mean-look 21psybeam 24sucker-punch 29role-play 34light-screen 34reflect 39psyshock 44imprison 49quick-guard 54psychic 59misty-terrain
679 1tackle 1fury-cutter 4shadow-sneak 8autotomize 12aerial-ace 16metal-sound 20slash 24night-slash 28retaliate 32iron-defense 36iron-head 40power-trick 44swords-dance 48sacred-sword
680 1tackle 1fury-cutter 4shadow-sneak 8autotomize 12aerial-ace 16metal-sound 20slash 24night-slash 28retaliate 32iron-defense 38iron-head 44power-trick 50swords-dance 56sacred-sword
681 0kings-shield 1tackle 1fury-cutter 4shadow-sneak 8autotomize 12aerial-ace 16metal-sound 20slash 24night-slash 28retaliate 32iron-defense 38iron-head 44power-trick *45head-smash 50swords-dance 56sacred-sword
682 1fairy-wind 1sweet-scent 3sweet-kiss 6echoed-voice 9draining-kiss 12aromatherapy 18attract 21flail 24misty-terrain 27psychic 30charm 33calm-mind 36moonblast 39skill-swap
683 1fairy-wind 1sweet-scent 3sweet-kiss 6echoed-voice 9disarming-voice 12aromatherapy 15draining-kiss 18attract *20aromatic-mist *20heal-pulse 21flail 24misty-terrain 27psychic 30charm 33calm-mind 36moonblast 39skill-swap 42psych-up
684 1tackle 1sweet-scent 3play-nice 6fairy-wind 9aromatherapy 12draining-kiss 15fake-tears 18round 21string-shot 24cotton-spore 27energy-ball 30wish 33play-rough 36cotton-guard 39endeavor
685 1tackle 1sweet-scent 3play-nice 6fairy-wind 9aromatherapy 12draining-kiss 15fake-tears 18round 21string-shot 24cotton-spore 27energy-ball 30wish 33play-rough 36cotton-guard 39endeavor 42sticky-web
686 1tackle 1peck 3hypnosis 6wrap 9payback 12pluck 15psybeam 18swagger 21slash 24night-slash 27psycho-cut 31switcheroo 33foul-play 36topsy-turvy 39superpower
687 1tackle 1peck 3hypnosis 6wrap 9payback 12pluck 15psybeam 18swagger *20reversal 21slash 24night-slash 27psycho-cut 33switcheroo 37foul-play 42topsy-turvy 47superpower
688 1mud-slap 1scratch 4withdraw 8water-gun 12fury-cutter 16fury-swipes 20ancient-power 24rock-polish 28slash 32hone-claws 36razor-shell 40shell-smash 44cross-chop
689 1mud-slap 1scratch 4withdraw 8water-gun 12fury-cutter 16fury-swipes 20ancient-power 24rock-polish 28slash 32hone-claws 36razor-shell *41skull-bash 42shell-smash 48cross-chop 54stone-edge
690 1tackle 1smokescreen 5acid 10water-gun 15tail-whip 20double-team 25poison-tail 30water-pulse 35toxic 40dragon-pulse 45aqua-tail 50sludge-bomb 55hydro-pump
691 1tackle 1smokescreen 5acid 10water-gun 15tail-whip 20double-team 25poison-tail 30water-pulse 35toxic 40dragon-pulse 45aqua-tail 52sludge-bomb 59hydro-pump 66outrage
692 1water-gun 1splash 5vice-grip 10flail 15aqua-jet 20smack-down 25hone-claws 30water-pulse 35swords-dance 40aura-sphere 45bounce 50muddy-water 55crabhammer
693 1water-gun 1splash 5vice-grip 10flail 15aqua-jet *20heal-pulse 20smack-down *24dark-pulse 25hone-claws *26dragon-pulse 30water-pulse 35swords-dance 42aura-sphere 49bounce 56muddy-water 63crabhammer
694 1mud-slap 1tail-whip 4pound 8thunder-shock 12quick-attack 16charge 20bulldoze 24volt-switch 28parabolic-charge 32thunder-wave 36thunderbolt 40electrify 44thunder
695 1mud-slap 1tail-whip 4pound 8thunder-shock 12quick-attack 16charge *20eerie-impulse 20bulldoze *24discharge 24volt-switch 28parabolic-charge 32thunder-wave 36thunderbolt 40electrify 44thunder
696 1tackle 1tail-whip 4roar 8ancient-power 12charm 16bite 20dragon-tail 24stomp 28rock-slide 32crunch 36dragon-claw 40thrash 44earthquake 48horn-drill
697 1tackle 1tail-whip 4roar 8ancient-power 12charm 16bite 20dragon-tail 24stomp 28rock-slide 32crunch 36dragon-claw 42thrash 48earthquake 54horn-drill 60giga-impact 66head-smash
698 1powder-snow 1growl 4encore 8ancient-power 12icy-wind 16round 20mist 24aurora-beam 28thunder-wave 32nature-power 36freeze-dry 40ice-beam 44light-screen 48hail 52blizzard 56hyper-beam
699 1powder-snow 1growl 4encore 8ancient-power 12icy-wind 16round 20mist 24aurora-beam 28thunder-wave 32nature-power 36freeze-dry 42ice-beam 48light-screen 54hail 60blizzard 66hyper-beam
700 0disarming-voice 1tackle 1tail-whip 1growl 1covet 1helping-hand 5sand-attack 10quick-attack 15baby-doll-eyes 20swift 25bite 25light-screen 30copycat 30draining-kiss 35baton-pass 35misty-terrain 40take-down 40skill-swap 45charm 45psych-up 50double-edge 50moonblast 55last-resort
701 1tackle 1hone-claws 4wing-attack 8detect 12aerial-ace 16encore 20feather-dance 24brick-break 28bounce 32taunt 36roost 40swords-dance 44flying-press 48high-jump-kick 52endeavor 56sky-attack
702 1tail-whip 1nuzzle 5tackle 10charge 15thunder-shock 20charm 25parabolic-charge 30volt-switch 35rest 35snore 40discharge 45play-rough 50super-fang 55entrainment 60thunder
703 1tackle 1harden 5guard-split 10smack-down 15flail 20ancient-power 25rock-polish 30light-screen 35rock-slide 40skill-swap 45power-gem 50stealth-rock 55moonblast 60stone-edge
704 1tackle 1absorb 5water-gun 10dragon-breath 15protect 20flail 25water-pulse 30rain-dance 35dragon-pulse 41curse 45body-slam 50muddy-water
705 0acid-spray 1tackle 1absorb 5water-gun 10dragon-breath 15protect *20acid-armor 20flail 25water-pulse 30rain-dance 35dragon-pulse 43curse 49body-slam 56muddy-water
706 0aqua-tail 1acid-spray 1tackle 1absorb 5water-gun 10dragon-breath 15protect *20acid-armor *20tearful-look *20feint *20poison-tail 20flail 25water-pulse 30rain-dance 35dragon-pulse 43curse 49body-slam 58muddy-water 67power-whip
707 1astonish 4tackle 8fairy-wind 12torment 16fairy-lock 20metal-sound 24draining-kiss 28recycle 32imprison 36flash-cannon 40play-rough 44magic-room 48foul-play 52last-resort
708 1tackle 1astonish 4branch-poke 8leech-seed 12confuse-ray 16will-o-wisp 20hex 24growth 28horn-leech 32curse 36phantom-force 40ingrain 44wood-hammer 48destiny-bond 52forests-curse
709 0shadow-claw 1tackle 1astonish 4branch-poke 8leech-seed 12confuse-ray 16will-o-wisp 20hex 24growth 28horn-leech 32curse 36phantom-force 40ingrain 44wood-hammer 48destiny-bond 52forests-curse
710 1astonish 4shadow-sneak 8confuse-ray 12trick-or-treat 12razor-leaf 16leech-seed 20bullet-seed 24scary-face 28worry-seed 32seed-bomb 36shadow-ball 40trick 44pain-split
711 1astonish 4shadow-sneak 8confuse-ray 12trick-or-treat 12razor-leaf 16leech-seed 20bullet-seed 24scary-face 28worry-seed *32moonblast 32seed-bomb *36explosion 36shadow-ball 40trick 44pain-split 48phantom-force
712 1harden 1rapid-spin 3tackle 6powder-snow 9curse 12icy-wind 15protect 18avalanche 21bite 24ice-fang 27iron-defense 30recover 33crunch 36take-down 39blizzard 42double-edge
713 0body-slam 1rapid-spin 1harden 3tackle 6powder-snow 9curse 12icy-wind 15protect 18avalanche *20wide-guard 21bite 24ice-fang 27iron-defense 30recover 33crunch 36take-down 41blizzard 46double-edge 51icicle-crash
714 1tackle 1absorb 4gust 8supersonic 12double-team 16wing-attack 20bite 24air-cutter 28whirlwind 32super-fang 36air-slash 40screech 44roost 49tailwind 52hurricane
715 0dragon-pulse 1tackle 1absorb 4gust 8supersonic 12double-team 16wing-attack *20moonlight 20bite 24air-cutter 28whirlwind 32super-fang 36air-slash 40screech 44roost 51tailwind 56hurricane 62boomburst
716 1tackle 1gravity 5light-screen 10aurora-beam 15nature-power 20night-slash 25aromatherapy 30psych-up 35horn-leech 40misty-terrain 45ingrain 50take-down 55geomancy 60moonblast 65heal-pulse 70megahorn 75close-combat 80outrage 85giga-impact
717 1gust 1double-team 5taunt 10snarl 15disable 20sucker-punch 25tailwind 30roost 35air-slash 40dark-pulse 45psychic 50oblivion-wing 55phantom-force 60foul-play 65dragon-rush 70hurricane 75focus-blast 80sky-attack 85hyper-beam
718 1bind 1bulldoze 1dragon-breath 1bite 8haze 16dig 24safeguard 28thousand-arrows 28thousand-waves 32crunch 35core-enforcer 40dragon-pulse 48lands-wrath 56glare 64sandstorm 72coil 80earthquake 88outrage
719 1tackle 1harden 7guard-split 14smack-down 21flail 28ancient-power 35diamond-storm 35rock-polish 42light-screen 49rock-slide 56skill-swap 63power-gem 70stealth-rock 77moonblast 84stone-edge
720 1confusion 1ally-switch 1destiny-bond 6astonish 10trick 15light-screen 19psybeam 25skill-swap 29guard-split 29power-split 35phantom-force 46zen-headbutt 50trick-room 50wonder-room 55shadow-ball 68nasty-plot 75psychic 85hyperspace-hole
721 1water-gun 1fire-spin 6leer 12weather-ball 18flame-charge 24water-pulse 30scary-face 36incinerate 37steam-eruption 42stomp 48scald 54take-down 60mist 60haze 66hydro-pump 78flare-blitz 84overheat 90explosion
722 1tackle 1growl 3leafage 6astonish 9peck 12shadow-sneak 15razor-leaf 18synthesis 21pluck 24nasty-plot 27sucker-punch 30leaf-blade 33feather-dance 36brave-bird
723 1tackle 1growl 3leafage 6astonish 9peck 12shadow-sneak 15razor-leaf 20synthesis 25pluck 30nasty-plot 35sucker-punch 40leaf-blade 45feather-dance 50brave-bird
724 0spirit-shackle 1tackle 1growl 3leafage 6astonish 9peck 12shadow-sneak 15razor-leaf *20u-turn *20spite 20synthesis 25pluck *28phantom-force 30nasty-plot 37sucker-punch *41leaf-storm 44leaf-blade 51feather-dance 58brave-bird
725 1scratch 1growl 3ember 6lick 9roar 12fury-swipes 15bite 18double-kick 21fire-fang 24scary-face 27swagger 30flamethrower 33thrash 36flare-blitz
726 1scratch 1growl 3ember 6lick 9roar 12fury-swipes 15bite 20double-kick 25fire-fang 30scary-face 35swagger 40flamethrower 45thrash 50flare-blitz
727 0darkest-lariat 1scratch 1growl 3ember 6lick 9roar 12fury-swipes 15bite *20bulk-up 20double-kick 25fire-fang 30scary-face *35cross-chop 35swagger 44flamethrower 51thrash 58flare-blitz
728 1pound 1growl 3water-gun 6disarming-voice 9aqua-jet 12baby-doll-eyes 15icy-wind 18sing 21bubble-beam 24encore 27misty-terrain 30hyper-voice 33moonblast 36hydro-pump
729 1pound 1growl 3water-gun 6disarming-voice 9aqua-jet 12baby-doll-eyes 15icy-wind 20sing 25bubble-beam 30encore 35misty-terrain 40hyper-voice 45moonblast 50hydro-pump
730 0sparkling-aria 1pound 1growl 3water-gun 6disarming-voice 9aqua-jet 12baby-doll-eyes 15icy-wind 20sing 25bubble-beam 30encore 37misty-terrain 44hyper-voice 51moonblast 58hydro-pump
731 1peck 3growl 7echoed-voice 9rock-smash 13supersonic 15pluck 19roost 21fury-attack 25screech 27drill-peck 31bullet-seed 33feather-dance 37hyper-voice
732 1peck 3growl 7echoed-voice 9rock-smash 13supersonic 16pluck *20rock-blast 21roost 24fury-attack 29screech 32drill-peck 37bullet-seed 40feather-dance 45hyper-voice
733 0beak-blast 1peck 3growl 7echoed-voice 9rock-smash 13supersonic 16pluck *20rock-blast 21roost 24fury-attack 30screech 34drill-peck 40bullet-seed 44feather-dance 50hyper-voice
734 1tackle 3leer 7payback 10sand-attack 13work-up 19bite 22mud-slap 25super-fang 28take-down 31scary-face 34crunch 37yawn 40thrash 43rest
735 1tackle 3leer 7payback 10sand-attack 13work-up 19bite 23mud-slap 27super-fang 31take-down 35scary-face 39crunch 43yawn 47thrash 52rest
736 1vice-grip 1mud-slap 5string-shot 10bug-bite 15bite 21spark 25sticky-web 30x-scissor 35crunch 40dig
737 0charge 1vice-grip 1mud-slap 5string-shot 10bug-bite 15bite 23spark 29sticky-web 36x-scissor 43crunch 50dig 57iron-defense 64discharge
738 0thunderbolt 1vice-grip 1mud-slap 1charge 5string-shot 10bug-bite 15bite 23spark 29sticky-web 36x-scissor 36bug-buzz 43crunch 43guillotine 50dig 50fly 57iron-defense 57agility 64discharge 64zap-cannon
739 1vice-grip 5rock-smash 9leer 13bubble-beam 17protect 22brick-break 25slam 29payback 33reversal 37crabhammer 42iron-defense 45dynamic-punch 49close-combat
740 0ice-punch 1vice-grip 5rock-smash 9leer 17protect 17bubble-beam 22brick-break 25slam 29payback 29avalanche 33reversal 37crabhammer 37ice-hammer 42iron-defense 45dynamic-punch 49close-combat
741 1pound 4growl 6peck 10helping-hand 13air-cutter 16baton-pass 20feather-dance 23acrobatics 26teeter-dance 30roost 33flatter 36air-slash 40revelation-dance 43agility 47hurricane
742 1absorb 1fairy-wind 6stun-spore 12sweet-scent 18draining-kiss 24struggle-bug 30covet 36switcheroo 42dazzling-gleam 48bug-buzz 54quiver-dance
743 0pollen-puff 1absorb 1fairy-wind 6stun-spore 12sweet-scent 18draining-kiss 24struggle-bug 32covet 40switcheroo 48dazzling-gleam 56bug-buzz 64quiver-dance
744 1tackle 1leer 4sand-attack 8double-team 12rock-throw 16howl 20bite 24rock-tomb 28roar 32rock-slide 36crunch 40scary-face 44stealth-rock 48stone-edge
745 0sucker-punch 1leer 1tackle 4sand-attack 8double-team 12rock-throw 16howl *20accelerock *20quick-guard *20quick-attack 20bite 24rock-tomb 30roar 36rock-slide 42crunch 48scary-face 54stealth-rock 60stone-edge
746 1water-gun 1growl 4helping-hand 8beat-up 12brine 16tearful-look 20dive 24soak 28uproar 32aqua-tail 36aqua-ring 40endeavor 44hydro-pump 48double-edge
747 1poison-sting 1peck 5wide-guard 10bite 15venoshock 20recover 25pin-missile 30toxic-spikes 35liquidation 40acid-spray 45poison-jab 50toxic
748 0baneful-bunker 1poison-sting 1peck 5wide-guard 10bite 15venoshock 20recover 25pin-missile 30toxic-spikes 35liquidation 42acid-spray 49poison-jab 56toxic
749 1mud-slap 1rock-smash 4iron-defense 8double-kick 12bulldoze 16stomp 20strength 24counter 28high-horsepower 32heavy-slam 36earthquake 40mega-kick 44superpower
750 1mud-slap 1rock-smash 4iron-defense 8double-kick 12bulldoze 16stomp 20strength 24counter 28high-horsepower 34heavy-slam 40earthquake 46mega-kick 52superpower
751 1water-gun 1infestation 4bug-bite 8bite 12bubble-beam 16aqua-ring 20headbutt 24crunch 28soak 32entrainment 36lunge 40liquidation 44leech-life 48mirror-coat
752 1water-gun 1infestation 4bug-bite 8bite 12bubble-beam 16aqua-ring *20wide-guard 20headbutt 26crunch 32soak 38entrainment 44lunge 50liquidation 56leech-life 62mirror-coat
753 1fury-cutter 1leafage 5growth 10ingrain 15razor-leaf 20sweet-scent 25slash 30x-scissor 35synthesis 40leaf-blade 45sunny-day 50solar-beam
754 0petal-blizzard 1fury-cutter 1leafage 5growth 10ingrain 15razor-leaf *20night-slash 20sweet-scent 25slash 30x-scissor 37synthesis 44leaf-blade 50solar-beam 51sunny-day 63solar-blade
755 1absorb 1astonish 4confuse-ray 8ingrain 12mega-drain 16sleep-powder 20moonlight 25strength-sap 28giga-drain 32dazzling-gleam 36spore 40moonblast 44dream-eater
756 1absorb 1astonish 4confuse-ray 8ingrain 12mega-drain 16sleep-powder 20moonlight 27strength-sap 32giga-drain 38dazzling-gleam 44spore 50moonblast 56dream-eater
757 1scratch 1poison-gas 5smog 10ember 15poison-fang 20sweet-scent 25nasty-plot 30incinerate 35venoshock 40dragon-pulse 45flamethrower 50toxic 55endeavor
758 0fire-lash 1poison-gas 1scratch 5smog 10ember 15poison-fang *20knock-off *20torment *20swagger *20encore *20disable *20pound 20sweet-scent 25nasty-plot 30incinerate 37venoshock 44dragon-pulse 51flamethrower 55endeavor 58toxic
759 1tackle 1leer 4baby-doll-eyes 8payback 12brutal-swing 16endure 20strength 24take-down 28flail 32hammer-arm 36thrash 40pain-split 44double-edge 48superpower
760 0bind 1tackle 1leer 4baby-doll-eyes 8payback 12brutal-swing 16endure 20strength 24take-down 30flail 36hammer-arm 42thrash 48pain-split 54double-edge 60superpower
761 1splash 4play-nice 8rapid-spin 12razor-leaf 16sweet-scent 20magical-leaf 24flail 28teeter-dance 32aromatic-mist
762 1splash 4play-nice 8rapid-spin 12razor-leaf 16sweet-scent 22magical-leaf 24flail 28stomp 34teeter-dance 40aromatic-mist 46leaf-storm
763 0trop-kick 1splash 4play-nice 8rapid-spin 12razor-leaf 16sweet-scent *20swagger 22magical-leaf 24flail 28stomp 34teeter-dance *39power-whip 40aromatic-mist 46leaf-storm 58high-jump-kick
764 1wrap 1growth 3vine-whip 6helping-hand 9draining-kiss 12charm 15magical-leaf 18synthesis 21leech-seed 24grass-knot 27sweet-kiss 30floral-healing 33petal-blizzard 36bind 39play-rough 42sweet-scent 45petal-dance 48grassy-terrain
765 1confusion 1taunt 5after-you 10calm-mind 15stored-power 20psych-up 25quash 30nasty-plot 35zen-headbutt 40trick-room 45psychic 50instruct 55foul-play 60future-sight
766 1tackle 1leer 5rock-smash 10focus-energy 15beat-up 20scary-face 25take-down 30fling 35bulk-up 40thrash 45double-edge 50close-combat 55reversal 60giga-impact
767 1struggle-bug 1sand-attack 1defense-curl
768 0first-impression 1struggle-bug 1sand-attack 1defense-curl 4rock-smash 8fury-cutter 12mud-shot 16bug-bite *20spite 20iron-defense 24sucker-punch 28slash 32razor-shell 36pin-missile 40swords-dance 44liquidation
769 1absorb 1harden 5astonish 10sand-tomb 15mega-drain 20sand-attack 25bulldoze 30hypnosis 35giga-drain 40iron-defense 45shadow-ball 50earth-power 55shore-up 60sandstorm
770 1absorb 1harden 5astonish 10sand-tomb 15mega-drain 20sand-attack 25bulldoze 30hypnosis 35giga-drain 40iron-defense 47shadow-ball 54earth-power 61shore-up 68sandstorm
771 1baton-pass 1harden 5helping-hand 10taunt 15safeguard 20counter 25purify 30curse 35gastro-acid 40pain-split 45recover 50soak 55toxic 60memento
772 1tackle 1imprison 5aerial-ace 10scary-face 15double-hit 20metal-sound 25crush-claw 30air-slash 35tri-attack 40x-scissor 45iron-head 50take-down 55double-edge
773 0multi-attack 1imprison 1tackle 5aerial-ace 10scary-face 15double-hit *20thunder-fang *20ice-fang *20fire-fang *20poison-fang *20bite 20metal-sound 25crush-claw 30air-slash 35tri-attack *36explosion 40x-scissor 45iron-head 45crunch 50take-down 55double-edge 60parting-shot
774 1tackle 3defense-curl 8rollout 10confuse-ray 15swift 17ancient-power 22self-destruct 24stealth-rock 29take-down 31rock-polish 36cosmic-power 38power-gem 43double-edge 45shell-smash 50explosion
775 1defense-curl 1rollout 6stockpile 6spit-up 6swallow 11rapid-spin 16yawn 21slam 26flail 31sucker-punch 36psych-up 41wood-hammer 46thrash
776 1smog 1tackle 4ember 8protect 12endure 16flail 20incinerate 24iron-defense 28dragon-pulse 32body-slam 36flamethrower 40shell-trap 44shell-smash 48overheat 52explosion
777 1nuzzle 1tackle 5defense-curl 10charge 15thunder-shock 20fell-stinger 25spark 30pin-missile 35magnet-rise 40zing-zap 45discharge 50electric-terrain 55wild-charge 60spiky-shield
778 1scratch 1splash 1astonish 1copycat 6shadow-sneak 12double-team 18baby-doll-eyes 24mimic 30hone-claws 36slash 39wood-hammer 42shadow-claw 48charm 54play-rough 60pain-split
779 1water-gun 4astonish 9confusion 12bite 17aqua-jet 20disable 25psyshock 28crunch 33aqua-tail 36screech 41psychic-fangs 44wave-crash
780 1play-nice 1echoed-voice 5twister 10protect 15glare 20safeguard 25dragon-breath 30extrasensory 35dragon-pulse 40light-screen 45fly 50hyper-voice 55outrage
781 1absorb 1rapid-spin 4astonish 8wrap 12mega-drain 16growth 20gyro-ball 24switcheroo 28giga-drain 32whirlpool 36heavy-slam 40slam 44shadow-ball 48metal-sound 52anchor-shot 56energy-ball 60phantom-force 64power-whip
782 1tackle 1leer 4protect 8dragon-tail 12scary-face 16headbutt 20work-up 24screech 28iron-defense 32dragon-claw 36noble-roar 40dragon-dance 44outrage
783 1tackle 1leer 4protect 8dragon-tail 12scary-face 16headbutt 20work-up 24screech 28iron-defense 32dragon-claw 38noble-roar 44dragon-dance 50outrage 56close-combat
784 0clanging-scales 1tackle 1leer 4protect 8dragon-tail 12scary-face 16headbutt 20work-up 24screech 28iron-defense 32dragon-claw 38noble-roar 44dragon-dance 52outrage 60close-combat 68clangorous-soul 76boomburst
785 1quick-attack 1thunder-shock 5withdraw 10fairy-wind 15false-swipe 20spark 25shock-wave 30charge 35agility 40screech 45discharge 50mean-look 55natures-madness 60wild-charge 65brave-bird 70power-swap 75electric-terrain
786 1astonish 1confusion 5withdraw 10aromatherapy 15draining-kiss 20psybeam 25flatter 30aromatic-mist 35sweet-scent 40extrasensory 45psyshock 50mean-look 55natures-madness 60moonblast 65tickle 70skill-swap 75psychic-terrain
787 1leafage 1rock-smash 5withdraw 10disable 15leech-seed 20mega-drain 25whirlwind 30horn-attack 35scary-face 40horn-leech 45zen-headbutt 50mean-look 55natures-madness 60wood-hammer 65megahorn 70skull-bash 75grassy-terrain
788 1disarming-voice 1water-gun 5withdraw 10mist 10haze 15aqua-ring 20water-pulse 25brine 30defog 35heal-pulse 40surf 45muddy-water 50mean-look 55natures-madness 60moonblast 65hydro-pump 70soak 75misty-terrain
789 1splash 1teleport
790 0cosmic-power 1splash 1teleport
791 0sunsteel-strike 1splash 1teleport 1cosmic-power 14metal-sound *20metal-claw *20noble-roar 21zen-headbutt 24iron-head 28flash-cannon 35morning-sun 42crunch 49metal-burst 56wild-charge 63solar-beam 70flare-blitz 77wide-guard 84giga-impact
792 0moongeist-beam 1splash 1teleport 1cosmic-power 7night-shade 14confuse-ray *20confusion *20hypnosis 21air-slash 28shadow-ball 35moonlight 42night-daze 49psychic 56moonblast 63phantom-force 70dream-eater 77wide-guard
793 1wrap 1pound 5acid 10tickle 15acid-spray 20clear-smog 25power-split 25guard-split 30venoshock 35headbutt 40toxic-spikes 45venom-drench 50power-gem 55stealth-rock 60mirror-coat 65wonder-room 70head-smash
794 1power-up-punch 1harden 5taunt 10fell-stinger 15vital-throw 20bulk-up 25endure 30reversal 35mega-punch 40lunge 45focus-energy 50dynamic-punch 55counter 60hammer-arm 65superpower 70focus-punch
795 1feint 1rapid-spin 5leer 10quick-guard 15bug-bite 20low-kick 25double-kick 30triple-kick 35stomp 40agility 45lunge 50bounce 55speed-swap 60bug-buzz 65quiver-dance 70high-jump-kick
796 1wrap 1thunder-shock 5charge 10thunder-wave 15ingrain 20spark 25shock-wave 30hypnosis 35eerie-impulse 40thunder-punch 45discharge 50magnet-rise 55thunderbolt 60electric-terrain 65power-whip 70zap-cannon
797 1absorb 1tackle 5harden 10wide-guard 15mega-drain 20smack-down 25ingrain 30autotomize 35giga-drain 40flash-cannon 45metal-sound 50iron-defense 55leech-seed 60heavy-slam 65double-edge 70skull-bash
798 1fury-cutter 1vacuum-wave 5razor-leaf 10false-swipe 15cut 20air-cutter 25aerial-ace 30detect 35night-slash 40synthesis 45laser-focus 50defog 55leaf-blade 60sacred-sword 65swords-dance 70guillotine
799 1bite 1dragon-tail 5swallow 5stockpile 10knock-off 15stomp 20stomping-tantrum 25wide-guard 30crunch 35body-slam 40gastro-acid 45hammer-arm 50heavy-slam 55dragon-rush 60belch 65thrash 70giga-impact
800 1confusion 1metal-claw 1morning-sun 1moonlight 1charge-beam 8stealth-rock 16slash 24night-slash 32psycho-cut 40stored-power 48rock-blast 56iron-defense 64power-gem 72photon-geyser 80gravity 88prismatic-laser
801 1gyro-ball 1helping-hand 6defense-curl 12rollout 18iron-defense 24magnetic-flux 30psybeam 36aurora-beam 42lock-on 48shift-gear 54trick 60iron-head 66aura-sphere 72flash-cannon 78pain-split 84zap-cannon 90fleur-cannon
802 1copycat 1shadow-sneak 1feint 1counter 9role-play 18shadow-punch 21thunder-punch 21fire-punch 21ice-punch 27force-palm 36assurance 45sucker-punch 54drain-punch 63psych-up 72spectral-thief 81laser-focus 90endeavor 99close-combat
803 1peck 1growl 1helping-hand 1acid 7fury-attack 14fell-stinger 21charm 26dragon-pulse 28venoshock 35venom-drench 42nasty-plot 49poison-jab 56gastro-acid 63toxic
804 0air-cutter 1peck 1growl 1helping-hand 1acid 7fury-attack 14fell-stinger *21air-slash 21charm 26dragon-pulse 28venoshock 35venom-drench 42nasty-plot 49poison-jab 56gastro-acid 63toxic 70dragon-rush
805 1tackle 1harden 5rock-throw 10protect 15stomp 20block 25rock-slide 30wide-guard 35autotomize 40rock-blast 45magnet-rise 50iron-defense 55iron-head 60take-down 65stealth-rock 70double-edge
806 1astonish 1fire-spin 5light-screen 10ember 15night-shade 20confuse-ray 25magic-coat 30incinerate 35hypnosis 40mystical-fire 45shadow-ball 50calm-mind 55will-o-wisp 60trick 65fire-blast 70mind-blown
807 1power-up-punch 1fake-out 1scratch 1quick-attack 1snarl 1spark 8fury-swipes 16quick-guard 24slash 32volt-switch 40charge 48thunder-punch 56hone-claws 64discharge 72wild-charge 80agility 88plasma-fists 96close-combat
808 1thunder-shock 1harden 8tail-whip 16headbutt 24thunder-wave 32acid-armor 40flash-cannon
809 0thunder-punch 1thunder-shock 1harden 8tail-whip 16headbutt 24thunder-wave 32acid-armor 40flash-cannon 48mega-punch 56protect 64discharge 72dynamic-punch 80superpower 88double-iron-bash 96hyper-beam
810 1scratch 1growl 6branch-poke 8taunt 12razor-leaf 17screech 20knock-off 24slam 28uproar 32wood-hammer 36endeavor
811 0double-hit 1scratch 1growl 6branch-poke 8taunt 12razor-leaf 19screech 24knock-off 30slam 36uproar 42wood-hammer 48endeavor
812 0drum-beating 1scratch 1growl 1double-hit 6branch-poke 8taunt 12razor-leaf 19screech *20noble-roar *20grassy-terrain 24knock-off 30slam 38uproar 46wood-hammer 54endeavor 62boomburst
813 1tackle 1growl 6ember 8quick-attack 12double-kick 17flame-charge 20agility 24headbutt 28counter 32bounce 36double-edge
814 1tackle 1growl 6ember 8quick-attack 12double-kick 19flame-charge 24agility 30headbutt 36counter 42bounce 48double-edge
815 0pyro-ball 1tackle 1growl 6ember 8quick-attack 12double-kick 19flame-charge *20feint 24agility 30headbutt 38counter 46bounce 54double-edge 62court-change
816 1pound 1growl 6water-gun 8bind 12water-pulse 17tearful-look 20sucker-punch 24u-turn 28liquidation 32soak 36rain-dance
817 1pound 1growl 6water-gun 8bind 12water-pulse 19tearful-look 24sucker-punch 30u-turn 36liquidation 42soak 48rain-dance
818 0snipe-shot 1pound 1growl 6water-gun 8bind 12water-pulse 19tearful-look *20acrobatics 24sucker-punch 30u-turn 38liquidation 46soak 54rain-dance 62hydro-pump
819 1tackle 1tail-whip 5bite 10stuff-cheeks 15stockpile 15spit-up 15swallow 20body-slam 25rest 30counter 35bullet-seed 40super-fang 45belch
820 0covet 1tackle 1tail-whip 5bite 10stuff-cheeks 15stockpile 15spit-up 15swallow 20body-slam 27rest 34counter 41bullet-seed 48super-fang 55belch
821 1leer 1peck 4power-trip 8hone-claws 12fury-attack 16pluck 20taunt 24scary-face 28drill-peck 32swagger 36brave-bird
822 1leer 1peck 4power-trip 8hone-claws 12fury-attack 16pluck 22taunt 28scary-face 34drill-peck 40swagger 46brave-bird
823 0steel-wing 1leer 1peck 4power-trip 8hone-claws 12fury-attack 16pluck *20screech *20metal-sound *20iron-defense 22taunt 28scary-face 34drill-peck 42swagger 50brave-bird
824 1struggle-bug
825 0reflect 0light-screen 0confusion 1struggle-bug
826 1reflect 1light-screen 1confusion 1struggle-bug 4confuse-ray 8magic-coat 12agility 16psybeam 20hypnosis 24ally-switch 28bug-buzz 32mirror-coat 36psychic 40after-you 44calm-mind 48psychic-terrain
827 1quick-attack 1tail-whip 4beat-up 8hone-claws 12snarl 16assurance 20nasty-plot 24sucker-punch 28night-slash 32tail-slap 36foul-play
828 0thief 1quick-attack 1tail-whip 4beat-up 8hone-claws 12snarl 16assurance 22nasty-plot 28sucker-punch 34night-slash 40tail-slap 46foul-play 52parting-shot
829 1leafage 1sing 4rapid-spin 8sweet-scent 12razor-leaf 16round 21leaf-tornado 24synthesis 28hyper-voice 32aromatherapy 36leaf-storm
830 0cotton-spore 1leafage 1sing 4rapid-spin 8sweet-scent 12razor-leaf 16round 23leaf-tornado 28synthesis 34hyper-voice 40aromatherapy 46leaf-storm 52cotton-guard
831 1tackle 1growl 4defense-curl 8copycat 12guard-split 16double-kick 21headbutt 25take-down 28guard-swap 32reversal 36cotton-guard 40double-edge
832 1tackle 1growl 4defense-curl 8copycat 12guard-split 16double-kick 21headbutt 27take-down 32guard-swap 38reversal 44cotton-guard 50double-edge 56last-resort
833 1tackle 1water-gun 7bite 14protect 21headbutt 28counter 35jaw-lock 42liquidation 49body-slam
834 0rock-tomb 1tackle 1water-gun 7bite 14protect *20rock-polish *21razor-shell 21headbutt *24crunch 30counter 39jaw-lock 48liquidation 57body-slam 66head-smash
835 1tackle 1tail-whip 5nuzzle 10bite 15roar 20spark 26charm 30crunch 35charge 40wild-charge 45play-rough
836 1tackle 1tail-whip 5nuzzle 10bite 15roar *20electrify 20spark 28charm 34crunch 41charge 48wild-charge 55play-rough 62electric-terrain
837 1tackle 1smokescreen 5rapid-spin 10smack-down 15rock-polish 20ancient-power 25incinerate 30stealth-rock 35heat-crash 40rock-blast
838 0flame-charge 1tackle 1smokescreen 5rapid-spin 10smack-down 15rock-polish 20ancient-power 27incinerate 35stealth-rock 41heat-crash 48rock-blast 55stone-edge
839 0tar-shot 1tackle 1smokescreen 1flame-charge 5rapid-spin 10smack-down 15rock-polish 20ancient-power 27incinerate 37stealth-rock 45heat-crash 54rock-blast 63stone-edge
840 1astonish 1withdraw
841 0wing-attack 1astonish 1withdraw 4acid-spray 8acrobatics 12leech-seed 16protect *20twister *20recycle *20growth 20dragon-breath 24dragon-dance 28dragon-pulse 32grav-apple 36iron-defense 40fly 44dragon-rush
842 0headbutt 1astonish 1withdraw 4curse 8stomp 12leech-seed 16protect *20growth *20recycle *20sweet-scent 20bullet-seed 24recover 28apple-acid 32body-slam 36iron-defense 40dragon-pulse 44energy-ball
843 1sand-attack 1wrap 5minimize 10brutal-swing 15bulldoze 20headbutt 25glare 30dig 35sandstorm 40slam 45coil 50sand-tomb
844 1sand-attack 1wrap 5minimize 10brutal-swing 15bulldoze 20headbutt 25glare 30dig 35sandstorm 42slam 49coil 51sand-tomb
845 1peck 1stockpile 1spit-up 1swallow 7water-gun 14fury-attack 21pluck 28dive 35drill-peck 42amnesia 49thrash 56hydro-pump
846 1peck 1aqua-jet 6fury-attack 12bite 18agility 24dive 30focus-energy 36crunch 42liquidation 48double-edge
847 1peck 1aqua-jet 6fury-attack 12bite 18agility *24throat-chop 24dive 32focus-energy 40crunch 48liquidation 56double-edge
848 1growl 1acid 1flail 1nuzzle 1tearful-look 39belch
849 0spark 1leer 1growl 1acid 1thunder-shock 1nuzzle 1noble-roar 1flail 1tearful-look 1acid-spray 4charge 8shock-wave 12scary-face 16taunt 24screech 28swagger 32toxic 36discharge 39belch 40poison-jab 44overdrive 48boomburst 52shift-gear
850 1ember 1smokescreen 5wrap 10bite 15flame-wheel 20bug-bite 25coil 30slam 35fire-spin 40crunch 45fire-lash 50lunge 55burn-up
851 1ember 1smokescreen 5wrap 10bite 15flame-wheel 20bug-bite 25coil 32slam *35inferno 39fire-spin 46crunch 53fire-lash 60lunge 67burn-up
852 1rock-smash 1leer 5feint 10bind 15detect 20brick-break 25bulk-up 30submission 35taunt 40reversal 45superpower
853 0octolock 1rock-smash 1leer 5feint 10bind 15detect *20octazooka 20brick-break 25bulk-up 30submission 35taunt 40reversal 45superpower 50topsy-turvy
854 1withdraw 1astonish 6aromatic-mist 12mega-drain 24sucker-punch 30sweet-scent 36giga-drain 42nasty-plot 48shadow-ball 54memento 60shell-smash
855 0teatime 1withdraw 1astonish 6aromatic-mist 12mega-drain 18protect *20strength-sap 24sucker-punch 30sweet-scent 36giga-drain 42nasty-plot 48shadow-ball 54memento 60shell-smash 66curse
856 1confusion 1play-nice 5life-dew 10disarming-voice 15aromatic-mist 20psybeam 25heal-pulse 30dazzling-gleam 35calm-mind 40psychic 45healing-wish
857 0brutal-swing 1confusion 1play-nice 5life-dew 10disarming-voice 15aromatic-mist 20psybeam 25heal-pulse 30dazzling-gleam 37calm-mind 44psychic 51healing-wish
858 0psycho-cut 1confusion 1play-nice 1brutal-swing 5life-dew 10disarming-voice 15aromatic-mist 20psybeam 25heal-pulse 30dazzling-gleam 37calm-mind 46psychic 55healing-wish 64magic-powder
859 1fake-out 1confide 4bite 8flatter 12fake-tears 16assurance 20swagger 24sucker-punch 28torment 33dark-pulse 36nasty-plot 40play-rough 44foul-play
860 0false-surrender 1fake-out 1confide 4bite 8flatter 12fake-tears 16assurance 20swagger 24sucker-punch 28torment 35dark-pulse 40nasty-plot 46play-rough 52foul-play
861 0spirit-break 1confide 1fake-out 4bite 8flatter 12fake-tears 16assurance *20bulk-up 20swagger 24false-surrender 24sucker-punch 28torment 35dark-pulse 40nasty-plot 48play-rough 56foul-play 64hammer-arm
862 0slash 0obstruct 1growl 1tackle 3sand-attack 6tail-whip 9covet 9snarl 12headbutt 15baby-doll-eyes 15hone-claws 18pin-missile 18fury-swipes *20night-slash *20switcheroo *20leer *20lick 23rest *24submission 28take-down 33fling *35cross-chop 35scary-face 38flail 42counter 43belly-drum 49taunt 56double-edge
863 0iron-head 1growl 1fake-out 4feint 8scratch 12pay-day 16bite 16metal-claw *20iron-defense *20metal-burst *20hone-claws 20taunt 24assurance 24swagger 31fury-swipes 36screech 40nasty-plot 42slash 44play-rough 48metal-sound 54thrash
864 1tackle 1harden 5water-gun 10aqua-ring 15endure 15spite *20perish-song *20astonish *20disable 20ancient-power 25bubble-beam 25hex 30flail 30curse 35life-dew 35strength-sap 40power-gem 45earth-power 45night-shade 50recover 50grudge 55mirror-coat
865 0iron-defense 1peck 1sand-attack 5leer 10fury-cutter 15cut 15rock-smash 20aerial-ace 20brutal-swing 25air-cutter 25detect *28first-impression 30knock-off 35false-swipe 35defog 40slash 40brick-break 45swords-dance 50air-slash 50slam 55leaf-blade 60agility 60final-gambit 65brave-bird 70meteor-assault
866 1quick-guard 1wide-guard 1power-swap 1guard-swap 1copycat 1encore 1pound 1baton-pass 12confusion 16role-play 16ally-switch *20fake-tears *20slack-off *20after-you *20block 20protect *20misty-terrain *20rapid-spin *20ice-shard 20icy-wind 24recycle 24double-kick 28psybeam 32mimic 32hypnosis 36light-screen 36reflect 36safeguard 36mirror-coat 40sucker-punch 44dazzling-gleam 44freeze-dry 48psychic 52teeter-dance
867 0shadow-claw 1astonish 1protect 4haze 8night-shade 12disable 16will-o-wisp 16brutal-swing *20scary-face 20crafty-shield 24hex 28mean-look 32grudge 32slam 38curse 44dark-pulse 44shadow-ball 50earthquake 56power-split 56guard-split 62destiny-bond
868 1tackle 1aromatic-mist 5sweet-kiss 10sweet-scent 15draining-kiss 20charm 25attract 30acid-armor 35dazzling-gleam 40recover 45misty-terrain 50entrainment
869 0decorate 1tackle 1aromatic-mist 5sweet-kiss 10sweet-scent 15draining-kiss 20charm 25attract 30acid-armor 35dazzling-gleam 40recover 45misty-terrain 50entrainment
870 1tackle 1protect 5rock-smash 10focus-energy 15headbutt 20bulk-up 25endure 30reversal 35first-impression 40no-retreat 45iron-defense 50close-combat 55megahorn 60counter
871 1peck 1thunder-shock 5water-gun 10charge 15fury-attack 20spark 25bubble-beam 30recover 35curse 40electric-terrain 45poison-jab 50zing-zap 55acupressure 60discharge
872 1struggle-bug 1powder-snow
873 0icy-wind 1struggle-bug 1powder-snow 4stun-spore 8infestation 12mist 16defog *20attract *20helping-hand 21feather-dance 24aurora-beam 28snowscape 32bug-buzz 36aurora-veil 40blizzard 44tailwind 48wide-guard 52quiver-dance
874 1rock-throw 1block 6rock-polish 12rock-tomb 18gravity 24stomp 30stealth-rock 36rock-slide 42body-slam 48wide-guard 54heavy-slam 60stone-edge 66mega-kick
875 1tackle 1powder-snow 6mist 12weather-ball 18icy-wind 24headbutt 30amnesia 36freeze-dry 42snowscape 48aurora-veil 54surf 60blizzard
876 1stored-power 1play-nice 5encore 10disarming-voice 15psybeam 20helping-hand 25after-you 30healing-wish 35psychic 40calm-mind 45power-split 50psychic-terrain 55last-resort
877 1tail-whip 1thunder-shock 5leer 10power-trip 15quick-attack 20flatter 25bite 30spark 35torment 40agility 45bullet-seed 50crunch 55aura-wheel 60thrash
878 1tackle 1growl 5rollout 10rock-smash 15bulldoze 20stomp 25iron-defense 30dig 35strength 40iron-head 45play-rough 50high-horsepower 55superpower
879 0heavy-slam 1tackle 1growl 5rollout 10rock-smash 15bulldoze 20stomp 25iron-defense 30dig 37strength 44iron-head 51play-rough 58high-horsepower 65superpower
880 1tackle 1thunder-shock 7charge 14aerial-ace 21ancient-power 28pluck 35dragon-tail 42stomp 49slam 56discharge 63bolt-beak 70dragon-pulse 77dragon-rush
881 1powder-snow 1thunder-shock 7charge 14echoed-voice 21ancient-power 28pluck 35avalanche 42freeze-dry 49slam 56discharge 63bolt-beak 70icicle-crash 77blizzard
882 1tackle 1water-gun 7protect 14brutal-swing 21ancient-power 28bite 35dragon-breath 42stomp 49super-fang 56crunch 63fishious-rend 70dragon-pulse 77dragon-rush
883 1powder-snow 1water-gun 7protect 14icy-wind 21ancient-power 28bite 35aurora-veil 42freeze-dry 49super-fang 56crunch 63fishious-rend 70icicle-crash 77blizzard
884 1leer 1metal-claw 6rock-smash 12hone-claws 18metal-sound 24breaking-swipe 30dragon-tail 36iron-defense 42focus-energy 48dragon-claw 54flash-cannon 60metal-burst 66hyper-beam
885 1bite 1quick-attack 1astonish 1infestation
886 0dragon-pulse 1infestation 1bite 1quick-attack 1astonish 6lock-on 12assurance 18hex 24agility 30double-hit 36u-turn 42dragon-dance 48phantom-force 54take-down 61dragon-rush 66double-edge 72last-resort
887 0dragon-pulse 0dragon-darts 1bite 1quick-attack 1astonish 1infestation 6lock-on 12assurance 18hex *20dragon-breath 24agility 30double-hit 36u-turn 42dragon-dance 48phantom-force 54take-down 63dragon-rush 70double-edge 78last-resort
888 1bite 1quick-attack 1metal-claw 1howl 1quick-guard 11slash 22swords-dance 28sacred-sword 33iron-head 44noble-roar 55crunch 66moonblast 77close-combat 88giga-impact
889 1bite 1quick-attack 1metal-claw 1howl 1wide-guard 11slash 22iron-defense 33iron-head 44metal-burst 55crunch 66moonblast 77close-combat 88giga-impact
890 1agility 1confuse-ray 1poison-tail 1dragon-tail 8toxic 16venoshock 24dragon-dance 32cross-poison 40dragon-pulse 48flamethrower 56dynamax-cannon 64cosmic-power 72recover 80hyper-beam 88outrage
891 1leer 1rock-smash 4endure 8focus-energy 12aerial-ace 16scary-face 20headbutt 24brick-break 28detect 32bulk-up 36iron-head 40dynamic-punch 44counter 48close-combat 52focus-punch
892 0wicked-blow 1rock-smash 1leer 4endure 8focus-energy 12aerial-ace 16scary-face *20sucker-punch 20headbutt 24brick-break 28detect 32bulk-up 36iron-head 40dynamic-punch 44counter 48close-combat 52focus-punch
893 1scratch 1bind 6leer 12vine-whip 18growth 24fury-swipes 30scary-face 36grass-knot 42bite 48u-turn 54swagger 60energy-ball 66synthesis 72hammer-arm 78thrash 84power-whip 90jungle-healing
894 1thunder-shock 1rapid-spin 6electroweb 12ancient-power 18shock-wave 24thunder-wave 30extreme-speed 36thunder-cage 42thunderbolt 48magnet-rise 54thrash 60lock-on 66zap-cannon 72hyper-beam 78explosion
895 1vice-grip 1twister 6bite 12ancient-power 18dragon-breath 30crunch 36dragon-claw 42hammer-arm 48dragon-dance 54thrash 60focus-energy 66dragon-energy 72hyper-beam 78explosion
896 1tackle 1tail-whip 6double-kick 12avalanche 18stomp 24torment 30mist 36icicle-crash 42take-down 48iron-defense 54thrash 60taunt 66double-edge 72swords-dance
897 1tackle 1tail-whip 6double-kick 12hex 18stomp 24confuse-ray 30haze 36shadow-ball 42take-down 48agility 54thrash 60disable 66double-edge 72nasty-plot
898 1pound 1mega-drain 1growth 1confusion 8life-dew 16giga-drain 24psyshock 32helping-hand 40grassy-terrain 40psychic-terrain 48energy-ball 56psychic 64leech-seed 72heal-pulse 80solar-beam 88future-sight
899 0psyshield-bash 1tackle 3leer 7astonish 10hypnosis 13stomp 16sand-attack 21take-down 23confuse-ray 27calm-mind 32role-play 37zen-headbutt 49imprison 55double-edge 62megahorn
900 0stone-axe 1leer 1quick-attack 4fury-cutter 8false-swipe 12wing-attack 12smack-down 16double-team 20double-hit 24slash 28focus-energy 32agility 36air-slash 36rock-slide 40x-scissor 44swords-dance
901 0headlong-rush 1fling 1baby-doll-eyes 1covet 1scratch 1lick 8fury-swipes 13payback 17sweet-scent *20fake-tears *20leer 22slash 25play-nice 29play-rough 33charm 35scary-face 41rest 41snore 48high-horsepower 56thrash 64hammer-arm
902 1tail-whip 1water-gun 4tackle 8flail 12aqua-jet 16bite 20scary-face *24shadow-ball 24headbutt *28phantom-force 28soak 32crunch 36take-down 40final-gambit 40uproar 44wave-crash 48thrash 52double-edge 56head-smash
903 0dire-claw 1scratch 1leer 6taunt 12quick-attack 18metal-claw *20rock-smash *20fling 24icy-wind 24poison-jab 30fury-swipes 30brick-break 36hone-claws 42beat-up 48agility 54screech 60slash 60close-combat
904 1tackle 1poison-sting 4harden 8water-gun 8bite 12fell-stinger 16minimize 20spikes 24brine 28poison-jab 28barb-barrage 32pin-missile 36toxic-spikes 40stockpile 40spit-up 44toxic 48aqua-tail 48crunch 52acupressure 56destiny-bond
905 1astonish 1fairy-wind 5torment 10flatter 15twister 20draining-kiss 25iron-defense 30imprison 35mystical-fire 40dazzling-gleam 45extrasensory 50uproar 55superpower 60healing-wish 65moonblast 70outrage 75springtide-storm
906 1scratch 1tail-whip 1leafage 7bite 10hone-claws 13magical-leaf 15quick-attack 17seed-bomb 21u-turn 25worry-seed 28slash 32energy-ball 36play-rough
907 1scratch 1tail-whip 1leafage 7bite 10hone-claws 13magical-leaf 15quick-attack 20seed-bomb 24u-turn 28worry-seed 33slash 38energy-ball 42play-rough 46leaf-storm
908 0flower-trick 1leafage 1scratch 1tail-whip 7bite 10hone-claws 13magical-leaf 15quick-attack 20seed-bomb 24u-turn 29worry-seed 33slash 38night-slash 42energy-ball 47play-rough 52knock-off 58grassy-terrain 64leaf-storm
909 1tackle 1leer 1ember 7round 12bite 15incinerate 17yawn 21snarl 25roar 28flamethrower 32hyper-voice 36fire-blast
910 1tackle 1leer 1ember 7lick 10round 12bite 17yawn 17incinerate 24snarl 28roar 32flamethrower 38hyper-voice 42will-o-wisp 47fire-blast
911 0torch-song 1ember 1tackle 1leer 7lick 10round 12scary-face 15bite 17yawn 17incinerate 24snarl 28roar 32flamethrower 38shadow-ball 42hyper-voice 47will-o-wisp 47hex 58fire-blast 64overheat
912 1pound 1growl 1water-gun 7work-up 10wing-attack 13aqua-jet 17double-hit 21aqua-cutter 24air-slash 28focus-energy 31acrobatics 35liquidation
913 1pound 1growl 1water-gun 7work-up 10wing-attack 13aqua-jet 17double-hit 17water-pulse 19low-sweep 23aqua-cutter 27air-slash 32focus-energy 38acrobatics 43liquidation 48feather-dance
914 0aqua-step 1pound 1growl 1water-gun 7work-up 10wing-attack 13aqua-jet 17double-hit 17water-pulse 19low-sweep 23aqua-cutter 27air-slash 32focus-energy 38mega-kick 43acrobatics 47liquidation 52feather-dance 58close-combat 64wave-crash
915 1tackle 1tail-whip 5disarming-voice 8echoed-voice 12mud-shot 15covet 17dig 21headbutt 24yawn 27take-down 30work-up 32uproar 35double-edge
916 1tackle 1tail-whip 5disarming-voice 8echoed-voice 12mud-shot 15covet 17dig 23headbutt 27take-down 27yawn 34work-up 38uproar 42double-edge 48earth-power 54belch
917 1tackle 1string-shot 5struggle-bug 8assurance 11feint 14bug-bite 18block 22counter 25headbutt 29sticky-web 33gastro-acid 36circle-throw 40throat-chop 44skitter-smack
918 0silk-trap 1tackle 1string-shot 5struggle-bug 8assurance 11feint 14bug-bite 19block 24counter 28headbutt 33sticky-web 37gastro-acid 41circle-throw 45throat-chop 49skitter-smack
919 1tackle 1leer 4struggle-bug 6astonish 9assurance 11double-kick 14screech 18endure 22bug-bite 26feint 30agility 38sucker-punch 41first-impression
920 0lunge 1tackle 1leer 4struggle-bug 6astonish 9assurance 11double-kick 14screech 18endure *20low-kick *20detect 22bug-bite 28feint 32agility 36throat-chop 40sucker-punch 44first-impression 48bounce 53axe-kick
921 1scratch 1growl 3thunder-shock 6quick-attack 8charge 12nuzzle 15dig 19bite 23spark 27thunder-wave 31entrainment 35slam 38discharge 40agility 44wild-charge
922 0arm-thrust 1scratch 1growl 3thunder-shock 6quick-attack 8charge 12nuzzle 15dig 19bite 23spark 27thunder-wave 35slam 38entrainment 42discharge 46agility 52wild-charge
923 0revival-blessing 1scratch 1growl 3thunder-shock 6quick-attack 8charge 12nuzzle 15dig 19bite 23spark 25arm-thrust 29thunder-wave 35slam 39entrainment 44close-combat 49discharge 52wild-charge 54agility 60double-shock
924 1pound 1baby-doll-eyes 5echoed-voice 8helping-hand 11super-fang 14double-hit 18bullet-seed 22encore 26play-rough 30hyper-voice 33charm 37beat-up 41copycat 46population-bomb
925 1pound 1baby-doll-eyes 5echoed-voice 8helping-hand 11super-fang 14double-hit 18bullet-seed *20follow-me *20tidy-up 22encore 29play-rough 33hyper-voice 37charm 41beat-up 46copycat 53population-bomb
926 1tackle 1growl 3lick 6tail-whip 8covet 11bite 15baby-doll-eyes 18play-rough 22work-up 26baton-pass 30roar 33double-edge 36charm 40crunch 45last-resort
927 1tackle 1growl 3lick 6tail-whip 8covet 11bite 15baby-doll-eyes 18play-rough 22work-up 29baton-pass 33roar 38double-edge 42charm 47crunch 53last-resort
928 1tackle 1sweet-scent 5absorb 7growth 10razor-leaf 13helping-hand 16flail 20mega-drain 23grassy-terrain 27seed-bomb 30energy-ball 34leech-seed 38terrain-pulse
929 1tackle 1sweet-scent 5absorb 7growth 10razor-leaf 13helping-hand 16flail 20mega-drain 23grassy-terrain 29seed-bomb 34energy-ball 37leech-seed 42terrain-pulse
930 1sweet-scent 1tackle 5absorb 7growth 10razor-leaf 13helping-hand 16flail *20mirror-coat *20safeguard 20mega-drain 23grassy-terrain 29seed-bomb 34energy-ball 39leech-seed 46terrain-pulse 52petal-blizzard 58petal-dance
931 1growl 1peck 1mimic 6quick-attack 10torment 13aerial-ace 17fury-attack 20taunt 24uproar 27copycat 30fly 34facade 38swagger 42brave-bird 47roost 52reversal
932 1tackle 1harden 5rock-throw 7mud-shot 10smack-down 13rock-polish 16headbutt 20iron-defense 25recover 30rock-slide 33stealth-rock 35heavy-slam 40earthquake 45stone-edge
933 0salt-cure 1tackle 1harden 5rock-throw 7mud-shot 10smack-down 13rock-polish 16headbutt 20iron-defense 30recover 34rock-slide 38stealth-rock 41heavy-slam 45earthquake 51stone-edge
934 0hammer-arm 1tackle 1harden 5rock-throw 7mud-shot 10smack-down 10rock-tomb 13rock-polish 16headbutt 20iron-defense *20block *20wide-guard *20rock-blast 24salt-cure 30recover 34rock-slide 40stealth-rock 44heavy-slam 49earthquake 54stone-edge 60explosion
935 1leer 1ember 1astonish 8clear-smog 12fire-spin 16will-o-wisp 20night-shade 24flame-charge 28incinerate 32lava-plume
936 0psyshock 1leer 1ember 1astonish 8clear-smog 12fire-spin 16will-o-wisp *20wide-guard 20night-shade *21mystical-fire 24flame-charge 28incinerate 32lava-plume 37calm-mind 42ally-switch 48flamethrower 56expanding-force 62armor-cannon
937 0shadow-claw 1leer 1ember 1astonish 8clear-smog 12fire-spin 16will-o-wisp 20night-shade 24flame-charge 28incinerate 32lava-plume 37swords-dance 42ally-switch 48bitter-blade 56psycho-cut 62flare-blitz
938 1tackle 1mud-slap 7thunder-shock 11water-gun 17charge 21spark 24mud-shot 25flail 32discharge 36weather-ball 40electric-terrain 45sucker-punch 50zap-cannon
939 1tackle 1mud-slap 7thunder-shock 11water-gun 17charge *20slack-off 21spark 24mud-shot 25flail 32discharge 36weather-ball 40electric-terrain 45sucker-punch 50zap-cannon
940 1growl 1peck 4thunder-shock 7quick-attack 11pluck 15spark 19uproar 23roost 27dual-wingbeat 32agility 37volt-switch 43discharge
941 0electro-ball 1growl 1peck 4thunder-shock 7quick-attack 11pluck 15spark 19uproar 24roost 30dual-wingbeat 36agility 43volt-switch 48discharge 55hurricane
942 1tackle 1leer 1scary-face 4lick 7snarl 10hone-claws 14bite 18roar 22headbutt 26payback 31crunch 35swagger 39reversal 43jaw-lock 49double-edge
943 0comeuppance 1leer 1scary-face 1tackle 4lick 7snarl 10hone-claws 14bite 18roar 22headbutt 26payback 34crunch 39swagger 43reversal 48jaw-lock 55double-edge 60outrage
944 1scratch 1leer 5acid-spray 8bite 8fury-swipes 11switcheroo 14poison-fang 18flatter 21slash 25u-turn 29poison-jab 33taunt 36substitute 40knock-off 45gunk-shot
945 0doodle 1scratch 1leer 5acid-spray 8bite 8fury-swipes 11switcheroo 14poison-fang 18flatter 21slash 25u-turn 33poison-jab 37taunt 40substitute 45knock-off 51gunk-shot
946 1defense-curl 1rollout 1astonish 5absorb 9rapid-spin 13bullet-seed 17infestation 21hex 25mega-drain 29disable 35phantom-force 40giga-drain 45curse 50pain-split 55power-whip
947 1defense-curl 1rollout 1astonish 5absorb 9rapid-spin 13bullet-seed 17infestation 21hex 25mega-drain 29disable 35phantom-force 40giga-drain 45curse 50pain-split 55power-whip
948 1wrap 1mud-slap 4absorb 8poison-powder 8stun-spore 12supersonic 15tackle 16mega-drain 20screech 24mud-shot 28hex 32seed-bomb 36spore 40growth 44giga-drain 48earth-power 52power-whip
949 1wrap 1mud-slap 4absorb 8stun-spore 8poison-powder 12supersonic 15tackle 16mega-drain *20reflect-type 20screech 24mud-shot 28hex 34seed-bomb 40spore 44growth 48giga-drain 54earth-power 58power-whip
950 1vice-grip 1rock-throw 6harden 9rock-smash 13rock-tomb 17metal-claw 21protect 24rock-blast 29x-scissor 33swords-dance 37flail 42rock-slide 47high-horsepower 51iron-defense 56guillotine
951 1leer 1leafage 4bite 10growth 13razor-leaf 17sunny-day 21bullet-seed 24headbutt 28zen-headbutt 38crunch 44seed-bomb 48solar-beam
952 0spicy-extract 0flamethrower 1leer 1leafage 4bite 10growth 13razor-leaf 17sunny-day *20fire-fang 21bullet-seed 24headbutt 28zen-headbutt 33worry-seed 38crunch 44seed-bomb 48solar-beam 48overheat
953 1tackle 1defense-curl 4sand-attack 7struggle-bug 11rollout 15mud-shot 20bug-bite 24take-down 29dig 35lunge
954 0revival-blessing 1tackle 1defense-curl 4sand-attack 7struggle-bug 11rollout 15mud-shot 15psybeam *20confusion 20bug-bite 24take-down 29dig 29extrasensory 35lunge 40speed-swap 40power-swap 40guard-swap 45bug-buzz 50psychic
955 1growl 1peck 5confusion 8baby-doll-eyes 11disarming-voice 15quick-attack 19psybeam 24pluck 29agility 34uproar
956 0lumina-crash 1growl 1peck 5confusion 8baby-doll-eyes 11disarming-voice 15quick-attack 19psybeam *20feather-dance *24drill-peck 24pluck 29agility 34uproar 43dazzling-gleam 49psychic 54last-resort
957 1astonish 1fairy-wind 5baby-doll-eyes 8metal-claw 11covet 14rock-smash 17draining-kiss 21sweet-kiss 24brutal-swing 27slam 31flash-cannon 35play-rough 39fake-out 43flatter 47skitter-smack 52knock-off
958 1astonish 1fairy-wind 5baby-doll-eyes 8metal-claw 11covet 14rock-smash 17draining-kiss 21sweet-kiss 24brutal-swing 27slam 31flash-cannon 35play-rough 39fake-out 43flatter 47skitter-smack 52knock-off
959 0gigaton-hammer 1fairy-wind 1astonish 5baby-doll-eyes 8metal-claw 11covet 14rock-smash 17draining-kiss 21sweet-kiss 24brutal-swing 27slam 31flash-cannon 35play-rough 39fake-out 43flatter 47skitter-smack 52knock-off
960 1sand-attack 1water-gun 4mud-slap 8wrap 12aqua-jet 20slam 20water-pulse 24headbutt 28dig 32sucker-punch 36throat-chop 40liquidation
961 1sand-attack 1water-gun 4mud-slap 8wrap 12aqua-jet 20slam 20water-pulse 24headbutt 30triple-dive 36dig 42sucker-punch 48throat-chop 54liquidation
962 1wing-attack 1leer 1peck 1memento 1hone-claws 7thief 11rock-throw 16whirlwind 20pluck 24torment 29rock-tomb 36payback 42dual-wingbeat 47rock-slide 53knock-off 60parting-shot
963 1supersonic 1water-gun 7astonish 10focus-energy 13aqua-jet 17double-hit 21dive 25charm 29acrobatics 34encore 39aqua-tail 44mist 50hydro-pump
964 0flip-turn 1supersonic 1water-gun 7astonish 10focus-energy 13aqua-jet 17double-hit *20jet-punch 21dive 25charm 29acrobatics 34encore 39aqua-tail 44mist 50hydro-pump 55focus-punch 61wave-crash
965 1lick 1poison-gas 4smog 7taunt 10assurance 13sludge 17gyro-ball 21headbutt 25screech 28iron-head 32swagger 36poison-jab 41uproar 46spin-out 50gunk-shot
966 0shift-gear 1lick 1poison-gas 4smog 7taunt 10assurance 13sludge 17gyro-ball *20magnet-rise 21headbutt 25screech 28iron-head 32swagger 36poison-jab 46uproar 52spin-out 58gunk-shot
967 1tackle 1growl 7rapid-spin 11taunt 14breaking-swipe 18quick-attack 23bite 27u-turn 31shed-tail 36dragon-claw 40shift-gear 45dragon-pulse 51double-edge 57dragon-rush
968 1tackle 1wrap 1harden 7mud-slap 12smack-down 16bulldoze 21iron-head 26take-down 30dig 34sandstorm 38iron-defense 43iron-tail 47earthquake 52shed-tail
969 1rock-throw 1harden 1smack-down 7acid-spray 11ancient-power 15rock-polish 18stealth-rock 22venoshock 26sandstorm 29self-destruct 33rock-slide 37power-gem 41acid-armor 46sludge-wave
970 0mortal-spin 1smack-down 1rock-throw 1harden 7acid-spray 11ancient-power 15rock-polish 18stealth-rock *20spiky-shield *20toxic-spikes 22venoshock 26sandstorm 29self-destruct 33rock-slide 39power-gem 44acid-armor 50sludge-wave
971 1tackle 1growl 3lick 6tail-whip 6bite 9roar 12headbutt 16dig 24rest 28crunch 32play-rough 37helping-hand 41phantom-force 46charm 52double-edge
972 0last-respects 1tackle 1growl 3lick 6tail-whip 6bite 9roar 12headbutt 16dig 24rest 28crunch 36play-rough 41helping-hand 46phantom-force 51charm 58double-edge
973 1peck 1copycat 5double-kick 9detect 12wing-attack 15focus-energy 18low-kick 21feint 27payback 31roost 35air-slash 39mega-kick 44wide-guard 48throat-chop 54brave-bird
974 1tackle 1powder-snow 6growl 9echoed-voice 12ice-shard 15rest 19take-down 25flail 27avalanche 31bounce 36body-slam 40amnesia 44ice-spinner 49double-edge 53blizzard
975 1tackle 1powder-snow 6growl 9echoed-voice 12ice-shard 15rest 19take-down 25flail 27avalanche 31bounce 36body-slam 40amnesia 44ice-spinner 49double-edge 53blizzard
976 1tackle 1aqua-jet 7pluck 11water-pulse 15focus-energy 20slash 25aqua-cutter 30fillet-away 35night-slash 40psycho-cut 45liquidation 50crunch 55final-gambit
977 1tackle 1supersonic 1water-gun 5tickle 10flail 15rest 15sleep-talk 20dive 25noble-roar 30soak 35body-slam 40aqua-tail 45rain-dance 50order-up 55heavy-slam 60double-edge 65wave-crash
978 1water-gun 1splash 6harden 12helping-hand 17water-pulse 23soak 28taunt 34memento 39muddy-water 43nasty-plot 47mirror-coat 52dragon-pulse
979 0shadow-punch 1covet 1scratch 1leer 1focus-energy 5fury-swipes 8low-kick 15seismic-toss 17swagger *20counter *20fling 22cross-chop 26assurance 30thrash 35rage-fist 39close-combat 44screech 48stomping-tantrum 53outrage 57final-gambit
980 1water-gun 1tail-whip 4rain-dance 4toxic-spikes 8mud-shot 12mist 12haze 12poison-tail 16slam *20poison-sting 21yawn 24aqua-tail 24poison-jab 28muddy-water 30sludge-wave 32amnesia 36megahorn 40toxic 48earthquake
981 1tackle 1growl 1astonish 1power-swap 1guard-swap 5confusion 10assurance 14stomp 19psybeam 23agility 28double-hit 32twin-beam 37crunch 41baton-pass 46nasty-plot 50psychic
982 1defense-curl 1flail 4mud-slap 8rollout 12glare 16screech 20ancient-power 24drill-run 28yawn 32hyper-drill 36roost 40dragon-rush 44coil 48double-edge 52endeavor 56hurricane 62boomburst
983 0kowtow-cleave 1scratch 1leer 5fury-cutter 10metal-claw 15torment *20metal-burst 20scary-face 25assurance 30metal-sound 35slash 40night-slash 45iron-defense 50retaliate 57iron-head 64swords-dance 71guillotine
984 1horn-attack 1defense-curl 1rollout 1sunny-day 7bulldoze 14taunt 21rapid-spin 28brick-break 35stomping-tantrum 42knock-off 49earthquake 56giga-impact 63close-combat 70endeavor 77megahorn 84head-smash 91headlong-rush
985 1pound 1sing 1disable 7howl 14noble-roar 21bite 28body-slam 35rest 42play-rough 49hyper-voice 56psychic-fangs 63crunch 70wish 77gyro-ball 84perish-song 91boomburst
986 1absorb 1growth 1astonish 7stun-spore 14mega-drain 21synthesis 28clear-smog 35payback 42thrash 49giga-drain 56sucker-punch 63spore 70ingrain 77rage-powder 91solar-beam
987 1confuse-ray 1spite 1astonish 7psybeam 14mean-look 21memento 28wish 35dazzling-gleam 42shadow-ball 49mystical-fire 56power-gem 63psyshock 70phantom-force 77pain-split 84moonblast 91perish-song
988 1gust 1ember 1bug-bite 7poison-powder 7stun-spore 14flame-charge 21stomp 28low-sweep 35morning-sun 42lunge 49superpower 56bulk-up 63dual-wingbeat 70first-impression 77whirlwind 84leech-life 91thrash
989 1thunder-wave 1electric-terrain 1supersonic 1thunder-shock 7spark 14bulldoze 21charge-beam 28tri-attack 35screech 42heavy-slam 49metal-sound 56discharge 63earth-power 70mirror-coat 77gravity 84zap-cannon 91magnetic-flux
990 1horn-attack 1defense-curl 1rollout 1electric-terrain 7bulldoze 21rapid-spin 28iron-head 35stomping-tantrum 42knock-off 49earthquake 56heavy-slam 63wild-charge 70endeavor 77megahorn 84giga-impact 91steel-roller
991 1present 7powder-snow 14whirlpool 21take-down 28drill-peck 35helping-hand 42freeze-dry 49flip-turn 56ice-beam 63agility 70snowscape 77hydro-pump 84aurora-veil 91blizzard
992 1sand-attack 1tackle 1focus-energy 1arm-thrust 7fake-out 14whirlwind 21thunder-punch 28slam 35force-palm 42seismic-toss 49charge 56wild-charge 63close-combat 70detect 77heavy-slam 84belly-drum 91focus-punch
993 1electric-terrain 1work-up 1focus-energy 1air-cutter 7roar 14assurance 21dragon-breath 24tri-attack 28snarl 35crunch 42hyper-voice 56air-slash 63knock-off 70dark-pulse 77outrage 84dragon-pulse 91hyper-beam
994 1gust 1whirlwind 1ember 1acid-spray 7struggle-bug 14fire-spin 21take-down 28lunge 35screech 42discharge 49sludge-wave 56fiery-dance 63metal-sound 70morning-sun 77hurricane 84bug-buzz 91overheat
995 1rock-throw 1fire-fang 1ice-fang 1iron-defense 1thunder-fang 7screech 21rock-tomb 28bite 35charge 42rock-slide 49sandstorm 56wild-charge 63pin-missile 70earthquake 77stealth-rock 84stone-edge 91giga-impact
996 1tackle 1leer 1dragon-tail 6icy-wind 12dragon-breath 18focus-energy 24bite 29ice-fang 32dragon-claw 36take-down 40ice-beam 44crunch 48icicle-crash
997 1tackle 1leer 1dragon-tail 6icy-wind 12dragon-breath 18focus-energy 24bite 29ice-fang 32dragon-claw 40take-down 45ice-beam 50crunch 55icicle-crash
998 0glaive-rush 1dragon-tail 1tackle 1leer 6icy-wind 12dragon-breath 18focus-energy *20snowscape *20breaking-swipe *20ice-shard 24bite 29ice-fang 35dragon-claw 42take-down 48ice-beam 55crunch 62icicle-crash
999 1astonish 1tackle
1000 1tackle 1astonish 7night-shade 14confuse-ray 21substitute 28metal-sound 35shadow-ball 42recover 49power-gem 56make-it-rain 63nasty-plot 70memento
1001 1absorb 1spite 1mean-look 5tickle 10payback 15poison-powder 15stun-spore 20mega-drain 25leech-seed 30growth 35ingrain 40dark-pulse 45giga-drain 50ruination 55foul-play 60power-whip 65grassy-terrain 70knock-off 75leaf-storm
1002 1spite 1powder-snow 1mean-look 5icy-wind 10payback 15mist 15haze 20ice-shard 25swords-dance 30snowscape 35night-slash 40dark-pulse 45icicle-crash 50ruination 55sucker-punch 60sacred-sword 65recover 70throat-chop 75sheer-cold
1003 1mean-look 1sand-tomb 1spite 5spikes 10payback 15stomp 20bulldoze 25whirlwind 30taunt 35thrash 40dark-pulse 45stomping-tantrum 50ruination 55throat-chop 60rock-slide 65memento 70earthquake 75fissure
1004 1ember 1spite 1mean-look 5flame-wheel 10payback 15will-o-wisp 20flame-charge 25incinerate 30confuse-ray 35nasty-plot 40dark-pulse 45lava-plume 50ruination 55bounce 60swagger 65inferno 70memento 75overheat
1005 1dragon-breath 1leer 1bite 1focus-energy 7incinerate 14headbutt 21scary-face 28dragon-claw 35zen-headbutt 42flamethrower 49night-slash 56dragon-dance 63dragon-rush 70fly 77throat-chop 84roost 91double-edge
1006 1disable 1double-team 1shadow-sneak 1fury-cutter 7hypnosis 14feint 21future-sight 28dazzling-gleam 35psycho-cut 42night-slash 49leaf-blade 56moonblast 63close-combat 70knock-off 77destiny-bond 84wide-guard 84quick-guard 91spirit-break
1007 1sunny-day 1breaking-swipe 7rock-smash 14ancient-power 21drain-punch 28brick-break 35agility 42dragon-claw 49flamethrower 56collision-course 63screech 70counter 77outrage 84close-combat 91flare-blitz 98giga-impact
1008 1thunder-shock 1dragon-breath 1electric-terrain 7shock-wave 14charge 21parabolic-charge 28discharge 35agility 42dragon-pulse 56electro-drift 63metal-sound 70mirror-coat 77outrage 84thunder 91overheat 98hyper-beam
1009 1leer 1roar 1twister 1aqua-jet 7bite 14water-pulse 21noble-roar 28dragon-breath 35breaking-swipe 42dragon-rush 56hydro-steam 63dragon-pulse 70outrage 77flamethrower 84hydro-pump
1010 1leer 1quick-attack 1helping-hand 1work-up 7magical-leaf 14retaliate 21quick-guard 28night-slash 35swords-dance 42sacred-sword 49leaf-blade 56psyblade 63close-combat 70imprison 77megahorn 84ally-switch 91solar-blade
1011 0double-hit 1withdraw 1astonish 4dragon-tail 8growth 12dragon-breath 16protect *20sweet-scent *20recycle 20bullet-seed 28syrup-bomb 32dragon-pulse 36recover 40energy-ball 44substitute
1012 1stun-spore 1withdraw 1astonish 6absorb 12life-dew 18foul-play 24mega-drain 30hex 36rage-powder 42giga-drain 48shadow-ball 54memento 60leaf-storm
1013 0matcha-gotcha 1stun-spore 1withdraw 1astonish 6absorb 12life-dew 18foul-play 24mega-drain 30hex 36rage-powder 42giga-drain 42strength-sap 48shadow-ball 54memento 60leaf-storm
1014 1bite 1low-kick 1bulk-up 8howl 16poison-fang 24force-palm 32counter 40poison-jab 48brutal-swing 56crunch 64superpower 72giga-impact
1015 1scratch 1confusion 1fake-out 1flatter 8helping-hand 16psybeam 24clear-smog 32poison-jab 40psychic 48sludge-wave 56nasty-plot 64future-sight 72parting-shot
1016 1double-kick 1peck 1poison-gas 1disarming-voice 8quick-attack 16attract 24wing-attack 32cross-poison 40tail-slap 48beat-up 56swagger 56flatter 64roost 72moonblast
1017 1vine-whip 1leech-seed 1quick-attack 1follow-me 6focus-energy 12growth 18slam 24low-sweep 30ivy-cudgel 36throat-chop 42synthesis 48spiky-shield 54power-whip 60superpower 66wood-hammer
1018 0electro-shot 1leer 1metal-claw 6rock-smash 12hone-claws 18metal-sound 24breaking-swipe 30dragon-tail 36iron-defense 42focus-energy 48dragon-claw 54flash-cannon 60metal-burst 66hyper-beam
1019 0double-hit 0fickle-beam 1withdraw 1astonish 4dragon-tail 8growth 12dragon-breath 16protect *20sweet-scent *20recycle 20bullet-seed 28syrup-bomb 32dragon-pulse 36recover 40energy-ball 44substitute 54power-whip
1020 1stomp 1leer 1incinerate 1sunny-day 7fire-fang 14howl 21bite 28dragon-claw 35crush-claw 42morning-sun 49burning-bulwark 56dragon-rush 63fire-blast 70lava-plume 77outrage 84flare-blitz 91raging-fury
1021 1twister 1sunny-day 1shock-wave 1stomp 7charge 14dragon-breath 21electric-terrain 28discharge 35dragon-tail 42calm-mind 49thunderclap 56dragon-hammer 63rising-voltage 70dragon-pulse 77zap-cannon 84body-press 91thunder
1022 1horn-attack 1leer 1rock-throw 1electric-terrain 7quick-attack 14slash 21agility 28psycho-cut 35counter 42rock-tomb 49sacred-sword 56mighty-cleave 63swords-dance 70megahorn 77quick-guard 84stone-edge 91giga-impact
1023 1leer 1electric-terrain 1confusion 1metal-claw 7smart-strike 14slash 21iron-defense 28psyshock 35psycho-cut 42flash-cannon 49sacred-sword 56tachyon-cutter 63future-sight 70volt-switch 77quick-guard 84metal-burst 91hyper-beam
1024 1withdraw 1rapid-spin 10ancient-power 20headbutt 24tri-attack 30protect 40earth-power 50heavy-slam 60tera-starstorm 70double-edge 80rock-polish 90gyro-ball
1025 1smog 1poison-gas 1memento 1astonish 8withdraw 16destiny-bond 24fake-tears 32parting-shot 40shadow-ball 48malignant-chain 56toxic 64nasty-plot 72recover`.split('\n')){const i=l.indexOf(' ');F.set(+l.slice(0,i),l.slice(i+1))}
function lista(id){let L=H.get(id);if(!L){L=(F.get(id)||'').split(' ').filter(Boolean).map(s=>{const[,r,n,k]=/^(\*?)(\d+)(.+)$/.exec(s);return{n:+n,k,r:!!r}});H.set(id,L)}return L}
const si=()=>true;
// Los que hacen daño pero dependen de otra cosa (que te peguen, que el rival duerma, haber guardado reservas…) o cuestan la vida: no cuentan como único ataque
const DEPENDE=new Set('counter mirror-coat metal-burst comeuppance bide dream-eater snore spit-up last-resort belch fling natural-gift final-gambit self-destruct explosion misty-explosion focus-punch sucker-punch thunderclap upper-hand fake-out first-impression guillotine horn-drill fissure sheer-cold endeavor future-sight doom-desire beat-up poltergeist'.split(' '));
const pega=k=>{const d=AtaquesDatos.api(k);return!!d&&d.damage_class.name!=='status'&&!DEPENDE.has(k)};
const sabe=(id,nivel,vale=si)=>lista(id).filter(a=>a.n<=nivel&&vale(a.k)).map(a=>a.k);
// Lo que vale un ataque para quien lo lleva: potencia × golpes × precisión, y la mitad más si es de su tipo (los de potencia variable cuentan como 50)
const valor=(id,k)=>{const d=AtaquesDatos.api(k),m=d.meta,t=TN[d.type.name],tipos=(DEX[id]||{t:[]}).t;return(d.power||50)*(m.max_hits?(m.min_hits+m.max_hits)/2:1)*(d.accuracy||100)/100*(tipos.includes(t)?1.5:1)};
function salvaje(id,nivel,vale=si){const L=lista(id).filter(a=>!a.r&&a.n<=nivel&&vale(a.k)).map(a=>a.k),C=L.slice(-4),val=k=>pega(k)?valor(id,k):0,mejor=l=>l.reduce((a,k)=>val(k)>val(a)?k:a,l[0]);
 if(L.length>4){const k=mejor(L);if(val(k)>val(mejor(C))){const i=C.findIndex(x=>!val(x));C.splice(i<0?0:i,1);C.unshift(k)}}return C}
// Los cuatro que más le convienen de los que sabe: los tres que más pegan, sin repetir tipo mientras se pueda, y el último de estado
function mejores(id,nivel,vale=si){const S=sabe(id,nivel,vale),A=S.filter(pega).sort((a,b)=>valor(id,b)-valor(id,a)),E=S.filter(k=>!pega(k)),tipo=k=>AtaquesDatos.api(k).type.name,C=[];
 for(const k of A)if(C.length<3&&!C.some(x=>tipo(x)===tipo(k)))C.push(k);for(const k of A)if(C.length<3&&!C.includes(k))C.push(k);
 if(E.length)C.push(E[E.length-1]);for(const k of[...A,...E.reverse()])if(C.length<4&&!C.includes(k))C.push(k);return C}
const nuevos=(id,de,a,vale=si)=>lista(id).filter(x=>!x.r&&x.n>de&&x.n<=a&&vale(x.k)).map(x=>x.k);
const alEvolucionar=(id,vale=si)=>lista(id).filter(x=>x.n===0&&vale(x.k)).map(x=>x.k);
const siguiente=(id,nivel,vale=si)=>lista(id).find(x=>!x.r&&x.n>nivel&&vale(x.k))||null;
return{lista,sabe,salvaje,mejores,nuevos,alEvolucionar,siguiente,pega};
})();
if(typeof module!=='undefined')module.exports=PorNivel;
