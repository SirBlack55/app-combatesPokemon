// Ataques con animación propia añadidos en la ÚLTIMA tanda: el laboratorio los enseña aparte (pestaña "🆕 Últimos").
// Las tandas nuevas se añaden ARRIBA y NO se quitan las anteriores hasta que el jugador lo pida (aún no ha podido probarlas).
const ULTIMOS_ATAQUES=[
 // Agarre, que faltaba (v1.0.77)
 'vice-grip',
 // tanda 825-839 (v1.0.58)
 'sandsear-storm','lunar-blessing','silk-trap','last-respects','order-up','spicy-extract','triple-dive','doodle','hyper-drill','twin-beam','comeuppance','syrup-bomb','electro-shot','burning-bulwark','dragon-cheer',
 // tanda 810-824 (v1.0.57)
 'coaching','jungle-healing','thunder-cage','freezing-glare','thunderous-kick','eerie-spell','psyshield-bash','springtide-storm','mystical-power','chloroblast','mountain-gale','barb-barrage','shelter','infernal-parade','wildbolt-storm',
 // tanda 795-809 (v1.0.56)
 'octolock','bolt-beak','fishious-rend','decorate','drum-beating','snap-trap','behemoth-bash','branch-poke','life-dew','obstruct','false-surrender','rising-voltage','terrain-pulse','skitter-smack','corrosive-gas',
 // tanda 779-794 (v1.0.55)
 'pika-papow','bouncy-bubble','buzzy-buzz','sizzly-slide','glitzy-glow','baddy-bad','sappy-seed','freezy-frost','sparkly-swirl','veevee-volley','double-iron-bash','snipe-shot','stuff-cheeks','tar-shot','magic-powder','teatime',
 // tanda 764-778 (v1.0.54)
 'purify','trop-kick','instruct','dragon-hammer','shell-trap','shadow-bone','prismatic-laser','spectral-thief','tearful-look','natures-madness','multi-attack','mind-blown','zippy-zap','splishy-splash','floaty-fall',
 // tanda 748-763 (v1.0.53)
 'hold-back','power-up-punch','thousand-waves','lands-wrath','light-of-ruin','floral-healing','leafage','spotlight','toxic-thread','laser-focus','gear-up','anchor-shot','psychic-terrain','burn-up','speed-swap',
 // tanda 733-747 (v1.0.52)
 'kings-shield','play-nice','confide','hyperspace-hole','water-shuriken','spiky-shield','aromatic-mist','venom-drench','powder','magnetic-flux','happy-hour','electric-terrain','celebrate','hold-hands','baby-doll-eyes',
 // tanda 718-732 (v1.0.51)
 'rototiller','fell-stinger','trick-or-treat','noble-roar','ion-deluge','parabolic-charge','forests-curse','topsy-turvy','crafty-shield','flower-shield','grassy-terrain','misty-terrain','electrify','fairy-wind','fairy-lock',
 // tanda 703-717 (v1.0.50)
 'retaliate','bestow','inferno','frost-breath','dual-chop','heart-stamp','leaf-tornado','cotton-guard','head-charge','techno-blast','glaciate','freeze-shock','ice-burn','flying-press','mat-block',
 // tanda 688-702 (v1.0.49)
 'synchronoise','soak','low-sweep','acid-spray','simple-beam','entrainment','after-you','echoed-voice','chip-away','quick-guard','ally-switch','heal-pulse','sky-drop','quash','reflect-type',
 // tanda 673-687 (v1.0.48)
 'charge-beam','defend-order','heal-order','double-hit','lunar-dance','crush-grip','dark-void','wide-guard','guard-split','power-split','wonder-room','rage-powder','telekinesis','magic-room','flame-burst',
 // tanda 658-672 (v1.0.47)
 'me-first','copycat','power-swap','guard-swap','worry-seed','heart-swap','aqua-ring','force-palm','dragon-rush','thunder-fang','mud-bomb','rock-climb','magnet-bomb','captivate','chatter',
 // tanda 643-657 (v1.0.46)
 'doom-desire','gravity','miracle-eye','natural-gift','feint','pluck','acupressure','metal-burst','assurance','embargo','psycho-shift','heal-block','power-trick','gastro-acid','lucky-chant',
 // tanda 628-642 (v1.0.45)
 'aromatherapy','fake-tears','odor-sleuth','metal-sound','grass-whistle','tickle','shadow-punch','sky-uppercut','sheer-cold','block','frenzy-plant','covet','magical-leaf','water-sport','shock-wave',
 // tanda 613-627 (v1.0.44)
 'imprison','refresh','grudge','snatch','secret-power','arm-thrust','camouflage','mist-ball','feather-dance','teeter-dance','blaze-kick','mud-sport','crush-claw','blast-burn','hydro-cannon',
 // tanda 598-612 (v1.0.43)
 'psych-up','stockpile','swallow','hail','torment','smelling-salts','follow-me','nature-power','helping-hand','role-play','assist','ingrain','magic-coat','recycle','skill-swap',
 // tanda 583-597 (v1.0.42)
 'bone-rush','lock-on','sandstorm','endure','false-swipe','fury-cutter','mean-look','attract','present','safeguard','baton-pass','pursuit','sweet-scent','vital-throw','cross-chop',
 // tanda 568-582 (v1.0.41)
 'sketch','triple-kick','spider-web','mind-reader','nightmare','flail','conversion-2','spite','powder-snow','sweet-kiss','octazooka','zap-cannon','foresight','perish-song','detect',
 // tanda 553-567 (v1.0.40)
 'amnesia','kinesis','poison-gas','barrage','lovely-kiss','bubble','dizzy-punch','psywave','splash','acid-armor','fury-swipes','bonemerang','hyper-fang','conversion','slash',
 // tanda 538-552 (v1.0.39)
 'confuse-ray','defense-curl','barrier','focus-energy','bide','metronome','mirror-move','egg-bomb','lick','smog','sludge','bone-club','clamp','spike-cannon','constrict',
 // tanda 523-537 (v1.0.37)
 'peck','submission','counter','strength','absorb','mega-drain','poison-powder','fire-spin','thunder-shock','rock-throw','fissure','confusion','rage','mimic','minimize'];
