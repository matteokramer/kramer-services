import { createHash } from 'node:crypto';
// Shared layout: <head>, header, footer, structured data, image helper.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, NAME, YEAR, EMAIL_USER, EMAIL_DOMAIN, PHONE, PHONE_DISPLAY, INSTAGRAM, AREA, LEGAL, PRICES } from './config.mjs';
import { IMAGES } from './images.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Cache-busting: a short hash of a local asset's contents, so its URL changes only when the file does.
const _versions = {};
export const assetVersion = f => _versions[f] ??= createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8);
export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const RATIO = r => { const [a, b] = r.split(':').map(Number); return [a, b]; };

// <img> if the file exists in /images, otherwise a neutral placeholder of the right shape.
export function img(name, { eager = false, cls = '', sizes = '100vw', alt } = {}) {
  const meta = IMAGES[name];
  if (!meta) throw new Error('Unknown image ' + name);
  const [w, h] = meta.size.split('x').map(s => parseInt(s, 10));
  const a = alt ?? (meta.decorative ? '' : meta.alt);
  for (const ext of ['webp', 'jpg', 'jpeg', 'png']) {
    const f = path.join(ROOT, 'images', `${name}.${ext}`);
    if (fs.existsSync(f)) {
      return `<img src="/images/${name}.${ext}" width="${w}" height="${h}" alt="${esc(a)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''} sizes="${sizes}">`;
    }
  }
  const [rw, rh] = RATIO(meta.ratio);
  const label = process.env.KS_DEV ? ` data-label="${name}"` : '';
  return `<span class="ph${cls ? ' ' + cls : ''}" style="aspect-ratio:${rw}/${rh}" role="${a ? 'img' : 'presentation'}"${a ? ` aria-label="${esc(a)}"` : ''}${label}></span>`;
}

export const NAV = [
  ['instagram', 'Instagram', '/instagram/'],
  ['site', 'Site internet', '/site-internet/'],
  ['maps', 'Google Maps', '/google-maps/'],
  ['tarifs', 'Tarifs', '/tarifs/'],
  ['realisations', 'Réalisations', '/realisations/'],
  ['a-propos', 'À propos', '/a-propos/'],
];

// The 20 arrondissements, used in structured data and on the contact page
export const ARRONDISSEMENTS = [['1er', '75001'], ...Array.from({ length: 19 }, (_, i) => [`${i + 2}e`, `750${String(i + 2).padStart(2, '0')}`])];

export const ORG = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': SITE + '/#business',
  name: NAME,
  url: SITE + '/',
  logo: SITE + '/favicon.svg',
  image: SITE + '/og-image.png',
  description: 'Création et gestion de comptes Instagram, sites internet vitrines et fiches Google Maps pour les commerces de proximité à Paris.',
  founder: { '@type': 'Person', '@id': SITE + '/a-propos/#matteo', name: LEGAL.owner, url: SITE + '/a-propos/', jobTitle: 'Fondateur', knowsLanguage: ['fr', 'en'] },
  areaServed: [{ '@type': 'City', name: 'Paris', sameAs: 'https://www.wikidata.org/wiki/Q90' },
    ...ARRONDISSEMENTS.map(([n, cp]) => ({ '@type': 'AdministrativeArea', name: `Paris ${n} arrondissement`, postalCode: cp })),
    { '@type': 'AdministrativeArea', name: 'Hauts-de-Seine' }, { '@type': 'AdministrativeArea', name: 'Seine-Saint-Denis' }, { '@type': 'AdministrativeArea', name: 'Val-de-Marne' }],
  email: `${EMAIL_USER}@${EMAIL_DOMAIN}`,
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'La carte Kramer Services', itemListElement: [
    ['Fiche Google Maps', '/google-maps/', PRICES.maps], ['Instagram, mise en place', '/instagram/', PRICES.igSetup], ['Gestion Instagram Essentiel (par mois)', '/instagram/', PRICES.igEssentiel],
    ['Site internet vitrine', '/site-internet/', PRICES.site], ['Pack Lancement', '/tarifs/', PRICES.pack],
  ].map(([name, href, price]) => ({ '@type': 'Offer', priceCurrency: 'EUR', price: String(price), itemOffered: { '@type': 'Service', name, url: SITE + href } })) },
  address: { '@type': 'PostalAddress', addressLocality: 'Paris', postalCode: '75005', addressCountry: 'FR' },
  priceRange: '€€',
  knowsLanguage: ['fr', 'en'],
  ...(PHONE ? { telephone: PHONE } : {}),
  ...(INSTAGRAM ? { sameAs: ['https://www.instagram.com/' + INSTAGRAM + '/'] } : {}),
};

export function page({ path: p, title, description, current = '', body, jsonld = [], crumbs = null, noindex = false, ogType = 'website', ogImage = null }) {
  const og = ogImage || { url: SITE + '/og-image.png', w: 1200, h: 630, alt: 'Kramer Services — Instagram, site internet et Google Maps pour les commerces de Paris' };
  const url = SITE + p;
  const ld = [...jsonld];
  if (crumbs) ld.push({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [['Accueil', '/'], ...crumbs].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + href })),
  });
  const navLinks = NAV.map(([id, label, href]) => `<a href="${href}"${current === id ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex,follow">' : '<meta name="robots" content="index,follow,max-image-preview:large">'}
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css?v=${assetVersion('site.css')}">
<meta name="theme-color" content="#F5EFE4">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og.url}">
<meta property="og:image:width" content="${og.w}">
<meta property="og:image:height" content="${og.h}">
<meta property="og:image:alt" content="${esc(og.alt)}">
<meta name="twitter:card" content="summary_large_image">
${ld.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="site-head">
  <div class="wrap">
    <a class="brand" href="/" aria-label="Kramer Services, accueil">Kramer <i>Services</i> <small>Paris</small></a>
    <nav class="nav" aria-label="Navigation principale">${navLinks}<a class="btn small" href="/contact/">Prendre rendez-vous <span class="arr">→</span></a></nav>
    <details class="menu"><summary>Menu</summary><div class="menu-panel">${navLinks}<a class="btn small" href="/contact/">Prendre rendez-vous →</a></div></details>
  </div>
</header>
<main id="contenu">
${crumbs ? '' : ''}${body}
</main>
<footer class="foot">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="brand" href="/">Kramer <i>Services</i></a>
        <p>Instagram, site internet et fiche Google Maps pour les commerces de quartier. ${AREA}.</p>
        <p><a data-mail href="#">${EMAIL_USER} [at] ${EMAIL_DOMAIN}</a>${PHONE ? `<br><a href="tel:${PHONE}">${PHONE_DISPLAY}</a>` : ''}</p>
        ${croquis('velo', { w: 150, cls: 'foot-croq' })}
      </div>
      <div><h4>Services</h4><ul>
        <li><a href="/instagram/">Gestion Instagram</a></li>
        <li><a href="/site-internet/">Site internet vitrine</a></li>
        <li><a href="/google-maps/">Fiche Google Maps</a></li>
        <li><a href="/tarifs/">Tarifs</a></li>
      </ul></div>
      <div><h4>Pour qui</h4><ul>
        <li><a href="/pour/restaurants-et-cafes/">Restaurants et cafés</a></li>
        <li><a href="/pour/boutiques-et-createurs/">Boutiques et créateurs</a></li>
        <li><a href="/pour/beaute-et-bien-etre/">Beauté et bien-être</a></li>
        <li><a href="/pour/artisans-et-commerces-de-quartier/">Artisans et commerces</a></li>
      </ul></div>
      <div><h4>Kramer Services</h4><ul>
        <li><a href="/realisations/">Réalisations</a></li>
        <li><a href="/a-propos/">À propos</a></li>
        <li><a href="/journal/">Journal</a></li>
        <li><a href="/contact/">Contact</a></li>
        ${INSTAGRAM ? `<li><a href="https://www.instagram.com/${INSTAGRAM}/" rel="me">Instagram</a></li>` : ''}
      </ul></div>
    </div>
    <div class="foot-base">
      <span>© ${YEAR} ${NAME} · ${LEGAL.owner}, ${LEGAL.form}</span>
      <span><a href="/mentions-legales/">Mentions légales</a> · <a href="/confidentialite/">Confidentialité</a> · Sans cookies</span>
    </div>
  </div>
</footer>
<script>
(function(){
  var E='${EMAIL_USER}'+'@'+'${EMAIL_DOMAIN.split('.')[0]}'+'.'+'${EMAIL_DOMAIN.split('.').slice(1).join('.')}';
  document.querySelectorAll('[data-mail]').forEach(function(a){a.href='mailto:'+E;if(!a.children.length)a.textContent=E;});document.querySelectorAll('[data-mail-text]').forEach(function(t){t.textContent=E;});
  var f=document.getElementById('demande');
  if(f)f.addEventListener('submit',function(e){e.preventDefault();
    var v=function(n){var el=f.elements[n];return el?el.value.trim():'';};
    var s=[].slice.call(f.querySelectorAll('input[type=checkbox]:checked')).map(function(i){return '- '+i.value;});
    var b='Bonjour,\\n\\n'+(s.length?'Je suis intéressé(e) par :\\n'+s.join('\\n')+'\\n\\n':'')+(v('message')?v('message')+'\\n\\n':'')+
      'Nom : '+v('nom')+'\\nCommerce : '+v('commerce')+'\\nAdresse / arrondissement : '+v('quartier')+'\\nTéléphone : '+v('tel')+'\\n\\nMerci,\\n'+v('nom');
    location.href='mailto:'+E+'?subject='+encodeURIComponent('Demande de rendez-vous'+(v('commerce')?' — '+v('commerce'):''))+'&body='+encodeURIComponent(b);
  });
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var head=document.querySelector('.site-head'),st=function(){head.classList.toggle('scrolled',scrollY>12);};st();addEventListener('scroll',st,{passive:true});
  if(!calm){
    // Headlines: wrap each word so it can rise into place
    document.querySelectorAll('.hero h1,.phero h1,.sec-head h2,.cta-band h2,.manifesto,.case h3').forEach(function(h){
      var i=0,walk=function(n){[].slice.call(n.childNodes).forEach(function(c){
        if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\\s+)/).forEach(function(t){
          if(!t)return;if(/^\\s+$/.test(t)){f.appendChild(document.createTextNode(t));return;}
          var w=document.createElement('span'),s=document.createElement('span');w.className='w';s.style.setProperty('--i',i++);s.textContent=t;w.appendChild(s);f.appendChild(w);});
          c.parentNode.replaceChild(f,c);}
        else if(c.nodeType===1)walk(c);});};
      walk(h);h.classList.add('split-words');if(!h.classList.contains('rv')&&!h.closest('.rv'))h.classList.add('rv');
    });
    // Stagger siblings that reveal together
    document.querySelectorAll('.rv').forEach(function(el){var p=el.parentNode,k=[].slice.call(p.children).filter(function(c){return c.classList.contains('rv');}).indexOf(el);if(k>0)el.style.setProperty('--rv-d',Math.min(k,6)*90+'ms');});
    // Magnetic main buttons (mouse only)
    if(matchMedia('(pointer:fine)').matches)document.querySelectorAll('.hero .btn,.cta-band .btn').forEach(function(b){b.classList.add('mag');
      b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.28)+'px)';});
      b.addEventListener('pointerleave',function(){b.style.transform='';});});
  }
  // Count up numbers marked data-count
  var count=function(el){var to=+el.getAttribute('data-count'),t0=null,fmt=function(n){return Math.round(n).toLocaleString('fr-FR').replace(/\\u202f|\\u00a0/g,' ');};
    if(calm){el.textContent=fmt(to);return;}var step=function(t){t0=t0||t;var k=Math.min((t-t0)/1600,1);el.textContent=fmt(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step);};requestAnimationFrame(step);};
  var reveal=function(x){x.classList.add('in');x.querySelectorAll&&x.querySelectorAll('[data-count]').forEach(count);if(x.hasAttribute&&x.hasAttribute('data-count'))count(x);};
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){reveal(x.target);io.unobserve(x.target);}});},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});}
  else document.querySelectorAll('.rv').forEach(reveal);
  // Croquis: load the ink mask shortly before it scrolls into view
  var cq=document.querySelectorAll('.croq');
  if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('ld');io2.unobserve(x.target);}});},{rootMargin:'400px 0px'});cq.forEach(function(e){io2.observe(e);});}
  else cq.forEach(function(e){e.classList.add('ld');});
})();
</script>
</body>
</html>
`;
}

// ---------- Reusable blocks ----------
export const crumbsHtml = list => `<nav class="crumbs" aria-label="Fil d'Ariane"><a href="/">Accueil</a>${list.map(([n, h], i) => i === list.length - 1 ? `<span>/</span>${n}` : `<span>/</span><a href="${h}">${n}</a>`).join('')}</nav>`;

export const phero = ({ crumbs, kicker, h1, lede, extra = '', art = '' }) => `<section class="phero${art ? ' has-art' : ''}"><div class="wrap">
  ${crumbs ? crumbsHtml(crumbs) : ''}
  ${art ? '<div class="phero-grid"><div>' : ''}
  ${kicker ? `<p class="kicker">${kicker}</p>` : ''}
  <h1>${h1}</h1>
  ${lede ? `<p class="lede">${lede}</p>` : ''}
  ${extra}
  ${art ? `</div><div class="phero-art">${art}</div></div>` : ''}
</div></section>`;

// Ink scribble illustration, drawn as a CSS mask so the ink takes the section colour.
// Decorative: aria-hidden, fixed width + aspect-ratio (no layout shift), mask loaded when near the viewport.
export function croquis(name, { w = 180, cls = '', blob = false } = {}) {
  const meta = IMAGES['croquis/croquis-' + name];
  if (!meta) throw new Error('Unknown croquis ' + name);
  const [iw, ih] = meta.size.split('x').map(s => parseInt(s, 10));
  return `<span class="croq rv${blob ? ' blob' : ''}${cls ? ' ' + cls : ''}" aria-hidden="true" style="--w:${w}px;--ar:${iw}/${ih};--src:url(/images/croquis/croquis-${name}.png)"><i></i></span>`;
}

export const faqHtml = items => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}</summary><div class="ans"><p>${a}</p></div></details>`).join('')}</div>`;
export const faqLd = items => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q.replace(/<[^>]+>/g, ''), acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })),
});

export const ticks = items => `<ul class="ticks">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

export const ctaBand = (h = 'Parlons de <span class="accent">votre</span> commerce.', p = 'Un premier rendez-vous de vingt minutes, chez vous, sans engagement. Vous repartez avec trois idées concrètes, que vous travailliez avec moi ou non.') =>
  `<section class="sec" style="padding-bottom:0"><div class="wrap"><div class="cta-band rv">
  <div><h2>${h}</h2><p>${p}</p></div>
  <div class="btns"><a class="btn" href="/contact/">Prendre rendez-vous <span class="arr">→</span></a><a class="btn ghost" href="/tarifs/">Voir les tarifs</a></div>
</div></div></section>`;

export const phone = (opts = {}) => {
  const eager = h => h.replace(' loading="lazy"', '');
  const grid = Array.from({ length: 9 }, (_, i) => eager(img('feed-0' + (i + 1), { sizes: '110px' }))).join('');
  // Second copy of the grid, shown as the feed scrolls by itself (decorative)
  const grid2 = [6, 3, 8, 1, 9, 4, 2, 7, 5, 3, 1, 6, 8, 5, 2, 9, 7, 4].map(n => eager(img('feed-0' + n, { sizes: '110px', alt: '' }))).join('');
  return `<div class="phone-wrap" aria-label="Exemple de compte Instagram pour une boulangerie" role="img">
  <div class="phone"><div class="phone-screen"><div class="phone-notch"></div><div class="ig-scroll">
    <div class="ig-top"><div class="ig-avatar">${img('feed-avatar', { sizes: '60px' })}</div>
      <div class="ig-stats"><span><b data-count="148">148</b>publications</span><span><b data-count="2431">2 431</b>abonnés</span><span><b data-count="312">312</b>suivi(e)s</span></div></div>
    <div class="ig-bio"><b>Maison Lune · Boulangerie</b><br>Levain, viennoiseries &amp; tartes du jour<br>📍 Paris 11e · 7h–20h, fermé lundi<br><span style="color:#2a4f8f">Commandes pour le week-end ↓</span></div>
    <div class="ig-hl"><span>Le pain</span><span>Tartes</span><span>Horaires</span><span>Avis</span></div>
    <div class="ig-grid">${grid}</div>
    <div class="ig-grid" aria-hidden="true" style="margin-top:2px">${grid2}</div>
  </div></div></div>
  ${opts.tags === false ? '' : `<div class="phone-tag r"><b>Exemple</b>compte imaginé pour<br>une boulangerie du 11e</div><div class="phone-tag"><b>9</b>photos prêtes pour le lancement</div>`}
</div>`;
};
