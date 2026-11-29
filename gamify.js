/* ===== École du Véto : progression (défi du jour, badges, séries, XP de la ferme, avatar, compétences, certificat) ===== */
(function(){
const H=()=>window.__H||{};const T=s=>H().T?H().T(s):String(s).split('|')[0];const toast=m=>H().toast&&H().toast(m);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let G={};try{G=JSON.parse(localStorage.getItem('elev_gx')||'{}')||{}}catch(e){}
G.ch=G.ch||{};G.perf=G.perf||[];G.av=G.av||{sk:'#7A4B2E',g:'m',ou:'#FFFFFF'};G.got=G.got||{};
const save=()=>{try{localStorage.setItem('elev_gx',JSON.stringify(G))}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- XP bonus : défis, séries, ferme ---------- */
function streak(){const L=H().akLoad;if(!L)return 0;const d=new Set(L().d||[]);let n=0,t=new Date();if(!d.has(today()))t.setDate(t.getDate()-1);
 for(;;){const k=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');if(!d.has(k))break;n++;t.setDate(t.getDate()-1)}return n}
function farmN(){const S=H().S;if(!S)return 0;let n=0;['sante','repas','pesees','mirages','pontes','comptages','journal','ventes','depenses','soins','evenements','notes'].forEach(k=>{if(Array.isArray(S[k]))n+=S[k].length});return n}
const farmXP=()=>Math.min(400,farmN()*2);
function strXP(){let b=0;const best=G.best||0;if(best>=3)b+=20;if(best>=7)b+=50;if(best>=30)b+=150;return b}
window.GX_BONUS=function(){const st=streak();if(st>(G.best||0)){G.best=st;save()}return Object.values(G.ch).reduce((a,v)=>a+(+v||0),0)+strXP()+farmXP()};
window.GX_QUIZ=function(id,sc,N){if(sc===N&&!G.perf.includes(id)){G.perf.push(id);save()}};

/* ---------- niveau courant ---------- */
const xp=()=>H().akXP?H().akXP():0;
const lvl=()=>{const L=H().LVL||[];return Math.max(0,L.filter(l=>xp()>=l[0]).length-1)};

/* ---------- badges ---------- */
function badges(){const L=H().akLoad?H().akLoad():{done:{},d:[]},C=H().COURS||[],M=H().MODS||[];const done=Object.keys(L.done).filter(k=>L.done[k]).length;const st=Math.max(G.best||0,streak()),fn=farmN(),lv=lvl();
 const B=M.map(m=>{const cs=C.filter(c=>c.mod===m[0]);const d=cs.filter(c=>L.done[c.id]).length;return{e:'🛡️',c:m[3],t:T(m[2]),s:T('Tous les cours du module|All module courses')+` (${d}/${cs.length})`,ok:cs.length&&d===cs.length,p:cs.length?d/cs.length:0}});
 const X=[['🔥','#F2862E','3 jours d\'affilée|3-day streak',st,3],['🔥','#E0601A','7 jours d\'affilée|7-day streak',st,7],['🔥','#C9361A','30 jours d\'affilée|30-day streak',st,30],
  ['📘','#3C7FB0','10 cours réussis|10 courses passed',done,10],['📚','#1E3A5F','25 cours réussis|25 courses passed',done,25],['🎓','#0E2440','50 cours réussis|50 courses passed',done,50],
  ['💯','#5DAA62','Un quiz parfait|A perfect quiz',G.perf.length,1],['🌟','#3B9A57','10 quiz parfaits|10 perfect quizzes',G.perf.length,10],
  ['🎯','#F2862E','5 défis du jour|5 daily challenges',Object.keys(G.ch).length,5],['🧑‍🌾','#9A6B3A','50 actions notées à la ferme|50 farm actions logged',fn,50],['🏡','#6B4A2A','200 actions notées à la ferme|200 farm actions logged',fn,200],
  ['🏅','#C9962A','Maître éleveur|Master farmer',lv,4]].map(([e,c,t,v,n])=>({e,c,t:T(t),s:`${Math.min(v,n)}/${n}`,ok:v>=n,p:Math.min(1,v/n)}));
 return B.concat(X)}
window.GX_BCOUNT=()=>{const b=badges();return b.filter(x=>x.ok).length+'/'+b.length};
function vitrine(){const b=badges();ov(`<h3>🛡️ ${T('Ma vitrine de badges|My badge case')}</h3><p class="gx-s">${b.filter(x=>x.ok).length} / ${b.length} ${T('badges gagnés|badges earned')}</p><div class="gx-bg">${b.map(x=>`<div class="gx-b ${x.ok?'ok':''}"><span style="--c:${x.c}">${x.e}</span><b>${esc(x.t)}</b><small>${x.ok?'✓ '+T('Gagné|Earned'):x.s}</small>${x.ok?'':`<i><em style="width:${Math.round(x.p*100)}%"></em></i>`}</div>`).join('')}</div>`)}

/* ---------- défi du jour ---------- */
function dayQ(){const C=(H().COURS||[]).filter(c=>c.quiz&&c.quiz.length);if(!C.length)return null;let h=0;for(const ch of today())h=(h*31+ch.charCodeAt(0))>>>0;const c=C[h%C.length];const q=c.quiz[(h>>5)%c.quiz.length];
 const norm=Array.isArray(q)?{q:q[0],o:q[1],a:q[2],e:q[3]}:{q:q.q||q[0],o:q.o||q.opts,a:q.a,e:q.e};return{c,...norm}}
function chHTML(li){const d=today(),dn=G.ch[d]!=null;if(li<1)return`<div class="gx-card gx-lock"><span class="gx-ic">🎯</span><div><b>${T('Défi du jour|Daily challenge')}</b><small>🔒 ${T('Débloqué au palier Éleveur (100 XP)|Unlocked at Farmer tier (100 XP)')}</small></div></div>`;
 const Q=dayQ();if(!Q)return'';const exp=li>=3;
 return `<div class="gx-card gx-ch" data-gxch><span class="gx-ic">🎯</span><div style="flex:1"><b>${T('Défi du jour|Daily challenge')} ${exp?'· '+T('Expert ×2|Expert ×2'):''}</b><small>${dn?(G.ch[d]?'✓ '+T('Réussi aujourd\'hui|Won today')+' · +'+G.ch[d]+' XP':T('Raté aujourd\'hui, reviens demain !|Missed today, come back tomorrow!')):T('1 question, +15 XP|1 question, +15 XP').replace('15',exp?'30':'15')}</small></div>${dn?'':'<span class="gx-go">›</span>'}</div>`}
function chOpen(){const d=today();if(G.ch[d]!=null)return;const Q=dayQ();if(!Q)return;const li=lvl(),gain=li>=3?30:15;
 ov(`<h3>🎯 ${T('Défi du jour|Daily challenge')}</h3><p class="gx-s">${T('Tiré du cours|From the course')} « ${esc(T(Q.c.t))} » · +${gain} XP</p><p class="gx-q">${esc(T(Q.q))}</p><div class="gx-op">${Q.o.map((o,i)=>`<button type="button" data-gxa="${i}">${esc(T(o))}</button>`).join('')}</div><div class="gx-ex" hidden></div>`,box=>{
  box.querySelectorAll('[data-gxa]').forEach(b=>b.onclick=()=>{if(G.ch[d]!=null)return;const ok=+b.dataset.gxa===+Q.a;G.ch[d]=ok?gain:0;save();
   box.querySelectorAll('[data-gxa]').forEach(x=>{x.disabled=true;if(+x.dataset.gxa===+Q.a)x.classList.add('ok')});if(!ok)b.classList.add('ko');
   const ex=box.querySelector('.gx-ex');ex.hidden=false;ex.innerHTML=`<b>${ok?'🎉 +'+gain+' XP':T('Pas cette fois…|Not this time…')}</b> ${Q.e?esc(T(Q.e)):''}`;if(ok)fx(gain);try{H().render&&H().render()}catch(_){}})})}

/* ---------- compétences (radar) ---------- */
function radar(){const L=H().akLoad?H().akLoad():{done:{}},C=H().COURS||[],M=(H().MODS||[]).filter(m=>C.some(c=>c.mod===m[0]));const n=M.length;if(n<3)return'';
 const R=78,cx=110,cy=100,pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]};
 const v=M.map(m=>{const cs=C.filter(c=>c.mod===m[0]);return cs.filter(c=>L.done[c.id]).length/cs.length});
 const grid=[.25,.5,.75,1].map(f=>`<polygon points="${M.map((_,i)=>pt(i,R*f).join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-opacity=".15"/>`).join('');
 const poly=v.map((f,i)=>pt(i,R*Math.max(.04,f)).join(',')).join(' ');
 const lab=M.map((m,i)=>{const[x,y]=pt(i,R+14);return`<text x="${x}" y="${y}" font-size="8.5" text-anchor="${x<cx-5?'end':x>cx+5?'start':'middle'}" dominant-baseline="middle" fill="currentColor">${esc(T(m[2]).split(/[ ,&]/)[0])} ${Math.round(v[i]*100)}%</text>`}).join('');
 const best=M.map((m,i)=>[v[i],T(m[2])]).sort((a,b)=>b[0]-a[0]);
 return `<div class="gx-card gx-rd"><div class="gx-rh"><span class="gx-ic">🧭</span><div><b>${T('Mes compétences|My skills')}</b><small>${T('Point fort|Strength')} : ${esc(best[0][1])} · ${T('À travailler|To work on')} : ${esc(best[best.length-1][1])}</small></div></div>
 <svg viewBox="-58 -8 336 218" class="gx-rs">${grid}${M.map((_,i)=>`<line x1="${cx}" y1="${cy}" x2="${pt(i,R)[0]}" y2="${pt(i,R)[1]}" stroke="currentColor" stroke-opacity=".12"/>`).join('')}<polygon class="gx-rp" points="${poly}" fill="rgba(242,134,46,.28)" stroke="#F2862E" stroke-width="2"/>${v.map((f,i)=>`<circle cx="${pt(i,R*Math.max(.04,f))[0]}" cy="${pt(i,R*Math.max(.04,f))[1]}" r="2.6" fill="#F2862E"/>`).join('')}${lab}</svg></div>`}

/* ---------- certificat ---------- */
function certHTML(li){if(li<4)return`<div class="gx-card gx-lock"><span class="gx-ic">📜</span><div><b>${T('Certificat de Maître éleveur|Master farmer certificate')}</b><small>🔒 ${T('Débloqué au palier Maître éleveur (1 000 XP)|Unlocked at Master farmer (1,000 XP)')} · ${T('encore|still')} ${Math.max(0,1000-xp())} XP</small></div></div>`;
 return `<div class="gx-card" role="button" data-gxcert><span class="gx-ic">📜</span><div style="flex:1"><b>${T('Mon certificat|My certificate')}</b><small>${T('Ton diplôme de l\'École du Véto|Your Vet School diploma')}</small></div><span class="gx-go">›</span></div>`}
function cert(){const c=G.cert||{};const L=H().akLoad?H().akLoad():{done:{}};const n=Object.keys(L.done).filter(k=>L.done[k]).length;const lv=(H().LVL||[])[lvl()]||[0,'',''];
 if(!c.nom||!c.prenom){ov(`<h3>📜 ${T('Ton certificat|Your certificate')}</h3><p class="gx-s">${T('Indique ton nom tel qu\'il doit apparaître.|Enter your name as it should appear.')}</p><label class="gx-l">${T('Nom de famille|Last name')}<input id="gxNom" autocomplete="family-name" value="${esc(c.nom||'')}"></label><label class="gx-l">${T('Prénom|First name')}<input id="gxPre" autocomplete="given-name" value="${esc(c.prenom||'')}"></label><button type="button" class="gx-btn" id="gxOk">${T('Créer mon certificat|Create my certificate')}</button>`,box=>{box.querySelector('#gxOk').onclick=()=>{const a=box.querySelector('#gxNom').value.trim(),b=box.querySelector('#gxPre').value.trim();if(!a||!b){toast(T('Nom et prénom requis|Name required'));return}G.cert={nom:a,prenom:b,d:G.cert&&G.cert.d||today()};save();close();cert()}});return}
 ov(`<div class="gx-cert"><div class="gx-ce">${lv[2]}</div><small>${T('École du Véto · Mon Élevage|Vet School · Mon Élevage')}</small><h2>${T('Certificat|Certificate')}</h2><p>${T('décerné à|awarded to')}</p><b class="gx-cn">${esc(c.prenom)} ${esc(c.nom.toUpperCase())}</b><p>${T('pour l\'obtention du titre de|for achieving the title of')}</p><b class="gx-ct">${esc(T(lv[1]))}</b><div class="gx-cs"><span><b>${xp()}</b>XP</span><span><b>${n}</b>${T('cours|courses')}</span><span><b>${G.perf.length}</b>${T('quiz parfaits|perfect quizzes')}</span></div><small>${T('Délivré le|Issued on')} ${new Date(c.d).toLocaleDateString(((H().L)||"fr")==="fr"?"fr-FR":"en-GB",{day:"numeric",month:"long",year:"numeric"})}</small></div><p class="gx-s" style="text-align:center">${T('Fais une capture d\'écran pour le partager.|Take a screenshot to share it.')}</p><button type="button" class="gx-btn gx-sec" id="gxEd">${T('Modifier le nom|Edit name')}</button>`,box=>{box.querySelector('#gxEd').onclick=()=>{G.cert.nom='';save();close();cert()}})}

/* ---------- avatar ---------- */
const SK=['#F1C9A5','#C68A5A','#7A4B2E','#4A2C1A'];const OU=[['#FFFFFF',0],['#3C7FB0',1],['#F2862E',2],['#1E3A5F',3],['#F5C542',4],['#7A5BA8',5],['#111827',6]];
function avApply(root){(root||document).querySelectorAll('.ac-prof').forEach(s=>{const a=G.av;const k=s.querySelector('.sk');if(k)k.setAttribute('fill',a.sk);const o=s.querySelector('.ou');if(o)o.setAttribute('fill',a.ou);s.dataset.g=a.g})}
function avEdit(){const li=lvl();const L=H().LVL||[];
 ov(`<h3>🧑🏾‍🌾 ${T('Mon avatar|My avatar')}</h3><p class="gx-s">${T('Les tenues se débloquent avec les paliers.|Outfits unlock with tiers.')}</p>
 <div class="gx-avp"><svg viewBox="0 0 80 80" class="ac-prof gx-big">${(document.querySelector('.ac-prof')||{innerHTML:''}).innerHTML}</svg></div>
 <b class="gx-lb">${T('Je suis|I am')}</b><div class="gx-row">${[['m','Un homme|A man'],['f','Une femme|A woman']].map(([g,t])=>`<button type="button" data-gxg="${g}" class="${G.av.g===g?'on':''}">${T(t)}</button>`).join('')}</div>
 <b class="gx-lb">${T('Teint|Skin tone')}</b><div class="gx-row">${SK.map(c=>`<button type="button" class="gx-sw ${G.av.sk===c?'on':''}" data-gxs="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>
 <b class="gx-lb">${T('Tenue|Outfit')}</b><div class="gx-row">${OU.map(([c,n])=>`<button type="button" class="gx-sw ${G.av.ou===c?'on':''} ${n>li?'lk':''}" data-gxo="${c}" data-n="${n}" style="background:${c}" aria-label="${c}">${n>li?'🔒':''}</button>`).join('')}</div>
 <p class="gx-s" id="gxHint"></p><button type="button" class="gx-btn" data-gxx>${T('Enregistrer|Save')}</button>`,box=>{
  const up=()=>{avApply(box);avApply();box.querySelectorAll('[data-gxg]').forEach(b=>b.classList.toggle('on',b.dataset.gxg===G.av.g));box.querySelectorAll('[data-gxs]').forEach(b=>b.classList.toggle('on',b.dataset.gxs===G.av.sk));box.querySelectorAll('[data-gxo]').forEach(b=>b.classList.toggle('on',b.dataset.gxo===G.av.ou))};
  box.onclick=e=>{const g=e.target.closest('[data-gxg]'),s=e.target.closest('[data-gxs]'),o=e.target.closest('[data-gxo]');
   if(g)G.av.g=g.dataset.gxg;if(s)G.av.sk=s.dataset.gxs;if(o){if(+o.dataset.n>li){box.querySelector('#gxHint').textContent='🔒 '+T('Tenue débloquée au palier|Outfit unlocked at tier')+' '+T((L[+o.dataset.n]||[0,''])[1]);return}G.av.ou=o.dataset.gxo}
   if(g||s||o){save();up()}};up()})}

/* ---------- animation de gain d'XP ---------- */
function fx(n){if(!n)return;const d=document.createElement('div');d.className='gx-fx';d.innerHTML=`<b>+${n} XP</b>${'<i>✦</i>'.repeat(10)}`;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}
window.GX_FX=function(n,x0,x1){fx(n);const L=H().LVL||[];const a=L.filter(l=>x0>=l[0]).length,b=L.filter(l=>x1>=l[0]).length;if(b>a&&H().akLvUp)setTimeout(()=>H().akLvUp(b-1),1600)};

/* ---------- bloc injecté sous la carte de niveau ---------- */
window.GX_HTML=function(li){const st=streak();return `<div class="gx-wrap">${chHTML(li)}${st>=1?`<div class="gx-card gx-str"><span class="gx-ic gx-flm" data-s="${st>=30?3:st>=7?2:st>=3?1:0}">🔥</span><div><b>${st} ${T('jour(s) d\'affilée|day streak')}</b><small>${st<3?T('Bonus +20 XP à 3 jours|+20 XP bonus at 3 days'):st<7?T('Bonus +50 XP à 7 jours|+50 XP bonus at 7 days'):st<30?T('Bonus +150 XP à 30 jours|+150 XP bonus at 30 days'):T('Tous les bonus de série gagnés !|All streak bonuses won!')}</small></div></div>`:''}${farmN()?`<div class="gx-card"><span class="gx-ic">🧑‍🌾</span><div><b>+${farmXP()} XP ${T('gagnés à la ferme|earned on the farm')}</b><small>${farmN()} ${T('actions notées · 2 XP chacune (max 400)|actions logged · 2 XP each (max 400)')}</small></div></div>`:''}${radar()}${certHTML(li)}</div>`};

/* ---------- fenêtre générique ---------- */
let OV=null;function close(){if(OV){OV.remove();OV=null}}
function ov(html,init){close();const d=document.createElement('div');d.className='gx-ov';d.innerHTML=`<div class="gx-box"><div class="grab"></div>${html}<button type="button" class="gx-x" data-gxx aria-label="Fermer">✕</button></div>`;document.body.appendChild(d);OV=d;
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-gxx]')){close();try{H().render&&H().render()}catch(_){}}});if(init)init(d.querySelector('.gx-box'))}

document.addEventListener('click',e=>{if(e.target.closest('[data-gxch]')){e.stopPropagation();chOpen()}else if(e.target.closest('[data-gxbadges]')){e.stopPropagation();vitrine()}else if(e.target.closest('[data-gxcert]')){e.stopPropagation();cert()}else if(e.target.closest('[data-gxav]')&&!e.target.closest('.gx-ov')){e.stopPropagation();avEdit()}},true);
new MutationObserver(()=>{clearTimeout(avApply.t);avApply.t=setTimeout(()=>avApply(),60)}).observe(document.documentElement,{childList:true,subtree:true});

const css=`
.gx-wrap{display:flex;flex-direction:column;gap:8px;margin:10px 0}
.gx-card{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px;cursor:pointer}
.gx-card b{display:block;font:800 14.5px Inter,sans-serif;color:var(--ink)}.gx-card small{display:block;color:var(--mut);font-size:12.5px;margin-top:2px}
.gx-ic{flex:none;width:44px;height:44px;border-radius:14px;background:var(--otint);display:flex;align-items:center;justify-content:center;font-size:22px}
.gx-go{margin-left:auto;font-size:22px;color:var(--or);font-weight:800}
.gx-lock{opacity:.7;cursor:default}.gx-lock .gx-ic{filter:grayscale(1)}
.gx-ch{border:2px solid var(--or);background:linear-gradient(135deg,var(--otint),var(--card))}
.gx-flm{transition:transform .3s}.gx-flm[data-s="1"]{transform:scale(1.1)}.gx-flm[data-s="2"]{transform:scale(1.25);animation:gxF 1.2s infinite}.gx-flm[data-s="3"]{transform:scale(1.4);animation:gxF .8s infinite;background:linear-gradient(135deg,#F5C542,#F2862E)}
@keyframes gxF{50%{filter:drop-shadow(0 0 6px #F2862E)}}
.gx-fl[data-st="2"] svg,.gx-fl[data-st="3"] svg{color:#F5C542;filter:drop-shadow(0 0 4px #F2862E)}
.gx-rd{flex-direction:column;align-items:stretch;cursor:default}.gx-rh{display:flex;gap:12px;align-items:center}
.gx-rs{width:100%;max-width:340px;margin:4px auto 0;color:var(--ink)}.gx-rp{animation:gxR .9s ease-out}@keyframes gxR{from{transform:scale(.2);opacity:0}}.gx-rp{transform-origin:110px 100px}
.gx-ov{position:fixed;inset:0;z-index:86;background:rgba(8,16,30,.55);display:flex;align-items:flex-end;justify-content:center;animation:hF .2s}
.gx-box{position:relative;background:var(--card);color:var(--ink);width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:24px 24px 0 0;padding:14px 16px calc(20px + env(safe-area-inset-bottom));animation:hU .3s}
.gx-box h3{font:800 19px var(--disp);color:var(--hd);margin:6px 0 2px;padding-right:40px}.gx-s{color:var(--mut);font-size:13px;margin:2px 0 10px}
.gx-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:0;background:var(--tint);color:var(--ink);font-size:16px}
.gx-bg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.gx-b{text-align:center;border:1px solid var(--line);border-radius:16px;padding:10px 6px}.gx-b span{width:50px;height:50px;margin:0 auto 6px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;background:var(--line);filter:grayscale(1);opacity:.6}
.gx-b.ok span{background:radial-gradient(circle at 35% 30%,#fff6,transparent 60%),var(--c);filter:none;opacity:1;box-shadow:0 0 0 3px #F5C54299,0 6px 14px rgba(0,0,0,.18)}
.gx-b b{display:block;font-size:11.5px;line-height:1.25}.gx-b small{display:block;font-size:10.5px;color:var(--mut);margin-top:2px}.gx-b.ok small{color:var(--ok)}
.gx-b i{display:block;height:4px;border-radius:3px;background:var(--line);margin:5px 6px 0;overflow:hidden}.gx-b i em{display:block;height:100%;background:var(--or)}
.gx-q{font:700 16px/1.4 Inter,sans-serif;margin:6px 0 10px}.gx-op{display:flex;flex-direction:column;gap:8px}
.gx-op button{text-align:left;border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:12px;font:600 14.5px Inter,sans-serif}
.gx-op button.ok{border-color:#5DAA62;background:#5DAA6222}.gx-op button.ko{border-color:#D8503C;background:#D8503C22}
.gx-ex{margin-top:10px;background:var(--tint);border-radius:14px;padding:10px 12px;font-size:13.5px;line-height:1.45}
.gx-btn{width:100%;border:0;border-radius:14px;background:var(--or);color:#fff;font:800 15px Inter,sans-serif;padding:13px;margin-top:10px}.gx-sec{background:var(--tint);color:var(--hd)}
.gx-l{display:block;font:700 13px Inter,sans-serif;margin:8px 0}.gx-l input{display:block;width:100%;box-sizing:border-box;margin-top:4px;border:1.5px solid var(--line);border-radius:12px;padding:11px;font:16px Inter,sans-serif;background:var(--bg);color:var(--ink)}
.gx-cert{position:relative;margin:26px 2px 8px;text-align:center;padding:22px 16px 16px;border-radius:20px;background:linear-gradient(160deg,#FFFDF7,#F4EBD6);color:#1E3A5F;border:3px double #C9962A;box-shadow:inset 0 0 0 6px #fff,0 10px 30px rgba(0,0,0,.15)}
.gx-ce{position:absolute;top:-24px;left:50%;transform:translateX(-50%);width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#F5C542,#F2862E);display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 4px 10px rgba(0,0,0,.2)}
.gx-cert small{display:block;font:700 11px Inter;letter-spacing:.08em;text-transform:uppercase;color:#8A6A2A}.gx-cert h2{font:800 30px var(--disp);margin:6px 0 2px;color:#1E3A5F}.gx-cert p{margin:4px 0;font-size:13px;color:#5A5A5A}
.gx-cn{display:block;font:800 22px var(--disp);color:#0E2440;border-bottom:1.5px solid #C9962A;padding-bottom:4px;margin:4px 20px 6px}.gx-ct{display:block;font:800 18px var(--disp);color:#F2862E;margin-bottom:10px}
.gx-cs{display:flex;justify-content:center;gap:16px;margin:8px 0 10px}.gx-cs span{font-size:11px;color:#5A5A5A}.gx-cs span b{display:block;font:800 18px Inter;color:#1E3A5F}
.gx-avp{display:flex;justify-content:center;margin:4px 0 8px}.gx-big{width:120px;height:120px;border-radius:50%;background:linear-gradient(135deg,#1E3A5F,#3C7FB0)}
.gx-lb{display:block;font:800 13px Inter,sans-serif;margin:10px 0 6px}.gx-row{display:flex;gap:8px;flex-wrap:wrap}
.gx-row button{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:9px 14px;font:700 13.5px Inter,sans-serif}.gx-row button.on{border-color:var(--or);background:var(--otint)}
.gx-sw{width:40px;height:40px;padding:0!important;border-radius:50%!important;font-size:14px!important}.gx-sw.on{box-shadow:0 0 0 3px var(--or)}.gx-sw.lk{opacity:.45}
.ac-prof .fh,.ac-prof .fe{display:none}.ac-prof[data-g="f"] .fh,.ac-prof[data-g="f"] .fe{display:inline}.ac-prof[data-gxav]{cursor:pointer}
.gx-fx{position:fixed;left:50%;top:40%;z-index:95;pointer-events:none;transform:translate(-50%,-50%)}
.gx-fx b{display:block;font:900 40px var(--disp);color:#F2862E;text-shadow:0 2px 0 #fff,0 6px 18px rgba(242,134,46,.6);animation:gxU 2s ease-out forwards}
.gx-fx i{position:absolute;left:50%;top:50%;font-style:normal;color:#F5C542;font-size:18px;animation:gxS 1.6s ease-out forwards}
${[...Array(10)].map((_,k)=>`.gx-fx i:nth-of-type(${k+1}){--x:${Math.round(Math.cos(k*.63)*120)}px;--y:${Math.round(Math.sin(k*.63)*90-120)}px;animation-delay:${k*.04}s}`).join('')}
@keyframes gxU{0%{transform:scale(.4);opacity:0}20%{transform:scale(1.2);opacity:1}70%{transform:translateY(-30px);opacity:1}100%{transform:translateY(-220px) scale(.6);opacity:0}}
@keyframes gxS{from{transform:translate(0,0);opacity:1}to{transform:translate(var(--x),var(--y));opacity:0}}
@media (prefers-reduced-motion:reduce){.gx-fx b,.gx-fx i,.gx-flm,.gx-rp{animation:none}}
`;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
})();
