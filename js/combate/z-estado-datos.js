// EFECTOS Z DE LOS ATAQUES DE ESTADO (generado a partir de los datos de Pokémon Showdown). Lo usa js/combate/movimientos-z-estado.js.
// Valor: {stat:n} = sube esas estadísticas · 'reset' = quita sus bajadas · 'cura' = recupera todos los PS · 'crit' = críticos fáciles
// 'maldicion' = Maldición (Fantasma: cura todo; otros: +1 Ataque) · 'atencion' = centro de atención (solo 2v2) · 'relevo' = cura del todo al que entra después
const ZEST={};
const zE=(v,L)=>{for(const k of L.split(' '))ZEST[k]=v};
zE('reset','acid-armor agility amnesia attract autotomize barrier baton-pass calm-mind coil cotton-guard cotton-spore dark-void disable double-team dragon-dance endure floral-healing follow-me heal-order heal-pulse helping-hand iron-defense kings-shield leech-seed milk-drink minimize moonlight morning-sun nasty-plot perish-song protect quiver-dance rage-powder recover rest rock-polish roost shed-tail shell-smash shift-gear shore-up slack-off soft-boiled spore substitute swagger swallow swords-dance synthesis tail-glow');
zE({def:1},'aqua-ring baby-doll-eyes baneful-bunker block charm defend-order fairy-lock feather-dance flower-shield grassy-terrain growl harden mat-block noble-roar pain-split play-nice poison-gas poison-powder quick-guard reflect roar spider-web spikes spiky-shield stealth-rock strength-sap tearful-look tickle torment toxic toxic-spikes venom-drench wide-guard withdraw');
zE({spe:1},'after-you aurora-veil electric-terrain encore gastro-acid grass-whistle guard-split guard-swap hail hypnosis lock-on lovely-kiss power-split power-swap quash rain-dance role-play safeguard sandstorm scary-face sing skill-swap sleep-powder speed-swap sticky-web string-shot sunny-day supersonic toxic-thread worry-seed yawn');
zE({spd:1},'charge confide cosmic-power crafty-shield eerie-impulse entrainment flatter glare ingrain light-screen magic-room magnetic-flux mean-look misty-terrain mud-sport spotlight stun-spore thunder-wave water-sport whirlwind wish wonder-room');
zE({spa:1},'confuse-ray electrify embargo fake-tears gear-up gravity growth instruct ion-deluge metal-sound mind-reader miracle-eye nightmare psychic-terrain reflect-type simple-beam soak sweet-kiss teeter-dance telekinesis');
zE({atk:1},'bulk-up hone-claws howl laser-focus leer meditate odor-sleuth power-trick rototiller screech sharpen tail-whip taunt topsy-turvy will-o-wisp work-up');
zE('cura','aromatherapy belly-drum conversion-2 haze heal-bell mist psych-up refresh spite stockpile teleport transform');
zE({atk:1,def:1,spa:1,spd:1,spe:1},'celebrate conversion forests-curse geomancy happy-hour hold-hands purify sketch trick-or-treat');
zE({eva:1},'camouflage detect flash kinesis lucky-chant magnet-rise sand-attack smokescreen');
zE({spe:2},'ally-switch bestow me-first recycle snatch switcheroo trick');
zE({acc:1},'copycat defense-curl defog focus-energy mimic sweet-scent trick-room');
zE('crit','acupressure foresight heart-swap sleep-talk tailwind');
zE({spd:2},'aromatic-mist captivate imprison magic-coat powder');
zE('atencion','destiny-bond grudge');
zE({spa:2},'heal-block psycho-shift');
zE('relevo','memento parting-shot');
zE('maldicion','curse');
zE({atk:2},'mirror-move');
zE({atk:3},'splash');
