/* ========== Mon Élevage — Aide « ? » + tutoriels animés (motion design) ========== */
(function(){
const X=()=>window.__H||{};const T=s=>X().T?X().T(s):String(s).split('|')[0];const toast=m=>X().toast&&X().toast(m);
const H={
/* ---- PAGES ---- */
acc:{t:'Accueil|Home',d:'Le tableau de bord de ta ferme : effectifs, alertes et tâches du jour, en un coup d\'œil.|Your farm dashboard: headcounts, alerts and today\'s tasks at a glance.',
 s:['Les chiffres en haut montrent tes animaux vivants et tes pertes.|Top figures show living animals and losses.','Les alertes (vaccin, stock, comptage) se touchent pour agir tout de suite.|Tap an alert (vaccine, stock, count) to act right away.','Les tâches se cochent toutes seules quand tu notes l\'action ailleurs.|Tasks tick themselves when you log the action anywhere.','Le gros bouton + ajoute n\'importe quoi : animal, soin, dépense…|The big + button adds anything: animal, care, expense…'],
 m:[['count','Tes effectifs en direct|Live headcounts'],['check','Une action notée coche la tâche|A logged action ticks the task'],['plus','Le + pour tout ajouter|The + to add everything']]},
ani:{t:'Animaux|Animals',d:'Toutes tes bêtes, rangées par espèce et par lieu (cage, poussinière, couveuse).|All your animals, sorted by species and place (cage, brooder, incubator).',
 s:['Choisis un onglet : Volailles, Pigeons, Autres, Lieux, Couveuse.|Pick a tab: Poultry, Pigeons, Others, Places, Incubator.','Touche un animal pour ouvrir sa fiche et la modifier (nom, sexe, couleur, poids, photo).|Tap an animal to open and edit its card (name, sex, colour, weight, photo).','Son image évolue toute seule avec son âge.|Its picture evolves with its age.'],
 m:[['tap','Touche un animal → sa fiche|Tap an animal → its card',{b:'🐔'}],['grow','L\'image suit l\'âge|The picture follows the age'],['move','Déplace un lot d\'une cage à l\'autre|Move a batch between cages']]},
'ani:vol':{t:'Volailles|Poultry',d:'Tes lots de poussins, poulets, pintades, canards…|Your batches of chicks, chickens, guinea fowl, ducks…',
 s:['Chaque lot affiche son effectif, son âge et son lieu.|Each batch shows headcount, age and place.','Note un comptage ou une perte : l\'effectif se met à jour.|Log a count or a loss: the headcount updates.','Un animal noté mort est retiré automatiquement de sa cage.|An animal logged dead is removed from its cage automatically.'],
 m:[['count','Comptage → effectif à jour|Count → updated headcount'],['grow','Poussin → poulette → poule|Chick → pullet → hen']]},
'ani:pig':{t:'Pigeons|Pigeons',d:'Tes couples (Mondain, King…), leurs nids, œufs et pigeonneaux.|Your pairs (Mondain, King…), nests, eggs and squabs.',
 s:['Chaque couple a un mâle et une femelle, chacun avec sa propre fiche et son nom.|Each pair has a male and a female, each with its own card and name.','« Événement du nid » note une ponte, un œuf cassé ou une éclosion.|“Nest event” logs a laying, a broken egg or a hatch.','Tu peux renommer la cage (ex. « Cage des King »).|You can rename the cage (e.g. “King cage”).'],
 m:[['egg','Ponte → couvaison → éclosion (≈18 j)|Laying → brooding → hatch (≈18 d)',{n:18}],['tap','Touche le couple → fiches mâle / femelle|Tap the pair → male / female cards',{b:'🕊️'}]]},
'ani:oth':{t:'Autres animaux|Other animals',d:'Chiens, singe, chèvres, moutons, lapins… tout ce qui n\'est pas volaille ni pigeon.|Dogs, monkey, goats, sheep, rabbits… everything that isn\'t poultry or pigeons.',
 s:['Ajoute un animal avec le + puis « Nouvel animal ».|Add one with + then “New animal”.','Sa fiche garde race, âge, sexe, poids, photo et notes.|Its card keeps breed, age, sex, weight, photo and notes.'],
 m:[['grow','Chiot → chien|Puppy → dog',{im:['a_chiot','a_chien','a_chien']}]]},
'ani:ins':{t:'Lieux|Places',d:'Tes installations : cages, poussinières, couveuses, enclos.|Your facilities: cages, brooders, incubators, pens.',
 s:['Touche un lieu pour voir qui est dedans.|Tap a place to see who is inside.','Renomme-le ou déplace ses occupants vers un autre lieu.|Rename it or move its occupants elsewhere.'],
 m:[['move','Déplacer des occupants|Move occupants']]},
'ani:inc':{t:'Couveuse|Incubator',d:'Le suivi de chaque couvée, dans un bloc séparé : jour, mirage, éclosion prévue.|Tracking of each clutch in its own block: day, candling, expected hatch.',
 s:['Mets des œufs avec « Mettre en couveuse » (espèce, nombre, jours déjà couvés).|Set eggs with “Set eggs” (species, number, days already brooded).','La barre avance chaque jour ; un mirage est conseillé vers J7 et J14.|The bar moves daily; candle around D7 and D14.','Note l\'éclosion : les petits deviennent un nouveau lot.|Log the hatch: the young become a new batch.'],
 m:[['egg','Poule 21 j · Canard 28 j|Hen 21 d · Duck 28 d',{n:28}],['mirage','Le mirage : on voit l\'embryon|Candling shows the embryo'],['check','Mirage noté → tâche cochée|Candling logged → task ticked']]},
vet:{t:'Vétérinaire|Vet',d:'Ton assistant santé : symptômes, maladies, traitements et calendrier de vaccins.|Your health assistant: symptoms, diseases, treatments and vaccine schedule.',
 s:['Choisis l\'animal puis les signes observés.|Pick the animal then the signs you see.','L\'appli propose les causes probables et quoi faire.|The app suggests likely causes and what to do.','En cas de doute grave, appelle un vrai vétérinaire.|If seriously in doubt, call a real vet.'],
 m:[['tap','Choisis les symptômes|Pick the symptoms',{b:'🩺'}],['vac','Calendrier vaccinal|Vaccine schedule']]},
eco:{t:'École du Véto|Vet School',d:'Des formations complètes par espèce : cours illustrés, races, production et quiz.|Full courses per species: illustrated lessons, breeds, production and quizzes.',
 s:['Choisis un module (poulet, pigeon, chèvre…).|Pick a module (chicken, pigeon, goat…).','Avance chapitre par chapitre, puis passe le questionnaire.|Go chapter by chapter, then take the quiz.','Ta progression est gardée.|Your progress is saved.'],
 m:[['book','Chapitre après chapitre|Chapter by chapter'],['check','Quiz réussi → module validé|Quiz passed → module done']]},
fin:{t:'Finances|Finances',d:'Dépenses, ventes, stock et résultat : pour savoir si ton élevage est rentable.|Expenses, sales, stock and result: to know if your farm pays.',
 s:['Résultat = ventes – dépenses.|Result = sales – expenses.','Chaque dépense se range par élevage (poussins, pigeons…).|Each expense is filed by activity (chicks, pigeons…).','Le stock baisse quand tu notes l\'aliment donné.|Stock drops when you log feed given.'],
 m:[['chart','Ventes vs dépenses|Sales vs expenses'],['count','Résultat en FCFA|Result in FCFA']]},
'fin:res':{t:'Résultat|Result',d:'Le bilan de rentabilité de ta ferme et de chaque élevage.|The profitability of your farm and of each activity.',s:['Vert = tu gagnes, rouge = tu perds pour l\'instant.|Green = profit, red = loss so far.','Le coût par animal vivant t\'aide à fixer ton prix de vente.|Cost per living animal helps set your selling price.'],m:[['chart','Ventes vs dépenses|Sales vs expenses']]},
'fin:dep':{t:'Dépenses|Expenses',d:'La liste de tout ce que tu as payé.|Everything you have paid for.',s:['Ajoute une dépense avec le + .|Add an expense with +.','Touche une ligne pour la corriger.|Tap a line to fix it.'],m:[['tap','+ → Dépense|+ → Expense',{b:'💰'}]]},
'fin:ven':{t:'Ventes|Sales',d:'Tes ventes d\'animaux, d\'œufs ou de produits.|Your sales of animals, eggs or products.',s:['Une vente d\'animaux retire les bêtes de l\'effectif.|Selling animals removes them from the headcount.'],m:[['chart','Les ventes font monter le résultat|Sales raise the result']]},
'fin:sto':{t:'Stock|Stock',d:'Aliments, vitamines, médicaments en réserve.|Feed, vitamins and medicine in store.',s:['Ajoute un achat au stock.|Add a purchase to stock.','« Aliment donné » le fait baisser ; une alerte prévient quand il est bas.|“Feed given” lowers it; an alert warns when it\'s low.'],m:[['stock','Le stock baisse chaque jour|Stock drops daily']]},
'fin:jou':{t:'Journal|Journal',d:'Ton carnet du jour : observations, météo, remarques.|Your daily notebook: observations, weather, remarks.',s:['Écris librement ce que tu as vu ou fait.|Write freely what you saw or did.'],m:[['tap','Note du jour|Daily note',{b:'📝'}]]},
sta:{t:'Statistiques|Statistics',d:'Les courbes de ton élevage : effectifs, mortalité, pontes, poids.|Your farm curves: headcounts, mortality, laying, weight.',s:['Compare les lots entre eux.|Compare batches.','Une mortalité qui monte = vérifier santé et hygiène.|Rising mortality = check health and hygiene.'],m:[['chart','Évolution dans le temps|Trend over time']]},
his:{t:'Historique|History',d:'Tout ce qui a été noté, jour par jour. Rien ne se perd.|Everything logged, day by day. Nothing gets lost.',s:['Touche une ligne pour voir le détail.|Tap a line to see details.','Tu peux annuler la dernière action si tu t\'es trompé.|You can undo the last action if you made a mistake.'],m:[['list','Jour par jour|Day by day']]},
/* ---- FORMULAIRES (+) ---- */
'a:poussins':{t:'Ajouter des poussins|Add chicks',d:'Crée un nouveau lot.|Creates a new batch.',s:['Indique race, nombre, âge à l\'arrivée et prix.|Enter breed, number, age on arrival and price.','Choisis le lieu (poussinière…).|Pick the place (brooder…).','Le prix va tout seul dans les dépenses.|The price goes to expenses automatically.'],m:[['count','Nouveau lot créé|New batch created']]},
'a:animal':{t:'Nouvel animal|New animal',d:'Pour un animal seul (chien, singe, chèvre…).|For a single animal (dog, monkey, goat…).',s:['Donne-lui un nom distinct de sa race.|Give it a name separate from its breed.','Ajoute une photo si tu veux.|Add a photo if you like.'],m:[['grow','Son image suivra son âge|Its picture will follow its age',{im:['a_chiot','a_chien','a_chien']}]]},
'a:ins':{t:'Nouvelle installation|New facility',d:'Une cage, une poussinière, un enclos…|A cage, a brooder, a pen…',s:['Donne-lui un nom clair (ex. « Cage des King »).|Give it a clear name (e.g. “King cage”).'],m:[['move','Ensuite, on y range des animaux|Then put animals in it']]},
'a:couveuse':{t:'Nouvelle couveuse|New incubator',d:'Ajoute une couveuse et sa capacité.|Add an incubator and its capacity.',s:['Après, utilise « Mettre des œufs ».|Then use “Set eggs”.'],m:[['egg','Capacité et couvées|Capacity and clutches',{n:21}]]},
'a:incub':{t:'Mettre en couveuse|Set eggs',d:'Démarre une couvée.|Starts a clutch.',s:['Choisis l\'espèce : la durée se règle seule (poule 21 j, canard 28 j, pintade 27 j, caille 17 j).|Pick the species: duration sets itself (hen 21 d, duck 28 d, guinea 27 d, quail 17 d).','Si les œufs ont déjà été couvés, indique combien de jours.|If eggs were already brooded, say how many days.'],m:[['egg','Le compte à rebours démarre|Countdown starts',{n:28}]]},
'a:mirage':{t:'Mirage|Candling',d:'Vérifier à la lampe si les œufs sont fécondés.|Check with a light whether eggs are fertile.',s:['Dans le noir, éclaire l\'œuf par-dessous.|In the dark, light the egg from below.','Veines rouges = vivant ; œuf clair = non fécondé (à retirer).|Red veins = alive; clear egg = infertile (remove).','Le nombre d\'œufs restant se met à jour.|Remaining egg count updates.'],m:[['mirage','Veines = embryon vivant|Veins = live embryo'],['check','Tâche « mirage » cochée|“Candling” task ticked']]},
'a:eclo':{t:'Éclosion|Hatch',d:'Note combien d\'œufs ont éclos.|Log how many eggs hatched.',s:['Les petits deviennent automatiquement un nouveau lot.|The young automatically become a new batch.'],m:[['egg','Éclosion !|Hatch!',{n:21,h:1}]]},
'a:count':{t:'Comptage|Count',d:'Recompte tes poussins pour garder un effectif juste.|Recount to keep an accurate headcount.',s:['Entre le nombre vu ; l\'écart devient une perte.|Enter the number seen; the gap becomes a loss.'],m:[['count','Effectif corrigé|Headcount fixed']]},
'a:loss':{t:'Perte|Loss',d:'Note un animal mort et la cause supposée.|Log a dead animal and the likely cause.',s:['Il est retiré de sa cage automatiquement.|It is removed from its cage automatically.','Plusieurs pertes ? Va voir le Vétérinaire.|Several losses? Check the Vet tab.'],m:[['count','Effectif mis à jour|Headcount updated']]},
'a:deces':{t:'Décès|Death',d:'Pour un animal seul.|For a single animal.',s:['Sa fiche passe en « décédé » et il quitte sa cage.|Its card becomes “deceased” and it leaves its cage.'],m:[['move','Retiré de la cage|Removed from cage']]},
'a:deplacer':{t:'Déplacer|Move',d:'Change des animaux ou des œufs de lieu.|Move animals or eggs to another place.',s:['Choisis « de » puis « vers ».|Pick “from” then “to”.','Tu peux déplacer tout le lot ou seulement une partie.|Move the whole batch or just part of it.'],m:[['move','De la poussinière à la cage|From brooder to cage']]},
'a:soin':{t:'Soin|Care',d:'Vaccin, vitamine, déparasitage, traitement.|Vaccine, vitamin, deworming, treatment.',s:['Choisis la cible (lot, couple, animal) et le produit.|Pick the target (batch, pair, animal) and product.','Un vaccin du calendrier est coché tout seul.|A scheduled vaccine ticks itself.','Le prix va dans les dépenses.|The price goes to expenses.'],m:[['vac','Vaccin noté → calendrier à jour|Vaccine logged → schedule updated'],['check','Tâche cochée|Task ticked']]},
'a:repas':{t:'Aliment donné|Feed given',d:'Ce que tu as donné à manger aujourd\'hui.|What you fed today.',s:['La quantité sort de ton stock.|The quantity comes out of your stock.'],m:[['stock','Le stock baisse|Stock drops']]},
'a:stock':{t:'Ajouter au stock|Add to stock',d:'Un achat d\'aliment, de vitamine ou de médicament.|A purchase of feed, vitamin or medicine.',s:['Il compte aussi comme dépense.|It also counts as an expense.'],m:[['stock','Le stock remonte|Stock goes up',{up:1}]]},
'a:dep':{t:'Dépense|Expense',d:'Tout ce que tu paies pour la ferme.|Anything you pay for the farm.',s:['Choisis l\'élevage concerné pour un bilan précis.|Pick the activity for an accurate result.'],m:[['chart','Elle entre dans le résultat|It enters the result']]},
'a:vente':{t:'Vente|Sale',d:'Ce que tu as vendu.|What you sold.',s:['Les animaux vendus sortent de l\'effectif.|Sold animals leave the headcount.'],m:[['chart','Le résultat monte|Result goes up']]},
'a:ponte':{t:'Événement du nid|Nest event',d:'Ponte, œuf cassé, couvaison, éclosion chez les pigeons.|Laying, broken egg, brooding, hatch for pigeons.',s:['Un pigeon pond en général 2 œufs, à 2 jours d\'écart.|A pigeon usually lays 2 eggs, 2 days apart.','Éclosion vers 17–18 jours.|Hatch around day 17–18.'],m:[['egg','Couvaison ≈ 18 jours|Brooding ≈ 18 days',{n:18}]]},
'a:pesee':{t:'Pesée|Weighing',d:'Suivre la croissance.|Track growth.',s:['Pèse toujours à la même heure, avant le repas.|Always weigh at the same time, before feeding.'],m:[['chart','Courbe de poids|Weight curve']]},
'a:note':{t:'Journal du jour|Daily log',d:'Tes observations libres.|Your free notes.',s:['Elles apparaissent dans l\'Historique.|They appear in History.'],m:[['list','Rangé par jour|Filed by day']]},
'a:couple':{t:'Couple de pigeons|Pigeon pair',d:'Ajoute un couple : mâle + femelle, chacun avec son nom.|Add a pair: male + female, each with a name.',s:['Choisis la race et la cage.|Pick breed and cage.'],m:[['tap','Mâle ♂ + Femelle ♀|Male ♂ + Female ♀',{b:'🕊️'}]]},
'a:partner':{t:'Nouveau partenaire|New partner',d:'Remplace un mâle ou une femelle dans un couple.|Replace a male or female in a pair.',s:[],m:[]},
'a:pigeonneaux':{t:'Pigeonneaux|Squabs',d:'Les petits nés d\'un couple.|Young born to a pair.',s:['Ils ont chacun leur fiche ; leurs parents sont liés.|Each has a card; parents are linked.'],m:[['grow','Pigeonneau → pigeon|Squab → pigeon',{im:['a_nid','a_mondain','a_king']}]]},
'a:sortie':{t:'Sortie|Removal',d:'Animal donné, rendu ou échangé (sans vente).|Animal given away, returned or swapped (no sale).',s:['Il quitte l\'effectif sans compter comme perte.|It leaves the headcount without counting as a loss.'],m:[['move','Sorti de la ferme|Out of the farm']]},
'a:ferme':{t:'Ma ferme|My farm',d:'Nom et réglages de ta ferme.|Your farm\'s name and settings.',s:[],m:[]},
'a:vente2':{}
};
const T2=s=>T(s);
const css=`
#hq{position:fixed;right:14px;bottom:calc(86px + env(safe-area-inset-bottom));z-index:34;width:44px;height:44px;border-radius:50%;border:0;background:var(--or);color:#fff;font:800 21px var(--disp,Inter),sans-serif;box-shadow:0 6px 18px rgba(242,134,46,.45);display:flex;align-items:center;justify-content:center;cursor:pointer}
#hq.pulse{animation:hqP 1.6s ease-in-out 3}
@keyframes hqP{0%,100%{box-shadow:0 0 0 0 rgba(242,134,46,.6)}50%{box-shadow:0 0 0 14px rgba(242,134,46,0)}}
.hq-in{margin-left:auto;width:30px;height:30px;flex:none;border-radius:50%;border:1.5px solid var(--or);background:transparent;color:var(--or);font:800 15px Inter,sans-serif;display:flex;align-items:center;justify-content:center;cursor:pointer}
#hov{position:fixed;inset:0;z-index:60;background:rgba(10,20,14,.55);display:none;align-items:flex-end;justify-content:center}
#hov.on{display:flex;animation:hF .2s}
@keyframes hF{from{opacity:0}}
#hbx{background:var(--card);color:var(--ink);width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:24px 24px 0 0;padding:16px 18px calc(18px + env(safe-area-inset-bottom));animation:hU .28s cubic-bezier(.2,.9,.3,1.2)}
@keyframes hU{from{transform:translateY(40px);opacity:0}}
#hbx h3{margin:4px 0 6px;font:800 19px var(--disp,Inter);color:var(--hd);display:flex;align-items:center;gap:8px}
#hbx h3 i{font-style:normal;width:30px;height:30px;border-radius:50%;background:var(--or);color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px}
#hbx .hd{color:var(--mut);font-size:14px;line-height:1.45;margin:0 0 12px}
#hbx ol{margin:12px 0 4px;padding:0;list-style:none;counter-reset:h}
#hbx li{counter-increment:h;display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--line);font-size:14px;line-height:1.4}
#hbx li:before{content:counter(h);flex:none;width:24px;height:24px;border-radius:50%;background:var(--tint);color:var(--hd);font:800 12px Inter;display:flex;align-items:center;justify-content:center}
.hrow{display:flex;gap:8px;margin-top:14px}.hrow button{flex:1;border:0;border-radius:14px;padding:12px;font:700 14px Inter,sans-serif;cursor:pointer}
.hb1{background:var(--navy);color:#fff}.hb2{background:var(--tint);color:var(--hd)}
/* lecteur motion design */
.mo{position:relative;height:190px;border-radius:20px;overflow:hidden;background:linear-gradient(160deg,#E6F3FA 0%,#CFE8F7 55%,#FFFFFF 100%);border:1px solid var(--line)}
[data-theme="dark"] .mo{background:linear-gradient(160deg,#16324A 0%,#1B2E3C 60%,#1E271B 100%)}
.mo .sc{position:absolute;inset:0;opacity:0;transition:opacity .45s;display:flex;align-items:center;justify-content:center}
.mo .sc.on{opacity:1}
.mo .cap{position:absolute;left:10px;right:10px;bottom:10px;text-align:center;font:800 13.5px Inter,sans-serif;color:#0E3550;background:rgba(255,255,255,.88);border-radius:12px;padding:7px 10px;transform:translateY(30px);opacity:0;transition:.5s .25s}
[data-theme="dark"] .mo .cap{background:rgba(0,0,0,.45);color:#fff}
.mo .sc.on .cap{transform:none;opacity:1}
.mo .dots{position:absolute;top:10px;left:0;right:0;display:flex;justify-content:center;gap:5px;z-index:3}
.mo .dots b{width:22px;height:4px;border-radius:3px;background:rgba(14,53,80,.18);overflow:hidden}
.mo .dots b i{display:block;height:100%;width:0;background:var(--or)}
.mo .dots b.on i{animation:mBar var(--d,3.4s) linear forwards}.mo .dots b.done i{width:100%}
@keyframes mBar{to{width:100%}}
.mo .ph{width:104px;height:140px;border-radius:18px;background:#fff;border:3px solid #0E3550;position:relative;margin-top:-22px;box-shadow:0 10px 24px rgba(14,53,80,.18)}
.mo .ph .bt{position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px;border-radius:16px;background:#E6F3FA;display:flex;align-items:center;justify-content:center;font-size:26px}
.mo .on .ph .bt{animation:mPress 3.4s infinite}
@keyframes mPress{0%,40%{transform:scale(1)}48%{transform:scale(.86)}58%,100%{transform:scale(1)}}
.mo .fg{position:absolute;width:34px;height:34px;font-size:30px;left:58%;top:62%;filter:drop-shadow(0 3px 3px rgba(0,0,0,.25))}
.mo .on .fg{animation:mFg 3.4s infinite}
@keyframes mFg{0%{transform:translate(60px,60px);opacity:0}25%{opacity:1}40%{transform:translate(0,0)}48%{transform:translate(-3px,-3px) scale(.9)}60%{transform:translate(0,0)}100%{transform:translate(60px,60px);opacity:0}}
.mo .rp{position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px;border-radius:50%;border:3px solid var(--or);opacity:0}
.mo .on .rp{animation:mRp 3.4s infinite}
@keyframes mRp{0%,46%{transform:scale(.4);opacity:0}50%{opacity:1}75%,100%{transform:scale(2.2);opacity:0}}
.mo .pl{width:58px;height:58px;border-radius:50%;background:var(--or);color:#fff;font:800 34px Inter;display:flex;align-items:center;justify-content:center;margin-top:60px;box-shadow:0 8px 20px rgba(242,134,46,.5)}
.mo .on .pl{animation:mPress 3.4s infinite}
.mo .fan{position:absolute;top:30px;left:50%;width:0;height:0}
.mo .fan span{position:absolute;width:42px;height:42px;margin:-21px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 4px 12px rgba(0,0,0,.12);opacity:0;top:70px}
.mo .on .fan span{animation:mFan 3.4s infinite}
@keyframes mFan{0%,45%{transform:translate(0,0) scale(.3);opacity:0}60%,90%{transform:translate(var(--x),var(--y)) scale(1);opacity:1}100%{opacity:0}}
.mo .box2{display:flex;gap:70px;margin-top:-20px}
.mo .bx{width:84px;height:74px;border-radius:14px;border:3px dashed #3C7FB0;background:rgba(255,255,255,.7);display:flex;align-items:flex-end;justify-content:center;padding-bottom:4px;font:700 10.5px Inter;color:#0E3550}
.mo .it{position:absolute;font-size:30px;left:calc(50% - 92px);top:44px}
.mo .on .it{animation:mMv 3.4s infinite}
@keyframes mMv{0%,15%{transform:translate(0,0)}35%{transform:translate(78px,-30px)}60%,100%{transform:translate(154px,0)}}
.mo .gr{position:relative;width:130px;height:110px;margin-top:-30px}
.mo .gr img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0}
.mo .on .gr img:nth-child(1){animation:mG1 3.6s infinite}.mo .on .gr img:nth-child(2){animation:mG2 3.6s infinite}.mo .on .gr img:nth-child(3){animation:mG3 3.6s infinite}
@keyframes mG1{0%,28%{opacity:1;transform:scale(.7)}36%,100%{opacity:0}}
@keyframes mG2{0%,30%{opacity:0;transform:scale(.8)}38%,62%{opacity:1;transform:scale(.9)}70%,100%{opacity:0}}
@keyframes mG3{0%,64%{opacity:0}72%,100%{opacity:1;transform:scale(1)}}
.mo .ab{position:absolute;bottom:52px;left:20%;right:20%;height:6px;border-radius:4px;background:rgba(14,53,80,.15)}
.mo .ab i{display:block;height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#9FD08A,#F2862E)}
.mo .on .ab i{animation:mBar 3.6s infinite linear}
.mo .egg{width:62px;height:80px;border-radius:50% 50% 48% 48%/60% 60% 40% 40%;background:radial-gradient(circle at 35% 30%,#fff,#F3E3C8 70%,#E0C9A0);margin-top:-40px;position:relative;box-shadow:0 8px 16px rgba(0,0,0,.15)}
.mo .on .egg{animation:mEg 3.6s infinite}
@keyframes mEg{0%,60%{transform:rotate(0)}64%{transform:rotate(-8deg)}68%{transform:rotate(8deg)}72%{transform:rotate(-6deg)}76%,100%{transform:rotate(0)}}
.mo .dn{position:absolute;top:28px;right:16px;background:#0E3550;color:#fff;font:800 14px Inter;border-radius:10px;padding:4px 9px}
.mo .hc{position:absolute;font-size:34px;opacity:0;margin-top:-40px}
.mo .on .hc{animation:mHc 3.6s infinite}
@keyframes mHc{0%,78%{opacity:0;transform:scale(.3)}88%,100%{opacity:1;transform:scale(1)}}
.mo .mir{width:150px;height:130px;border-radius:16px;background:#0B1320;display:flex;align-items:center;justify-content:center;margin-top:-30px;position:relative;overflow:hidden}
.mo .mir .egg{margin:0;background:radial-gradient(circle at 50% 60%,#FFB85C,#F2862E 60%,#8A3A10);box-shadow:0 0 0 rgba(255,184,92,0)}
.mo .on .mir .egg{animation:mGlow 3.4s infinite}
@keyframes mGlow{0%,20%{filter:brightness(.25)}40%,100%{filter:brightness(1);box-shadow:0 0 34px rgba(255,184,92,.8)}}
.mo .mir svg{position:absolute;width:62px;height:80px;opacity:0}
.mo .on .mir svg{animation:mVe 3.4s infinite}
@keyframes mVe{0%,40%{opacity:0}60%,100%{opacity:1}}
.mo .tk{background:#fff;border-radius:14px;padding:10px 12px;width:200px;margin-top:-30px;box-shadow:0 8px 20px rgba(0,0,0,.12)}
.mo .tk div{display:flex;align-items:center;gap:8px;font:700 12.5px Inter;color:#0E3550;padding:5px 0}
.mo .tk s{width:18px;height:18px;border-radius:6px;border:2px solid #9AB;display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;text-decoration:none}
.mo .on .tk div:first-child s{animation:mTk 3.4s infinite}
.mo .on .tk div:first-child span{animation:mTs 3.4s infinite}
@keyframes mTk{0%,45%{background:transparent;border-color:#9AB}55%,100%{background:#5DAA62;border-color:#5DAA62}}
@keyframes mTs{0%,50%{opacity:1}60%,100%{opacity:.5;text-decoration:line-through}}
.mo .nb{font:900 54px var(--disp,Inter);color:#0E3550;margin-top:-30px}
[data-theme="dark"] .mo .nb{color:#fff}
.mo .bars{display:flex;align-items:flex-end;gap:12px;height:100px;margin-top:-30px}
.mo .bars i{width:26px;border-radius:7px 7px 3px 3px;height:0}
.mo .on .bars i{animation:mBr 3.4s infinite}
@keyframes mBr{0%{height:0}35%,100%{height:var(--h)}}
.mo .vc{display:flex;gap:8px;margin-top:-30px}
.mo .vc span{width:48px;height:60px;border-radius:10px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 11px Inter;color:#0E3550;box-shadow:0 4px 10px rgba(0,0,0,.1)}
.mo .vc span b{font-size:18px}
.mo .on .vc span{animation:mVc 3.4s infinite;animation-delay:var(--dl)}
@keyframes mVc{0%,20%{transform:translateY(14px);opacity:0}35%,100%{transform:none;opacity:1}}
.mo .st{width:70px;height:100px;border:3px solid #0E3550;border-radius:8px 8px 12px 12px;position:relative;overflow:hidden;margin-top:-30px;background:#fff}
.mo .st i{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#E8C46A,#C9A04A);height:85%}
.mo .on .st i{animation:mSt 3.4s infinite}
@keyframes mSt{0%,15%{height:85%}80%,100%{height:30%}}
.mo .on .st.up i{animation:mSu 3.4s infinite}
@keyframes mSu{0%,15%{height:25%}80%,100%{height:88%}}
.mo .ls div{width:200px;height:26px;margin:6px auto;border-radius:9px;background:#fff;opacity:0;box-shadow:0 3px 8px rgba(0,0,0,.08)}
.mo .ls{margin-top:-30px}
.mo .on .ls div{animation:mVc 3.4s infinite}
.mo .bk{font-size:56px;margin-top:-30px}
.mo .on .bk{animation:mBk 1.7s infinite}
@keyframes mBk{0%,100%{transform:rotateY(0)}50%{transform:rotateY(180deg)}}
@media (prefers-reduced-motion:reduce){.mo *{animation:none!important}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const im=n=>`<img src="img/${n}.webp" alt="">`;
function scene(m){let[k,c,p]=m;p=p||{};let b='';
 if(k==='tap')b=`<div class="ph"><div class="bt">${p.b||'👆'}</div><div class="rp"></div></div><div class="fg">👆</div>`;
 else if(k==='plus'){const it=['🐣','💉','💰','🥚','🌾'],a=[-80,-40,0,40,80];b=`<div class="fan">${it.map((e,i)=>`<span style="--x:${a[i]}px;--y:${-Math.abs(a[i])*.35-10}px;animation-delay:${i*.06}s">${e}</span>`).join('')}</div><div class="pl">+</div>`}
 else if(k==='move')b=`<div class="box2"><div class="bx">${T('Départ|From')}</div><div class="bx">${T('Arrivée|To')}</div></div><div class="it">🐥</div>`;
 else if(k==='grow'){const g=p.im||['a_poussin','a_poulette','a_poule'];b=`<div class="gr">${g.map(im).join('')}</div><div class="ab"><i></i></div>`}
 else if(k==='egg')b=`<div class="egg"></div><div class="hc">🐣</div><div class="dn" data-day="${p.n||21}">${T('J|D')}1</div><div class="ab"><i></i></div>`;
 else if(k==='mirage')b=`<div class="mir"><div class="egg"></div><svg viewBox="0 0 62 80"><g fill="none" stroke="#B3141A" stroke-width="1.6" stroke-linecap="round"><circle cx="31" cy="44" r="5" fill="#7A0B0F"/><path d="M31 44C20 38 14 30 12 22M31 44c10-6 16-14 19-22M31 44c-9 6-14 13-16 20M31 44c9 6 13 12 15 20"/></g></svg></div>`;
 else if(k==='check')b=`<div class="tk"><div><s>✓</s><span>${T('Mirage J7|Candle D7')}</span></div><div><s></s><span>${T('Vaccin Gumboro|Gumboro vaccine')}</span></div><div><s></s><span>${T('Comptage|Count')}</span></div></div>`;
 else if(k==='count')b=`<div class="nb" data-cnt2="${p.n||25}">0</div>`;
 else if(k==='chart')b=`<div class="bars"><i style="--h:40px;background:#F2862E"></i><i style="--h:70px;background:#3C7FB0"></i><i style="--h:55px;background:#F2862E;animation-delay:.1s"></i><i style="--h:92px;background:#3C7FB0;animation-delay:.1s"></i></div>`;
 else if(k==='vac')b=`<div class="vc">${[['J7|D7','💧'],['J14|D14','💉'],['J21|D21','💧'],['J28|D28','💉']].map((v,i)=>`<span style="--dl:${i*.15}s"><b>${v[1]}</b>${T(v[0])}</span>`).join('')}</div>`;
 else if(k==='stock')b=`<div class="st${p.up?' up':''}"><i></i></div>`;
 else if(k==='list')b=`<div class="ls">${[0,1,2,3].map(i=>`<div style="animation-delay:${i*.12}s"></div>`).join('')}</div>`;
 else if(k==='book')b=`<div class="bk">📖</div>`;
 return `<div class="sc">${b}<div class="cap">${T(c)}</div></div>`}
let tmr=null,si=0,cnt=null;
function play(box){const sc=box.querySelectorAll('.sc'),ds=box.querySelectorAll('.dots b');if(!sc.length)return;clearTimeout(tmr);clearInterval(cnt);
 const go=i=>{si=i%sc.length;sc.forEach((s,j)=>s.classList.toggle('on',j===si));ds.forEach((d,j)=>{d.className=j<si?'done':j===si?'on':'';});
  const s=sc[si],n=s.querySelector('[data-cnt2]');if(n){const t=+n.dataset.cnt2,t0=performance.now();const f=x=>{const q=Math.min(1,(x-t0)/1300);n.textContent=Math.round(t*(1-Math.pow(1-q,3)));if(q<1&&s.classList.contains('on'))requestAnimationFrame(f)};requestAnimationFrame(f)}
  const dn=s.querySelector('[data-day]');if(dn){const t=+dn.dataset.day;let d=1;clearInterval(cnt);cnt=setInterval(()=>{d=Math.min(t,d+Math.ceil(t/14));dn.textContent=T('J|D')+d;if(d>=t)clearInterval(cnt)},180)}
  tmr=setTimeout(()=>go(si+1),3400)};go(0)}
function speak(h){try{const u=new SpeechSynthesisUtterance([T(h.t),T(h.d),...(h.s||[]).map(T)].join('. '));const L=X().L;u.lang=L==='fr'?'fr-FR':'en-US';u.rate=1;const vs=speechSynthesis.getVoices().filter(v=>v.lang.startsWith(X().L));if(vs.length)u.voice=vs[0];speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){toast&&toast(T('Lecture vocale indisponible|Voice not available'))}}
function stop(){clearTimeout(tmr);clearInterval(cnt);try{speechSynthesis.cancel()}catch(e){}}
function open(key){const h=H[key];if(!h||!h.t)return;let ov=document.getElementById('hov');
 if(!ov){ov=document.createElement('div');ov.id='hov';ov.innerHTML='<div id="hbx"></div>';document.body.appendChild(ov);ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('[data-hx]')){ov.classList.remove('on');stop()}else if(e.target.closest('[data-hs]'))speak(h0);else if(e.target.closest('[data-hr]'))play(ov)})}
 h0=h;const m=h.m||[];
 document.getElementById('hbx').innerHTML=`<div class="grab"></div><h3><i>?</i>${T(h.t)}</h3><p class="hd">${T(h.d)}</p>${m.length?`<div class="mo">${m.length>1?`<div class="dots">${m.map(()=>'<b><i></i></b>').join('')}</div>`:''}${m.map(scene).join('')}</div>`:''}${h.s&&h.s.length?`<ol>${h.s.map(x=>`<li><span>${T(x)}</span></li>`).join('')}</ol>`:''}<div class="hrow"><button type="button" class="hb2" data-hs>🔊 ${T('Écouter|Listen')}</button>${m.length?`<button type="button" class="hb2" data-hr>↻ ${T('Revoir|Replay')}</button>`:''}<button type="button" class="hb1" data-hx>${T('Compris|Got it')}</button></div>`;
 ov.classList.add('on');play(ov);try{localStorage.setItem('elev_hq','1')}catch(e){}}
let h0=null;
function pageKey(){const tab=X().tab,sub=X().sub;return H[tab+':'+sub]?tab+':'+sub:H[tab]?tab:'acc'}
/* bouton flottant */
const b=document.createElement('button');b.type='button';b.id='hq';b.setAttribute('aria-label','Aide');b.textContent='?';document.body.appendChild(b);
try{if(!localStorage.getItem('elev_hq'))b.classList.add('pulse')}catch(e){}
b.onclick=()=>open(pageKey());
/* « ? » dans chaque formulaire */
window.__hqSheet=function(){try{const A=X().ACT,c=X().cur;const k=A&&Object.keys(A).find(x=>A[x]===c);const h3=document.querySelector('#sheet h3');if(k&&H['a:'+k]&&H['a:'+k].t&&h3&&!h3.querySelector('.hq-in')){const q=document.createElement('button');q.type='button';q.className='hq-in';q.textContent='?';q.onclick=e=>{e.stopPropagation();open('a:'+k)};h3.appendChild(q)}}catch(e){}};
/* masquer le bouton flottant quand un formulaire est ouvert */
setInterval(()=>{const ov=document.getElementById('ov');b.style.display=ov&&ov.classList.contains('on')?'none':'flex'},400);
window.HELP_OPEN=open;
})();
