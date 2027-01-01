# Saca de la PokéAPI qué ataque aprende cada Pokémon (1–1.025) y a qué nivel, y deja js/datos/ataques-por-nivel.js.
# Uso: python3 docs/datos/ataques-por-nivel.py [carpeta con las tablas ya descargadas]
#  · De cada Pokémon se usa el juego más moderno que tenga su lista (ORDEN). Las listas modernas van poco a poco: uno o dos ataques flojos al empezar.
#  · Un evolucionado no aprende nada antes que la etapa de la que viene, y también lleva lo que solo aprendía ella (menos los que vienen de un bebé, como Pikachu: valen los suyos).
#  · Los juegos apuntan «al nivel 1» ataques fuertes que en realidad solo se recuperan con el Recordador de Movimientos: aquí esperan a un nivel acorde con su potencia (PISO).
import csv,io,os,sys,urllib.request,collections
AQUI=os.path.dirname(os.path.abspath(__file__)); SAL=os.path.join(AQUI,'..','..','js','datos','ataques-por-nivel.js')
WEB='https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/'
def tabla(f):
    if len(sys.argv)>1: t=open(os.path.join(sys.argv[1],f+'.csv'),encoding='utf-8').read()
    else: t=urllib.request.urlopen(WEB+f+'.csv').read().decode('utf-8')
    return csv.DictReader(io.StringIO(t))
# Escarlata y Púrpura, Espada y Escudo, Diamante Brillante y Perla Reluciente, Ultrasol y Ultraluna… (version_groups.csv)
ORDEN=[25,27,26,20,22,21,23,18,17,16,15,14,11,10,9,8]
MOV={int(m['id']):m['identifier'] for m in tabla('moves')}; POT={}
for m in tabla('moves'): POT[m['identifier']]=int(m['power'] or 0)
ESP={int(s['id']):s for s in tabla('pokemon_species')}
ANTES={p:int(s['evolves_from_species_id'] or 0) for p,s in ESP.items()}
L=collections.defaultdict(lambda:collections.defaultdict(list))
for r in tabla('pokemon_moves'):
    p=int(r['pokemon_id'])
    if p<=1025 and r['pokemon_move_method_id']=='1': L[p][int(r['version_group_id'])].append((int(r['level']),int(r['order'] or 0),MOV[int(r['move_id'])]))
# Desde qué nivel es normal tener un ataque de esa potencia: lo que hacen los propios juegos con los que se aprenden subiendo
PISO=[(60,10),(65,14),(70,18),(75,21),(80,24),(85,26),(90,28),(95,32),(100,35),(110,37),(120,39),(130,41),(140,43),(150,45)]
def piso(k):
    if k in('self-destruct','explosion','misty-explosion'): return 24 if k=='self-destruct' else 36
    return max([n for w,n in PISO if POT[k]>=w],default=1)
HECHA={}
def lista(p):   # [(nivel, clave, recordar)] · nivel 0 = al evolucionar
    if p in HECHA: return HECHA[p]
    pre=ANTES[p]; bebe=pre and ESP[pre]['is_baby']=='1'; base=lista(pre) if pre and not bebe else []; suyos={k:(n,r) for n,k,r in base}
    L0=sorted(L[p][next(v for v in ORDEN if L[p].get(v))]); nv={}; sitio={}
    for i,(n,o,k) in enumerate(L0):
        if k not in nv or nv[k]<=1<n: nv[k]=n   # si sale dos veces, manda la que se aprende subiendo
        sitio.setdefault(k,i)
    evo={k for n,o,k in L0 if n==0}; out=[]
    for k,n in nv.items():
        r=0
        if k in suyos: n=max(n,suyos[k][0]); r=suyos[k][1]
        elif n<=1 and pre:
            if k in evo: n=0
            elif not bebe: n=max(20,piso(k)); r=1
        if not r and 0<n<=12 and POT[k]>=75: n=piso(k)
        out.append((n,sitio[k],k,r))
    for i,(n,k,r) in enumerate(base):
        if k not in nv: out.append((n,i-999,k,r))
    HECHA[p]=[(n,k,r) for n,_,k,r in sorted(out,key=lambda t:(t[0],t[1]))]; return HECHA[p]
filas='\n'.join(f'{p} '+' '.join(f"{'*' if r else ''}{n}{k}" for n,k,r in lista(p)) for p in range(1,1026))
JS=open(os.path.join(AQUI,'ataques-por-nivel.plantilla.js'),encoding='utf-8').read()
open(SAL,'w',encoding='utf-8').write(JS.replace('//FILAS',filas)); print(os.path.getsize(SAL)//1024,'KB',sum(len(lista(p)) for p in range(1,1026)),'ataques')
