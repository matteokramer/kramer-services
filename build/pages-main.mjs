import { page, img, phero, faqHtml, faqLd, ticks, ctaBand, croquis, ORG, ARRONDISSEMENTS, ROOT, NOTE_ARROW } from './layout.mjs';
import { PRICES as P, eur, SITE, PHONE, PHONE_DISPLAY, INSTAGRAM } from './config.mjs';
import { readsHtml } from './pages-more.mjs';
import fs from 'node:fs';
import path from 'node:path';

const QUARTIERS = ['Le Marais', 'Montmartre', 'Batignolles', 'Canal Saint-Martin', 'Belleville', 'Oberkampf', 'Saint-Germain', 'Butte-aux-Cailles', 'Bastille', 'Pigalle', 'Charonne', 'Vincennes', 'Montreuil', 'Boulogne'];

const QUARTIERS_PAR_ARR = ['Louvre, Les Halles, Palais-Royal', 'Sentier, Montorgueil, Bourse', 'Haut-Marais, Arts-et-Métiers', 'Marais, Île Saint-Louis, Beaubourg', 'Quartier latin, Mouffetard, Jardin des Plantes', 'Saint-Germain-des-Prés, Odéon', 'Gros-Caillou, rue Cler', 'Madeleine, Europe', 'Martyrs, Grands Boulevards', 'Canal Saint-Martin, Faubourg Saint-Denis', 'Oberkampf, Bastille, Charonne', 'Aligre, Bercy, Daumesnil', 'Butte-aux-Cailles, Gobelins', 'Montparnasse, Daguerre, Alésia', 'Commerce, Convention, Vaugirard', 'Passy, Auteuil', 'Batignolles, Ternes, Épinettes', 'Montmartre, Abbesses, Goutte d\'Or', 'Buttes-Chaumont, La Villette', 'Belleville, Ménilmontant, Gambetta'];

const dish = (name, href, price, desc, unit = '') =>
  `<div class="dish"><div class="dish-line"><a class="dish-name" href="${href}">${name}</a><span class="dish-dots"></span><span class="dish-price"><small>dès</small>${eur(price)}${unit}</span></div><p class="dish-desc">${desc}</p></div>`;

export const carte = () => `<div class="carte rv">
  ${croquis('serveur', { w: 110, cls: 'carte-croq' })}
  <div class="carte-title"><h2>La carte</h2><p class="mnote note-carte">${NOTE_ARROW}prix nets, sans engagement, tout vous appartient</p></div>
  <svg class="stamp" viewBox="0 0 160 160" aria-hidden="true"><defs><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter><path id="stamp-c" d="M80 80m-56 0a56 56 0 1 1 112 0a56 56 0 1 1-112 0"/></defs><g filter="url(#rough)" fill="none" stroke="currentColor"><circle cx="80" cy="80" r="74" stroke-width="3"/><circle cx="80" cy="80" r="42" stroke-width="1.6"/></g><g filter="url(#rough)" fill="currentColor"><text font-family="Bricolage,sans-serif" font-weight="600" font-size="13.2" letter-spacing="2.4"><textPath href="#stamp-c">KRAMER SERVICES · PARIS · FAIT MAIN ·</textPath></text><text x="80" y="91" text-anchor="middle" font-family="Hand,cursive" font-size="30">K.</text></g></svg>
  <div class="carte-cols">
    <div>
      <h3>Pour démarrer</h3>
      ${dish('Fiche Google Maps', '/google-maps/', P.maps, 'Création ou reprise de votre fiche, photos, horaires, catégories, lien d\'avis et QR code pour le comptoir.')}
      ${dish('Instagram, mise en place', '/instagram/', P.igSetup, 'Profil, bio, couvertures de stories à la une, neuf premières publications et modèles réutilisables.')}
      ${dish('Site internet vitrine', '/site-internet/', P.site, 'Trois à cinq pages, pensé pour le téléphone, rapide, à votre nom de domaine. Le site est à vous.')}
      ${dish('Pack Lancement', '/tarifs/#pack', P.pack, 'Google Maps, mise en place Instagram et site internet, ensemble. L\'essentiel pour exister en ligne.')}
    </div>
    <div>
      <h3>Au mois</h3>
      ${dish('Instagram Essentiel', '/instagram/#formules', P.igEssentiel, 'Huit publications par mois, des stories chaque semaine, légendes, calendrier, point mensuel.', '<small>/mois</small>')}
      ${dish('Instagram Plus', '/instagram/#formules', P.igPlus, 'Douze publications par mois dont des reels, une séance photo chez vous chaque mois, réponses aux commentaires.', '<small>/mois</small>')}
      ${dish('Suivi Google', '/google-maps/#suivi', P.mapsMonthly, 'Posts Google réguliers, photos fraîches, réponses aux avis, horaires des jours fériés.', '<small>/mois</small>')}
      ${dish('Entretien du site', '/site-internet/#entretien', P.siteMonthly, 'Petites modifications, menu ou horaires à jour, vérifications techniques. Optionnel.', '<small>/mois</small>')}
    </div>
  </div>
  <p class="carte-foot">TVA non applicable, art. 293 B du CGI : les prix affichés sont ceux que vous payez. Résiliable chaque mois.</p>
</div>`;

const HOME_FAQ = [
  ['Combien coûte une présence en ligne complète ?', `Pour démarrer, comptez ${eur(P.pack)} pour le Pack Lancement (fiche Google Maps, mise en place Instagram et site internet), payé une fois. Ensuite, la gestion Instagram démarre à ${eur(P.igEssentiel)} par mois, uniquement si vous le souhaitez. Tous les prix sont publiés sur la page <a href="/tarifs/">Tarifs</a>.`],
  ['Est-ce que je suis engagé sur douze mois ?', 'Non. Les formules mensuelles se résilient chaque mois, sans frais ni préavis compliqué. Je préfère que vous restiez parce que ça marche.'],
  ['À qui appartiennent le site, le compte Instagram et la fiche Google ?', 'À vous, entièrement. Le nom de domaine est à votre nom, vous êtes propriétaire du compte Instagram et de la fiche Google, et vous gardez tout si nous arrêtons de travailler ensemble. C\'est la différence avec les sites loués à l\'abonnement.'],
  ['Je n\'ai pas de photos, est-ce un problème ?', 'Non, je m\'en occupe. Je viens les faire chez vous, à la lumière du jour, pendant un moment calme. Les formules Instagram Plus incluent une séance photo chaque mois.'],
  ['En combien de temps est-ce en ligne ?', 'Une fiche Google Maps est prête en quelques jours (la validation par Google peut prendre jusqu\'à deux semaines). Un compte Instagram remis à neuf, une à deux semaines. Un site vitrine, deux à trois semaines après la séance photo.'],
  ['Vous travaillez dans quels quartiers ?', 'Dans tout Paris et la petite couronne. Je me déplace chez vous pour le premier rendez-vous et pour les photos.'],
];

export function home() {
  const body = `
<section class="hero"><div class="wrap">
  <p class="kicker">Instagram · Site internet · Google Maps · Paris</p>
  <h1>Votre commerce, <span class="accent">aussi beau</span> en ligne que dans la rue.</h1>
  <div class="hero-row">
    <div class="hero-text">
      <p class="lede">Kramer Services crée et fait vivre l'Instagram, le site internet et la fiche Google Maps des commerces de quartier à Paris. Des prix affichés, sans engagement, et tout reste à vous.</p>
      <div class="btns"><a class="btn" href="/contact/">Prendre rendez-vous <span class="arr">→</span></a><a class="btn line" href="/tarifs/">Voir la carte des prix</a></div>
      <p class="hero-note">Premier rendez-vous gratuit, chez vous, en vingt minutes.</p>
    </div>
    <figure class="hero-portrait">
      <div class="portrait taped">${img('apropos-matteo', { eager: true, sizes: '(max-width:860px) 80vw, 34vw', alt: 'Matteo Kramer, fondateur de Kramer Services' })}</div>
      <figcaption>Matteo Kramer · un seul interlocuteur, qui vient chez vous</figcaption>
      <span class="mnote note-moi" aria-hidden="true">c'est moi${NOTE_ARROW}</span>
    </figure>
  </div>
  ${croquis('pigeon', { w: 112, cls: 'hero-pigeon' })}
</div></section>

<section class="trust" aria-label="Nos engagements"><div class="wrap"><ul>
  <li><b>Prix affichés</b>Pas de devis mystère : tout est sur la carte.</li>
  <li><b>Sans engagement</b>Résiliable chaque mois, sans frais.</li>
  <li><b>Tout est à vous</b>Domaine, site, compte, fiche Google.</li>
  <li><b>En personne</b>Un seul interlocuteur, qui vient chez vous.</li>
</ul></div></section>

<div class="marquee" aria-hidden="true"><div class="marquee-track">${[...QUARTIERS, ...QUARTIERS].map(q => `<span>${q}</span>`).join('')}</div></div>

<section class="sec"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Ce que je fais</p><h2>Trois vitrines, <span class="accent">une seule</span> personne.</h2></div>
  <p>Vos clients vous cherchent sur Google Maps, vous découvrent sur Instagram et vérifient vos horaires sur votre site. Je m'occupe des trois (votre <a href="/google-maps/">fiche Google My Business</a>, votre Instagram comme <a href="/instagram/">community manager à Paris</a>, et la <a href="/site-internet/">création de site internet à Paris</a>), pour qu'ils racontent la même histoire que votre boutique.</p></div>
</div></section>
<section class="fronts" aria-label="Les trois services">
  ${[
    ['rouge', '/instagram/', '01', 'Instagram', 'Un compte soigné, des photos qui donnent envie de pousser la porte, publié régulièrement.', `${eur(P.igEssentiel)}<small>/mois</small>`, 'telephone', 'Gestion Instagram'],
    ['bleu', '/site-internet/', '02', 'Site internet', 'Un site vitrine rapide et élégant, à votre nom, qui répond aux questions avant qu\'on vous appelle.', eur(P.site), 'ordinateur', 'Création de site'],
    ['jaune', '/google-maps/', '03', 'Google Maps', 'Une fiche complète et à jour, pour apparaître quand on cherche «&nbsp;près de moi&nbsp;».', eur(P.maps), 'epingle', 'Fiche Google Maps'],
  ].map(([t, href, n, name, text, price, art, go]) => `<a class="front b-${t}" href="${href}"><span class="awning" aria-hidden="true"></span><span class="front-body">
    <span class="front-name">${name}</span><span class="front-text">${text}</span>
    <span class="front-foot"><span class="front-price"><small>dès</small>${price}</span>${croquis(art, { w: 140, cls: 'front-croq' })}</span><span class="front-go">${go} <span class="arr">→</span></span>
  </span></a>`).join('\n  ')}
</section>

<section class="slate" id="carte"><div class="wrap">${carte()}</div></section>

<section class="sec" id="pour-qui"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Pour qui</p><h2>Les commerces qui font <span class="accent">la vie</span> d'un quartier.</h2></div>
  <p>Pas seulement les restaurants. Boulangeries, cafés, fleuristes, salons, boutiques de créateurs, caves, librairies, ateliers : si vos clients passent devant votre vitrine, vous êtes au bon endroit.</p></div>
  <ul class="rows">
  ${[
    ['rouge', '/pour/restaurants-et-cafes/', 'Restaurants &amp; cafés', 'Remplir la salle en semaine, pas seulement le samedi.', 'serveur'],
    ['bleu', '/pour/boutiques-et-createurs/', 'Boutiques &amp; créateurs', 'Montrer les nouveautés avant qu\'elles partent.', 'boutique'],
    ['jaune', '/pour/beaute-et-bien-etre/', 'Beauté &amp; bien‑être', 'Un agenda plein et des avis qui rassurent.', 'coiffeuse'],
    ['rouge', '/pour/artisans-et-commerces-de-quartier/', 'Artisans &amp; commerces', 'Le savoir-faire, enfin visible depuis la rue d\'à côté.', 'fleuriste'],
  ].map(([t, href, name, text, art], i) => `<li><a class="row b-${t}" href="${href}"><span class="row-name">${name}</span><span class="row-text">${text}</span>${croquis(art, { w: 96, cls: 'row-croq' })}<span class="arr" aria-hidden="true">→</span></a></li>`).join('\n  ')}
  </ul>
</div></section>

<section class="sec quote" aria-label="Pourquoi Kramer Services"><div class="wrap">
  <p class="kicker">Pourquoi Kramer Services</p>
  <p class="manifesto rv">Les grandes plateformes vous louent un site à l'année. Moi, je vous <span class="accent">construis</span> une présence qui vous ressemble, et je vous la <span class="accent">laisse</span>.</p>
  <div class="quote-foot"><p class="sign">Matteo Kramer, fondateur</p>${croquis('commerce', { w: 120, cls: 'quote-croq' })}</div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Comment ça se passe</p><h2>Simple, <span class="accent">en personne</span>, sans jargon.</h2></div>
  <div class="sec-aside"><p>Pas de tunnel de vente ni de rendez-vous visio interminables. Je passe vous voir, on regarde ensemble ce qui existe, et je vous dis franchement ce qui vaut la peine.</p>${croquis('cafe', { w: 130 })}</div></div>
  <ol class="steps">
    <li class="rv"><h3>On se rencontre</h3><p>Vingt minutes dans votre commerce. Je regarde votre fiche Google, votre Instagram et votre vitrine.</p><span class="when">Gratuit</span></li>
    <li class="rv"><h3>Je vous propose</h3><p>Une proposition écrite, courte, avec un prix fixe tiré de la carte. Pas de surprise.</p><span class="when">Sous 48 h</span></li>
    <li class="rv"><h3>Je crée</h3><p>Séance photo chez vous, textes, compte, site. Vous validez chaque étape avant la mise en ligne.</p><span class="when">1 à 3 semaines</span></li>
    <li class="rv"><h3>On fait vivre</h3><p>Publications régulières, avis, mises à jour. Un point chaque mois, et vous arrêtez quand vous voulez.</p><span class="when">Chaque mois</span></li>
  </ol>
</div></section>

<section class="sec rule"><div class="wrap">
  <div class="case">
    <div class="rv"><div class="browser taped"><div class="browser-bar"><span>kramer.paris</span></div>${img('realisation-kramer-paris', { sizes: '(max-width:860px) 100vw, 60vw' })}</div></div>
    <div class="rv"><p class="kicker">Réalisation</p><h3>Galerie Kramer, <span class="accent">Paris 10e</span></h3><p class="meta">Site internet · Instagram · Google Maps</p>
      <p>Une galerie d'art contemporain installée dans un appartement : un site sobre et rapide, bilingue, avec registre des expositions, fiche Google et compte Instagram tenus à jour à chaque vernissage.</p>
      <a class="btn line" href="/realisations/galerie-kramer/">Voir le projet <span class="arr">→</span></a></div>
  </div>
</div></section>

<section class="sec rule"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Questions fréquentes</p><h2>Ce qu'on me demande <span class="accent">au comptoir</span>.</h2></div><p>Une autre question ? Écrivez-moi, je réponds sous 24 heures ouvrées.</p></div>
  ${faqHtml(HOME_FAQ)}
</div></section>

${ctaBand()}
`;
  return {
    path: '/', html: page({
      path: '/', title: 'Site internet, Instagram et Google Maps à Paris · Kramer',
      description: `Instagram, site vitrine et fiche Google Maps pour les commerces de quartier à Paris. Prix affichés dès ${eur(P.maps)}, sans engagement, tout vous appartient.`,
      body, jsonld: [ORG, { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', name: 'Kramer Services', url: SITE + '/', inLanguage: 'fr-FR', publisher: { '@id': SITE + '/#business' } }, faqLd(HOME_FAQ)],
    }),
  };
}

// ---------- Service page helper ----------
function service({ id, path, title, description, kicker, h1, lede, image, intro, includes, formulas = '', faq, serviceName, serviceType, price, extra = '', reads = null, art = '', tone = 'bleu', unit = '' }) {
  const body = `
${phero({ crumbs: [[serviceName, path]], kicker, h1, lede, tone, price: eur(price) + (unit ? `<small>${unit}</small>` : ''), art: art ? croquis(art, { w: 200 }) : '', extra: `<div class="btns" style="margin-top:28px"><a class="btn" href="/contact/">Prendre rendez-vous <span class="arr">→</span></a><a class="btn line" href="/tarifs/">Tous les tarifs</a></div>` })}
<section class="sec" style="padding-top:clamp(24px,4vw,48px)"><div class="wrap"><div class="split">
  <div class="split-img rv">${img(image, { eager: true, sizes: '(max-width:860px) 100vw, 50vw' })}</div>
  <div class="rv">${intro}<h2 class="h2" style="font-size:clamp(28px,3vw,40px);margin-top:28px">Ce qui est compris</h2>${ticks(includes)}</div>
</div></div></section>
${formulas}
${extra}
<section class="sec"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Questions fréquentes</p><h2>${serviceName} : <span class="accent">vos questions</span></h2></div></div>
  ${faqHtml(faq)}
</div></section>
${reads ? readsHtml(reads) : ''}
${ctaBand()}`;
  return {
    path, html: page({
      path, title, description, current: id, tone, body, crumbs: [[serviceName, path]],
      jsonld: [ORG, {
        '@context': 'https://schema.org', '@type': 'Service', name: serviceName, serviceType, provider: { '@id': SITE + '/#business' },
        areaServed: { '@type': 'City', name: 'Paris' }, url: SITE + path,
        offers: { '@type': 'Offer', priceCurrency: 'EUR', price: String(price), priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'EUR' } },
      }, faqLd(faq)],
    }),
  };
}

export function instagram() {
  const faq = [
    ['Faut-il que je sois présent pour les photos ?', 'Seulement pour m\'ouvrir la porte. Je photographie le lieu, les produits et, si vous êtes d\'accord, l\'équipe au travail. Une heure suffit, à un moment calme.'],
    ['Est-ce que je garde la main sur mon compte ?', 'Oui. Le compte reste à votre nom, avec vos identifiants. Je publie via les outils de Meta, et vous pouvez publier vous-même quand vous voulez.'],
    ['Vous répondez aux messages privés ?', 'Dans la formule Plus, je réponds aux commentaires. Les messages privés restent chez vous, parce qu\'ils concernent souvent des réservations ou des commandes que vous seul pouvez confirmer.'],
    ['Et si je veux arrêter ?', 'Vous me prévenez avant la fin du mois, c\'est tout. Vous gardez le compte, les photos et les modèles.'],
    ['Combien coûte un community manager ?', `Chez moi, la mise en place coûte ${eur(P.igSetup)}, une fois. La gestion est ensuite à ${eur(P.igEssentiel)}/mois (Essentiel, huit publications et des stories chaque semaine) ou ${eur(P.igPlus)}/mois (Plus, avec une séance photo mensuelle), sans engagement. Pour comparer avec les freelances et les agences, voir <a href="/journal/prix-community-manager-paris/">notre guide des tarifs de community manager</a>.`],
    ['Faites-vous de la publicité payante ?', 'Je peux mettre en avant une publication avant un événement, avec un petit budget que vous fixez. Le budget publicitaire est payé directement à Meta, sans commission.'],
  ];
  const formulas = `<section class="sec band" id="formules"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Formules</p><h2>Choisissez <span class="accent">votre rythme</span>.</h2></div><p>Tout commence par la mise en place. Ensuite, vous pouvez continuer seul avec les modèles, ou me confier la suite au mois.</p></div>
  <div class="plans">
    <div class="plan rv"><h3>Mise en place</h3><p class="for">Une fois, pour repartir sur de bonnes bases.</p><p class="price">${eur(P.igSetup)}</p><p class="for">paiement unique</p>
      ${ticks(['Audit et nettoyage du profil', 'Bio, lien, boutons de contact', 'Couvertures des stories à la une', 'Séance photo chez vous', 'Neuf publications de lancement', 'Modèles Canva réutilisables', 'Une heure de formation'])}<a class="btn line" href="/contact/">Démarrer</a></div>
    <div class="plan feat rv"><span class="mnote note-tag" aria-label="Mon conseil">${NOTE_ARROW}mon conseil</span><h3>Essentiel</h3><p class="for">Une présence régulière, sans y penser.</p><p class="price">${eur(P.igEssentiel)}<small>/mois</small></p><p class="for">sans engagement</p>
      ${ticks(['Huit publications par mois', 'Stories chaque semaine', 'Légendes et hashtags locaux', 'Calendrier validé avec vous', 'Point mensuel de 30 minutes'])}<a class="btn" href="/contact/">Choisir Essentiel</a></div>
    <div class="plan rv"><h3>Plus</h3><p class="for">Pour les commerces qui vivent de l'image.</p><p class="price">${eur(P.igPlus)}<small>/mois</small></p><p class="for">sans engagement</p>
      ${ticks(['Douze publications par mois, dont des reels', 'Une séance photo par mois', 'Stories plusieurs fois par semaine', 'Réponses aux commentaires', 'Bilan chiffré chaque mois'])}<a class="btn line" href="/contact/">Choisir Plus</a></div>
  </div>
</div></section>`;
  const extra = `<section class="sec"><div class="wrap"><div class="split rev">
  <figure class="rv feed-example"><div class="feed-grid">${Array.from({ length: 9 }, (_, i) => img('feed-0' + (i + 1), { sizes: '(max-width:860px) 33vw, 16vw' })).join('')}</div><figcaption>Exemple : compte imaginé pour une boulangerie du 11e, pas un client réel.</figcaption></figure>
  <div class="rv"><p class="kicker">Exemple</p><h2 class="h2">Une grille qui <span class="accent">donne faim</span>.</h2><p class="lead">Un compte Instagram de commerce n'a pas besoin de danser sur des tendances. Il doit répondre à trois questions en deux secondes : qu'est-ce que vous vendez, est-ce que c'est beau, et quand est-ce ouvert.</p><p>Bio claire avec l'adresse et les horaires, stories à la une pour les questions pratiques, et une grille cohérente qui donne envie de passer. C'est la base que je mets en place, puis que je fais vivre.</p></div>
</div></div></section>`;
  return service({
    id: 'instagram', art: 'telephone', tone: 'rouge', unit: '/mois', path: '/instagram/', serviceName: 'Gestion Instagram', serviceType: 'Gestion de réseaux sociaux', price: P.igEssentiel,
    title: 'Community manager à Paris pour commerces · Instagram',
    description: `Community manager pour commerces parisiens : photos sur place, posts, stories et reels. Mise en place dès ${eur(P.igSetup)}, gestion dès ${eur(P.igEssentiel)}/mois, sans engagement.`,
    kicker: 'Gestion Instagram · Paris', h1: 'Community manager à Paris : un Instagram qui <span class="accent">fait venir</span> des clients.',
    lede: 'Je photographie votre commerce, j\'écris les légendes et je publie pour vous, au rythme qui vous convient. Vous gardez votre compte, et vos clients voient enfin ce qu\'ils ratent.',
    image: 'service-instagram',
    intro: '<p class="lead">La plupart des commerces ont un compte Instagram. Peu en font quelque chose, faute de temps. Je m\'en occupe à votre place, avec des photos prises chez vous, pas des images de banque.</p><p>C\'est une alternative simple à une agence social media : une seule personne, qui vient dans votre commerce, parle sans jargon et affiche ses prix.</p>',
    includes: ['Photos réalisées sur place, à la lumière du jour', 'Publications, stories et reels prêts à publier', 'Légendes en français (et en anglais si besoin)', 'Hashtags et géolocalisation de quartier', 'Un calendrier que vous validez à l\'avance', 'Un point chaque mois, chiffres à l\'appui'],
    formulas, faq, extra, reads: ['prix-community-manager-paris', 'instagram-restaurant-paris', 'instagram-boutique-paris'],
  });
}

export function siteInternet() {
  const faq = [
    ['Combien coûte un site vitrine ?', `À partir de ${eur(P.site)}, payé une fois. L'hébergement est inclus la première année. Vous payez ensuite seulement le nom de domaine (une quinzaine d'euros par an, à votre nom) et, si vous le souhaitez, l'entretien à ${eur(P.siteMonthly)}/mois. Les prix du marché sont comparés dans <a href="/journal/creation-site-vitrine-paris-prix/">notre guide du prix d'un site vitrine</a>.`],
    ['Combien de temps pour faire un site vitrine ?', 'Deux à trois semaines après la séance photo. Vous validez chaque page avant la mise en ligne.'],
    ['Est-ce que je pourrai modifier mon site moi-même ?', 'Pour les changements fréquents (horaires, menu, fermetures), je vous montre comment faire ou je m\'en charge dans l\'entretien mensuel. Le reste est figé exprès : c\'est ce qui rend le site rapide et sûr.'],
    ['Pourquoi pas Wix ou un abonnement Solocal ?', 'Avec ces solutions, le site est loué : il disparaît quand vous arrêtez de payer, et la plupart engagent sur douze à quarante-huit mois. Ici, le site vous appartient, sans abonnement obligatoire.'],
    ['Mon site sera-t-il bien référencé sur Google ?', 'Il est construit pour : pages rapides, textes écrits pour votre quartier, données structurées, fiche Google Maps reliée. Le référencement prend quelques semaines, mais les bases sont posées dès le premier jour.'],
    ['Faut-il des mentions légales ?', 'Oui, c\'est obligatoire pour tout site professionnel en France. Je les rédige avec vous, ainsi que la page de confidentialité, et je conçois le site sans cookies publicitaires pour éviter le bandeau de consentement.'],
  ];
  const extra = `<section class="sec band" id="entretien"><div class="wrap"><div class="split">
  <div class="rv"><p class="kicker">Ce qui change tout</p><h2 class="h2">Rapide, <span class="accent">sans abonnement</span>, à vous.</h2>
    <p class="lead">Un site de commerce se consulte debout, sur un téléphone, souvent avec une mauvaise connexion. Je construis des sites légers qui s'affichent en moins d'une seconde.</p>
    ${ticks(['Le nom de domaine est enregistré à votre nom', 'Aucun engagement de durée, aucun site loué', 'Pas de bandeau cookies : pas de traceurs publicitaires', 'Mentions légales et confidentialité rédigées', `Entretien optionnel à ${eur(P.siteMonthly)}/mois : horaires, menu, vérifications`])}</div>
  <div class="rv"><div class="browser taped"><div class="browser-bar"><span>kramer.paris</span></div>${img('realisation-kramer-paris', { sizes: '(max-width:860px) 100vw, 50vw' })}</div><p class="hero-note">Exemple réel : <a href="/realisations/galerie-kramer/">le site de la galerie Kramer</a>.</p></div>
</div></div></section>`;
  return service({
    id: 'site', art: 'ordinateur', tone: 'bleu', path: '/site-internet/', serviceName: 'Site internet vitrine', serviceType: 'Création de site internet', price: P.site,
    title: `Création site internet à Paris pour commerces · dès ${eur(P.site)}`,
    description: `Site internet vitrine pour commerces et artisans à Paris : rapide, élégant, à votre nom. Dès ${eur(P.site)}, sans abonnement, mentions légales incluses.`,
    kicker: 'Site internet · Paris', h1: 'Création de site internet à Paris : un site vitrine <span class="accent">qui vous ressemble</span>.',
    lede: 'Trois à cinq pages soignées, pensées pour le téléphone, avec vos horaires, vos photos, votre carte et un bouton pour venir. Livré en deux à trois semaines.',
    image: 'service-site',
    intro: '<p class="lead">Un bon site de commerce répond aux questions avant qu\'on vous appelle : où, quand, combien, comment réserver. Le reste, c\'est de l\'ambiance, et ça compte aussi.</p><p>Pour la création de votre site vitrine à Paris, je viens chez vous : photos, textes et mise en ligne sont faits par la même personne, et le site vous appartient.</p>',
    includes: ['Trois à cinq pages : accueil, offre ou carte, infos pratiques, contact', 'Design sur mesure, pas un modèle générique', 'Photos professionnelles réalisées sur place', 'Textes rédigés pour vos clients et pour Google', 'Plan d\'accès, bouton d\'appel, lien de réservation', 'Mentions légales et confidentialité', 'Hébergement inclus la première année'],
    faq, extra, reads: ['creation-site-vitrine-paris-prix', 'nom-de-domaine-commerce', 'par-quoi-commencer-instagram-site-google-maps'],
  });
}

export function googleMaps() {
  const faq = [
    ['Pourquoi la fiche Google Maps est-elle si importante ?', 'Parce que c\'est souvent le premier contact : quand quelqu\'un cherche «&nbsp;boulangerie près de moi&nbsp;» ou «&nbsp;coiffeur Paris 11&nbsp;», Google affiche d\'abord la carte et trois fiches. Photos, avis et horaires à jour font la différence.'],
    ['Ma fiche existe déjà mais je n\'y ai pas accès.', 'C\'est très fréquent. Je vous aide à en revendiquer la propriété auprès de Google, puis je la complète. Cela peut demander une vérification par vidéo ou par courrier.'],
    ['Pouvez-vous supprimer un avis négatif ?', 'Non, et personne d\'honnête ne peut le promettre. Je peux signaler un avis qui enfreint les règles de Google et surtout y répondre avec calme. Une réponse bien écrite rassure plus qu\'une note parfaite.'],
    ['Comment optimiser sa fiche Google My Business ?', 'Choisissez une catégorie principale précise, tenez les horaires à jour (jours fériés compris), ajoutez des photos récentes prises de jour, demandez des avis et répondez à chacun. Le pas à pas est dans <a href="/journal/fiche-google-maps-commerce-paris/">notre guide de la fiche Google My Business</a>.'],
    ['Comment avoir plus d\'avis ?', 'En les demandant au bon moment. Je vous prépare un QR code à poser au comptoir et un lien court à envoyer après une prestation. Acheter ou échanger des avis est interdit et sanctionné.'],
  ];
  const extra = `<section class="sec band" id="suivi"><div class="wrap"><div class="split">
  <div class="rv"><p class="kicker">Suivi Google · ${eur(P.mapsMonthly)}/mois</p><h2 class="h2">Une fiche <span class="accent">vivante</span> remonte plus haut.</h2>
  <p class="lead">Google favorise les fiches actives. Chaque mois, j'ajoute des photos récentes, je publie une actualité, je réponds aux avis et je mets à jour les horaires des jours fériés.</p>
  ${ticks(['Deux publications Google par mois', 'Nouvelles photos du lieu et des produits', 'Réponse à chaque avis sous 48 h', 'Horaires exceptionnels et fermetures', 'Statistiques de la fiche, chaque mois'])}</div>
  <div class="split-img rv" style="aspect-ratio:16/9">${img('journal-maps', { sizes: '(max-width:860px) 100vw, 50vw' })}</div>
</div></div></section>
<section class="sec" id="referencement-local"><div class="wrap"><div class="sec-head rv"><div><p class="kicker">Être trouvé près de chez vous</p><h2>Référencement local <span class="accent">à Paris</span></h2></div>
  <div><p>Le référencement local, c'est apparaître quand quelqu'un cherche « fleuriste Paris 11 », « brunch près de moi » ou « coiffeur Batignolles ». Google y montre d'abord la carte et trois fiches, choisies selon la pertinence, la distance et la notoriété.</p>
  <p>Ce qui compte : une fiche complète et active, des avis récents avec réponses, le même nom, la même adresse et le même téléphone partout, et un site qui parle de votre quartier. Je relie les trois, et votre <a href="/site-internet/">site internet</a> renvoie vers la fiche.</p></div></div>
</div></section>`;
  return service({
    id: 'maps', art: 'epingle', tone: 'jaune', path: '/google-maps/', serviceName: 'Fiche Google Maps', serviceType: 'Optimisation de fiche Google Business Profile', price: P.maps,
    title: `Création fiche Google My Business à Paris · dès ${eur(P.maps)}`,
    description: `Création, reprise et optimisation de votre fiche Google Maps (Google Business Profile) à Paris : photos, horaires, catégories, avis. Dès ${eur(P.maps)}.`,
    kicker: 'Google Maps · Paris', h1: 'Votre fiche Google My Business : être trouvé <span class="accent">à deux rues</span> de chez vous.',
    lede: 'Votre fiche Google est la vitrine que les passants voient avant la vraie. Je la crée ou la reprends, la complète et la rends irrésistible, en quelques jours.',
    image: 'service-maps',
    intro: '<p class="lead">Sur Google Maps, une fiche complète avec de belles photos et des avis récents reçoit bien plus de demandes d\'itinéraire qu\'une fiche vide. C\'est le plus petit investissement, et souvent le plus rentable.</p><p>La fiche Google My Business s\'appelle aujourd\'hui Google Business Profile : c\'est elle qui s\'affiche sur Google Maps et à droite des résultats de recherche.</p>',
    includes: ['Création ou reprise de propriété de la fiche', 'Catégories, services et zone bien choisis', 'Description rédigée avec les mots de votre quartier', 'Photos du lieu, de l\'équipe et des produits', 'Horaires, liens, menu ou réservation', 'QR code d\'avis à poser au comptoir', 'Lien avec votre site et votre Instagram'],
    faq, extra, reads: ['fiche-google-maps-commerce-paris', 'avis-google-commerce', 'par-quoi-commencer-instagram-site-google-maps'],
  });
}

export function tarifs() {
  const faq = [
    ['Les prix sont-ils HT ou TTC ?', 'Ce sont les prix que vous payez. Kramer Services bénéficie de la franchise en base de TVA (article 293 B du CGI) : il n\'y a pas de TVA à ajouter.'],
    ['Pourquoi « dès » ?', 'Parce qu\'un restaurant de 80 couverts avec une carte qui change chaque semaine ne demande pas le même travail qu\'un fleuriste. Le prix exact est fixé dans la proposition écrite, avant de commencer, et ne bouge plus.'],
    ['Comment se passe le paiement ?', 'Pour les créations, 40 % à la commande et le solde à la mise en ligne. Les formules mensuelles se paient en début de mois, par virement.'],
    ['Y a-t-il des frais cachés ?', 'Non. Les seuls frais extérieurs possibles sont le nom de domaine (une quinzaine d\'euros par an, à votre nom) et, si vous en voulez, un budget de publicité payé directement à Meta ou Google.'],
  ];
  const body = `
${phero({ crumbs: [['Tarifs', '/tarifs/']], tone: 'ink', art: croquis('boulanger', { w: 180 }), kicker: 'Tarifs', h1: 'Des prix <span class="accent">affichés</span>, comme au restaurant.', lede: 'La plupart des agences ne publient pas leurs prix. Moi si : vous savez ce que vous payez avant même de m\'appeler. Pas d\'engagement, pas de frais cachés.' })}
<section class="slate slate-join"><div class="wrap">${carte()}</div></section>
<section class="sec band" id="pack"><div class="wrap"><div class="split">
  <div class="rv"><p class="kicker">Pack Lancement</p><h2 class="h2">Tout pour exister en ligne, <span class="accent">en une fois</span>.</h2>
  <p class="lead">Fiche Google Maps, mise en place Instagram et site vitrine, réalisés ensemble à partir d'une seule séance photo. C'est plus cohérent, plus rapide, et moins cher que séparément.</p>
  ${ticks([`Fiche Google Maps complète (${eur(P.maps)})`, `Instagram, mise en place (${eur(P.igSetup)})`, `Site internet vitrine (${eur(P.site)})`, 'Une seule séance photo pour les trois', `Soit ${eur(P.maps + P.igSetup + P.site)} séparément`])}
  <p class="big-price">${eur(P.pack)}</p>
  <a class="btn" href="/contact/">Demander le Pack Lancement <span class="arr">→</span></a></div>
  <div class="split-img rv">${img('secteur-artisans', { sizes: '(max-width:860px) 100vw, 50vw' })}</div>
</div></div></section>
<section class="sec"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Questions fréquentes</p><h2>Les prix, <span class="accent">en clair</span>.</h2></div></div>
  ${faqHtml(faq)}
</div></section>
${ctaBand()}`;
  return {
    path: '/tarifs/', html: page({
      path: '/tarifs/', current: 'tarifs', tone: 'jaune', crumbs: [['Tarifs', '/tarifs/']],
      title: 'Tarifs Instagram, site vitrine et Google Maps · Paris',
      description: `Tous les prix publiés : fiche Google Maps dès ${eur(P.maps)}, Instagram dès ${eur(P.igEssentiel)}/mois, site vitrine dès ${eur(P.site)}, Pack Lancement ${eur(P.pack)}. Sans engagement.`,
      body, jsonld: [ORG, faqLd(faq), {
        '@context': 'https://schema.org', '@type': 'OfferCatalog', name: 'Carte des prix Kramer Services',
        itemListElement: [['Fiche Google Maps', P.maps], ['Instagram, mise en place', P.igSetup], ['Instagram Essentiel (mensuel)', P.igEssentiel], ['Instagram Plus (mensuel)', P.igPlus], ['Site internet vitrine', P.site], ['Pack Lancement', P.pack]]
          .map(([n, pr]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n }, priceCurrency: 'EUR', price: String(pr) })),
      }],
    }),
  };
}

export function realisations() {
  const body = `
${phero({ crumbs: [['Réalisations', '/realisations/']], kicker: 'Réalisations', h1: 'Le travail, <span class="accent">en vrai</span>.', lede: 'Kramer Services démarre. Voici le premier projet, mené de bout en bout, et bientôt ceux des premiers commerces du quartier.' })}
<section class="sec" style="padding-top:clamp(24px,4vw,48px)"><div class="wrap">
  <a class="case rv" href="/realisations/galerie-kramer/" style="text-decoration:none">
    <div class="browser"><div class="browser-bar"><span>kramer.paris</span></div>${img('realisation-kramer-paris', { eager: true, sizes: '(max-width:860px) 100vw, 60vw' })}</div>
    <div><p class="kicker">Paris 10e · Galerie d'art</p><h3>Galerie Kramer</h3><p class="meta">Site internet · Instagram · Google Maps</p><p>Un site bilingue au design affirmé, un registre des expositions, une fiche Google et un compte Instagram tenus à jour à chaque vernissage.</p><span class="btn line">Voir le projet <span class="arr">→</span></span></div>
  </a>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="split">
  <div class="rv prose" style="max-width:none">
    <h2>Comment je mène un projet</h2>
    <p>Chaque projet commence par vingt minutes dans votre commerce, gratuites : je regarde votre fiche Google, votre Instagram, votre vitrine, et ce que vos clients demandent le plus souvent. Sous 48 heures, vous recevez une proposition écrite et courte, avec un prix fixe tiré de la carte.</p>
    <p>Vient ensuite la création, en une à trois semaines : une séance photo chez vous, à la lumière du jour, puis les textes, la fiche, le compte ou le site. Vous validez chaque étape avant la mise en ligne. Ensuite, si vous le souhaitez, je fais vivre l'ensemble chaque mois, sans engagement.</p>
  </div>
  <div class="rv prose" style="max-width:none">
    <h2>Ce que montre la galerie Kramer</h2>
    <p>Un lieu sans vitrine sur rue, au quatrième étage, ouvert sur rendez-vous : personne n'y entre par hasard. Le site bilingue, la fiche Google et le compte Instagram font le travail que ferait une devanture. C'est la même méthode que j'applique à un restaurant, une boutique ou un salon.</p>
    <h2>Ce qui arrive</h2>
    <p>Les premiers commerces accompagnés seront présentés ici, avec leur accord : le point de départ, ce qui a été fait, et les photos avant et après. Je n'invente ni clients ni chiffres : cette page grandit au rythme des vrais projets.</p>
  </div>
</div></div></section>
<section class="sec band"><div class="wrap"><div class="split">
  <div class="rv"><p class="kicker">Votre commerce ici ?</p><h2 class="h2">Les <span class="accent">premiers</span> commerces ont un avantage.</h2><p class="lead">Pour mes premiers clients, je documente le projet avec vous (avant, après, résultats) et je le présente ici, avec votre accord.</p><a class="btn" href="/contact/">En parler <span class="arr">→</span></a></div>
  <div class="split-img rv">${img('secteur-boutiques', { sizes: '(max-width:860px) 100vw, 50vw' })}</div>
</div></div></section>
${ctaBand()}`;
  return {
    path: '/realisations/', html: page({ path: '/realisations/', current: 'realisations', crumbs: [['Réalisations', '/realisations/']], title: 'Réalisations · Kramer Services Paris', description: 'Les projets de Kramer Services : sites internet, comptes Instagram et fiches Google Maps pour des lieux parisiens, et la méthode, étape par étape.', body, jsonld: [ORG] }),
  };
}

export function caseKramer() {
  const p = '/realisations/galerie-kramer/';
  const body = `
${phero({ crumbs: [['Réalisations', '/realisations/'], ['Galerie Kramer', p]], kicker: 'Paris 10e · Galerie d\'art contemporain', h1: 'Galerie Kramer : <span class="accent">un lieu discret</span>, une présence claire.', lede: 'Une galerie installée dans un appartement du boulevard de Magenta, ouverte sur rendez-vous. Le défi : être trouvée, comprise et visitée, sans vitrine sur rue.' })}
<section class="sec" style="padding-top:clamp(24px,4vw,48px)"><div class="wrap">
  <div class="browser rv"><div class="browser-bar"><span>kramer.paris</span></div>${img('realisation-kramer-paris', { eager: true, sizes: '100vw' })}</div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="split">
  <div class="rv prose" style="max-width:none">
    <h2>Le point de départ</h2>
    <p>Un lieu sans vitrine, au quatrième étage, ouvert sur rendez-vous : les visiteurs ne tombent pas dessus par hasard. Tout passe par la recherche Google, Instagram et le bouche-à-oreille, qui renvoie lui aussi vers le site.</p>
    <h2>Ce qui a été fait</h2>
    <ul>
      <li><strong>Site internet</strong> en français et en anglais, avec une identité graphique forte, un registre des artistes et des expositions, des pages par artiste et des mentions légales complètes.</li>
      <li><strong>Référencement</strong> : données structurées, sitemap, pages rapides, textes alternatifs, liens entre français et anglais.</li>
      <li><strong>Fiche Google</strong> reliée au site, avec adresse, horaires et photos.</li>
      <li><strong>Instagram</strong> tenu à chaque exposition, avec annonces et vues d'installation.</li>
      <li><strong>Formulaires</strong> de contact et d'inscription, mesure d'audience sans cookies, donc sans bandeau de consentement.</li>
    </ul>
    <h2>Ce que ça montre</h2>
    <p>Un site peut être sobre, rapide et singulier à la fois, sans abonnement à une plateforme. C'est exactement ce que je propose aux commerces du quartier, adapté à leur métier.</p>
    <p><a href="https://kramer.paris" rel="noopener">Voir le site kramer.paris</a></p>
  </div>
  <div class="split-img rv">${img('realisation-kramer-instagram', { sizes: '(max-width:860px) 100vw, 50vw' })}</div>
</div></div></section>
${ctaBand()}`;
  return { path: p, html: page({ path: p, current: 'realisations', crumbs: [['Réalisations', '/realisations/'], ['Galerie Kramer', p]], title: 'Galerie Kramer, Paris 10e : étude de cas · Kramer Services', description: 'Étude de cas : site bilingue, référencement, fiche Google et Instagram pour la galerie Kramer, galerie d\'art contemporain en appartement à Paris 10e.', body, jsonld: [ORG] }) };
}

export function aPropos() {
  const body = `
${phero({ crumbs: [['À propos', '/a-propos/']], kicker: 'À propos', h1: 'Un interlocuteur, <span class="accent">pas une plateforme</span>.', lede: 'Je m\'appelle Matteo Kramer. Je vis et je travaille à Paris, où je dirige aussi une galerie d\'art contemporain dans le 10e.' })}
<section class="sec" style="padding-top:clamp(24px,4vw,48px)"><div class="wrap"><div class="split">
  <div class="split-img natural rv">${img('apropos-matteo', { eager: true, sizes: '(max-width:860px) 100vw, 50vw' })}</div>
  <div class="rv prose" style="max-width:none">
    <p class="lead">J'ai créé Kramer Services après avoir construit la présence en ligne de ma propre galerie : le site, la fiche Google, le compte Instagram, les formulaires, le référencement. J'ai vu ce que ça change quand c'est bien fait, et combien c'est difficile à faire seul, entre deux clients.</p>
    <p>Autour de moi, des commerçants formidables ont une fiche Google à moitié vide, un compte Instagram abandonné depuis 2022, ou un site loué à l'année qu'ils n'osent plus toucher. Ce n'est pas un manque d'envie, c'est un manque de temps.</p>
    <p>Kramer Services, c'est une réponse simple : une seule personne qui passe vous voir, qui prend les photos, qui écrit et qui publie. Avec des prix affichés, sans engagement, et tout ce que je crée vous appartient.</p>
    <h2>Ce à quoi je tiens</h2>
    ${ticks(['Des photos prises chez vous, jamais des images de banque', 'Des textes qui parlent comme vous, pas comme une agence', 'Des sites rapides, sans traceurs publicitaires', 'Des prix publiés et un contrat qu\'on peut arrêter chaque mois', 'Ce que je crée vous appartient'])}
    <p class="signature" aria-hidden="true">Matteo</p>
  </div>
</div></div></section>
<section class="sec band"><div class="wrap"><div class="split rev">
  <div class="split-img wide rv">${img('methode-rencontre', { sizes: '(max-width:860px) 100vw, 50vw' })}</div>
  <div class="rv"><p class="kicker">English spoken</p><h2 class="h2">Also <span class="accent">in English</span>.</h2><p class="lead">Running a shop in Paris and more comfortable in English? I work in French and English, and can write your Instagram and website in both.</p><a class="btn line" href="/contact/">Get in touch <span class="arr">→</span></a></div>
</div></div></section>
${ctaBand()}`;
  return { path: '/a-propos/', html: page({ path: '/a-propos/', current: 'a-propos', crumbs: [['À propos', '/a-propos/']], title: 'À propos · Matteo Kramer, Kramer Services, Paris', description: 'Matteo Kramer, fondateur de Kramer Services : Instagram, sites internet et fiches Google Maps pour les commerces de quartier à Paris.', body, jsonld: [ORG, { '@context': 'https://schema.org', '@type': 'AboutPage', url: SITE + '/a-propos/', about: { '@id': SITE + '/#business' }, mainEntity: { '@id': SITE + '/a-propos/#matteo' } },
    { '@context': 'https://schema.org', '@type': 'Person', '@id': SITE + '/a-propos/#matteo', name: 'Matteo Kramer', jobTitle: 'Fondateur de Kramer Services', worksFor: { '@id': SITE + '/#business' }, url: SITE + '/a-propos/', knowsLanguage: ['fr', 'en'], homeLocation: { '@type': 'City', name: 'Paris' }, ...(fs.existsSync(path.join(ROOT, 'images', 'apropos-matteo.jpg')) ? { image: SITE + '/images/apropos-matteo.jpg' } : {}) }] }) };
}

export function contact() {
  const chip = v => `<label class="chip"><input type="checkbox" value="${v}"><span>${v}</span></label>`;
  const body = `
${phero({ crumbs: [['Contact', '/contact/']], tone: 'rouge', art: croquis('commerce', { w: 240 }), extra: (PHONE ? `<div class="tel-wrap"><a class="phero-tel" href="tel:${PHONE}">${PHONE_DISPLAY}</a><span class="mnote note-tel" aria-hidden="true">${NOTE_ARROW}c'est moi qui réponds</span></div>` : '') + '<p class="signature" aria-hidden="true">Matteo</p>', kicker: 'Contact', h1: 'Prenons <span class="accent">un café</span>, chez vous.', lede: 'Dites-moi quelques mots sur votre commerce. Je vous réponds sous 24 heures ouvrées pour fixer un premier rendez-vous de vingt minutes, gratuit et sans engagement.' })}
<section class="sec" style="padding-top:clamp(24px,4vw,48px)"><div class="wrap"><div class="split" style="align-items:start">
  <form class="form rv" id="demande">
    <fieldset><legend>Ce qui vous intéresse</legend><div class="chips">${['Instagram', 'Site internet', 'Google Maps', 'Pack Lancement', 'Je ne sais pas encore'].map(chip).join('')}</div></fieldset>
    <div class="fields">
      <div class="field"><label for="f-nom">Votre nom</label><input id="f-nom" name="nom" autocomplete="name"></div>
      <div class="field"><label for="f-com">Votre commerce</label><input id="f-com" name="commerce" autocomplete="organization"></div>
      <div class="field"><label for="f-q">Adresse ou arrondissement</label><input id="f-q" name="quartier" autocomplete="street-address"></div>
      <div class="field"><label for="f-tel">Téléphone (facultatif)</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      <div class="field full"><label for="f-msg">Votre message</label><textarea id="f-msg" name="message" placeholder="Ce que vous aimeriez améliorer, vos disponibilités…"></textarea></div>
    </div>
    <p style="margin:22px 0 0"><button class="btn" type="submit">Préparer mon e-mail <span class="arr">→</span></button></p>
    <p class="hint">Ce bouton ouvre votre messagerie avec un e-mail prérempli : rien n'est enregistré par ce site. <a href="/confidentialite/">Confidentialité</a></p>
  </form>
  <div class="contact-ways rv">
    <a class="way" data-mail href="#"><span class="ico">@</span><span><b>Par e-mail</b><span data-mail-text>contact [at] kramer.services</span></span></a>
    ${PHONE ? `<a class="way" href="tel:${PHONE}"><span class="ico">☎</span><span><b>Par téléphone</b><span>${PHONE_DISPLAY}</span></span></a><a class="way" href="https://wa.me/${PHONE.replace(/\D/g, '')}"><span class="ico">w</span><span><b>Sur WhatsApp</b><span>Réponse rapide</span></span></a>` : ''}
    ${INSTAGRAM ? `<a class="way" href="https://www.instagram.com/${INSTAGRAM}/" rel="me"><span class="ico">ig</span><span><b>Sur Instagram</b><span>@${INSTAGRAM}</span></span></a>` : ''}
    <div class="way"><span class="ico">⌖</span><span><b>Je viens chez vous</b><span>Partout dans Paris et en petite couronne, du lundi au samedi.</span></span></div>
    <div class="way"><span class="ico">✦</span><span><b>Premier rendez-vous offert</b><span>Vingt minutes, trois idées concrètes, aucune obligation.</span></span></div>
  </div>
</div></div></section>
<section class="sec band" id="zones"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Où j'interviens</p><h2>Les vingt arrondissements, <span class="accent">et au‑delà</span>.</h2></div>
  <p>Je me déplace dans tout Paris pour le premier rendez-vous et pour les séances photo, ainsi qu'en petite couronne (Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne).</p></div>
  <ul class="zones rv">${ARRONDISSEMENTS.map(([n], i) => `<li><b>${n}</b>${QUARTIERS_PAR_ARR[i]}</li>`).join('')}</ul>
</div></section>`;
  return { path: '/contact/', html: page({ path: '/contact/', current: 'contact', tone: 'rouge', crumbs: [['Contact', '/contact/']], title: 'Contact · rendez-vous gratuit · Kramer Services Paris', description: 'Prenez rendez-vous avec Kramer Services : premier échange gratuit de vingt minutes dans votre commerce, partout à Paris. Réponse sous 24 h ouvrées.', body, jsonld: [ORG, { '@context': 'https://schema.org', '@type': 'ContactPage', url: SITE + '/contact/', about: { '@id': SITE + '/#business' } }] }) };
}
