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
  return ''; // missing image: render nothing; empty frames are hidden by CSS (:empty)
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

export function page({ path: p, title, description, current = '', body, jsonld = [], crumbs = null, noindex = false, ogType = 'website', ogImage = null, tone = 'bleu' }) {
  const og = ogImage || { url: SITE + '/og-image.png?v=' + assetVersion('og-image.png'), w: 1200, h: 630, alt: 'Kramer Services — Instagram, site internet et Google Maps pour les commerces de Paris' };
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
<link rel="icon" href="/favicon.ico?v=${assetVersion('favicon.ico')}" sizes="32x32">
<link rel="icon" href="/favicon.svg?v=${assetVersion('favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=${assetVersion('apple-touch-icon.png')}">
<link rel="manifest" href="/site.webmanifest?v=${assetVersion('site.webmanifest')}">
<link rel="preload" href="/fonts/bricolage.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css?v=${assetVersion('site.css')}">
<meta name="theme-color" content="#F5F0E6">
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
<body class="t-${tone}">
<a class="skip" href="#contenu">Aller au contenu</a>
<header class="site-head">
  <div class="wrap">
    <a class="brand" href="/" aria-label="Kramer Services, accueil">Kramer Services<span class="dot">.</span></a>
    <nav class="nav" aria-label="Navigation principale">${navLinks}<a class="btn small" href="/contact/">Prendre rendez-vous <span class="arr">→</span></a></nav>
    <details class="menu"><summary>Menu</summary><div class="menu-panel">${navLinks}<a class="btn small" href="/contact/">Prendre rendez-vous →</a></div></details>
  </div>
</header>
<main id="contenu">
${crumbs ? '' : ''}${body}
</main>
<footer class="foot">
  <div class="wrap">
    <a class="foot-mark" href="/" aria-label="Kramer Services, accueil">Kramer Services<span class="dot">.</span></a>
    <div class="foot-grid">
      <div>
        <h4>Kramer Services</h4>
        <p>Instagram, site internet et fiche Google Maps pour les commerces de quartier. ${AREA}.</p>
        <p><a data-mail href="#">${EMAIL_USER} [at] ${EMAIL_DOMAIN}</a>${PHONE ? `<br><a href="tel:${PHONE}">${PHONE_DISPLAY}</a>` : ''}${INSTAGRAM ? `<br><a href="https://www.instagram.com/${INSTAGRAM}/" rel="me">@${INSTAGRAM}</a>` : ''}</p>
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
      <div><h4>La maison</h4><ul>
        <li><a href="/realisations/">Réalisations</a></li>
        <li><a href="/a-propos/">À propos</a></li>
        <li><a href="/journal/">Journal</a></li>
        <li><a href="/contact/">Contact</a></li>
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
  // Stagger siblings that reveal together
  if(!calm)document.querySelectorAll('.rv').forEach(function(el){var p=el.parentNode,k=[].slice.call(p.children).filter(function(c){return c.classList.contains('rv');}).indexOf(el);if(k>0)el.style.setProperty('--rv-d',Math.min(k,6)*80+'ms');});
  var reveal=function(x){x.classList.add('in');};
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

// Page opening. With tone (rouge | bleu | jaune | ink) it becomes a full-bleed colour block.
export const phero = ({ crumbs, kicker, h1, lede, extra = '', art = '', tone = '', price = '' }) => `<section class="phero${tone ? ' blk b-' + tone : ''}${art ? ' has-art' : ''}"><div class="wrap">
  ${crumbs ? crumbsHtml(crumbs) : ''}
  ${kicker ? `<p class="kicker">${kicker}</p>` : ''}
  <h1>${h1}</h1>
  <div class="phero-row">
    <div>${lede ? `<p class="lede">${lede}</p>` : ''}${extra}</div>
    ${art || price ? `<div class="phero-art">${price ? `<p class="phero-price"><small>À partir de</small>${price}</p>` : ''}${art}</div>` : ''}
  </div>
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

export const NOTE_ARROW = '<svg class="note-arrow" viewBox="0 0 60 40" aria-hidden="true"><path d="M4 6c12 2 26 8 34 18M38 24c-1-5-1-8 0-12M38 24c-5-1-9-1-13 0"/></svg>';
export const ticks = items => `<ul class="ticks">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

export const ctaBand = (h = 'Parlons de votre commerce.', p = 'Un premier rendez-vous de vingt minutes, chez vous, sans engagement. Vous repartez avec trois idées concrètes, que vous travailliez avec moi ou non.') =>
  `<section class="cta-band"><div class="wrap">
  <p class="kicker">Rendez-vous</p>
  <h2>${h}</h2>
  ${PHONE ? `<div class="tel-wrap"><a class="cta-tel" href="tel:${PHONE}">${PHONE_DISPLAY}</a><span class="mnote note-tel" aria-hidden="true"><svg class="note-arrow" viewBox="0 0 60 40" aria-hidden="true"><path d="M4 6c12 2 26 8 34 18M38 24c-1-5-1-8 0-12M38 24c-5-1-9-1-13 0"/></svg>c'est moi qui réponds</span></div>` : ''}
  <div class="cta-row"><p>${p}</p><div class="btns"><a class="btn" href="/contact/">Prendre rendez-vous <span class="arr">→</span></a><a class="btn line" data-mail href="#">${EMAIL_USER} [at] ${EMAIL_DOMAIN}</a></div></div>
</div></section>`;
