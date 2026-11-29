/* École — quelques cours pour la bêta */
const COURSES=[
{id:'poussins',i:'🐥',min:8,
 title:{fr:'Réussir le démarrage des poussins',en:'Raising chicks successfully'},
 intro:{fr:'Les 3 premières semaines décident de la survie de votre lot. La plupart des pertes viennent du froid, de l’humidité et d’une mauvaise hygiène.',en:'The first 3 weeks decide whether your batch survives. Most losses come from cold, damp and poor hygiene.'},
 sec:[
  {h:{fr:'1. Préparer la poussinière',en:'1. Prepare the brooder'},
   p:{fr:'Nettoyez et désinfectez 48 h avant l’arrivée. Mettez une litière sèche (copeaux, balle de riz) de 5 cm. Prévoyez une source de chaleur (lampe, braises protégées) et un rideau contre les courants d’air. Comptez environ 30 poussins par m² la première semaine.',
      en:'Clean and disinfect 48 h before arrival. Add 5 cm of dry litter (wood shavings, rice husks). Provide a heat source (lamp, protected charcoal) and a curtain against draughts. Allow about 30 chicks per m² in week one.'}},
  {h:{fr:'2. La bonne température',en:'2. The right temperature'},
   tbl:{fr:[['Âge','Température'],['Semaine 1','32 – 35 °C'],['Semaine 2','29 – 32 °C'],['Semaine 3','26 – 29 °C'],['Semaine 4+','Température ambiante']],en:[['Age','Temperature'],['Week 1','32 – 35 °C'],['Week 2','29 – 32 °C'],['Week 3','26 – 29 °C'],['Week 4+','Room temperature']]},
   p:{fr:'Observez vos poussins : serrés sous la lampe = ils ont froid ; collés aux parois loin de la lampe = trop chaud ; bien répartis = parfait.',
      en:'Watch your chicks: huddled under the lamp = too cold; pressed against the walls away from it = too hot; spread evenly = perfect.'}},
  {h:{fr:'3. Eau et aliment',en:'3. Water and feed'},
   p:{fr:'À l’arrivée, donnez d’abord de l’eau propre et tiède (avec un peu de sucre ou de vitamines) pendant 1 à 2 h, puis l’aliment de démarrage. L’eau doit être changée chaque jour ; un poussin sans eau quelques heures peut mourir.',
      en:'On arrival, give clean lukewarm water first (with a little sugar or vitamins) for 1–2 h, then starter feed. Change water daily; a chick without water for a few hours can die.'}},
  {h:{fr:'4. Signes d’alerte',en:'4. Warning signs'},
   ul:{fr:['Poussin qui ne mange pas et s’endort : isolez-le','Fientes collées au cloaque : nettoyez à l’eau tiède','Diarrhée blanche ou sanglante : consultez un vétérinaire rapidement','Plusieurs morts en 24 h : nettoyez, vérifiez la chaleur et l’eau'],
       en:['Chick not eating and sleepy: isolate it','Pasty vent: clean with lukewarm water','White or bloody diarrhoea: see a vet quickly','Several deaths in 24 h: clean, check heat and water']}},
  {h:{fr:'5. Vaccins de base',en:'5. Basic vaccines'},
   p:{fr:'Le programme dépend de votre zone : demandez-le à votre vétérinaire. Les plus courants sont la maladie de Newcastle et la maladie de Gumboro dans les premières semaines. Notez chaque vaccin dans « Soins » pour recevoir le rappel.',
      en:'The schedule depends on your area: ask your vet. The most common are Newcastle disease and Gumboro disease in the first weeks. Record every vaccine in "Care" to get a reminder.'}}],
 quiz:[
  {q:{fr:'Quelle température en semaine 1 ?',en:'Temperature in week 1?'},o:{fr:['20 – 22 °C','32 – 35 °C','40 – 42 °C'],en:['20 – 22 °C','32 – 35 °C','40 – 42 °C']},a:1},
  {q:{fr:'Les poussins sont serrés sous la lampe. Que se passe-t-il ?',en:'Chicks huddle under the lamp. What is wrong?'},o:{fr:['Ils ont trop chaud','Ils ont froid','Ils ont faim'],en:['Too hot','Too cold','Hungry']},a:1},
  {q:{fr:'Que donner en premier à l’arrivée ?',en:'What to give first on arrival?'},o:{fr:['De l’eau propre et tiède','Du maïs entier','Rien pendant 24 h'],en:['Clean lukewarm water','Whole maize','Nothing for 24 h']},a:0},
  {q:{fr:'Quand désinfecter la poussinière ?',en:'When should you disinfect the brooder?'},o:{fr:['Le jour même','48 h avant l’arrivée','Jamais'],en:['Same day','48 h before arrival','Never']},a:1},
  {q:{fr:'Que faire d’un poussin qui ne mange pas et s’endort ?',en:'What to do with a chick that won’t eat and is sleepy?'},o:{fr:['Le laisser avec les autres','L’isoler et le surveiller','Augmenter l’aliment'],en:['Leave it with others','Isolate and watch it','Add more feed']},a:1}]},

{id:'pondeuses',i:'🐔',min:10,
 title:{fr:'Élever des poules pondeuses',en:'Keeping laying hens'},
 intro:{fr:'Une bonne pondeuse peut donner près d’un œuf par jour pendant le pic de ponte. Race, alimentation et lumière font la différence.',en:'A good layer can give nearly one egg a day at peak. Breed, feed and light make the difference.'},
 sec:[
  {h:{fr:'1. Choisir la race',en:'1. Choose the breed'},
   tbl:{fr:[['Race','Points forts','Limites'],['Locale','Rustique, peu chère','Pond peu (60–100 œufs/an)'],['Kuroiler','Rustique, bonne ponte, chair','Mange plus que la locale'],['Isa Brown / Lohmann','Très forte ponte (280–300/an)','Exigeante en aliment et soins'],['Sasso','Double usage, robuste','Ponte moyenne']],
       en:[['Breed','Strengths','Limits'],['Local','Hardy, cheap','Few eggs (60–100/yr)'],['Kuroiler','Hardy, good laying, meat','Eats more than local'],['Isa Brown / Lohmann','Very high laying (280–300/yr)','Needs good feed and care'],['Sasso','Dual purpose, robust','Average laying']]}},
  {h:{fr:'2. Le logement',en:'2. Housing'},
   p:{fr:'Comptez 4 à 5 poules par m² au sol, un pondoir pour 4 à 5 poules, des perchoirs et une bonne aération. Le poulailler doit rester sec et protégé des prédateurs.',
      en:'Allow 4–5 hens per m² of floor, one nest box per 4–5 hens, perches and good ventilation. Keep the house dry and safe from predators.'}},
  {h:{fr:'3. L’alimentation',en:'3. Feeding'},
   p:{fr:'Une pondeuse consomme environ 110 à 120 g d’aliment par jour et beaucoup d’eau. L’aliment « ponte » apporte le calcium pour des coquilles solides. Des coquilles d’huîtres broyées peuvent compléter.',
      en:'A layer eats about 110–120 g of feed a day and drinks a lot. Layer feed brings the calcium for strong shells. Crushed oyster shell can be added.'}},
  {h:{fr:'4. Le cycle de ponte',en:'4. The laying cycle'},
   p:{fr:'Les races améliorées commencent à pondre vers 18 à 22 semaines, les races locales plus tard. Le pic arrive quelques semaines après, puis la ponte baisse lentement. Environ 14 à 16 h de lumière par jour favorisent la ponte.',
      en:'Improved breeds start laying around 18–22 weeks, local breeds later. Peak comes a few weeks later, then laying slowly declines. About 14–16 h of light per day supports laying.'}},
  {h:{fr:'5. Calculer la rentabilité',en:'5. Working out profit'},
   p:{fr:'Notez chaque achat (aliment, vaccins, poussins) et chaque vente d’œufs dans l’onglet « Argent ». Le résultat vous montre si l’élevage gagne ou perd de l’argent.',
      en:'Record every purchase (feed, vaccines, chicks) and every egg sale in the "Money" tab. The result shows whether the farm makes or loses money.'}}],
 quiz:[
  {q:{fr:'Combien d’aliment par jour pour une pondeuse ?',en:'Daily feed for a layer?'},o:{fr:['30 g','110 – 120 g','500 g'],en:['30 g','110 – 120 g','500 g']},a:1},
  {q:{fr:'À quel âge une race améliorée commence-t-elle à pondre ?',en:'When do improved breeds start laying?'},o:{fr:['6 semaines','18 – 22 semaines','1 an'],en:['6 weeks','18 – 22 weeks','1 year']},a:1},
  {q:{fr:'Combien de poules par pondoir ?',en:'Hens per nest box?'},o:{fr:['1','4 – 5','20'],en:['1','4 – 5','20']},a:1},
  {q:{fr:'Quel élément de l’aliment ponte rend la coquille solide ?',en:'What in layer feed makes strong shells?'},o:{fr:['Le sucre','Le calcium','Le sel'],en:['Sugar','Calcium','Salt']},a:1},
  {q:{fr:'Quelle race pond le plus ?',en:'Which breed lays the most?'},o:{fr:['Locale','Isa Brown','Pintade'],en:['Local','Isa Brown','Guinea fowl']},a:1}]},

{id:'pigeons',i:'🕊️',min:7,
 title:{fr:'Débuter l’élevage de pigeons',en:'Starting with pigeons'},
 intro:{fr:'Le pigeon vit en couple fidèle. Un couple bien installé peut élever plusieurs paires de pigeonneaux par an.',en:'Pigeons live in faithful pairs. A settled pair can raise several pairs of squabs a year.'},
 sec:[
  {h:{fr:'1. Le couple',en:'1. The pair'},
   p:{fr:'Achetez des couples déjà formés. Un couple reste généralement uni toute sa vie. Notez le mâle et la femelle séparément dans « Animaux » pour suivre chacun.',
      en:'Buy pairs that are already formed. A pair usually stays together for life. Record the male and female separately in "Animals" to follow each one.'}},
  {h:{fr:'2. Le pigeonnier',en:'2. The loft'},
   p:{fr:'Une case par couple avec un nid (bac + paille), un perchoir, de l’ombre et une bonne aération. Nettoyez régulièrement les fientes.',
      en:'One compartment per pair with a nest (tray + straw), a perch, shade and good airflow. Clean droppings regularly.'}},
  {h:{fr:'3. Ponte et couvaison',en:'3. Laying and incubation'},
   p:{fr:'La femelle pond en général 2 œufs, à environ 2 jours d’intervalle. Le mâle et la femelle couvent à tour de rôle pendant 17 à 18 jours. Si un œuf n’est pas couvé, retirez-le pour relancer un cycle.',
      en:'The hen usually lays 2 eggs about 2 days apart. Both parents take turns incubating for 17–18 days. If an egg is abandoned, remove it to restart a cycle.'}},
  {h:{fr:'4. Le lait de jabot',en:'4. Crop milk'},
   p:{fr:'Les deux parents nourrissent les petits avec le « lait de jabot ». Pendant cette période, donnez-leur un mélange de graines riche, de l’eau propre et des minéraux (grit).',
      en:'Both parents feed the young with "crop milk". During this time give them a rich seed mix, clean water and minerals (grit).'}},
  {h:{fr:'5. Santé',en:'5. Health'},
   ul:{fr:['Eau vitaminée le matin, eau fraîche le soir','Surveillez un pigeon qui ne mange plus : isolez-le','Demandez à votre vétérinaire le vaccin contre la paramyxovirose'],
       en:['Vitamin water in the morning, fresh water in the evening','Watch a pigeon that stops eating: isolate it','Ask your vet about the paramyxovirus vaccine']}}],
 quiz:[
  {q:{fr:'Combien d’œufs pond généralement une pigeonne ?',en:'How many eggs does a pigeon usually lay?'},o:{fr:['1','2','6'],en:['1','2','6']},a:1},
  {q:{fr:'Durée de couvaison des œufs de pigeon ?',en:'Pigeon incubation time?'},o:{fr:['17 – 18 jours','21 jours','28 jours'],en:['17 – 18 days','21 days','28 days']},a:0},
  {q:{fr:'Qui couve les œufs ?',en:'Who incubates the eggs?'},o:{fr:['La femelle seule','Le mâle et la femelle','Personne'],en:['Hen only','Both parents','Nobody']},a:1},
  {q:{fr:'Avec quoi les parents nourrissent-ils les petits ?',en:'What do parents feed squabs?'},o:{fr:['Du lait de jabot','Du lait de vache','Des insectes uniquement'],en:['Crop milk','Cow milk','Insects only']},a:0},
  {q:{fr:'Un œuf n’est pas couvé. Que faire ?',en:'An egg is abandoned. What to do?'},o:{fr:['Le laisser','Le retirer pour relancer un cycle','Le casser dans le nid'],en:['Leave it','Remove it to restart a cycle','Break it in the nest']},a:1}]}];

let qState={};
function rSchool(){
  if(courseOpen)return rCourse(COURSES.find(c=>c.id==courseOpen));
  app.innerHTML=`<div class="card" style="background:linear-gradient(135deg,var(--navy),#1A5C9C);color:#fff;border:0"><div style="font-size:34px">🎓</div><b style="font-size:18px">${S.lang=='fr'?'École de l’éleveur':'Farmer school'}</b><div style="opacity:.85;font-size:13px">${t('courses')} : ${COURSES.length}</div></div>`
  +COURSES.map(c=>{const sc=S.quiz[c.id];return `<div class="card course" onclick="courseOpen='${c.id}';qState={};render()"><div class="row" style="padding:0;border:0"><div class="ic" style="width:54px;height:54px;font-size:30px">${c.i}</div><div class="f1"><b>${c.title[S.lang]}</b><div class="mut">⏱ ${c.min} ${t('min')} · ${c.sec.length} ${S.lang=='fr'?'parties':'parts'} · ${t('quiz')} 5 Q${sc!=null?` · ⭐ ${sc}/5`:''}</div></div><span class="mut">›</span></div></div>`}).join('')
  +`<p class="mut" style="text-align:center">${t('moreSoon')}</p>`;
}
function rCourse(c){const L=S.lang;
  let h=`<button class="btn sm sec" onclick="courseOpen=null;render()">${t('back')}</button><div class="card reader" style="margin-top:10px"><div style="font-size:44px">${c.i}</div><h1>${c.title[L]}</h1><p><i>${c.intro[L]}</i></p>`;
  c.sec.forEach(s=>{h+=`<h4>${s.h[L]}</h4>`;if(s.tbl){const r=s.tbl[L];h+=`<table class="tbl"><tr>${r[0].map(x=>`<th>${x}</th>`).join('')}</tr>${r.slice(1).map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`}if(s.p)h+=`<p>${s.p[L]}</p>`;if(s.ul)h+=`<ul>${s.ul[L].map(x=>`<li>${x}</li>`).join('')}</ul>`});
  h+=`</div><div class="card"><h3>📝 ${t('quiz')}</h3>`;
  c.quiz.forEach((q,i)=>{const ans=qState[i];h+=`<div class="q"><b>${i+1}. ${q.q[L]}</b>${q.o[L].map((o,j)=>`<button class="${ans==null?'':j==q.a?'g':j==ans?'x':''}" ${ans!=null?'disabled':''} onclick="answer('${c.id}',${i},${j})">${o}</button>`).join('')}</div>`});
  const done=Object.keys(qState).length==c.quiz.length;
  if(done){const sc=c.quiz.filter((q,i)=>qState[i]==q.a).length;h+=`<div style="text-align:center;font-size:20px;margin:10px 0">⭐ ${t('score')} : <b>${sc}/5</b></div><button class="btn w sec" onclick="qState={};render()">${t('retry')}</button>`}
  app.innerHTML=h+'</div>';
}
function answer(cid,i,j){const y=window.scrollY;qState[i]=j;const c=COURSES.find(x=>x.id==cid);if(Object.keys(qState).length==c.quiz.length){S.quiz[cid]=c.quiz.filter((q,k)=>qState[k]==q.a).length;save()}
  rCourse(c);window.scrollTo(0,y)}
