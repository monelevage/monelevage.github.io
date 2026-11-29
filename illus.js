/* ===== Illustrations réelles automatiques des cours (Wikimedia Commons, libres de droits) ===== */
(function(){
const Tx=s=>{const H=window.__H;return H&&H.T?H.T(s):String(s).split('|')[0]};
/* mot-clé (regex sur le texte FR du chapitre) -> [recherche Commons, légende FR|EN] */
const css=`
.il-hero{margin:4px 0 12px;border-radius:18px;overflow:hidden;background:var(--tint);position:relative;aspect-ratio:16/10}
.il-hero img,.il-in img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .5s}
.il-hero img.ok,.il-in img.ok,.il-st img.ok{opacity:1}
.il-cap{position:absolute;left:0;right:0;bottom:0;padding:18px 12px 8px;background:linear-gradient(transparent,rgba(0,0,0,.65));color:#fff;font:700 12.5px Inter,sans-serif}
.il-cap small{display:block;font-weight:500;font-size:10px;opacity:.8}
.il-st{display:flex;gap:8px;overflow-x:auto;margin:0 0 12px;padding-bottom:4px;scrollbar-width:none}.il-st::-webkit-scrollbar{display:none}
.il-st figure{flex:0 0 46%;margin:0;border-radius:14px;overflow:hidden;background:var(--tint);aspect-ratio:4/3;position:relative}
.il-st img{width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .5s}
.il-st figcaption{position:absolute;left:0;right:0;bottom:0;padding:12px 8px 5px;background:linear-gradient(transparent,rgba(0,0,0,.6));color:#fff;font:700 11px Inter}
.il-in{margin:12px 0;border-radius:16px;overflow:hidden;background:var(--tint);aspect-ratio:16/9;position:relative}
.il-sk{position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.35) 50%,transparent 70%) var(--tint);background-size:200% 100%;animation:ilSk 1.2s infinite}
@keyframes ilSk{to{background-position:-200% 0}}
.il-x{display:none!important}
#ilbx{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.92);display:none;flex-direction:column;align-items:center;justify-content:center;padding:20px}
#ilbx.on{display:flex}#ilbx img{max-width:100%;max-height:78vh;border-radius:12px}
#ilbx p{color:#fff;font:600 14px Inter;text-align:center;margin:12px 0 0}#ilbx small{color:#aaa;font-size:11px}
#ilbx button{position:absolute;top:16px;right:16px;width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;font-size:22px}
.rb-av img.wk{opacity:1}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* bibliothèque locale (photos réelles embarquées dans l'application) */
const LIB={
pigeon:['il/pigeon.webp','a_mondain.webp','a_king.webp','r_king_bleu.webp','r_lahore.webp','r_voyageur.webp'],
poussin:['il/poussins_ferme.webp','p_poussiniere.jpg','a_poussin.webp'],
eclo:['il/eclosion.webp','p_mirage.jpg','a_oeuf.webp'],
ponte:['il/pondeuse_oeufs.webp','a_poule.webp','a_nid.webp'],
poule:['a_poule.webp','il/pondeuse_oeufs.webp','r_rir.webp','r_sussex.webp','a_coq.webp'],
chair:['il/poussins_ferme.webp','r_cobb.webp'],
pintade:['a_pintade.webp','a_pintadeau.webp'],dinde:['a_dindon.webp'],canard:['a_canard.webp','a_caneton.webp'],
chevre:['il/chevres.webp','p_chevres.jpg','a_chevre.webp','a_chevreau.webp'],
mouton:['il/moutons.webp','p_belier.jpg','a_mouton.webp','a_agneau.webp'],
bovin:['il/zebus.webp','a_zebu.webp'],porc:['a_porc.webp','a_porcelet.webp'],lapin:['a_lapin.webp','a_lapereau.webp'],
chien:['a_chien.webp','a_chiot.webp'],singe:['a_singe.webp','a_singe2.webp'],poisson:['p_bassin.jpg','a_poisson.webp'],ruche:['p_ruche.jpg'],
veto:['il/veto_poule.webp','p_veto.jpg','p_malade.jpg'],vaccin:['il/vaccin_seringue.webp','p_vaccin.jpg','il/veto_poule.webp'],medic:['p_medic.jpg','il/comprimes.webp'],virus:['il/virus.webp'],micro:['il/microscope_intestin.webp'],labo:['il/labo_analyse.webp'],hyg:['il/lavage_mains.webp'],
tique:['il/tique.webp','p_tiques.jpg'],fiente:['p_fientes.jpg'],malade:['p_malade.jpg'],mirage:['p_mirage.jpg'],pesee:['p_pesee.jpg'],misebas:['p_misebas.jpg'],
poulailler:['p_poulailler.jpg'],poussiniere:['p_poussiniere.jpg'],moringa:['p_moringa.jpg'],zai:['p_zai.jpg'],
maraich:['il/tomates.webp','p_maraich.jpg'],tomate:['il/tomates.webp'],marche:['il/zebus.webp'],race:['r_isa.webp','r_sasso.webp','r_australorp.webp','r_leghorn.webp']};
const KT=[[/pigeon|colomb|pigeonneau/i,'pigeon'],[/poussini[eè]re|lampe|chauffage/i,'poussiniere'],[/poussin/i,'poussin'],[/mirage/i,'mirage'],[/couveuse|incubat|éclosion|eclos/i,'eclo'],
[/pondeuse|ponte|pondoir|œufs?|oeufs?/i,'ponte'],[/poulet de chair|broiler/i,'chair'],[/poulailler|perchoir/i,'poulailler'],[/poule|volaille|poulet|coq/i,'poule'],
[/pintade/i,'pintade'],[/dindon|dinde/i,'dinde'],[/canard|caneton/i,'canard'],[/chèvre|chevreau|caprin|ppr/i,'chevre'],[/mouton|bélier|agneau|ovin|tabaski/i,'mouton'],
[/zébu|bovin|vache|veau|taureau|lait/i,'bovin'],[/porc|truie|porcelet/i,'porc'],[/lapin|lapereau|aulacode/i,'lapin'],[/chien|chiot|rage/i,'chien'],[/singe/i,'singe'],
[/poisson|tilapia|clarias|bassin|piscicult/i,'poisson'],[/ruche|abeille|miel/i,'ruche'],[/vaccin|seringue|injection/i,'vaccin'],[/vétérinaire|examen|diagnostic|symptôme/i,'veto'],
[/antibiotique|médicament|pharmacie|traitement/i,'medic'],[/tique|\bpoux\b|acarien|parasite/i,'tique'],[/fiente|diarrhée/i,'fiente'],[/virus|viral|newcastle|gumboro|variole|ppr|peste/i,'virus'],[/coccidi|intestin|\bvers\b|ascaris|microscop|bactéri/i,'micro'],[/analyse|laboratoire|prélèvement|diagnostic|autopsie/i,'labo'],[/hygiène|laver|lavage|savon|zoonose|biosécurité|désinfect/i,'hyg'],[/maladie|malade|virus|bactéri|newcastle|gumboro|coccidi|variole|choléra/i,'malade'],
[/pes[eé]e|poids|croissance/i,'pesee'],[/mise-bas|mise bas|naissance|gestation/i,'misebas'],[/moringa/i,'moringa'],[/zaï|demi-lune|sécheresse|sahel/i,'zai'],
[/tomate/i,'tomate'],[/maraîch|potager|légume|oignon|chou|irrigation|goutte/i,'maraich'],[/marché|vente|vendre|prix|rentab/i,'marche'],[/race|croisement|génétique/i,'race']];
const CAP={virus:'Virus vu au microscope (illustration)|Virus under the microscope (illustration)',micro:'Tissu intestinal au microscope|Intestinal tissue under the microscope',labo:'Analyse en laboratoire|Laboratory testing',hyg:'Hygiène des mains|Hand hygiene',pigeon:'Pigeons|Pigeons',poussin:'Poussins en élevage|Chicks on a farm',eclo:'Éclosion|Hatching',ponte:'Ponte et œufs|Laying and eggs',poule:'Poules|Chickens',chair:'Poulets en croissance|Growing chickens',pintade:'Pintades|Guinea fowl',dinde:'Dindons|Turkeys',canard:'Canards|Ducks',chevre:'Chèvres|Goats',mouton:'Moutons|Sheep',bovin:'Zébus et bovins|Zebu cattle',porc:'Porcs|Pigs',lapin:'Lapins|Rabbits',chien:'Chiens|Dogs',singe:'Singe|Monkey',poisson:'Pisciculture|Fish farming',ruche:'Apiculture|Beekeeping',veto:'Contrôle vétérinaire|Vet check',vaccin:'Vaccination|Vaccination',medic:'Médicaments vétérinaires|Veterinary medicines',tique:'Parasites externes|External parasites',fiente:'Observer les fientes|Checking droppings',malade:'Reconnaître un animal malade|Spotting a sick animal',mirage:'Mirage des œufs|Egg candling',pesee:'Pesée|Weighing',misebas:'Mise-bas|Birth',poulailler:'Poulailler|Chicken coop',poussiniere:'Poussinière|Brooder',moringa:'Moringa|Moringa',zai:'Zaï et terres sèches|Zaï and drylands',maraich:'Maraîchage|Market gardening',tomate:'Tomates|Tomatoes',marche:'Marché et vente|Market and sales',race:'Races améliorées|Improved breeds'};
function match(txt){const r=[];KT.forEach(([re,k])=>{const m=txt.match(new RegExp(re.source,'gi'));if(m&&LIB[k])r.push([m.length,k])});r.sort((a,b)=>b[0]-a[0]);return r.map(x=>x[1])}
const src=f=>'img/'+f;
function pick(k,used){const L=LIB[k];const f=L.find(x=>!used.has(x))||null;if(f)used.add(f);return f}
function F(cls,f,k){const fm=/ferme_/.test(f);const cap=(fm?'📍 '+Tx('Chez nous|At our farm')+' · ':'')+Tx(CAP[k]||'');return `<figure class="${cls}" data-ilz data-big="${src(f)}" data-cap="${cap}"><img class="ok" src="${src(f)}" alt="${cap}" loading="lazy">${cls==='il-st-f'?`<figcaption>${cap}</figcaption>`:`<div class="il-cap">${cap}<small>${fm?Tx('Photo de la ferme|Farm photo'):Tx('Photo réelle|Real photo')}</small></div>`}</figure>`}
let CU=null,CK='';
function enrich(sec,course){if(sec.dataset.il)return;sec.dataset.il=1;if(CK!==course){CK=course;CU=new Set()}const used=CU;
 const h3=sec.querySelector('h3');const own=match((sec.textContent||'').replace(h3?h3.textContent:'',''));
 let M=own.length?own:(sec.dataset.dcs==='0'?match(course):[]);if(!M.length)return;
 /* ne pas doubler une section qui a déjà ses propres photos */
 const has=sec.querySelectorAll('img:not([data-il-x])').length;
 let hero=null,hk=null;for(const k of M){const f=pick(k,used);if(f){hero=f;hk=k;break}}
 if(hero&&!has){const w=document.createElement('div');w.innerHTML=F('il-hero',hero,hk);h3.after(w.firstChild)}else if(hero){used.delete(hero);hero=null}
 if(!hero)return;const st=[];for(const k of M.slice(0,4)){const f=pick(k,used);if(f)st.push([f,k]);if(st.length>=3)break}
 if(st.length>=2){const S=document.createElement('div');S.className='il-st';S.innerHTML=st.map(x=>F('il-st-f',x[0],x[1])).join('');h3.nextSibling.after(S)}else st.forEach(x=>used.delete(x[0]))}
/* remplacer les anciennes photos Internet (bloquées) par des photos locales */
function fixWeb(root){root.querySelectorAll('figure[data-kw]:not([data-on]),figure.akp[data-wk]:not([data-on]),.akth[data-wkth]:not([data-on])').forEach(f=>{f.dataset.on=1;
 const t=(f.dataset.kw||f.dataset.wk||f.dataset.wkth||'')+' '+(f.textContent||'');const M=match(t);const k=M[0];
 if(!k){if(f.tagName==='FIGURE')f.style.display='none';return}const L=LIB[k];const fl=L[Math.abs([...t].reduce((a,c)=>a+c.charCodeAt(0),0))%L.length];
 if(f.classList.contains('akth')){f.innerHTML=`<img src="${src(fl)}" alt="" loading="lazy">`;return}
 const im=f.querySelector('img');if(im){im.src=src(fl);im.setAttribute('data-il-x','1')}f.classList.add('ok');f.dataset.ilz='';f.dataset.big=src(fl);f.dataset.cap=(f.querySelector('figcaption')||{}).textContent||'';
 const sm=f.querySelector('figcaption small');if(sm)sm.textContent=Tx('Photo réelle|Real photo')})}
new MutationObserver(()=>fixWeb(document)).observe(document.documentElement,{childList:true,subtree:true});
/* ordre logique des cours dans chaque module */
const ORD='vac1 vac2 verm mal secours fientes s_exam biosec s_desinf pharma s_antib paras s_zoon kc_newc kc_gumboro kc_variole kc_cocci kc_cholera kc_poule pous1 pous2 p_chauf pous3 p_crois chair kuro p_pond kc_pintade canard ali eau ration a_formul a_local plantes a_stock a_rumi oeuf mirage r_oeufac r_couv ponte r_lum r_coq kc_pigeon rpig g_loft pigcyc g_lait pigsoin g_mal g_vente encyc rpou c_loc c_genet pets chien c_garde singe c_chat kc_chevre mouton u_emb bovin u_mb u_lait kc_ppr kc_lapin o_cail o_aul pisci apic kc_ppa g_cer g_leg maraich irrig g_neem compost g_fum zai moringa fourrage poulail couvart k_btc k_eau k_sol k_clo bio harm renta vente m_vente m_compta plan m_fin'.split(' ');
window.AKSORT=function(C){if(!C||C.__s===C.length)return;const pos=id=>{const i=ORD.indexOf(id);return i<0?999:i};const o=C.map((c,i)=>[c,i]);o.sort((a,b)=>pos(a[0].id)-pos(b[0].id)||a[1]-b[1]);o.forEach((x,i)=>C[i]=x[0]);C.__s=C.length};
function scan(){const sh=document.getElementById('sheet');if(!sh)return;const t=(sh.querySelector('.dc-cov h2')||{}).textContent||'';
 sh.querySelectorAll('.dc-sec[data-dcs]:not([data-il])').forEach(s=>enrich(s,t));
 }
new MutationObserver(()=>{clearTimeout(scan._t);scan._t=setTimeout(scan,120)}).observe(document.documentElement,{childList:true,subtree:true});
/* agrandir une photo */
const bx=document.createElement('div');bx.id='ilbx';bx.innerHTML='<button type="button" aria-label="Fermer">✕</button><img alt=""><p></p><small>Wikimedia Commons</small>';(document.body?document.body.appendChild(bx):addEventListener('DOMContentLoaded',()=>document.body.appendChild(bx)));
bx.onclick=()=>bx.classList.remove('on');
document.addEventListener('click',e=>{const f=e.target.closest('[data-ilz]');if(!f||!f.dataset.big)return;e.stopPropagation();const im=bx.querySelector('img');im.src=f.dataset.big;bx.querySelector('p').textContent=f.dataset.cap||'';bx.classList.add('on')},true);
})();

/* photos de la ferme retirées : icônes de l'application */
