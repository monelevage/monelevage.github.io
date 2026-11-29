(function(){
var dp=null;
function L(){try{return localStorage.getItem('elev_lang')||'fr'}catch(e){return'fr'}}
function sa(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}
function ios(){return/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function hide(){try{sessionStorage.setItem('me_inst_x','1')}catch(e){}var b=document.getElementById('meInst');if(b)b.remove()}
function show(){if(sa()||document.getElementById('meInst'))return;try{if(sessionStorage.getItem('me_inst_x'))return}catch(e){}
 var fr=L()!=='en',b=document.createElement('div');b.id='meInst';
 b.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:9999;background:linear-gradient(135deg,#D97757,#E8936F);color:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 8px 24px rgba(0,0,0,.25);display:flex;align-items:center;gap:10px;font:600 14px system-ui,sans-serif';
 b.innerHTML='<span style="font-size:24px">📲</span><span style="flex:1">'+(fr?'Installer l’application Mon Élevage':'Install the Mon Élevage app')+'</span><button id="meInstGo" style="border:0;background:#fff;color:#D97757;font-weight:800;border-radius:10px;padding:8px 12px">'+(fr?'Installer':'Install')+'</button><button id="meInstX" style="border:0;background:transparent;color:#fff;font-size:18px">✕</button>';
 document.body.appendChild(b);
 document.getElementById('meInstX').onclick=hide;
 document.getElementById('meInstGo').onclick=async function(){if(dp){dp.prompt();await dp.userChoice;dp=null;hide();return}
  alert(ios()?(fr?'Sur iPhone : touchez le bouton Partager ⬆️ en bas de Safari, puis « Sur l’écran d’accueil », puis Ajouter.':'On iPhone: tap Share ⬆️ in Safari, then "Add to Home Screen", then Add.'):(fr?'Dans Chrome : menu ⋮ en haut à droite, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».':'In Chrome: ⋮ menu at the top right, then "Install app" or "Add to Home screen".'))};
}
addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;show()});
addEventListener('appinstalled',hide);
setTimeout(show,2500);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
})();
