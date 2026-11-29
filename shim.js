/* Mon Élevage – version autonome : stockage local sur le téléphone */
(function(){
var P='me_db:';
function rd(k){try{var v=localStorage.getItem(P+k);return v?JSON.parse(v):null}catch(e){return null}}
function wr(k,v){try{localStorage.setItem(P+k,JSON.stringify(v))}catch(e){console.warn('stockage plein',e)}}
function snap(k){var v=rd(k);return{exists:v!=null,data:function(){return v==null?undefined:JSON.parse(JSON.stringify(v))},metadata:{fromCache:false,hasPendingWrites:false}}}
var subs={};
function doc(k){return{
 get:function(){return Promise.resolve(snap(k))},
 set:function(v){wr(k,v);return Promise.resolve()},
 update:function(v){var o=rd(k)||{};for(var x in v)o[x]=v[x];wr(k,o);return Promise.resolve()},
 delete:function(){try{localStorage.removeItem(P+k)}catch(e){}return Promise.resolve()},
 onSnapshot:function(cb){setTimeout(function(){cb(snap(k))},0);return function(){}}
}}
var db={doc:doc};
var user={id:function(){return Promise.resolve('local')},canEdit:function(){return Promise.resolve(true)}};
var downloads={save:function(o){var a=document.createElement('a');a.href=URL.createObjectURL(o.data);a.download=o.filename||'export';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000);return Promise.resolve()}};
window.claude={use:function(n){return Promise.resolve(n==='db'?db:n==='user'?user:n==='downloads'?downloads:null)}};
})();
