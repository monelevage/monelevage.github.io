/* ===== Encyclopédie des races : rendu + intégration aux cours ===== */
(function(){
const D=window.RACES_DATA;if(!D)return;
const Tx=s=>{const H=window.__H;if(H&&H.T)return H.T(s);return String(s).split('|')[0]};
const css=`
.rb-h{display:flex;align-items:center;gap:12px;margin:6px 0 10px}
.rb-h img{width:64px;height:64px;border-radius:18px;object-fit:cover;background:var(--tint)}
.rb-h b{font:800 17px var(--disp);color:var(--hd);display:block}.rb-h small{color:var(--mut);font-size:12.5px}
.rb-f{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}.rb-f::-webkit-scrollbar{display:none}
.rb-f button{flex:none;border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:20px;padding:6px 12px;font:700 12.5px Inter,sans-serif}
.rb-f button.on{background:var(--or);border-color:var(--or);color:#fff}
.rb-s{width:100%;box-sizing:border-box;border:1.5px solid var(--line);border-radius:14px;padding:10px 12px;font:14px Inter,sans-serif;background:var(--bg);color:var(--ink);margin-bottom:8px}
.rb-l{display:flex;flex-direction:column;gap:8px}
.rb-c{border:1px solid var(--line);border-radius:16px;background:var(--card);overflow:hidden}
.rb-c>button{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:10px;padding:10px;cursor:pointer}
.rb-av{width:48px;height:48px;border-radius:14px;flex:none;background:var(--tint);display:flex;align-items:center;justify-content:center;font-size:24px;overflow:hidden;position:relative}
.rb-av img{width:100%;height:100%;object-fit:cover}
.rb-av img.sp{opacity:.35;position:absolute;inset:0}.rb-av i{position:relative;font-style:normal}
.rb-n{flex:1;min-width:0}.rb-n b{display:block;font:800 14.5px Inter,sans-serif;color:var(--ink)}
.rb-n span{font-size:12px;color:var(--mut)}
.rb-tg{font:700 10.5px Inter;padding:3px 8px;border-radius:10px;background:var(--otint);color:var(--or);white-space:nowrap}
.rb-st{font-size:11px;color:var(--or);letter-spacing:1px;white-space:nowrap}
.rb-ch{transition:transform .25s;color:var(--mut);font-size:18px}
.rb-c.on .rb-ch{transform:rotate(90deg)}
.rb-d{display:none;padding:0 12px 12px}.rb-c.on .rb-d{display:block;animation:rbIn .3s}
@keyframes rbIn{from{opacity:0;transform:translateY(-6px)}}
.rb-g{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px}
.rb-g div{background:var(--tint);border-radius:12px;padding:8px 10px}.rb-g small{display:block;font-size:10.5px;color:var(--mut);text-transform:uppercase;letter-spacing:.04em;font-weight:700}
.rb-g b{font-size:13px;color:var(--ink)}
.rb-p,.rb-m{display:flex;gap:8px;font-size:13.5px;line-height:1.4;padding:6px 0}
.rb-p:before{content:'✓';color:var(--ok);font-weight:900}.rb-m:before{content:'!';color:var(--or);font-weight:900;width:10px;text-align:center}
.rb-bf{margin-top:6px;font-size:12px;color:var(--mut)}
.rb-e{text-align:center;color:var(--mut);padding:16px;font-size:13px}
.rb-sp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:6px 0}
.rb-sp button{border:1px solid var(--line);background:var(--card);border-radius:16px;padding:10px 4px;font:700 12px Inter,sans-serif;color:var(--ink);display:flex;flex-direction:column;align-items:center;gap:4px}
.rb-sp button i{font-style:normal;font-size:24px}.rb-sp button small{color:var(--mut);font-weight:600}
/* lecteur de cours amélioré */
.ap-seg i[data-apj]{cursor:pointer;height:7px}
.ap-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 4px}
.ap-top span{font-size:11.5px;font-weight:800;color:var(--mut);text-transform:uppercase;letter-spacing:.05em}
.ap-toc-b{border:1.5px solid var(--line);background:var(--card);color:var(--hd);border-radius:12px;padding:6px 10px;font:800 12px Inter,sans-serif;display:flex;align-items:center;gap:6px}
.ap-toc{border:1px solid var(--line);border-radius:16px;padding:6px;margin:6px 0 10px;background:var(--bg);animation:rbIn .25s}
.ap-toc button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;padding:9px 8px;border-radius:12px;font:600 13.5px Inter,sans-serif;color:var(--ink);cursor:pointer}
.ap-toc button.on{background:var(--tint);font-weight:800}
.ap-toc button i{flex:none;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 11px Inter;font-style:normal;background:var(--line);color:var(--ink)}
.ap-toc button.d i{background:var(--ok);color:#fff}.ap-toc button.on i{background:var(--or);color:#fff}
.ap-toc button.q i{background:var(--otint);color:var(--or)}
.ap-nx{display:block;font-size:10.5px;font-weight:600;opacity:.85;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ap-nav .btn{display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15;min-height:50px}
.ap-res{background:var(--otint);color:var(--hd);border-radius:12px;padding:8px 12px;font-size:12.5px;font-weight:700;margin:4px 0 8px;display:flex;justify-content:space-between;align-items:center}
.ap-res button{border:0;background:none;color:var(--or);font:800 12px Inter}

.rb-x{display:flex;gap:12px;align-items:stretch;padding-top:4px}
.rb-hero{position:relative;flex:0 0 42%;border-radius:16px;overflow:hidden;background:var(--tint);min-height:170px;box-shadow:0 8px 18px rgba(15,42,68,.18);cursor:zoom-in;animation:rbHero .45s cubic-bezier(.2,.8,.2,1)}
@keyframes rbHero{from{opacity:0;transform:translateX(-14px) scale(.96)}}
.rb-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.rb-hero span{position:absolute;left:0;right:0;bottom:0;padding:18px 8px 7px;font:800 12.5px Inter,sans-serif;color:#fff;background:linear-gradient(transparent,rgba(15,42,68,.85))}
.rb-hero i{position:absolute;top:6px;right:6px;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.85);color:#0F2A44;font-style:normal;font-size:13px;display:flex;align-items:center;justify-content:center}
.rb-info{flex:1;min-width:0;animation:rbIn .4s .08s both}
.rb-info .rb-g{grid-template-columns:1fr}
.rb-info .rb-p,.rb-info .rb-m{font-size:13px}
@media (min-width:560px){.rb-hero{flex-basis:36%;min-height:220px}.rb-info .rb-g{grid-template-columns:1fr 1fr}}
.rb-lb{position:fixed;inset:0;z-index:9999;background:rgba(5,15,25,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;animation:rbIn .25s}
.rb-lb img{max-width:100%;max-height:75vh;border-radius:18px;box-shadow:0 20px 50px rgba(0,0,0,.5)}
.rb-lb b{color:#fff;font:800 18px Inter,sans-serif;margin-top:12px}.rb-lb small{color:#87CEFA;margin-top:4px}

.rh{margin-top:12px;padding:12px;border-radius:16px;background:linear-gradient(160deg,rgba(135,206,250,.14),rgba(242,140,56,.08));border:1px solid rgba(135,206,250,.35);animation:rbIn .45s .12s both}
.rh-t{font:800 14px Inter,sans-serif;color:var(--hd);margin-bottom:8px}
.rh-k{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px}
.rh-k div{background:var(--card);border-radius:12px;padding:8px 10px;box-shadow:0 2px 6px rgba(15,42,68,.06)}
.rh-k i{font-style:normal;font-size:16px}.rh-k small,.rh-r small{display:block;font-size:10.5px;color:var(--mut);text-transform:uppercase;letter-spacing:.04em;font-weight:700}.rh-k b{font-size:12.5px;color:var(--ink)}
.rh-r{display:flex;gap:10px;padding:6px 0}.rh-r>i{font-style:normal;font-size:18px;flex:none;width:28px;height:28px;border-radius:9px;background:var(--card);display:flex;align-items:center;justify-content:center}
.rh-r p{margin:2px 0 0;font-size:13px;line-height:1.45;color:var(--ink)}
.rh-tree{display:flex;flex-direction:column;align-items:center;margin:6px 0 8px}
.rh-par{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center}
.rh-par span{background:#0F2A44;color:#fff;font:700 11.5px Inter,sans-serif;padding:6px 10px;border-radius:10px}
.rh-par em{font-style:normal;font:900 16px Inter;color:var(--or)}
.rh-ln{width:2px;height:14px;background:var(--or);position:relative}.rh-ln:after{content:'';position:absolute;bottom:-4px;left:-4px;border:5px solid transparent;border-top-color:var(--or)}
.rh-ch{margin-top:4px;background:linear-gradient(135deg,#F28C38,#FFB36B);color:#fff;font:800 12.5px Inter,sans-serif;padding:7px 14px;border-radius:12px;box-shadow:0 4px 10px rgba(242,140,56,.35)}
.rh-f{margin-top:8px;padding:9px 11px;border-radius:12px;background:var(--otint);font-size:12.5px;line-height:1.4;color:var(--ink)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
function card(sp,r,k){const d=D[sp];const[nm,or,ty,gb,pr,at,li,bf,im]=r;
 const av=im?`<img src="img/${im}.webp" alt="" loading="lazy">`:`<img class="sp" src="img/${d.img}.${d.img[0]==='p'?'jpg':'webp'}" alt="" loading="lazy"><i>${d.e}</i>`;
 return `<div class="rb-c" data-t="${ty}" data-q="${Tx(nm).toLowerCase()} ${Tx(or).toLowerCase()}"><button type="button" data-rbc><span class="rb-av">${av}</span><span class="rb-n"><b>${Tx(nm)}</b><span>${Tx(or)}</span></span><span style="display:flex;flex-direction:column;align-items:flex-end;gap:4px"><span class="rb-tg">${Tx(d.types[ty]||ty)}</span><span class="rb-st" title="Burkina">${stars(bf)}</span></span><span class="rb-ch">›</span></button>
 <div class="rb-d"><div class="rb-x"><div class="rb-hero" data-rbz><img src="${im?`img/${im}.webp`:`img/${d.img}.${d.img[0]==='p'?'jpg':'webp'}`}" alt="${Tx(nm)}" loading="lazy"><span>${Tx(nm)}</span><i>⤢</i></div><div class="rb-info"><div class="rb-g"><div><small>${Tx('Gabarit|Size')}</small><b>${Tx(gb)}</b></div><div><small>${Tx('Production|Output')}</small><b>${Tx(pr)}</b></div></div><div class="rb-p">${Tx(at)}</div><div class="rb-m">${Tx(li)}</div><div class="rb-bf">${Tx('Adaptation au Burkina|Fit for Burkina')} : <b style="color:var(--or)">${stars(bf)}</b> ${Tx(['','À éviter sans bons moyens|Avoid without good means','Possible avec du suivi|Possible with care','Très bien adaptée|Very well adapted'][bf])}</div></div></div>${hist(nm)}</div></div>`}
function hist(nm){const H=(window.RHIST||{})[nm.split('|')[0]];if(!H)return'';
 return `<div class="rh"><div class="rh-t">📜 ${Tx('Histoire et origines|History and origins')}</div>
 <div class="rh-k"><div><i>🌍</i><small>${Tx('Pays / région d\'origine|Country / region of origin')}</small><b>${Tx(H.o)}</b></div><div><i>📅</i><small>${Tx('Apparition|Appeared')}</small><b>${Tx(H.e)}</b></div></div>
 <div class="rh-r"><i>🧬</i><div><small>${Tx('Ancêtres et création|Ancestry and creation')}</small><p>${Tx(H.a)}</p></div></div>
 ${H.t?`<div class="rh-tree"><div class="rh-par"><span>${Tx(H.t[0])}</span><em>×</em><span>${Tx(H.t[1])}</span></div><div class="rh-ln"></div><div class="rh-ch">${Tx(nm)}</div></div>`:''}
 <div class="rh-r"><i>📖</i><div><small>${Tx('Son histoire|Its story')}</small><p>${Tx(H.h)}</p></div></div>
 <div class="rh-f">💡 <b>${Tx('Le saviez-vous ?|Did you know?')}</b> ${Tx(H.f)}</div></div>`}
function RB(sp){const d=D[sp];if(!d)return'';const ty=Object.keys(d.types);const L=d.L.slice().sort((a,b)=>b[7]-a[7]);
 return `<div data-rb="${sp}"><div class="rb-h"><img src="img/${d.img}.${d.img[0]==='p'?'jpg':'webp'}" alt=""><div><b>${d.L.length} ${Tx('races présentées|breeds covered')}</b><small>${Tx('Touchez une race pour voir sa fiche. ★★★ = très adaptée au Burkina.|Tap a breed for its sheet. ★★★ = well suited to Burkina.')}</small></div></div>
 ${ty.length>1?`<div class="rb-f"><button type="button" class="on" data-rbf="*">${Tx('Toutes|All')} (${d.L.length})</button>${ty.map(t=>`<button type="button" data-rbf="${t}">${Tx(d.types[t])} (${d.L.filter(r=>r[2]===t).length})</button>`).join('')}<button type="button" data-rbf="bf">★★★ Burkina</button></div>`:''}
 <input class="rb-s" type="search" placeholder="${Tx('Rechercher une race…|Search a breed…')}" data-rbs>
 <div class="rb-l">${L.map((r,k)=>card(sp,r,k)).join('')}</div><div class="rb-e" style="display:none">${Tx('Aucune race trouvée.|No breed found.')}</div></div>`}
window.RB=RB;
function filt(box){const f=(box.querySelector('[data-rbf].on')||{}).dataset;const t=f?f.rbf:'*';const q=(box.querySelector('[data-rbs]')||{}).value||'';let n=0;
 box.querySelectorAll('.rb-c').forEach(c=>{const ok=(t==='*'||(t==='bf'?c.querySelector('.rb-st').textContent==='★★★':c.dataset.t===t))&&(!q||c.dataset.q.includes(q.toLowerCase()));c.style.display=ok?'':'none';if(ok)n++});
 box.querySelector('.rb-e').style.display=n?'none':''}
document.addEventListener('click',e=>{const z=e.target.closest('[data-rbz]');if(z){e.stopPropagation();const im=z.querySelector('img'),lb=document.createElement('div');lb.className='rb-lb';lb.innerHTML=`<img src="${im.getAttribute('src')}" alt=""><b>${im.alt}</b><small>${Tx('Touchez pour fermer|Tap to close')}</small>`;lb.onclick=()=>lb.remove();document.body.appendChild(lb);return}
 const lbx=e.target.closest('.rb-lb');if(lbx)return;const c=e.target.closest('[data-rbc]');if(c){e.stopPropagation();const p=c.parentElement;p.classList.toggle('on');if(p.classList.contains('on'))setTimeout(()=>p.scrollIntoView({behavior:'smooth',block:'nearest'}),60);return}
 const f=e.target.closest('[data-rbf]');if(f){e.stopPropagation();const box=f.closest('[data-rb]');box.querySelectorAll('[data-rbf]').forEach(b=>b.classList.toggle('on',b===f));filt(box);return}
 const j=e.target.closest('[data-rbgo]');if(j){e.stopPropagation();const box=j.closest('[data-rball]');box.querySelector('[data-rbslot]').innerHTML=RB(j.dataset.rbgo);box.querySelectorAll('[data-rbgo]').forEach(b=>b.classList.toggle('on',b===j));return}},true);
document.addEventListener('input',e=>{const s=e.target.closest('[data-rbs]');if(s)filt(s.closest('[data-rb]'))});
/* cours concernés -> espèces */
const MAP={kc_pigeon:['pigeon'],kc_poule:['poule'],kc_pintade:['pintade','canard'],kc_chevre:['chevre'],kc_lapin:['lapin'],pigrace:['pigeon'],rpig:['pigeon'],g_loft:['pigeon'],g_lait:['pigeon'],g_vente:['pigeon'],pigcyc:['pigeon'],
 rpou:['poule','canard','pintade'],kuro:['poule'],chair:['poule'],p_pond:['poule'],r_coq:['poule'],c_loc:['poule','chevre','mouton','bovin'],c_genet:['poule','chevre'],
 canard:['canard'],pintade:['pintade'],o_cail:['pintade'],chevre:['chevre'],u_mb:['chevre','mouton'],mouton:['mouton'],u_emb:['mouton'],
 bovin:['bovin'],u_lait:['bovin','chevre'],porc:['porc'],o_porc:['porc'],lapin:['lapin'],o_lap:['lapin'],o_aul:['lapin'],
 chien:['chien'],c_garde:['chien'],pets:['chien'],pisci:['poisson'],apic:['abeille']};
window.RB_X=function(c,steps){const sp=MAP[c.id];if(!sp||steps.__rb)return steps;const add=sp.map(s=>[Tx('Toutes les races : |All breeds: ')+Tx(D[s].n)+' ('+D[s].L.length+')',RB(s)]);const out=steps.slice();let at=out.findIndex(x=>/race|breed/i.test(String(x[0]))&&!/Toutes les races/.test(String(x[0])));at=at<0?Math.min(1,out.length):at+1;out.splice(at,0,...add);out.__rb=1;return out};
function ALL(){const k=Object.keys(D);return `<div data-rball><div class="rb-sp">${k.map((s,i)=>`<button type="button" data-rbgo="${s}" class="${i?'':'on'}"><i>${D[s].e}</i>${Tx(D[s].n)}<small>${D[s].L.length}</small></button>`).join('')}</div><div data-rbslot>${RB(k[0])}</div></div>`}
window.AKRACES=function(S){const{COURS}=S;if(!COURS||COURS.find(c=>c.id==='encyc'))return;const tot=Object.values(D).reduce((a,d)=>a+d.L.length,0);
 COURS.push({id:'encyc',mod:'races',ic:'paw',t:'Encyclopédie des races|Breed encyclopedia',s:tot+' races : volailles, pigeons, ruminants, porcs, lapins, chiens, poissons, abeilles|'+tot+' breeds: poultry, pigeons, ruminants, pigs, rabbits, dogs, fish, bees',min:15,
  steps:[['Comment lire une fiche race|How to read a breed sheet',()=>`<p>${Tx('Chaque race a une fiche : origine, type (ponte, chair, lait…), gabarit, production, atouts, limites et une note d\'adaptation au Burkina (★ à ★★★).|Each breed has a sheet: origin, type (layer, meat, dairy…), size, output, strengths, limits and a Burkina fit score (★ to ★★★).')}</p><p>${Tx('Conseil d\'éleveur : une race ★★★ (locale ou rustique) pardonne les erreurs. Une race ★ produit beaucoup mais demande aliment de qualité, vaccins et abri frais.|Farmer tip: a ★★★ (local or hardy) breed forgives mistakes. A ★ breed produces a lot but needs quality feed, vaccines and cool housing.')}</p><p>${Tx('Le croisement (race améliorée × locale) est souvent le meilleur compromis au village.|Crossing (improved × local) is often the best village compromise.')}</p>`],
   ['Toutes les espèces|All species',()=>ALL()]],
  quiz:[['Une race notée ★★★ est…|A ★★★ breed is…',['Très adaptée au Burkina|Well suited to Burkina','À éviter|To avoid','Introuvable|Unavailable'],0,'Rustique et adaptée au climat.|Hardy and climate-adapted.'],
   ['Meilleure chèvre à viande au monde :|World\'s best meat goat:',['Saanen|Saanen','Boer|Boer','Angora|Angora'],1,'La Saanen est laitière, l\'Angora donne le mohair.|Saanen is dairy, Angora gives mohair.'],
   ['Race de pigeon de chair très lourde :|Very heavy meat pigeon breed:',['Culbutant|Tumbler','King|King','Paon|Fantail'],1,'Le Culbutant et le Paon sont d\'ornement.|Tumbler and Fantail are fancy breeds.'],
   ['Bovin trypanotolérant du Burkina :|Trypanotolerant cattle of Burkina:',['Holstein|Holstein','Taurin Baoulé|Baoule taurine','Charolais|Charolais'],1,'Il résiste à la maladie du sommeil des animaux.|It resists animal sleeping sickness.'],
   ['Poule qui supporte le mieux la chaleur :|Hen that copes best with heat:',['Cou nu|Naked Neck','Brahma|Brahma','Cochin|Cochin'],0,'Moins de plumes = moins de chaleur.|Fewer feathers = less heat.']]});
};
})();
