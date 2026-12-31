// TODOS LOS ATAQUES con los datos de la PokéAPI que lee el conversor (conversor.js). Generado el 31-12-2026; no hace falta tocarlo.
// Antes cada Pokémon descargaba sus ataques uno a uno (hasta 36); con esto no se descarga ninguno, en ningún modo (mvData, en pokeapi.js).
//  · AtaquesDatos.api('thunderbolt')  los datos tal como los da la PokéAPI, o null si no está (entonces se pide como siempre)
//  · AtaquesDatos.claves              todos, por orden alfabético en español
// Una línea por ataque: clave|nombre|tipo|clase (f físico, e especial, s estado)|potencia|precisión|lo demás
//   p prioridad · g a quién va · a estado que provoca y ac su probabilidad · f retroceso · d drena · h cura · cr crítico · m1 y m2 golpes · s cambios de estadísticas y sc su probabilidad
const AtaquesDatos=(()=>{
const T='normal fire water electric grass ice fighting poison ground flying psychic bug rock ghost dragon dark steel fairy'.split(' '),C={f:'physical',e:'special',s:'status'},
 S={a:'attack',d:'defense',sa:'special-attack',sd:'special-defense',v:'speed',p:'accuracy',e:'evasion'},M=new Map(),nm=name=>({name});
for(const l of `pound|Destructor|a|f|40|100
karate-chop|Golpe Kárate|g|f|50|100|cr=1
double-slap|Doble Bofetón|a|f|15|85|m1=2;m2=5
comet-punch|Puño Cometa|a|f|18|85|m1=2;m2=5
mega-punch|Megapuño|a|f|80|85
pay-day|Día de Pago|a|f|40|100
fire-punch|Puño Fuego|b|f|75|100|a=burn;ac=10
ice-punch|Puño Hielo|f|f|75|100|a=freeze;ac=10
thunder-punch|Puño Trueno|d|f|75|100|a=paralysis;ac=10
scratch|Arañazo|a|f|40|100
vice-grip|Agarre|a|f|55|100
guillotine|Guillotina|a|f||30
razor-wind|Viento Cortante|a|e|80|100|g=all-opponents;cr=1
swords-dance|Danza Espada|a|s|||g=user;s=a+2
cut|Corte|a|f|50|95
gust|Tornado|j|e|40|100
wing-attack|Ataque Ala|j|f|60|100
whirlwind|Remolino|a|s|||p=-6
fly|Vuelo|j|f|90|95
bind|Atadura|a|f|15|85|a=trap;ac=100
slam|Atizar|a|f|80|75
vine-whip|Látigo Cepa|e|f|45|100
stomp|Pisotón|a|f|65|100|f=30
double-kick|Doble Patada|g|f|30|100|m1=2;m2=2
mega-kick|Megapatada|a|f|120|75
jump-kick|Patada Salto|g|f|100|95
rolling-kick|Patada Giro|g|f|60|85|f=30
sand-attack|Ataque Arena|i|s||100|s=p-1
headbutt|Golpe Cabeza|a|f|70|100|f=30
horn-attack|Cornada|a|f|65|100
fury-attack|Ataque Furia|a|f|15|85|m1=2;m2=5
horn-drill|Perforador|a|f||30
tackle|Placaje|a|f|40|100
body-slam|Golpe Cuerpo|a|f|85|100|a=paralysis;ac=30
wrap|Constricción|a|f|15|90|a=trap;ac=100
take-down|Derribo|a|f|90|85|d=-25
thrash|Saña|a|f|120|100|g=random-opponent
double-edge|Doble Filo|a|f|120|100|d=-33
tail-whip|Agitacola|a|s||100|g=all-opponents;s=d-1
poison-sting|Picotazo Veneno|h|f|15|100|a=poison;ac=30
twineedle|Doble Ataque|l|f|25|100|a=poison;ac=20;m1=2;m2=2
pin-missile|Pin Misil|l|f|25|95|m1=2;m2=5
leer|Malicioso|a|s||100|g=all-opponents;sc=100;s=d-1
bite|Mordisco|p|f|60|100|f=30
growl|Gruñido|a|s||100|g=all-opponents;s=a-1
roar|Rugido|a|s|||p=-6
sing|Canto|a|s||55|a=sleep
supersonic|Supersónico|a|s||55|a=confusion
sonic-boom|Bomba Sónica|a|e||90
disable|Anulación|a|s||100|a=disable
acid|Ácido|h|e|40|100|g=all-opponents;sc=10;s=sd-1
ember|Ascuas|b|e|40|100|a=burn;ac=10
flamethrower|Lanzallamas|b|e|90|100|a=burn;ac=10
mist|Neblina|f|s|||g=users-field
water-gun|Pistola Agua|c|e|40|100
hydro-pump|Hidrobomba|c|e|110|80
surf|Surf|c|e|90|100|g=all-other-pokemon
ice-beam|Rayo Hielo|f|e|90|100|a=freeze;ac=10
blizzard|Ventisca|f|e|110|70|g=all-opponents;a=freeze;ac=10
psybeam|Psicorrayo|k|e|65|100|a=confusion;ac=10
bubble-beam|Rayo Burbuja|c|e|65|100|sc=10;s=v-1
aurora-beam|Rayo Aurora|f|e|65|100|sc=10;s=a-1
hyper-beam|Hiperrayo|a|e|150|90
peck|Picotazo|j|f|35|100
drill-peck|Pico Taladro|j|f|80|100
submission|Sumisión|g|f|80|80|d=-25
low-kick|Patada Baja|g|f||100
counter|Contraataque|g|f||100|p=-5;g=specific-move
seismic-toss|Sísmico|g|f||100
strength|Fuerza|a|f|80|100
absorb|Absorber|e|e|20|100|d=50
mega-drain|Megaagotar|e|e|40|100|d=50
leech-seed|Drenadoras|e|s||90|a=leech-seed
growth|Desarrollo|a|s|||g=user;s=a+1,sa+1
razor-leaf|Hoja Afilada|e|f|55|95|g=all-opponents;cr=1
solar-beam|Rayo Solar|e|e|120|100
poison-powder|Polvo Veneno|h|s||75|a=poison
stun-spore|Paralizador|e|s||75|a=paralysis
sleep-powder|Somnífero|e|s||75|a=sleep
petal-dance|Danza Pétalo|e|e|120|100|g=random-opponent
string-shot|Disparo Demora|l|s||95|g=all-opponents;s=v-2
dragon-rage|Furia Dragón|o|e||100
fire-spin|Giro Fuego|b|e|35|85|a=trap;ac=100
thunder-shock|Impactrueno|d|e|40|100|a=paralysis;ac=10
thunderbolt|Rayo|d|e|90|100|a=paralysis;ac=10
thunder-wave|Onda Trueno|d|s||90|a=paralysis
thunder|Trueno|d|e|110|70|a=paralysis;ac=30
rock-throw|Lanzarrocas|m|f|50|90
earthquake|Terremoto|i|f|100|100|g=all-other-pokemon
fissure|Fisura|i|f||30
dig|Excavar|i|f|80|100
toxic|Tóxico|h|s||90|a=poison
confusion|Confusión|k|e|50|100|a=confusion;ac=10
psychic|Psíquico|k|e|90|100|sc=10;s=sd-1
hypnosis|Hipnosis|k|s||60|a=sleep
meditate|Meditación|k|s|||g=user;s=a+1
agility|Agilidad|k|s|||g=user;s=v+2
quick-attack|Ataque Rápido|a|f|40|100|p=1
rage|Furia|a|f|20|100
teleport|Teletransporte|k|s|||p=-6;g=user
night-shade|Tinieblas|n|e||100
mimic|Mimético|a|s
screech|Chirrido|a|s||85|s=d-2
double-team|Doble Equipo|a|s|||g=user;s=e+1
recover|Recuperación|a|s|||g=user;h=50
harden|Fortaleza|a|s|||g=user;s=d+1
minimize|Reducción|a|s|||g=user;s=e+2
smokescreen|Pantalla de Humo|a|s||100|s=p-1
confuse-ray|Rayo Confuso|n|s||100|a=confusion
withdraw|Refugio|c|s|||g=user;s=d+1
defense-curl|Rizo Defensa|a|s|||g=user;s=d+1
barrier|Barrera|k|s|||g=user;s=d+2
light-screen|Pantalla de Luz|k|s|||g=users-field
haze|Niebla|f|s|||g=entire-field
reflect|Reflejo|k|s|||g=users-field
focus-energy|Foco Energía|a|s|||g=user
bide|Venganza|a|f|||p=1;g=user
metronome|Metrónomo|a|s|||g=user
mirror-move|Espejo|j|s
self-destruct|Autodestrucción|a|f|200|100|g=all-other-pokemon
egg-bomb|Bomba Huevo|a|f|100|75
lick|Lengüetazo|n|f|30|100|a=paralysis;ac=30
smog|Polución|h|e|30|70|a=poison;ac=40
sludge|Residuos|h|e|65|100|a=poison;ac=30
bone-club|Hueso Palo|i|f|65|85|f=10
fire-blast|Llamarada|b|e|110|85|a=burn;ac=10
waterfall|Cascada|c|f|80|100|f=20
clamp|Tenaza|c|f|35|85|a=trap;ac=100
swift|Meteoros|a|e|60||g=all-opponents
skull-bash|Cabezazo|a|f|130|100|ac=100
spike-cannon|Clavo Cañón|a|f|20|100|m1=2;m2=5
constrict|Restricción|a|f|10|100|sc=10;s=v-1
amnesia|Amnesia|k|s|||g=user;s=sd+2
kinesis|Kinético|k|s||80|s=p-1
soft-boiled|Ovocuración|a|s|||g=user;h=50
high-jump-kick|Patada Salto Alta|g|f|130|90
glare|Deslumbrar|a|s||100|a=paralysis
dream-eater|Comesueños|k|e|100|100|d=50
poison-gas|Gas Venenoso|h|s||90|g=all-opponents;a=poison
barrage|Bombardeo|a|f|15|85|m1=2;m2=5
leech-life|Chupavidas|l|f|80|100|d=50
lovely-kiss|Beso Amoroso|a|s||75|a=sleep
sky-attack|Ataque Aéreo|j|f|140|90|f=30;cr=1
transform|Transformación|a|s
bubble|Burbuja|c|e|40|100|g=all-opponents;sc=10;s=v-1
dizzy-punch|Puño Mareo|a|f|70|100|a=confusion;ac=20
spore|Espora|e|s||100|a=sleep
flash|Destello|a|s||100|s=p-1
psywave|Psicoonda|k|e||100
splash|Salpicadura|a|s|||g=user
acid-armor|Armadura Ácida|h|s|||g=user;s=d+2
crabhammer|Martillazo|c|f|100|90|cr=1
explosion|Explosión|a|f|250|100|g=all-other-pokemon
fury-swipes|Golpes Furia|a|f|18|80|m1=2;m2=5
bonemerang|Huesomerang|i|f|50|90|m1=2;m2=2
rest|Descanso|k|s|||g=user
rock-slide|Avalancha|m|f|75|90|g=all-opponents;f=30
hyper-fang|Hipercolmillo|a|f|80|90|f=10
sharpen|Afilar|a|s|||g=user;s=a+1
conversion|Conversión|a|s|||g=user
tri-attack|Triataque|a|e|80|100|a=unknown;ac=20
super-fang|Superdiente|a|f||90
slash|Cuchillada|a|f|70|100|cr=1
substitute|Sustituto|a|s|||g=user
struggle|Forcejeo|a|f|50||g=random-opponent;h=-25
sketch|Esquema|a|s
triple-kick|Triple Patada|g|f|10|90|m1=3;m2=3
thief|Ladrón|p|f|60|100
spider-web|Telaraña|l|s
mind-reader|Telépata|a|s
nightmare|Pesadilla|n|s||100|a=nightmare
flame-wheel|Rueda Fuego|b|f|60|100|a=burn;ac=10
snore|Ronquido|a|e|50|100|f=30
curse|Maldición|n|s|||g=specific-move
flail|Azote|a|f||100
conversion-2|Conversión 2|a|s
aeroblast|Aerochorro|j|e|100|95|cr=1
cotton-spore|Esporagodón|e|s||100|g=all-opponents;s=v-2
reversal|Inversión|g|f||100
spite|Rencor|n|s||100
powder-snow|Nieve Polvo|f|e|40|100|g=all-opponents;a=freeze;ac=10
protect|Protección|a|s|||p=4;g=user;a=protect
mach-punch|Ultrapuño|g|f|40|100|p=1
scary-face|Cara Susto|a|s||100|s=v-2
feint-attack|Finta|p|f|60
sweet-kiss|Beso Dulce|r|s||75|a=confusion
belly-drum|Tambor|a|s|||g=user
sludge-bomb|Bomba Lodo|h|e|90|100|a=poison;ac=30
mud-slap|Bofetón Lodo|i|e|20|100|sc=100;s=p-1
octazooka|Pulpocañón|c|e|65|85|sc=50;s=p-1
spikes|Púas|i|s|||g=opponents-field
zap-cannon|Electrocañón|d|e|120|50|a=paralysis;ac=100
foresight|Profecía|a|s|||a=no-type-immunity
destiny-bond|Mismo Destino|n|s|||g=user
perish-song|Canto Mortal|a|s|||g=all-pokemon;a=perish-song
icy-wind|Viento Hielo|f|e|55|95|g=all-opponents;sc=100;s=v-1
detect|Detección|g|s|||p=4;g=user;a=protect
bone-rush|Ataque Óseo|i|f|25|90|m1=2;m2=5
lock-on|Fijar Blanco|a|s
outrage|Enfado|o|f|120|100|g=random-opponent
sandstorm|Tormenta de Arena|m|s|||g=entire-field
giga-drain|Gigadrenado|e|e|75|100|d=50
endure|Aguante|a|s|||p=4;g=user
charm|Encanto|r|s||100|s=a-2
rollout|Rodar|m|f|30|90
false-swipe|Falso Tortazo|a|f|40|100
swagger|Fanfarronear|a|s||85|a=confusion;s=a+2
milk-drink|Batido|a|s|||g=user;h=50
spark|Chispa|d|f|65|100|a=paralysis;ac=30
fury-cutter|Corte Furia|l|f|40|95
steel-wing|Ala de Acero|q|f|70|90|sc=10;s=d+1
mean-look|Mal de Ojo|a|s
attract|Atracción|a|s||100|a=infatuation
sleep-talk|Sonámbulo|a|s|||g=user
heal-bell|Cascabel Cura|a|s|||g=user-and-allies
return|Retribución|a|f||100
present|Presente|a|f||90
frustration|Frustración|a|f||100
safeguard|Velo Sagrado|a|s|||g=users-field
pain-split|Divide Dolor|a|s
sacred-fire|Fuego Sagrado|b|f|100|95|a=burn;ac=50
magnitude|Magnitud|i|f||100|g=all-other-pokemon
dynamic-punch|Puño Dinámico|g|f|100|50|a=confusion;ac=100
megahorn|Megacuerno|l|f|120|85
dragon-breath|Dragoaliento|o|e|60|100|a=paralysis;ac=30
baton-pass|Relevo|a|s|||g=user
encore|Otra Vez|a|s||100
pursuit|Persecución|p|f|40|100
rapid-spin|Giro Rápido|a|f|50|100|sc=100;s=v+1
sweet-scent|Dulce Aroma|a|s||100|g=all-opponents;s=e-2
iron-tail|Cola Férrea|q|f|100|75|sc=30;s=d-1
metal-claw|Garra Metal|q|f|50|95|sc=10;s=a+1
vital-throw|Llave Vital|g|f|70||p=-1
morning-sun|Sol Matinal|a|s|||g=user;h=50
synthesis|Fotosíntesis|e|s|||g=user;h=50
moonlight|Luz Lunar|r|s|||g=user;h=50
hidden-power|Poder Oculto|a|e|60|100
cross-chop|Tajo Cruzado|g|f|100|80|cr=1
twister|Ciclón|o|e|40|100|g=all-opponents;f=20
rain-dance|Danza Lluvia|c|s|||g=entire-field
sunny-day|Día Soleado|b|s|||g=entire-field
crunch|Triturar|p|f|80|100|sc=20;s=d-1
mirror-coat|Manto Espejo|k|e||100|p=-5;g=specific-move
psych-up|Autosugestión|a|s
extreme-speed|Velocidad Extrema|a|f|80|100|p=2
ancient-power|Poder Pasado|m|e|60|100|sc=10;s=a+1,d+1,sa+1,sd+1,v+1
shadow-ball|Bola Sombra|n|e|80|100|sc=20;s=sd-1
future-sight|Premonición|k|e|120|100
rock-smash|Golpe Roca|g|f|40|100|sc=50;s=d-1
whirlpool|Torbellino|c|e|35|85|a=trap;ac=100
beat-up|Paliza|p|f||100|m1=6;m2=6
fake-out|Sorpresa|a|f|40|100|p=3;f=100
uproar|Alboroto|a|e|90|100|g=random-opponent
stockpile|Reserva|a|s|||g=user;s=d+1,sd+1
spit-up|Escupir|a|e||100
swallow|Tragar|a|s|||g=user;h=25
heat-wave|Onda Ígnea|b|e|95|90|g=all-opponents;a=burn;ac=10
hail|Granizo|f|s|||g=entire-field
torment|Tormento|p|s||100|a=torment
flatter|Camelo|p|s||100|a=confusion;s=sa+1
will-o-wisp|Fuego Fatuo|b|s||85|a=burn
memento|Legado|p|s||100|s=a-2,sa-2
facade|Fachada|a|f|70|100
focus-punch|Puño Certero|g|f|150|100|p=-3
smelling-salts|Estímulo|a|f|70|100
follow-me|Señuelo|a|s|||p=2;g=user
nature-power|Adaptación|a|s
charge|Carga|d|s|||g=user;s=sd+1
taunt|Mofa|p|s||100
helping-hand|Refuerzo|a|s|||p=5;g=ally
trick|Truco|k|s||100
role-play|Imitación|k|s
wish|Deseo|a|s|||g=user
assist|Ayuda|a|s|||g=user
ingrain|Arraigo|e|s|||g=user;a=ingrain
superpower|Fuerza Bruta|g|f|120|100|sc=100;s=a-1,d-1
magic-coat|Capa Mágica|k|s|||p=4;g=user
recycle|Reciclaje|a|s|||g=user
revenge|Desquite|g|f|60|100|p=-4
brick-break|Demolición|g|f|75|100
yawn|Bostezo|a|s|||a=yawn
knock-off|Desarme|p|f|65|100
endeavor|Esfuerzo|a|f||100
eruption|Estallido|b|e|150|100|g=all-opponents
skill-swap|Intercambio|k|s
imprison|Sellar|k|s|||g=user
refresh|Alivio|a|s|||g=user
grudge|Rabia|n|s|||g=user
snatch|Robo|p|s|||p=4;g=user
secret-power|Daño Secreto|a|f|70|100|ac=30
dive|Buceo|c|f|80|100
arm-thrust|Empujón|g|f|15|100|m1=2;m2=5
camouflage|Camuflaje|a|s|||g=user
tail-glow|Luminicola|l|s|||g=user;s=sa+3
luster-purge|Resplandor|k|e|95|100|sc=50;s=sd-1
mist-ball|Bola Neblina|k|e|95|100|sc=50;s=sa-1
feather-dance|Danza Pluma|j|s||100|s=a-2
teeter-dance|Danza Caos|a|s||100|g=all-other-pokemon;a=confusion
blaze-kick|Patada Ígnea|b|f|85|90|a=burn;ac=10;cr=1
mud-sport|Chapoteo Lodo|i|s|||g=entire-field
ice-ball|Bola Hielo|f|f|30|90
needle-arm|Brazo Pincho|e|f|60|100|f=30
slack-off|Relajo|a|s|||g=user;h=50
hyper-voice|Vozarrón|a|e|90|100|g=all-opponents
poison-fang|Colmillo Veneno|h|f|50|100|a=poison;ac=50
crush-claw|Garra Brutal|a|f|75|95|sc=50;s=d-1
blast-burn|Anillo Ígneo|b|e|150|90
hydro-cannon|Hidrocañón|c|e|150|90
meteor-mash|Puño Meteoro|q|f|90|90|sc=20;s=a+1
astonish|Impresionar|n|f|30|100|f=30
weather-ball|Meteorobola|a|e|50|100
aromatherapy|Aromaterapia|e|s|||g=user-and-allies
fake-tears|Llanto Falso|p|s||100|s=sd-2
air-cutter|Aire Afilado|j|e|60|95|g=all-opponents;cr=1
overheat|Sofoco|b|e|130|90|sc=100;s=sa-2
odor-sleuth|Rastreo|a|s|||a=no-type-immunity
rock-tomb|Tumba Rocas|m|f|60|95|sc=100;s=v-1
silver-wind|Viento Plata|l|e|60|100|sc=10;s=a+1,d+1,sa+1,sd+1,v+1
metal-sound|Eco Metálico|q|s||85|s=sd-2
grass-whistle|Silbato|e|s||55|a=sleep
tickle|Cosquillas|a|s||100|s=a-1,d-1
cosmic-power|Masa Cósmica|k|s|||g=user;s=d+1,sd+1
water-spout|Salpicar|c|e|150|100|g=all-opponents
signal-beam|Rayo Señal|l|e|75|100|a=confusion;ac=10
shadow-punch|Puño Sombra|n|f|60
extrasensory|Paranormal|k|e|80|100|f=10
sky-uppercut|Gancho Alto|g|f|85|90
sand-tomb|Bucle Arena|i|f|35|85|a=trap;ac=100
sheer-cold|Frío Polar|f|e||30
muddy-water|Agua Lodosa|c|e|90|85|g=all-opponents;sc=30;s=p-1
bullet-seed|Semilladora|e|f|25|100|m1=2;m2=5
aerial-ace|Golpe Aéreo|j|f|60
icicle-spear|Carámbano|f|f|25|100|m1=2;m2=5
iron-defense|Defensa Férrea|q|s|||g=user;s=d+2
block|Bloqueo|a|s
howl|Aullido|a|s|||g=user-and-allies;s=a+1
dragon-claw|Garra Dragón|o|f|80|100
frenzy-plant|Planta Feroz|e|e|150|90
bulk-up|Corpulencia|g|s|||g=user;s=a+1,d+1
bounce|Bote|j|f|85|85|a=paralysis;ac=30
mud-shot|Disparo Lodo|i|e|55|95|sc=100;s=v-1
poison-tail|Cola Veneno|h|f|50|100|a=poison;ac=10;cr=1
covet|Antojo|a|f|60|100
volt-tackle|Placaje Eléctrico|d|f|120|100|a=paralysis;ac=10;d=-33
magical-leaf|Hoja Mágica|e|e|60
water-sport|Hidrochorro|c|s|||g=entire-field
calm-mind|Paz Mental|k|s|||g=user;s=sa+1,sd+1
leaf-blade|Hoja Aguda|e|f|90|100|cr=1
dragon-dance|Danza Dragón|o|s|||g=user;s=a+1,v+1
rock-blast|Pedrada|m|f|25|90|m1=2;m2=5
shock-wave|Onda Voltio|d|e|60
water-pulse|Hidropulso|c|e|60|100|a=confusion;ac=20
doom-desire|Deseo Oculto|q|e|140|100
psycho-boost|Psicoataque|k|e|140|90|sc=100;s=sa-2
roost|Respiro|j|s|||g=user;h=50
gravity|Gravedad|k|s|||g=entire-field
miracle-eye|Gran Ojo|k|s|||a=no-type-immunity
wake-up-slap|Espabila|g|f|70|100
hammer-arm|Machada|g|f|100|90|sc=100;s=v-1
gyro-ball|Giro Bola|q|f||100
healing-wish|Deseo Cura|k|s|||g=user
brine|Salmuera|c|e|65|100
natural-gift|Don Natural|a|f||100
feint|Amago|a|f|30|100|p=2
pluck|Picoteo|j|f|60|100
tailwind|Viento Afín|j|s|||g=users-field
acupressure|Acupresión|a|s|||g=user-or-ally
metal-burst|Represión Metal|q|f||100|g=specific-move
u-turn|Ida y Vuelta|l|f|70|100
close-combat|A Bocajarro|g|f|120|100|sc=100;s=d-1,sd-1
payback|Vendetta|p|f|50|100
assurance|Buena Baza|p|f|60|100
embargo|Embargo|p|s||100|a=embargo
fling|Lanzamiento|p|f||100
psycho-shift|Psicocambio|k|s||100
trump-card|As Oculto|a|e
heal-block|Anticura|k|s||100|g=all-opponents;a=heal-block
wring-out|Estrujón|a|e||100
power-trick|Truco Fuerza|k|s|||g=user
gastro-acid|Bilis|h|s||100
lucky-chant|Conjuro|a|s|||g=users-field
me-first|Yo Primero|a|s|||g=selected-pokemon-me-first
copycat|Copión|a|s|||g=user
power-swap|Cambiafuerza|k|s
guard-swap|Cambiadefensa|k|s
punishment|Castigo|p|f||100
last-resort|Última Baza|a|f|140|100
worry-seed|Abatidoras|e|s||100
sucker-punch|Golpe Bajo|p|f|70|100|p=1
toxic-spikes|Púas Tóxicas|h|s|||g=opponents-field
heart-swap|Cambiaalmas|k|s
aqua-ring|Acua Aro|c|s|||g=user
magnet-rise|Levitón|d|s|||g=user
flare-blitz|Envite Ígneo|b|f|120|100|a=burn;ac=10;d=-33
force-palm|Palmeo|g|f|60|100|a=paralysis;ac=30
aura-sphere|Esfera Aural|g|e|80
rock-polish|Pulimento|m|s|||g=user;s=v+2
poison-jab|Puya Nociva|h|f|80|100|a=poison;ac=30
dark-pulse|Pulso Umbrío|p|e|80|100|f=20
night-slash|Tajo Umbrío|p|f|70|100|cr=1
aqua-tail|Acua Cola|c|f|90|90
seed-bomb|Bomba Germen|e|f|80|100
air-slash|Tajo Aéreo|j|e|75|95|f=30
x-scissor|Tijera X|l|f|80|100
bug-buzz|Zumbido|l|e|90|100|sc=10;s=sd-1
dragon-pulse|Pulso Dragón|o|e|85|100
dragon-rush|Carga Dragón|o|f|100|75|f=20
power-gem|Joya de Luz|m|e|80|100
drain-punch|Puño Drenaje|g|f|75|100|d=50
vacuum-wave|Onda Vacío|g|e|40|100|p=1
focus-blast|Onda Certera|g|e|120|70|sc=10;s=sd-1
energy-ball|Energibola|e|e|90|100|sc=10;s=sd-1
brave-bird|Pájaro Osado|j|f|120|100|d=-33
earth-power|Tierra Viva|i|e|90|100|sc=10;s=sd-1
switcheroo|Trapicheo|p|s||100
giga-impact|Gigaimpacto|a|f|150|90
nasty-plot|Maquinación|p|s|||g=user;s=sa+2
bullet-punch|Puño Bala|q|f|40|100|p=1
avalanche|Alud|f|f|60|100|p=-4
ice-shard|Esquirla Helada|f|f|40|100|p=1
shadow-claw|Garra Umbría|n|f|70|100|cr=1
thunder-fang|Colmillo Rayo|d|f|65|95|a=paralysis;ac=10;f=10
ice-fang|Colmillo Hielo|f|f|65|95|a=freeze;ac=10;f=10
fire-fang|Colmillo Ígneo|b|f|65|95|a=burn;ac=10;f=10
shadow-sneak|Sombra Vil|n|f|40|100|p=1
mud-bomb|Bomba Fango|i|e|65|85|sc=30;s=p-1
psycho-cut|Psicocorte|k|f|70|100|cr=1
zen-headbutt|Cabezazo Zen|k|f|80|90|f=20
mirror-shot|Disparo Espejo|q|e|65|85|sc=30;s=p-1
flash-cannon|Cañón Resplandor|q|e|80|100|sc=10;s=sd-1
rock-climb|Treparrocas|a|f|90|85|a=confusion;ac=20
defog|Despejar|j|s|||s=e-1
trick-room|Espacio Raro|k|s|||p=-7;g=entire-field
draco-meteor|Cometa Draco|o|e|130|90|sc=100;s=sa-2
discharge|Chispazo|d|e|80|100|g=all-other-pokemon;a=paralysis;ac=30
lava-plume|Humareda|b|e|80|100|g=all-other-pokemon;a=burn;ac=30
leaf-storm|Lluevehojas|e|e|130|90|sc=100;s=sa-2
power-whip|Latigazo|e|f|120|85
rock-wrecker|Romperrocas|m|f|150|90
cross-poison|Veneno X|h|f|70|100|a=poison;ac=10;cr=1
gunk-shot|Lanzamugre|h|f|120|80|a=poison;ac=30
iron-head|Cabeza de Hierro|q|f|80|100|f=30
magnet-bomb|Bomba Imán|q|f|60
stone-edge|Roca Afilada|m|f|100|80|cr=1
captivate|Seducción|a|s||100|g=all-opponents;s=sa-2
stealth-rock|Trampa Rocas|m|s|||g=opponents-field
grass-knot|Hierba Lazo|e|e||100
chatter|Cháchara|j|e|65|100|a=confusion;ac=100
judgment|Sentencia|a|e|100|100
bug-bite|Picadura|l|f|60|100
charge-beam|Rayo Carga|d|e|50|90|sc=70;s=sa+1
wood-hammer|Mazazo|e|f|120|100|d=-33
aqua-jet|Acua Jet|c|f|40|100|p=1
attack-order|Al Ataque|l|f|90|100|cr=1
defend-order|A Defender|l|s|||g=user;s=d+1,sd+1
heal-order|Auxilio|l|s|||g=user;h=50
head-smash|Testarazo|m|f|150|80|d=-50
double-hit|Doble Golpe|a|f|35|90|m1=2;m2=2
roar-of-time|Distorsión|o|e|150|90
spacial-rend|Corte Vacío|o|e|100|95|cr=1
lunar-dance|Danza Lunar|k|s|||g=user
crush-grip|Agarrón|a|f||100
magma-storm|Lluvia Ígnea|b|e|100|75|a=trap;ac=100
dark-void|Brecha Negra|p|s||50|g=all-opponents;a=sleep
seed-flare|Fulgor Semilla|e|e|120|85|sc=40;s=sd-2
ominous-wind|Viento Aciago|n|e|60|100|ac=10;sc=10;s=a+1,d+1,sa+1,sd+1,v+1
shadow-force|Golpe Umbrío|n|f|120|100
hone-claws|Afilagarras|p|s|||g=user;s=a+1,p+1
wide-guard|Vasta Guardia|m|s|||p=3;g=users-field
guard-split|Isoguardia|k|s
power-split|Isofuerza|k|s
wonder-room|Zona Extraña|k|s|||g=entire-field
psyshock|Psicocarga|k|e|80|100
venoshock|Carga Tóxica|h|e|65|100
autotomize|Aligerar|q|s|||g=user;s=v+2
rage-powder|Polvo Ira|l|s|||p=2;g=user
telekinesis|Telequinesis|k|s|||a=unknown
magic-room|Zona Mágica|k|s|||g=entire-field
smack-down|Antiaéreo|m|f|50|100|a=unknown;ac=100
storm-throw|Llave Corsé|g|f|60|100|cr=6
flame-burst|Pirotecnia|b|e|70|100
sludge-wave|Onda Tóxica|h|e|95|100|g=all-other-pokemon;a=poison;ac=10
quiver-dance|Danza Aleteo|l|s|||g=user;s=sa+1,sd+1,v+1
heavy-slam|Cuerpo Pesado|q|f||100
synchronoise|Sincrorruido|k|e|120|100|g=all-other-pokemon
electro-ball|Bola Voltio|d|e||100
soak|Empapar|c|s||100
flame-charge|Nitrocarga|b|f|50|100|sc=100;s=v+1
coil|Enrosque|h|s|||g=user;s=a+1,d+1,p+1
low-sweep|Puntapié|g|f|65|100|sc=100;s=v-1
acid-spray|Bomba Ácida|h|e|40|100|sc=100;s=sd-2
foul-play|Juego Sucio|p|f|95|100
simple-beam|Onda Simple|a|s||100
entrainment|Danza Amiga|a|s||100
after-you|Cede Paso|a|s
round|Canon|a|e|60|100
echoed-voice|Eco Voz|a|e|40|100
chip-away|Guardia Baja|a|f|70|100
clear-smog|Niebla Clara|h|e|50
stored-power|Poder Reserva|k|e|20|100
quick-guard|Anticipo|g|s|||p=3;g=users-field
ally-switch|Cambio de Banda|k|s|||p=2;g=user
scald|Escaldar|c|e|80|100|a=burn;ac=30
shell-smash|Rompecoraza|a|s|||g=user;s=d-1,sd-1,a+2,sa+2,v+2
heal-pulse|Pulso Cura|k|s|||h=50
hex|Infortunio|n|e|65|100
sky-drop|Caída Libre|j|f|60|100
shift-gear|Cambio de Marcha|q|s|||g=user;s=a+1,v+2
circle-throw|Llave Giro|g|f|60|90|p=-6
incinerate|Calcinación|b|e|60|100|g=all-opponents
quash|Último Lugar|p|s||100
acrobatics|Acróbata|j|f|55|100
reflect-type|Clonatipo|a|s
retaliate|Represalia|a|f|70|100
final-gambit|Sacrificio|g|e||100
bestow|Ofrenda|a|s
inferno|Infierno|b|e|100|50|a=burn;ac=100
water-pledge|Voto Agua|c|e|80|100
fire-pledge|Voto Fuego|b|e|80|100
grass-pledge|Voto Planta|e|e|80|100
volt-switch|Voltiocambio|d|e|70|100
struggle-bug|Estoicismo|l|e|50|100|g=all-opponents;sc=100;s=sa-1
bulldoze|Terratemblor|i|f|60|100|g=all-other-pokemon;sc=100;s=v-1
frost-breath|Vaho Gélido|f|e|60|90|ac=100;cr=6
dragon-tail|Cola Dragón|o|f|60|90|p=-6
work-up|Avivar|a|s|||g=user;s=a+1,sa+1
electroweb|Electrotela|d|e|55|95|g=all-opponents;sc=100;s=v-1
wild-charge|Voltio Cruel|d|f|90|100|d=-25
drill-run|Taladradora|i|f|80|95|cr=1
dual-chop|Golpe Bis|o|f|40|90|m1=2;m2=2
heart-stamp|Arrumaco|k|f|60|100|f=30
horn-leech|Asta Drenaje|e|f|75|100|d=50
sacred-sword|Espada Santa|g|f|90|100
razor-shell|Concha Filo|c|f|75|95|sc=50;s=d-1
heat-crash|Golpe Calor|b|f||100
leaf-tornado|Ciclón de Hojas|e|e|65|90|sc=50;s=p-1
steamroller|Rodillo de Púas|l|f|65|100|f=30
cotton-guard|Rizo Algodón|e|s|||g=user;s=d+3
night-daze|Pulso Noche|p|e|85|95|sc=40;s=p-1
psystrike|Onda Mental|k|e|100|100
tail-slap|Plumerazo|a|f|25|85|m1=2;m2=5
hurricane|Vendaval|j|e|110|70|a=confusion;ac=30
head-charge|Ariete|a|f|120|100|d=-25
gear-grind|Rueda Doble|q|f|50|85|m1=2;m2=2
searing-shot|Bomba Ígnea|b|e|100|100|g=all-other-pokemon;a=burn;ac=30
techno-blast|Tecno Shock|a|e|120|100
relic-song|Canto Arcaico|a|e|75|100|g=all-opponents;a=sleep;ac=10
secret-sword|Sable Místico|g|e|85|100
glaciate|Mundo Gélido|f|e|65|95|g=all-opponents;sc=100;s=v-1
bolt-strike|Ataque Fulgor|d|f|130|85|a=paralysis;ac=20
blue-flare|Llama Azul|b|e|130|85|a=burn;ac=20
fiery-dance|Danza Llama|b|e|80|100|sc=50;s=sa+1
freeze-shock|Rayo Gélido|f|f|140|90|a=paralysis;ac=30
ice-burn|Llama Gélida|f|e|140|90|a=burn;ac=30
snarl|Alarido|p|e|55|95|g=all-opponents;sc=100;s=sa-1
icicle-crash|Chuzos|f|f|85|90|f=30
v-create|V de Fuego|b|f|180|95|sc=100;s=d-1,sd-1,v-1
fusion-flare|Llama Fusión|b|e|100|100
fusion-bolt|Rayo Fusión|d|f|100|100
flying-press|Plancha Voladora|g|f|100|95
mat-block|Escudo Tatami|g|s|||g=users-field
belch|Eructo|h|e|120|90
rototiller|Fertilizante|i|s|||g=all-pokemon;sc=100;s=a+1,sa+1
sticky-web|Red Viscosa|l|s|||g=opponents-field
fell-stinger|Aguijón Letal|l|f|50|100
phantom-force|Golpe Fantasma|n|f|90|100
trick-or-treat|Halloween|n|s||100
noble-roar|Rugido de Guerra|a|s||100|sc=100;s=a-1,sa-1
ion-deluge|Cortina Plasma|d|s|||p=1;g=entire-field
parabolic-charge|Carga Parábola|d|e|65|100|g=all-other-pokemon;d=50
forests-curse|Condena Silvana|e|s||100
petal-blizzard|Tormenta Floral|e|f|90|100|g=all-other-pokemon
freeze-dry|Liofilización|f|e|70|100|a=freeze;ac=10
disarming-voice|Voz Cautivadora|r|e|40||g=all-opponents
parting-shot|Última Palabra|p|s||100|sc=100;s=a-1,sa-1
topsy-turvy|Reversión|p|s
draining-kiss|Beso Drenaje|r|e|50|100|d=75
crafty-shield|Truco Defensa|r|s|||p=3;g=users-field
flower-shield|Defensa Floral|r|s|||g=all-pokemon;sc=100;s=d+1
grassy-terrain|Campo de Hierba|e|s|||g=entire-field
misty-terrain|Campo de Niebla|r|s|||g=entire-field
electrify|Electrificación|d|s
play-rough|Carantoña|r|f|90|90|sc=10;s=a-1
fairy-wind|Viento Feérico|r|e|40|100
moonblast|Fuerza Lunar|r|e|95|100|sc=30;s=sa-1
boomburst|Estruendo|a|e|140|100|g=all-other-pokemon
fairy-lock|Cerrojo Feérico|r|s|||g=entire-field
kings-shield|Escudo Real|q|s|||p=4;g=user
play-nice|Camaradería|a|s|||sc=100;s=a-1
confide|Confidencia|a|s|||sc=100;s=sa-1
diamond-storm|Tormenta de Diamantes|m|f|100|95|g=all-opponents;sc=50;s=d+2
steam-eruption|Chorro de Vapor|c|e|110|95|a=burn;ac=30
hyperspace-hole|Paso Dimensional|k|e|80
water-shuriken|Shuriken de Agua|c|e|15|100|p=1;m1=2;m2=5
mystical-fire|Llama Embrujada|b|e|75|100|sc=100;s=sa-1
spiky-shield|Barrera Espinosa|e|s|||p=4;g=user
aromatic-mist|Niebla Aromática|r|s|||g=ally;s=sd+1
eerie-impulse|Onda Anómala|d|s||100|s=sa-2
venom-drench|Trampa Venenosa|h|s||100|g=all-opponents;sc=100;s=a-1,sa-1,v-1
powder|Polvo Explosivo|l|s||100|p=1
geomancy|Geocontrol|r|s|||g=user;s=sa+2,sd+2,v+2
magnetic-flux|Aura Magnética|d|s|||g=user-and-allies;s=d+1,sd+1
happy-hour|Paga Extra|a|s|||g=users-field
electric-terrain|Campo Eléctrico|d|s|||g=entire-field
dazzling-gleam|Brillo Mágico|r|e|80|100|g=all-opponents
celebrate|Celebración|a|s|||g=user
hold-hands|Manos Juntas|a|s|||g=ally
baby-doll-eyes|Ojitos Tiernos|r|s||100|p=1;s=a-1
nuzzle|Moflete Estático|d|f|20|100|a=paralysis;ac=100
hold-back|Clemencia|a|f|40|100
infestation|Acoso|l|e|20|100|a=trap;ac=100
power-up-punch|Puño Incremento|g|f|40|100|sc=100;s=a+1
oblivion-wing|Ala Mortífera|j|e|80|100|d=75
thousand-arrows|Mil Flechas|i|f|90|100|g=all-opponents;a=unknown;ac=100
thousand-waves|Mil Temblores|i|f|90|100|g=all-opponents
lands-wrath|Fuerza Telúrica|i|f|90|100|g=all-opponents
light-of-ruin|Luz Aniquiladora|r|e|140|90|d=-50
origin-pulse|Pulso Primigenio|c|e|110|85|g=all-opponents
precipice-blades|Filo del Abismo|i|f|120|85|g=all-opponents
dragon-ascent|Ascenso Draco|j|f|120|100|sc=100;s=d-1,sd-1
hyperspace-fury|Cerco Dimensión|p|f|100||sc=100;s=d-1
breakneck-blitz--physical|Carrera Arrolladora|a|f
breakneck-blitz--special|Carrera Arrolladora|a|e
all-out-pummeling--physical|Ráfaga Demoledora|g|f
all-out-pummeling--special|Ráfaga Demoledora|g|e
supersonic-skystrike--physical|Picado Supersónico|j|f
supersonic-skystrike--special|Picado Supersónico|j|e
acid-downpour--physical|Diluvio Corrosivo|h|f
acid-downpour--special|Diluvio Corrosivo|h|e
tectonic-rage--physical|Barrena Telúrica|i|f
tectonic-rage--special|Barrena Telúrica|i|e
continental-crush--physical|Aplastamiento Gigalítico|m|f
continental-crush--special|Aplastamiento Gigalítico|m|e
savage-spin-out--physical|Guadaña Sedosa|l|f
savage-spin-out--special|Guadaña Sedosa|l|e
never-ending-nightmare--physical|Presa Espectral|n|f
never-ending-nightmare--special|Presa Espectral|n|e
corkscrew-crash--physical|Hélice Trepanadora|q|f
corkscrew-crash--special|Hélice Trepanadora|q|e
inferno-overdrive--physical|Hecatombe Pírica|b|f
inferno-overdrive--special|Hecatombe Pírica|b|e
hydro-vortex--physical|Hidrovórtice Abisal|c|f
hydro-vortex--special|Hidrovórtice Abisal|c|e
bloom-doom--physical|Megatón Floral|e|f
bloom-doom--special|Megatón Floral|e|e
gigavolt-havoc--physical|Gigavoltio Destructor|d|f
gigavolt-havoc--special|Gigavoltio Destructor|d|e
shattered-psyche--physical|Disruptor Psíquico|k|f
shattered-psyche--special|Disruptor Psíquico|k|e
subzero-slammer--physical|Crioaliento Despiadado|f|f
subzero-slammer--special|Crioaliento Despiadado|f|e
devastating-drake--physical|Dracoaliento Devastador|o|f
devastating-drake--special|Dracoaliento Devastador|o|e
black-hole-eclipse--physical|Agujero Negro Aniquilador|p|f
black-hole-eclipse--special|Agujero Negro Aniquilador|p|e
twinkle-tackle--physical|Arrumaco Sideral|r|f
twinkle-tackle--special|Arrumaco Sideral|r|e
catastropika|Pikavoltio Letal|d|f|210
shore-up|Recogearena|i|s|||g=user;h=50
first-impression|Escaramuza|l|f|90|100|p=2
baneful-bunker|Búnker|h|s|||p=4;g=user
spirit-shackle|Puntada Sombría|n|f|80|100
darkest-lariat|Lariat Oscuro|p|f|85|100
sparkling-aria|Aria Burbuja|c|e|90|100|g=all-other-pokemon
ice-hammer|Martillo Hielo|f|f|100|90|sc=100;s=v-1
floral-healing|Cura Floral|r|s|||h=50
high-horsepower|Fuerza Equina|i|f|95|95
strength-sap|Absorbefuerza|e|s||100|sc=100;s=a-1
solar-blade|Cuchilla Solar|e|f|125|100
leafage|Follaje|e|f|40|100
spotlight|Foco|a|s|||p=3
toxic-thread|Hilo Venenoso|h|s||100|a=poison;ac=100;sc=100;s=v-1
laser-focus|Aguzar|a|s|||g=user
gear-up|Piñón Auxiliar|q|s|||g=user-and-allies;s=a+1,sa+1
throat-chop|Golpe Mordaza|p|f|80|100|a=silence;ac=100
pollen-puff|Bola de Polen|l|e|90|100
anchor-shot|Anclaje|q|f|80|100
psychic-terrain|Campo Psíquico|k|s|||g=entire-field
lunge|Plancha|l|f|80|100|sc=100;s=a-1
fire-lash|Látigo Ígneo|b|f|80|100|sc=100;s=d-1
power-trip|Chulería|p|f|20|100
burn-up|Llama Final|b|e|130|100
speed-swap|Cambiavelocidad|k|s
smart-strike|Cuerno Certero|q|f|70
purify|Purificación|h|s|||h=50
revelation-dance|Danza Despertar|a|e|90|100
core-enforcer|Núcleo Castigo|o|e|100|100|g=all-opponents
trop-kick|Patada Tropical|e|f|70|100|sc=100;s=a-1
instruct|Mandato|k|s
beak-blast|Pico Cañón|j|f|100|100|p=-3
clanging-scales|Fragor Escamas|o|e|110|100|g=all-opponents;sc=100;s=d-1
dragon-hammer|Martillo Dragón|o|f|90|100
brutal-swing|Giro Vil|p|f|60|100|g=all-other-pokemon
aurora-veil|Velo Aurora|f|s|||g=users-field
sinister-arrow-raid|Aluvión de Flechas Sombrías|n|f|180
malicious-moonsault|Hiperplancha Oscura|p|f|180
oceanic-operetta|Sinfonía de la Diva Marina|c|e|195
guardian-of-alola|Cólera del Guardián|r|e
soul-stealing-7-star-strike|Constelación Robaalmas|n|f|195
stoked-sparksurfer|Surfeo Galvánico|d|e|175||a=paralysis;ac=100
pulverizing-pancake|Arrojo Intempestivo|a|f|210
extreme-evoboost|Novena Potencia|a|s|||g=user;sc=100;s=a+2,d+2,sa+2,sd+2,v+2
genesis-supernova|Supernova Original|k|e|185
shell-trap|Coraza Trampa|b|e|150|100|p=-3;g=all-opponents
fleur-cannon|Cañón Floral|r|e|130|90|sc=100;s=sa-2
psychic-fangs|Psicocolmillo|k|f|85|100
stomping-tantrum|Pataleta|i|f|75|100
shadow-bone|Hueso Sombrío|n|f|85|100|sc=20;s=d-1
accelerock|Roca Veloz|m|f|40|100|p=1
liquidation|Hidroariete|c|f|85|100|sc=20;s=d-1
prismatic-laser|Láser Prisma|k|e|160|100
spectral-thief|Robasombra|n|f|90|100
sunsteel-strike|Meteoimpacto|q|f|100|100
moongeist-beam|Rayo Umbrío|n|e|100|100
tearful-look|Ojos Llorosos|a|s|||sc=100;s=a-1,sa-1
zing-zap|Electropunzada|d|f|80|100|f=30
natures-madness|Furia Natural|r|e||90
multi-attack|Multiataque|a|f|120|100
10-000-000-volt-thunderbolt|Gigarrayo Fulminante|d|e|195||cr=2
mind-blown|Cabeza Sorpresa|b|e|150|100|g=all-other-pokemon
plasma-fists|Puños Plasma|d|f|100|100
photon-geyser|Géiser Fotónico|k|e|100|100
light-that-burns-the-sky|Fotodestrucción Apocalíptica|k|e|200
searing-sunraze-smash|Embestida Solar|q|f|200
menacing-moonraze-maelstrom|Deflagración Lunar|n|e|200
lets-snuggle-forever|Somanta Amistosa|r|f|190
splintered-stormshards|Tempestad Rocosa|m|f|190
clangorous-soulblaze|Estruendo Implacable|o|e|185||g=all-opponents;sc=100;s=a+1,d+1,sa+1,sd+1,v+1
zippy-zap|Pikaturbo|d|f|80|100|p=2;sc=100;s=e+1
splishy-splash|Salpikasurf|c|e|90|100|g=all-opponents;a=paralysis;ac=30
floaty-fall|Pikapicado|j|f|90|95|f=30
pika-papow|Pikatormenta|d|e
bouncy-bubble|Vapodrenaje|c|e|60|100|d=100
buzzy-buzz|Joltioparálisis|d|e|60|100|a=paralysis;ac=100
sizzly-slide|Flarembestida|b|f|60|100|a=burn;ac=100
glitzy-glow|Espeaura|k|e|80|95
baddy-bad|Umbreozona|p|e|80|95
sappy-seed|Leafitobombas|e|f|100|90|a=leech-seed;ac=100
freezy-frost|Glaceoprisma|f|e|100|90
sparkly-swirl|Sylveotornado|r|e|120|85
veevee-volley|Eevimpacto|a|f
double-iron-bash|Ferropuño Doble|q|f|60|100|f=30;m1=2;m2=2
max-guard|Maxibarrera|a|s|||p=4;g=user
dynamax-cannon|Cañón Dinamax|o|e|100|100
snipe-shot|Disparo Certero|c|e|80|100|cr=1
jaw-lock|Presa Maxilar|p|f|80|100
stuff-cheeks|Atiborramiento|a|s|||g=user;sc=100;s=d+2
no-retreat|Bastión Final|g|s|||g=user;sc=100;s=a+1,d+1,sa+1,sd+1,v+1
tar-shot|Alquitranazo|m|s||100|a=tar-shot;ac=100;sc=100;s=v-1
magic-powder|Polvo Mágico|k|s||100
dragon-darts|Dracoflechas|o|f|50|100|m1=2;m2=2
teatime|Hora del Té|a|s|||g=all-pokemon
octolock|Octopresa|g|s||100
bolt-beak|Electropico|d|f|85|100
fishious-rend|Branquibocado|c|f|85|100
court-change|Cambio de Cancha|a|s||100|g=entire-field
max-flare|Maxignición|b|f|100||g=selected-pokemon-me-first
max-flutterby|Maxinsecto|l|f|10||g=selected-pokemon-me-first
max-lightning|Maxitormenta|d|f|10||g=selected-pokemon-me-first
max-strike|Maxiataque|a|f|10||g=selected-pokemon-me-first
max-knuckle|Maxipuño|g|f|10||g=selected-pokemon-me-first
max-phantasm|Maxiespectro|n|f|10||g=selected-pokemon-me-first
max-hailstorm|Maxihelada|f|f|10||g=selected-pokemon-me-first
max-ooze|Maxiácido|h|f|10||g=selected-pokemon-me-first
max-geyser|Maxichorro|c|f|10||g=selected-pokemon-me-first
max-airstream|Maxiciclón|j|f|10||g=selected-pokemon-me-first
max-starfall|Maxiestela|r|f|10||g=selected-pokemon-me-first
max-wyrmwind|Maxidraco|o|f|10||g=selected-pokemon-me-first
max-mindstorm|Maxionda|k|f|10||g=selected-pokemon-me-first
max-rockfall|Maxilito|m|f|10||g=selected-pokemon-me-first
max-quake|Maxitemblor|i|f|10||g=selected-pokemon-me-first
max-darkness|Maxisombra|p|f|10||g=selected-pokemon-me-first
max-overgrowth|Maxiflora|e|f|10||g=selected-pokemon-me-first
max-steelspike|Maximetal|q|f|10||g=selected-pokemon-me-first
clangorous-soul|Estruendo Escama|o|s||100|g=user;h=-33;sc=100;s=a+1,d+1,sa+1,sd+1,v+1
body-press|Plancha Corporal|g|f|80|100
decorate|Decoración|r|s|||sc=100;s=a+2,sa+2
drum-beating|Batería Asalto|e|f|80|100|sc=100;s=v-1
snap-trap|Cepo|e|f|35|100|a=trap;ac=100
pyro-ball|Balón Ígneo|b|f|120|90|a=burn;ac=10
behemoth-blade|Tajo Supremo|q|f|100|100
behemoth-bash|Embate Supremo|q|f|100|100
aura-wheel|Rueda Aural|d|f|110|100|sc=100;s=v+1
breaking-swipe|Vasto Impacto|o|f|60|100|g=all-opponents;sc=100;s=a-1
branch-poke|Punzada Rama|e|f|40|100
overdrive|Amplificador|d|e|80|100|g=all-opponents
apple-acid|Ácido Málico|e|e|80|100|sc=100;s=sd-1
grav-apple|Fuerza G|e|f|80|100|sc=100;s=d-1
spirit-break|Choque Anímico|r|f|75|100|sc=100;s=sa-1
strange-steam|Cautivapor|r|e|90|95|a=confusion;ac=20
life-dew|Gota Vital|c|s|||g=user-and-allies;h=25
obstruct|Obstrucción|p|s||100|p=4;g=user
false-surrender|Irreverencia|p|f|80
meteor-assault|Asalto Estelar|g|f|150|100
eternabeam|Rayo Infinito|o|e|160|90
steel-beam|Metaláser|q|e|140|95
expanding-force|Vasta Fuerza|k|e|80|100
steel-roller|Allanador Férreo|q|f|130|100
scale-shot|Ráfaga Escamas|o|f|25|90|m1=2;m2=5
meteor-beam|Rayo Meteórico|m|e|120|90|ac=100
shell-side-arm|Moluscañón|h|e|90|100|a=poison;ac=20
misty-explosion|Bruma Explosiva|r|e|100|100|g=all-other-pokemon
grassy-glide|Fitoimpulso|e|f|55|100
rising-voltage|Alto Voltaje|d|e|70|100
terrain-pulse|Pulso de Campo|a|e|50|100
skitter-smack|Golpe Rastrero|l|f|70|90|sc=100;s=sa-1
burning-jealousy|Envidia Ardiente|b|e|70|100|g=all-opponents;a=burn;ac=100
lash-out|Desahogo|p|f|75|100
poltergeist|Poltergeist|n|f|110|90
corrosive-gas|Gas Corrosivo|h|s||100|g=all-other-pokemon
coaching|Motivación|g|s|||g=user-and-allies;sc=100;s=a+1,d+1
flip-turn|Viraje|c|f|60|100
triple-axel|Triple Axel|f|f|20|90|m1=3;m2=3
dual-wingbeat|Ala Bis|j|f|40|90|m1=2;m2=2
scorching-sands|Arenas Ardientes|i|e|70|100|a=burn;ac=30
jungle-healing|Cura Selvática|e|s|||g=user-and-allies;h=25
wicked-blow|Golpe Oscuro|p|f|75|100|cr=6
surging-strikes|Azote Torrencial|c|f|25|100|cr=6;m1=3;m2=3
thunder-cage|Electrojaula|d|e|80|90|a=trap;ac=100
dragon-energy|Dracoenergía|o|e|150|100|g=all-opponents
freezing-glare|Mirada Heladora|k|e|90|100|a=freeze;ac=10
fiery-wrath|Furia Candente|p|e|90|100|g=all-opponents;f=20
thunderous-kick|Patada Relámpago|g|f|90|100|sc=100;s=d-1
glacial-lance|Lanza Glacial|f|f|120|100|g=all-opponents
astral-barrage|Orbes Espectro|n|e|120|100|g=all-opponents
eerie-spell|Conjuro Funesto|k|e|80|100
dire-claw|Garra Nociva|h|f|80|100
psyshield-bash|Asalto Barrera|k|f|70|90
power-shift|Cambiapoder|a|s|||g=user
stone-axe|Hachazo Pétreo|m|f|65|90
springtide-storm|Ciclón Primavera|r|e|100|80|g=all-opponents
mystical-power|Poder Místico|k|e|70|90
raging-fury|Erupción de Ira|b|f|120|100|g=random-opponent
wave-crash|Envite Acuático|c|f|120|100
chloroblast|Clorofiláser|e|e|150|95
mountain-gale|Viento Carámbano|f|f|100|85
victory-dance|Danza Triunfal|g|s|||g=user
headlong-rush|Arremetida|i|f|120|100
barb-barrage|Mil Púas Tóxicas|h|f|60|100
esper-wing|Ala Aural|k|e|80|100
bitter-malice|Rencor Reprimido|n|e|75|100
shelter|Retracción|q|s|||g=user
triple-arrows|Triple Flecha|g|f|90|100
infernal-parade|Marcha Espectral|n|e|60|100
ceaseless-edge|Tajo Metralla|p|f|65|90
bleakwind-storm|Vendaval Gélido|j|e|100|80|g=all-opponents
wildbolt-storm|Electormenta|d|e|100|80|g=all-opponents
sandsear-storm|Simún de Arena|i|e|100|80|g=all-opponents
lunar-blessing|Plegaria Lunar|k|s|||g=all-allies
take-heart|Bálsamo Osado|k|s|||g=all-allies
tera-blast|Teraexplosión|a|e|80|100|s=a-1,sa-1
silk-trap|Telatrampa|l|s|||p=4;g=user;s=v-1
axe-kick|Patada Hacha|g|f|120|90
last-respects|Homenaje Póstumo|n|f|50|100
lumina-crash|Fotocolisión|k|e|80|100|s=sd-2
order-up|Oído Cocina|o|f|80|100
jet-punch|Puño Jet|c|f|60|100|p=1
spicy-extract|Extracto Picante|e|s|||s=a+2,d-2
spin-out|Quemarrueda|q|f|100|100|s=v-2
population-bomb|Proliferación|a|f|20|90
ice-spinner|Pirueta Helada|f|f|80|100
glaive-rush|Asalto Espadón|o|f|120|100
revival-blessing|Plegaria Vital|a|s|||g=fainting-pokemon
salt-cure|Salazón|m|f|40|100
triple-dive|Triple Inmersión|c|f|30|95
mortal-spin|Giro Mortífero|h|f|30|100|g=all-opponents
doodle|Decalcomanía|a|s||100
fillet-away|Deslome|a|s|||g=user;s=a+2,sa+2,v+2
kowtow-cleave|Genufendiente|p|f|85
flower-trick|Truco Floral|e|f|70
torch-song|Canto Ardiente|b|e|80|100|s=sa+1
aqua-step|Danza Acuática|c|f|80|100|s=v+1
raging-bull|Furia Taurina|a|f|90|100
make-it-rain|Fiebre Dorada|q|e|120|100|g=all-opponents;s=sa-1
psyblade|Psicohojas|k|f|80|100
hydro-steam|Hidrovapor|c|e|80|100
ruination|Calamidad|p|e|1|90
collision-course|Nitrochoque|g|f|100|100
electro-drift|Electroderrape|d|e|100|100
shed-tail|Autotomía|a|s|||g=user
chilly-reception|Fría Acogida|f|s|||g=entire-field
tidy-up|Limpieza General|a|s|||g=user;s=a+1,v+1
snowscape|Paisaje Nevado|f|s|||g=entire-field
pounce|Brinco|l|f|50|100|s=v-1
trailblaze|Abrecaminos|e|f|50|100|s=v+1
chilling-water|Agua Fría|c|e|50|100|s=a-1
hyper-drill|Hipertaladro|a|f|100|100
twin-beam|Láser Doble|k|e|40|100
rage-fist|Puño Furia|n|f|50|100
armor-cannon|Cañón Armadura|b|e|120|100|s=d-1,sd-1
bitter-blade|Espada Lamento|b|f|90|100
double-shock|Electropalmas|d|f|120|100
gigaton-hammer|Martillo Colosal|q|f|160|100
comeuppance|Resarcimiento|p|f|1|100|g=specific-move
aqua-cutter|Tajo Acuático|c|f|70|100
blazing-torque|Pirochoque|b|f|80|100
wicked-torque|Ominochoque|p|f|80|100
noxious-torque|Ponzochoque|h|f|100|100
combat-torque|Pugnachoque|g|f|100|100
magical-torque|Feerichoque|r|f|100|100
blood-moon|Luna Roja|a|e|140|100
matcha-gotcha|Cañón Batidor|e|e|80|90
syrup-bomb|Bomba Caramelo|e|e|60|85|sc=100;s=v-1
ivy-cudgel|Garrote Liana|e|f|100|100
electro-shot|Electrorrayo|d|e|130|100|s=sa+1
tera-starstorm|Teraclúster|a|e|120|100|g=all-opponents
fickle-beam|Láser Veleidoso|o|e|80|100
burning-bulwark|Llama Protectora|b|s|||p=4;g=user
thunderclap|Relámpago Súbito|d|e|70|100|p=1
mighty-cleave|Filo Potente|m|f|95|100
tachyon-cutter|Tajo Taquión|q|e|50
hard-press|Prensa Metálica|q|f||100
dragon-cheer|Bramido Dragón|o|s|||g=all-allies
alluring-voice|Canto Encantador|r|e|80|100
temper-flare|Cólera Ardiente|b|f|75|100
supercell-slam|Plancha Voltaica|d|f|100|95
psychic-noise|Psicorruido|k|e|75|100
upper-hand|Palma Rauda|g|f|65|100|p=3
malignant-chain|Cadena Virulenta|h|e|100|100
nihil-light|Luz Devastadora|o|e|100|100|g=all-opponents`.split('\n')){const p=l.split('|');M.set(p[0],p)}
function api(k){const p=M.get(k);if(!p)return null;const[,n,t,c,w,a,r='']=p,x=Object.fromEntries(r.split(';').filter(Boolean).map(s=>s.split('='))),v=q=>+x[q]||0;
 return{name:k,names:[{language:nm('es'),name:n}],type:nm(T[t.charCodeAt(0)-97]),damage_class:nm(C[c]),power:+w||null,accuracy:+a||null,priority:v('p'),target:nm(x.g||'selected-pokemon'),
  meta:{ailment:nm(x.a||'none'),ailment_chance:v('ac'),flinch_chance:v('f'),drain:v('d'),healing:v('h'),stat_chance:v('sc'),crit_rate:v('cr'),min_hits:v('m1')||null,max_hits:v('m2')||null},
  stat_changes:x.s?x.s.split(',').map(s=>{const[,q,d]=/^([a-z]+)([+-]\d+)$/.exec(s);return{change:+d,stat:nm(S[q])}}):[]}}
return{api,claves:[...M.keys()].sort((a,b)=>M.get(a)[1].localeCompare(M.get(b)[1],'es'))};
})();
