// SONIDO DEL JUEGO · 3) de lo que se lee a lo que se oye. Casi todas las animaciones de ataque sueltan su «¡clac!» o su «¡KRAKATUUM!» justo cuando toca:
// aquí cada palabra encuentra su sonido. Un ataque nuevo suena solo con escribir su onomatopeya. El orden importa: gana la primera que encaje.
const ONOMA=[
 [/peligro|gracias|grande|plebeyo|detras de|mirame|me rindo|me lo das|que bien|marchando|qu?e? |dame|perdon/,'habla'],[/tachan|ta-?chan|^chan/,'tachan'],[/splash|splas|plash/,'agua'],[/dong/,'metal'],[/^smuac|^mu+ac?$/,'beso'],[/bra+m$|^r+$/,'rugido'],[/^bang/,'boom'],[/^z+$/,'siseo'],[/^n?i{2,}$|^ni,/,'chirrido'],[/ta-ta/,'clac'],[/^ptu|^hic|^uf$|^puaj/,'pop'],
 [/^(kr|cr|z+r?|bz+|ka|crack)?-?(kraka|zz?ra+m|zap|bzap|kra-?zap|kratum|splazh|krzt|katroom)/,'trueno'],[/krakatum|krakabum|ka-?trom|kraka$|kra-?kom/,'trueno'],
 [/b(a|r)*d?a?bum|(^|-)b(r|o|u)+m|bom$|katum|pumba|cataplo|catapum|ka-?bom|katapum|bam$|blam|dom$|estall|fwom|brum|buro+m|revienta/,'boom'],
 [/^(pum|pam|pom|paf|plom|plum|pim|don|dum|tum|bum-bum|bum|badum|tun|pa-?pam|pam-pam)/,'pum'],[/plaf|plas|zas|chas|pat$|slap|chocala|toma/,'bofeton'],
 [/shing|shin|slash|shlash|zis|ziu|fsh?ing|zip|ras(,|$)|gras$|swish|shuk|tzing/,'corte'],[/criish|crish|crash|crassh|krrsh|crin|kriiz|priizm|prizm|cri?istal/,'cristal'],
 [/n(a|i)+c$|naca|nam|chomp|cronch|croc|naca/,'mordisco'],[/kra+k|cra+c|crrac|crack|krak|crk|krk|estruj|kra-chop/,'crujido'],
 [/clong|clonc|clang|clanc|dong|tong|tonc|bonk|chin|clinc|clin|ting|tin$|cling/,'metal'],[/clac|clic|clan$|tac|toc|tock|poc|chac|tic-|tiquit|pa-?rr?apam|clan/,'clac'],
 [/^tic|^ti$|^bip|^pi…?$|^pi$/,'bip'],[/ding|tilin|plin|ping|tzin|din/,'campana'],[/silb|^pi+$|piii/,'silbato'],
 [/splash|splas|chof|plof|plash|ploc|sploosh|plop|plic|glug/,'agua'],[/blop|blup|blub|glub|glu|gluo|glorp|grl|slurp|sluurp|buar?gh/,'burbuja'],[/pop|puf|chuic/,'pop'],
 [/boing|bloing|twang|hop|yujuu?/,'muelle'],[/bz|zum|zz|zing|vum/,'enjambre'],[/brr|frs/,'hielo'],[/fuo?sh|fosh|fuo|fuas|quema|fuah|fwoosh/,'fuego'],
 [/^piu|piuu|fiu|ziu|tsk/,'laser'],[/gro+ar|ro+ar|gr+|gru+a|gra+|graum|rawr/,'rugido'],[/^a*u+$|^au|a-?lu/,'aullido'],[/^(je|ja|ji|mua)[ ,j]*|muajaja|^jii/,'risa'],
 [/achis/,'estornudo'],[/mua$|smuac|muac|chuic/,'beso'],[/fu+m|fuu|fusss?|flap|flup|fsh|zup|shum|fam|hu+$|ff|fip|fluup/,'viento'],[/s+h+|ss|ps+|tss|fss|pff|fis/,'siseo'],
 [/^r+$|^ronr|rrr|brrum|motor/,'motor'],[/ras|rras|frot/,'raspa'],[/nic|nee-no|skri|iii/,'chirrido'],[/la,? la|♪|♫|olé|abra/,'nota'],
 [/^m+|^o+m|uo+m|^mmm/,'psique'],[/snif|buah|^uu|ay$/,'silbido'],[/^…$|^\?*$/,null]];
const limpiaOno=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g,'').replace(/ñ/g,'n').replace(/\u0303/g,'').replace(/[¡!¿?.…]/g,'').replace(/([a-z])\1{2,}/g,'$1$1').trim();
const memoOno=new Map();
// Qué efecto le toca a un texto: [nombre, tamaño]. null = no suena
function onomatopeya(s,chico){const k=s+(chico?'·':'');if(memoOno.has(k))return memoOno.get(k);const l=limpiaOno(s),m=l.replace(/([a-z])\1/g,'$1');let r;
 for(const[e,n]of ONOMA)if(e.test(l)||e.test(m)){r=n;break}
 const ex=(s.match(/!/g)||[]).length,may=s.length>3&&s===s.toUpperCase()&&/[A-Z]/.test(s),t=Math.min(1,(chico?.12:.32)+(ex>1?.28:0)+(ex>2?.2:0)+(may?.2:0));
 const v=r===null||!l?null:r?[r,t]:/^[+\-−]?\d/.test(l)?null:['habla',t,l];if(memoOno.size>900)memoOno.clear();memoOno.set(k,v);return v}
