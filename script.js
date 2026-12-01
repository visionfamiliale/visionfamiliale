(function(){
var P=['01 98 60 27 87','01 96 12 39 44','01 40 78 75 69','01 43 34 87 48'];
var E='visionfamiliale.sergio@gmail.com';
var WA='2290198602787'; // TODO: remplacer par le numéro WhatsApp confirmé (indicatif + numéro, sans espaces)
var FORM_ENDPOINT=''; // TODO: URL Formspree (ex. https://formspree.io/f/xxxx) ; vide = envoi par e-mail (mailto)
var d=function(n){return n.replace(/\s/g,'')};
var N=[['index.html','Accueil'],['services.html','Services'],['realisations.html','Réalisations'],['a-propos.html','À propos'],['contact.html','Contact']];
var cur=location.pathname.split('/').pop()||'index.html';
var wa='https://wa.me/'+WA+'?text='+encodeURIComponent('Bonjour Vision Familiale, je souhaite un devis.');
document.querySelectorAll('[data-wa]').forEach(function(a){a.href=wa;a.target='_blank';a.rel='noopener'});
var d2=function(p){return 'tel:+229'+d(p)};
var so=function(){return '<a class="so" href="#" aria-label="Facebook">f</a><a class="so" href="#" aria-label="LinkedIn">in</a><a class="so" href="#" aria-label="YouTube">▶</a><a class="so" href="#" aria-label="TikTok">♪</a>'};
var hd=document.getElementById('hd');
if(hd)hd.innerHTML='<div class="top"><div class="wrap"><div><a href="'+d2(P[0])+'">☎ +229 '+P[0]+'</a><a href="mailto:'+E+'">✉ '+E+'</a></div><div><a href="services.html#autres">Formation informatique</a>'+so()+'</div></div></div><div class="wrap bar"><a href="index.html"><img src="img/logo.png" alt="Vision Familiale" width="140" height="44"></a><button class="burger" aria-label="Ouvrir le menu" aria-expanded="false">☰</button><nav class="nav" aria-label="Navigation principale">'+N.map(function(n){return '<a href="'+n[0]+'"'+(n[0]===cur?' class="on" aria-current="page"':'')+'>'+n[1]+'</a>'}).join('')+'<a class="btn" href="contact.html">Demander un devis</a></nav></div>';
var nav=hd&&hd.querySelector('.nav'),bg=hd&&hd.querySelector('.burger');
if(bg)bg.onclick=function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.textContent=o?'✕':'☰'};
var ft=document.getElementById('ft');
if(ft)ft.innerHTML='<div class="wrap"><div class="grid g4"><div><img src="img/logo.png" alt="Vision Familiale" width="140" height="48"><a class="btn y" href="contact.html">DEMANDER UN DEVIS</a><a class="btn y" href="contact.html">NOUS CONTACTER</a></div><div><h3>À PROPOS</h3><a href="a-propos.html">Présentation</a><a href="services.html">Nos services</a><a href="realisations.html">Réalisations</a><a href="a-propos.html#equipe">Notre équipe</a><a href="services.html#faq">FAQ</a></div><div><h3>SIÈGE</h3><p><span class="ico">⌖</span>Bénin [adresse à compléter]</p><a href="'+d2(P[1])+'"><span class="ico">☎</span>+229 '+P[1]+'</a><a href="mailto:'+E+'"><span class="ico">✉</span>'+E+'</a></div><div><h3>SERVICE CLIENT</h3><a href="'+wa+'" target="_blank" rel="noopener"><span class="ico">✆</span>+229 '+P[0]+' (WhatsApp)</a><a href="'+d2(P[2])+'"><span class="ico">☎</span>+229 '+P[2]+'</a><a href="'+d2(P[3])+'"><span class="ico">☎</span>+229 '+P[3]+'</a><div>'+so().replace(/class="so"/g,'class="so"')+'</div></div></div><div class="useful"><h3>LIENS UTILES</h3><a href="services.html#graphisme">GRAPHISME</a>|<a href="services.html#reseau">RÉSEAU INFORMATIQUE</a>|<a href="services.html#genie-civil">GÉNIE CIVIL</a>|<a href="services.html#autres">AUTRES SERVICES</a>|<a href="contact.html">CONTACT</a></div></div><div class="fbar"><div class="wrap"><span>© 2026 Vision Familiale. Tous droits réservés.</span><span><a href="a-propos.html#legal">Mentions légales</a> | RCCM RB/ABY/25 A 33812 | IFU 0202552474639</span></div></div>';
var f=document.createElement('div');f.className='fab';
f.innerHTML='<a class="fb" href="'+d2(P[0])+'" aria-label="Appeler">☎</a><a class="fb wa" href="'+wa+'" target="_blank" rel="noopener" aria-label="WhatsApp">✆</a><a class="fb up" href="#" aria-label="Haut de la page">↑</a>';
document.body.appendChild(f);
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('[data-count]').forEach(function(c){var n=parseInt(c.dataset.count,10);if(!n){c.textContent='[__]';return}if(rm){c.textContent=n;return}c.textContent='0';var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();var s=null;(function st(t){s=s||t;var p=Math.min((t-s)/1500,1);c.textContent=Math.round(n*p).toLocaleString('fr-FR');if(p<1)requestAnimationFrame(st)})(performance.now())}});o.observe(c)});
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
var fl=document.querySelector('.filters');
if(fl){fl.onclick=function(e){var b=e.target.closest('button');if(!b)return;fl.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});document.querySelectorAll('.work-item').forEach(function(w){w.hidden=!(b.dataset.f==='all'||w.dataset.c===b.dataset.f)})}}
var lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');document.body.appendChild(lb);
var closeLb=function(){lb.classList.remove('open');lb.innerHTML=''};
document.querySelectorAll('.work').forEach(function(w){w.onclick=function(){var im=w.querySelector('img'),t=w.querySelector('h3').textContent;lb.innerHTML='<div><button aria-label="Fermer">✕</button>'+(im?'<img src="'+im.src+'" alt="'+(im.alt||t)+'">':'<div class="ph">'+t+'</div>')+'<p>'+t+'</p></div>';lb.classList.add('open');lb.querySelector('button').focus()}});
lb.onclick=function(e){if(e.target===lb||e.target.tagName==='BUTTON')closeLb()};
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb()});
var fm=document.getElementById('devis');
if(fm)fm.onsubmit=function(e){e.preventDefault();var v=function(n){return fm.elements[n].value.trim()},bad=0;
function er(n,m){fm.querySelector('[data-e="'+n+'"]').textContent=m;if(m)bad=1}
er('nom',v('nom').length<2?'Merci d’indiquer votre nom.':'');
er('tel',d(v('tel')).replace(/\D/g,'').length<8?'Entrez un numéro de téléphone valide.':'');
er('email',v('email')&&!/^\S+@\S+\.\S+$/.test(v('email'))?'Adresse e-mail invalide.':'');
er('service',!v('service')?'Choisissez un service.':'');
er('message',v('message').length<5?'Décrivez brièvement votre besoin.':'');
if(bad)return;
var body='Nom : '+v('nom')+'\nTéléphone : '+v('tel')+'\nEmail : '+v('email')+'\nService : '+v('service')+'\n\n'+v('message');
var ok=function(){var o=document.getElementById('ok');o.style.display='block';o.focus();fm.reset()};
if(FORM_ENDPOINT){fetch(FORM_ENDPOINT,{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},body:JSON.stringify({nom:v('nom'),telephone:v('tel'),email:v('email'),service:v('service'),message:v('message')})}).then(function(r){r.ok?ok():location.href='mailto:'+E+'?subject='+encodeURIComponent('Demande de devis')+'&body='+encodeURIComponent(body)})}
else{location.href='mailto:'+E+'?subject='+encodeURIComponent('Demande de devis – '+v('service'))+'&body='+encodeURIComponent(body);ok()}};
})();
