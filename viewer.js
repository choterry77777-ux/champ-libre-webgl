'use strict';
const el=id=>document.getElementById(id);
let n=0;
function show(){
 const en=location.hash==='#en',lang=en?'en':'fr';
 document.documentElement.lang=lang;
 el('lang').textContent=en?'FR':'EN';
 el('caption').textContent='Champ libre · '+(en?'Screen previews':'Aperçu en images');
 el('contact').textContent=en?'Request a quote ↗':'Demander un devis ↗';
 el('prev').ariaLabel=en?'Previous':'Précédent';
 el('next').ariaLabel=en?'Next':'Suivant';
 el('count').textContent='0'+(n+1)+' / 03';
 el('mobile').srcset=lang+'-m'+n+'.jpg';
 el('screen').src=lang+'-w'+n+'.jpg';
 el('screen').alt='Champ libre · '+(n+1)+' / 3';
}
function step(d){n=(n+d+3)%3;show()}
el('prev').onclick=()=>step(-1);
el('next').onclick=()=>step(1);
el('lang').onclick=()=>{location.hash=location.hash==='#en'?'fr':'en'};
window.onhashchange=show;
window.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
show();
