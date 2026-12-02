// Google Analytics solo tras aceptar cookies (LSSI/AEPD). "ck" = y (acepta) | n (rechaza).
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments)}
gtag('js', new Date());

function ckGet(){try{return localStorage.getItem('ck')}catch(e){return null}}
function ckSet(v){try{localStorage.setItem('ck',v)}catch(e){}}
function gaLoad(){
  var s=document.createElement('script');s.async=true;
  s.src='https://www.googletagmanager.com/gtm.js?id=GTM-THZVMR7D';
  document.head.appendChild(s);
}

(function(){
  var c=ckGet();
  if(c==='y') return gaLoad();
  if(c==='n') return;
  var b=document.createElement('div');
  b.setAttribute('role','region');b.setAttribute('aria-label','Aviso de cookies');
  b.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;z-index:999;max-width:560px;margin:auto;background:#141416;color:#f2f0ea;border:1px solid #26262a;padding:16px 18px;font:15px/1.5 Inter,system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:12px;align-items:center;box-shadow:0 8px 30px rgba(0,0,0,.5)';
  b.innerHTML='<span style="flex:1 1 260px">Uso cookies de Google Analytics para saber cuánta gente visita la web. Solo si aceptas.</span>'+
    '<button data-v="n" style="background:none;color:#f2f0ea;border:1px solid #9a978f;padding:10px 16px;font:inherit;cursor:pointer">Rechazar</button>'+
    '<button data-v="y" style="background:#ff3b30;color:#fff;border:0;padding:10px 16px;font:inherit;font-weight:800;cursor:pointer">Aceptar</button>';
  b.onclick=function(e){
    var v=e.target.getAttribute('data-v'); if(!v) return;
    ckSet(v); b.remove(); if(v==='y') gaLoad();
  };
  document.body.appendChild(b);
})();
