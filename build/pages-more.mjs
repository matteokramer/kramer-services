import { page, img, phero, faqHtml, faqLd, ticks, ctaBand, ORG, croquis } from './layout.mjs';
const SECTOR_TONE = {"restaurants-et-cafes": "rouge", "boutiques-et-createurs": "bleu", "beaute-et-bien-etre": "jaune", "artisans-et-commerces-de-quartier": "rouge"};
const SECTOR_ART = { 'restaurants-et-cafes': 'serveur', 'boutiques-et-createurs': 'boutique', 'beaute-et-bien-etre': 'coiffeuse', 'artisans-et-commerces-de-quartier': 'fleuriste' };
import { PRICES as P, eur, SITE, LEGAL, NAME } from './config.mjs';
import { MORE_ARTICLES } from './articles.mjs';

// ---------- Sector pages ----------
const SECTORS = [
  {
    slug: 'restaurants-et-cafes', reads: ['instagram-restaurant-paris', 'avis-google-commerce', 'fiche-google-maps-commerce-paris'], name: 'Restaurants et cafés', image: 'secteur-restaurants',
    title: 'Site internet et Instagram pour restaurant à Paris',
    extra: `<section class="sec" id="site-restaurant"><div class="wrap"><div class="split">
  <div class="rv"><p class="kicker">Site internet pour restaurant</p><h2 class="h2">Ce qu'un site de restaurant <span class="accent">doit</span> montrer.</h2>
  <p class="lead">Un client qui hésite entre deux adresses regarde la carte, les horaires et les photos, sur son téléphone, en marchant. La création de site internet pour restaurant tient en peu de choses, bien faites.</p>
  ${ticks(['La carte en vraie page, lisible sur téléphone et visible sur Google (pas un PDF)', 'Les horaires, services et jours de fermeture, tenus à jour', 'Le lien de réservation de votre outil actuel, en un clic', 'Le plan d\'accès et le lien vers votre fiche Google Maps', 'Des photos des plats, de la salle et de la terrasse, prises chez vous', 'Un site léger qui s\'affiche vite, même avec une mauvaise connexion'])}
  <p>Le détail de l'offre est sur la page <a href="/site-internet/">création de site internet à Paris</a>.</p></div>
  <div class="rv"><h2 class="h2" style="font-size:clamp(28px,3vw,40px)">Community manager pour restaurant</h2>
  <p>Sur Instagram, un restaurant n'a pas besoin de suivre les tendances : des plats photographiés avant le service, l'équipe, l'ardoise du jour en stories et une bio avec l'adresse et le lien de réservation suffisent. Je m'en occupe comme <a href="/instagram/">community manager à Paris</a>, au rythme qui vous convient, et je relie le compte à votre <a href="/google-maps/">fiche Google My Business</a>.</p></div>
</div></div></section>`,
    description: `Restaurants, cafés et bistrots à Paris : site internet avec carte en ligne, Instagram, fiche Google Maps et réservations. Dès ${eur(P.maps)}.`,
    h1: 'Pour les restaurants et cafés : <span class="accent">remplir la salle</span> en semaine.',
    lede: 'Le samedi soir se remplit tout seul. Le mardi midi, beaucoup moins. Une fiche Google soignée, une carte lisible sur téléphone et un Instagram qui donne faim font la différence.',
    problems: ['La carte en ligne est un PDF illisible sur téléphone, ou n\'existe pas', 'Les photos Google ont été postées par des clients, de nuit, au flash', 'Les horaires changent mais pas sur Google : des clients trouvent porte close', 'L\'Instagram montre surtout des plats d\'il y a deux ans'],
    plan: ['Fiche Google Maps : catégories précises (bistrot, brunch, cave à manger…), menu, lien de réservation, photos du jour', 'Carte en ligne en HTML, lisible et indexée par Google, mise à jour en un message', 'Instagram : plats, équipe, coulisses, ardoise du jour en stories', 'Avis : QR code sur l\'addition, réponses à chaque avis'],
    faq: [['Pouvez-vous mettre ma carte en ligne et la tenir à jour ?', `Oui. Je l'intègre au site sous forme de vraie page (pas un PDF), lisible sur téléphone et visible sur Google. Avec l'entretien à ${eur(P.siteMonthly)}/mois, vous m'envoyez la nouvelle carte et elle est en ligne dans la journée.`], ['Vous faites les photos des plats ?', 'Oui, sur place, à la lumière du jour, en général avant le service. Je photographie aussi la salle, l\'équipe et la terrasse.'], ['Et les réservations ?', 'Je relie votre fiche Google, votre site et votre Instagram à votre outil de réservation actuel (TheFork, Zenchef, téléphone…). Je ne vends pas de logiciel de réservation.']],
  },
  {
    slug: 'boutiques-et-createurs', reads: ['instagram-boutique-paris', 'creation-site-vitrine-paris-prix', 'par-quoi-commencer-instagram-site-google-maps'], name: 'Boutiques et créateurs', image: 'secteur-boutiques',
    title: 'Instagram et site pour boutiques et créateurs à Paris',
    description: `Créateurs, concept stores, caves, librairies, fleuristes : Instagram, site vitrine et Google Maps pour faire venir les clients en boutique. Dès ${eur(P.maps)}.`,
    h1: 'Pour les boutiques : <span class="accent">montrer les nouveautés</span> avant qu\'elles partent.',
    lede: 'Vos plus belles pièces partent parfois avant d\'avoir été vues. Un Instagram régulier et une vitrine en ligne soignée donnent aux clients une raison de passer cette semaine.',
    problems: ['Les arrivages ne sont visibles qu\'en boutique', 'Le compte Instagram est irrégulier, faute de temps entre deux clients', 'Le site, s\'il existe, n\'a pas bougé depuis l\'ouverture', 'Les touristes et les nouveaux habitants ne vous trouvent pas sur Google'],
    plan: ['Instagram : arrivages, mises en scène, portraits de créateurs, coulisses', 'Site vitrine : univers, marques, horaires, accès, événements', 'Google Maps : catégories, photos de la vitrine et de l\'intérieur, attributs', 'Événements (vernissage, vente privée) annoncés partout en même temps'],
    faq: [['Pouvez-vous faire un site e-commerce ?', 'Je fais des sites vitrines, pas de boutique en ligne avec paiement. Si vous vendez déjà en ligne (Shopify, Etsy…), je relie votre site vitrine et votre Instagram à votre boutique existante.'], ['À quelle fréquence faut-il publier ?', 'Pour une boutique, deux publications par semaine et quelques stories suffisent largement, si elles sont belles et régulières. C\'est la formule Essentiel.'], ['Vous parlez anglais ?', 'Oui. Je peux rédiger vos publications et votre site en français et en anglais, utile dans les quartiers touristiques.']],
  },
  {
    slug: 'beaute-et-bien-etre', reads: ['avis-google-commerce', 'fiche-google-maps-commerce-paris', 'prix-community-manager-paris'], name: 'Beauté et bien-être', image: 'secteur-beaute',
    title: 'Site internet et Instagram pour coiffeur et institut, Paris',
    extra: `<section class="sec" id="site-coiffeur"><div class="wrap"><div class="split">
  <div class="rv"><p class="kicker">Site internet pour coiffeur et institut</p><h2 class="h2">Un site qui <span class="accent">remplit l'agenda</span>.</h2>
  <p class="lead">La création de site internet pour un coiffeur ou un institut de beauté sert surtout à rassurer et à faire réserver : on y vient pour voir le travail, les prix et le bouton de rendez-vous.</p>
  ${ticks(['Les prestations et leurs prix, clairs et à jour', 'Le lien vers votre outil de réservation (Planity ou autre), visible partout', 'Des photos du salon, de l\'équipe et des réalisations, avec l\'accord des clients', 'Le plan d\'accès et le lien vers votre fiche Google Maps', 'Des pages rapides, pensées pour le téléphone'])}
  <p>Voir l'offre de <a href="/site-internet/">création de site internet à Paris</a>, et la <a href="/google-maps/">fiche Google My Business</a> qui l'accompagne.</p></div>
  <div class="rv"><h2 class="h2" style="font-size:clamp(28px,3vw,40px)">Instagram, Google et site : <span class="accent">le même message</span></h2>
  <p>Votre Instagram montre le travail, votre fiche Google rassure avec les avis, et votre site donne les prix et le bouton de réservation. Les trois renvoient vers le même agenda. Je tiens l'Instagram comme <a href="/instagram/">community manager à Paris</a>, et je relie chaque lien à votre outil de rendez-vous.</p></div>
</div></div></section>`,
    description: `Coiffeurs, barbiers, instituts, ongleries : site internet, Instagram et fiche Google Maps pour un agenda plein et des avis qui rassurent. Dès ${eur(P.maps)}.`,
    h1: 'Pour la beauté et le bien-être : <span class="accent">un agenda plein</span>, des avis qui rassurent.',
    lede: 'Avant de confier ses cheveux ou sa peau à quelqu\'un, on regarde les avis et les photos. Votre fiche Google et votre Instagram sont votre portfolio, et votre salle d\'attente.',
    problems: ['Les réalisations ne sont pas montrées, ou mal éclairées', 'Peu d\'avis, ou des avis sans réponse', 'Le lien de prise de rendez-vous est difficile à trouver', 'Les prestations et les prix ne sont pas clairs en ligne'],
    plan: ['Instagram : avant/après (avec accord des clients), ambiance du salon, équipe', 'Fiche Google : prestations, prix, lien de réservation, photos du lieu', 'Avis : demande systématique au bon moment, réponses personnalisées', 'Site : prestations, tarifs, équipe, prise de rendez-vous'],
    faq: [['Comment montrer des avant/après sans gêner mes clientes ?', 'Toujours avec leur accord écrit, et souvent sans visage : une nuque, des mains, une coupe de dos suffisent. Je vous fournis un petit formulaire d\'autorisation.'], ['Vous connectez Planity ou mon outil de réservation ?', 'Oui, je relie votre outil de réservation existant à Google, Instagram et au site. Je ne revends pas de logiciel.'], ['Combien d\'avis faut-il ?', 'Il n\'y a pas de chiffre magique, mais des avis récents et réguliers comptent plus qu\'un gros total ancien. Le QR code au comptoir et un message après le rendez-vous suffisent souvent.']],
  },
  {
    slug: 'artisans-et-commerces-de-quartier', reads: ['par-quoi-commencer-instagram-site-google-maps', 'fiche-google-maps-commerce-paris', 'nom-de-domaine-commerce'], name: 'Artisans et commerces de quartier', image: 'secteur-artisans',
    title: 'Google Maps et Instagram pour artisans à Paris',
    description: `Boulangers, fleuristes, cavistes, fromagers, ateliers : rendre votre savoir-faire visible sur Google Maps, Instagram et un site à votre nom. Dès ${eur(P.maps)}.`,
    h1: 'Pour les artisans : <span class="accent">le savoir-faire</span>, enfin visible.',
    lede: 'Votre métier se voit dans les gestes, les matières et le temps passé. C\'est exactement ce qui fonctionne en photo, et ce que vos voisins ne connaissent pas encore.',
    problems: ['Le travail se fait à l\'atelier, loin des regards', 'La fiche Google est incomplète ou tenue par quelqu\'un d\'autre', 'Le téléphone sonne pour demander les horaires', 'Pas de temps pour les réseaux entre la production et la vente'],
    plan: ['Google Maps : la priorité, avec horaires exacts, photos et services', 'Instagram : gestes, matières, produits du jour, coulisses', 'Site simple : savoir-faire, produits, commandes spéciales, accès', 'Saisonnalité : fêtes, nouveautés, fermetures annoncées à l\'avance'],
    faq: [['Je n\'ai vraiment pas le temps, ça marche quand même ?', 'Oui, c\'est le principe. Une heure de photos par mois et un message pour me dire ce qui change : je m\'occupe du reste.'], ['Je fais des commandes sur mesure, on peut le montrer ?', 'Bien sûr. Une page dédiée sur le site et des stories à la une sur Instagram expliquent comment commander, avec des exemples.'], ['Par quoi commencer avec un petit budget ?', `Par la fiche Google Maps, dès ${eur(P.maps)}. C'est le plus petit investissement et celui qui rapporte le plus vite.`]],
  },
];

export const sectorPages = () => SECTORS.map(s => {
  const p = `/pour/${s.slug}/`;
  const crumbs = [['Pour qui', '/#pour-qui'], [s.name, p]];
  const body = `
${phero({ crumbs: [[s.name, p]], tone: SECTOR_TONE[s.slug], art: croquis(SECTOR_ART[s.slug], { w: 200 }), kicker: s.name + ' · Paris', h1: s.h1, lede: s.lede, extra: `<div class="btns" style="margin-top:28px"><a class="btn" href="/contact/">Prendre rendez-vous <span class="arr">→</span></a><a class="btn line" href="/tarifs/">Voir les tarifs</a></div>` })}
<section class="sec" style="padding-top:clamp(24px,4vw,48px)"><div class="wrap"><div class="split">
  <div class="split-img rv">${img(s.image, { eager: true, sizes: '(max-width:860px) 100vw, 50vw' })}</div>
  <div class="rv"><h2 class="h2" style="font-size:clamp(28px,3vw,40px)">Ce que je vois <span class="accent">souvent</span></h2>${ticks(s.problems)}
  <h2 class="h2" style="font-size:clamp(28px,3vw,40px);margin-top:36px">Ce que je mets en place</h2>${ticks(s.plan)}</div>
</div></div></section>
${s.extra || ''}
<section class="sec band"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Par où commencer</p><h2>Trois portes d'entrée, <span class="accent">un seul</span> interlocuteur.</h2></div><p>Vous pouvez commencer petit et ajouter le reste plus tard. Tout est pensé pour aller ensemble.</p></div>
  <div class="plans">
    <a class="plan b-jaune rv" href="/google-maps/" style="text-decoration:none"><h3>Google Maps</h3><p class="price">${eur(P.maps)}</p><p class="for">Être trouvé à deux rues de chez vous.</p><span class="btn line">Découvrir</span></a>
    <a class="plan b-rouge rv" href="/instagram/" style="text-decoration:none"><span class="tag">Au mois</span><h3>Instagram</h3><p class="price">${eur(P.igEssentiel)}<small>/mois</small></p><p class="for">Donner envie de passer, chaque semaine.</p><span class="btn">Découvrir</span></a>
    <a class="plan b-bleu rv" href="/site-internet/" style="text-decoration:none"><h3>Site internet</h3><p class="price">${eur(P.site)}</p><p class="for">Une vitrine à votre nom, qui vous appartient.</p><span class="btn line">Découvrir</span></a>
  </div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Questions fréquentes</p><h2>${s.name} : <span class="accent">vos questions</span></h2></div></div>
  ${faqHtml(s.faq)}
</div></section>
${readsHtml(s.reads)}
${ctaBand()}`;
  return { path: p, html: page({ path: p, title: s.title, description: s.description, tone: SECTOR_TONE[s.slug], body, crumbs: [[s.name, p]], jsonld: [ORG, faqLd(s.faq)] }) };
});

// ---------- Journal ----------
const FIRST_ARTICLES = [
  {
    slug: 'prix-community-manager-paris', image: 'journal-prix', date: '2026-12-16',
    title: 'Tarif d\'un community manager à Paris : combien ça coûte ?', modified: '2026-12-17',
    seoTitle: 'Tarif community manager à Paris : les prix en 2027',
    description: 'Tarif d\'un community manager à Paris : freelance, agence ou abonnement, combien ça coûte par mois, ce qui est compris et comment comparer.',
    excerpt: 'Freelances, agences, abonnements : les vrais prix, ce qu\'ils comprennent, et les pièges à éviter.',
    body: `
<p class="lead">C'est la première question que me posent les commerçants, souvent avec un peu d'appréhension. Voici les ordres de grandeur du marché, relevés en décembre 2026, pour comparer en connaissance de cause.</p>
<h2>Combien coûte un community manager par mois ?</h2>
<p>Pour un commerce, comptez en général entre 300 et 800 € par mois avec un freelance (quatre à huit publications), et de 900 à 3 000 € par mois avec une agence. Chez moi : ${eur(P.igEssentiel)} par mois pour huit publications et des stories chaque semaine, ou ${eur(P.igPlus)} avec une séance photo mensuelle, sans engagement.</p>
<h2>Combien coûte un community manager freelance ?</h2>
<p>Sur les plateformes comme Codeur, le tarif journalier moyen d'un freelance Instagram tourne autour de 130 €. En forfait mensuel, la fourchette habituelle est de 300 à 800 €. Le détail, et ce qu'il faut comparer, est ci-dessous.</p>
<h2>Les trois façons de déléguer son Instagram</h2>
<h3>1. Un freelance</h3>
<p>C'est l'option la plus répandue. Sur les plateformes comme Codeur, le tarif journalier moyen d'un freelance Instagram tourne autour de 130 €, et les forfaits mensuels de community management se situent généralement entre 300 et 800 € par mois pour quatre à huit publications. La qualité varie énormément d'une personne à l'autre, et le travail se fait le plus souvent à distance, à partir de vos propres photos.</p>
<h3>2. Une agence</h3>
<p>Les agences parisiennes spécialisées publient rarement leurs prix. Celles qui le font annoncent des formules Instagram à partir d'environ 490 € par mois pour une douzaine de publications avec séance photo, et les grilles du marché placent les forfaits d'agence entre 900 € par mois (huit publications) et 3 000 € par mois. Beaucoup se concentrent sur les restaurants.</p>
<h3>3. Les offres groupées à l'abonnement</h3>
<p>Certaines plateformes nationales ajoutent un module « réseaux sociaux » à leur site loué, pour quelques dizaines d'euros par mois en plus de frais de mise en place. Le prix d'appel est bas, mais l'engagement est souvent de douze mois ou plus, et le contenu reste générique.</p>
<h2>Ce qu'il faut regarder, au-delà du prix</h2>
<ul>
<li><strong>Qui fait les photos ?</strong> Des images prises chez vous valent bien plus que des visuels de banque d'images ou des montages.</li>
<li><strong>Combien de publications, et lesquelles ?</strong> Huit publications soignées par mois suffisent largement à un commerce de quartier.</li>
<li><strong>Y a-t-il un engagement ?</strong> Méfiez-vous des contrats de douze mois reconduits automatiquement.</li>
<li><strong>À qui appartient le compte ?</strong> Il doit rester à votre nom, avec vos identifiants.</li>
<li><strong>Le prix est-il affiché ?</strong> Un prix publié est un prix qu'on ne négocie pas à la tête du client.</li>
</ul>
<h2>Nos tarifs, pour comparaison</h2>
<table><thead><tr><th>Formule</th><th>Contenu</th><th>Prix</th></tr></thead><tbody>
<tr><td>Mise en place</td><td>Profil, séance photo, 9 publications de lancement, modèles</td><td>${eur(P.igSetup)}, une fois</td></tr>
<tr><td>Essentiel</td><td>8 publications + stories chaque semaine, point mensuel</td><td>${eur(P.igEssentiel)}/mois</td></tr>
<tr><td>Plus</td><td>12 publications dont reels, séance photo mensuelle, commentaires</td><td>${eur(P.igPlus)}/mois</td></tr>
</tbody></table>
<p>Sans engagement, TVA non applicable : ce sont les prix que vous payez. Le détail est sur la page <a href="/instagram/">community manager à Paris</a> et sur la page <a href="/tarifs/">Tarifs</a>.</p>
<p class="note">Sources : tarifs publics relevés en décembre 2026 sur Codeur (tarifs des freelances Instagram), La Fabrique du Net (tarifs des community managers en 2026) et les sites d'agences parisiennes. Ces ordres de grandeur évoluent : vérifiez toujours le devis final.</p>`,
  },
  {
    slug: 'fiche-google-maps-commerce-paris', image: 'journal-maps', date: '2026-12-16',
    title: 'Fiche Google My Business : le guide pour les commerces', modified: '2026-12-17',
    seoTitle: 'Fiche Google My Business : le guide pour commerces (2027)',
    faq: [
      ['Comment créer une fiche Google My Business ?', 'Connectez-vous à Google Business Profile avec un compte Google, ajoutez votre établissement (nom exact, catégorie, adresse, téléphone, site), puis validez la vérification demandée par Google : vidéo, téléphone ou courrier. La fiche apparaît ensuite sur Google Maps et dans la recherche.'],
      ['Comment accéder à sa fiche Google My Business ?', 'Connectez-vous avec le compte Google qui gère la fiche, puis cherchez le nom de votre commerce sur Google : le panneau de gestion s\'affiche au-dessus des résultats. Si vous voyez « Vous êtes le propriétaire de cet établissement ? », la fiche n\'est pas encore à vous et il faut la revendiquer.'],
      ['Comment optimiser sa fiche Google My Business ?', 'Choisissez une catégorie principale précise, tenez les horaires à jour, ajoutez des photos récentes prises de jour, demandez des avis et répondez à chacun, et reliez la fiche à votre site et à votre réservation.'],
    ],
    description: 'Créer, revendiquer et optimiser votre fiche Google My Business (Google Business Profile) : catégories, photos, horaires, avis. Le guide pour commerces.',
    excerpt: 'Catégories, photos, horaires, avis : la check-list pour apparaître quand on cherche « près de moi ».',
    body: `
<p class="lead">Pour un commerce de quartier, la fiche Google My Business (rebaptisée « Google Business Profile », visible sur Google Maps) est souvent plus consultée que le site internet. C'est elle qui s'affiche quand on cherche « fleuriste près de moi » ou « café Paris 11 ». Voici comment la créer, y accéder et la rendre impeccable.</p>
<h2>Comment créer une fiche Google My Business ?</h2>
<p>Connectez-vous à Google Business Profile avec un compte Google, ajoutez votre établissement (nom exact, catégorie, adresse, téléphone, site), puis validez la vérification demandée par Google : vidéo, téléphone ou courrier. La fiche apparaît ensuite sur Google Maps et dans la recherche.</p>
<p>Avant de créer quoi que ce soit, cherchez votre commerce sur Google Maps : beaucoup de fiches existent déjà, créées automatiquement par Google ou par un ancien propriétaire. Dans ce cas, on ne crée pas une seconde fiche, on revendique celle qui existe.</p>
<h2>Comment accéder à sa fiche Google My Business ?</h2>
<p>Connectez-vous avec le compte Google qui gère la fiche, puis cherchez le nom de votre commerce sur Google : le panneau de gestion s'affiche au-dessus des résultats. Si vous voyez le lien « Vous êtes le propriétaire de cet établissement ? », la fiche n'est pas encore à vous.</p>
<p>La revendication passe par une vérification (vidéo, téléphone ou courrier selon les cas). Si un ancien prestataire ou un ancien gérant a gardé l'accès, la même démarche permet de demander la propriété.</p>
<h2>Comment optimiser sa fiche Google My Business ?</h2>
<p>Choisissez une catégorie principale précise, tenez les horaires à jour, ajoutez des photos récentes prises de jour, demandez des avis et répondez à chacun, et reliez la fiche à votre site et à votre réservation. Le détail, point par point :</p>
<h3>1. Choisir les bonnes catégories</h3>
<p>La catégorie principale est le réglage le plus important. Soyez précis : « Boulangerie » plutôt que « Magasin d'alimentation », « Bar à vin » plutôt que « Bar ». Ajoutez ensuite quelques catégories secondaires réellement pertinentes, pas plus.</p>
<h3>2. Des horaires exacts, toujours</h3>
<p>Rien n'agace plus qu'une porte close à l'heure indiquée ouverte. Renseignez les horaires habituels, puis les horaires exceptionnels : jours fériés, vacances d'août, inventaire.</p>
<h3>3. Des photos récentes, prises de jour</h3>
<ul>
<li>La façade, pour qu'on vous reconnaisse depuis le trottoir</li>
<li>L'intérieur, sous plusieurs angles</li>
<li>Vos produits ou vos réalisations</li>
<li>L'équipe au travail, si elle est d'accord</li>
</ul>
<p>Ajoutez-en quelques-unes chaque mois : une fiche active inspire confiance, aux clients comme à Google.</p>
<h3>4. Les avis : demander, répondre, ne jamais acheter</h3>
<p>Les avis récents comptent beaucoup. Demandez-les au bon moment (à la caisse, après une prestation) avec un QR code ou un lien court. Répondez à chacun, y compris aux critiques, calmement et sans vous justifier à l'excès. Acheter de faux avis ou en offrir une contrepartie est interdit, et sanctionné par la DGCCRF comme par Google.</p>
<h3>5. Relier la fiche à tout le reste</h3>
<p>Lien vers votre site, menu ou catalogue, lien de réservation, et la même adresse, le même nom et le même téléphone partout (site, Instagram, Pages Jaunes). Cette cohérence aide Google à vous faire confiance.</p>
<h2>Les erreurs les plus fréquentes</h2>
<ul>
<li>Ajouter « Paris » ou des mots-clés dans le nom du commerce : c'est contraire aux règles de Google et peut faire suspendre la fiche.</li>
<li>Laisser des photos de clients floues en première position.</li>
<li>Oublier de mettre à jour les horaires pendant les vacances.</li>
<li>Ne jamais répondre aux avis.</li>
</ul>
<p>Vous préférez déléguer ? Je crée ou reprends votre fiche, la complète et vous laisse un QR code d'avis pour le comptoir, à partir de ${eur(P.maps)}. Voir la <a href="/google-maps/">création de fiche Google My Business à Paris</a>.</p>`,
  },
];

// Newest first
const ARTICLES = [...MORE_ARTICLES, ...FIRST_ARTICLES.map(a => ({ ...a, related: a.related || (a.slug === 'prix-community-manager-paris' ? ['instagram-restaurant-paris', 'instagram-boutique-paris', 'creation-site-vitrine-paris-prix'] : ['avis-google-commerce', 'par-quoi-commencer-instagram-site-google-maps', 'instagram-restaurant-paris']) }))];
const bySlug = Object.fromEntries(ARTICLES.map(a => [a.slug, a]));
const imgUrl = name => `${SITE}/images/${name}.jpg`;

// "À lire" links, used on service and sector pages
export const readsHtml = (slugs, title = 'À lire <span class="accent">aussi</span>') => `<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="sec-head rv"><div><p class="kicker">Journal</p><h2>${title}</h2></div></div>
  <div class="reads">${slugs.map(s => bySlug[s]).filter(Boolean).map(a => `<a class="rv" href="/journal/${a.slug}/"><small>Guide</small>${a.title}</a>`).join('')}</div>
</div></section>`;

export function journal() {
  const body = `
${phero({ crumbs: [['Journal', '/journal/']], tone: 'bleu', art: croquis('cafe', { w: 200 }), kicker: 'Journal', h1: 'Conseils <span class="accent">de comptoir</span>.', lede: 'Des guides courts et concrets pour les commerçants qui veulent mieux exister en ligne, avec ou sans moi.' })}
<section class="sec" style="padding-top:clamp(24px,4vw,48px)"><div class="wrap"><ul class="rows index">
${ARTICLES.map((a, i) => `<li><a class="row b-bleu" href="/journal/${a.slug}/"><span class="idx">${new Date(a.modified || a.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })}</span><span class="row-name"><span class="row-title">${a.title}</span><span class="row-text">${a.excerpt}</span></span><span class="arr" aria-hidden="true">→</span></a></li>`).join('\n')}
</ul></div></section>
${ctaBand()}`;
  return { path: '/journal/', html: page({ path: '/journal/', crumbs: [['Journal', '/journal/']], title: 'Journal · conseils pour commerçants · Kramer Services', description: 'Guides pratiques pour les commerces parisiens : Instagram, site vitrine, fiche Google Maps, avis Google, prix et nom de domaine.', body, jsonld: [ORG, { '@context': 'https://schema.org', '@type': 'Blog', '@id': SITE + '/journal/#blog', name: 'Journal Kramer Services', url: SITE + '/journal/', inLanguage: 'fr-FR', publisher: { '@id': SITE + '/#business' }, blogPost: ARTICLES.map(a => ({ '@type': 'BlogPosting', headline: a.title, url: `${SITE}/journal/${a.slug}/`, datePublished: a.date, image: imgUrl(a.image) })) }] }) };
}

export const articlePages = () => ARTICLES.map(a => {
  const p = `/journal/${a.slug}/`;
  const d = new Date(a.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const body = `
<div class="read-progress" aria-hidden="true"></div>
${phero({ crumbs: [['Journal', '/journal/'], [a.title, p]], kicker: 'Journal', h1: a.title, extra: `<p class="article-meta">Par Matteo Kramer · ${d}</p>` })}
<section class="sec" style="padding-top:0"><div class="wrap">
  <div class="article-cover">${img(a.image, { eager: true, sizes: '100vw' })}</div>
  <article class="prose" style="margin:0 auto">${a.body}</article>
  <aside class="related" aria-label="Articles liés"><h2>À lire <span class="accent">ensuite</span></h2><div class="posts">
  ${(a.related || []).map(r => bySlug[r]).filter(Boolean).map(r => `<a class="post rv" href="/journal/${r.slug}/"><div class="post-img">${img(r.image, { sizes: '(max-width:860px) 100vw, 33vw', alt: '' })}</div><h3>${r.title}</h3><p>${r.excerpt}</p></a>`).join('')}
  </div></aside>
</div></section>
${ctaBand()}`;
  return {
    path: p, html: page({
      path: p, ogType: 'article', ogImage: { url: imgUrl(a.image), w: 1600, h: 900, alt: a.title }, crumbs: [['Journal', '/journal/'], [a.title, p]], title: a.seoTitle, description: a.description, body,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, datePublished: a.date, dateModified: a.modified || a.date, inLanguage: 'fr-FR', author: { '@type': 'Person', name: LEGAL.owner, url: SITE + '/a-propos/' }, publisher: { '@id': SITE + '/#business' }, mainEntityOfPage: SITE + p, image: imgUrl(a.image), isPartOf: { '@id': SITE + '/journal/#blog' } }, ...(a.faq ? [faqLd(a.faq)] : [])],
    }),
  };
});
export const ARTICLE_LIST = ARTICLES;

// ---------- Legal ----------
export function mentions() {
  const body = `
${phero({ crumbs: [['Mentions légales', '/mentions-legales/']], h1: 'Mentions légales' })}
<section class="sec" style="padding-top:0"><div class="wrap"><div class="prose">
<h2>Éditeur du site</h2>
<p>${NAME}, nom commercial de ${LEGAL.owner}, ${LEGAL.form}<br>${LEGAL.address}<br>SIRET : ${LEGAL.siret}<br>${LEGAL.rcs}<br>${LEGAL.vat}<br>Contact : <a data-mail href="#">contact [at] kramer.services</a></p>
<h2>Directeur de la publication</h2><p>${LEGAL.owner}</p>
<h2>Hébergeur</h2><p>GitHub Pages, GitHub, Inc.<br>88 Colin P. Kelly Jr Street, San Francisco, CA 94107, États-Unis<br>support.github.com</p>
<h2>Propriété intellectuelle</h2>
<p>Les textes, la mise en page et l'identité visuelle de ce site sont la propriété de ${NAME}. Les réalisations présentées sont reproduites avec l'accord de leurs propriétaires. Certaines images d'ambiance ont été créées à l'aide d'outils d'intelligence artificielle (Adobe Firefly) ; elles illustrent des situations types et ne représentent ni des clients ni des lieux réels. La vidéo d'ambiance de la page d'accueil a, elle aussi, été générée par intelligence artificielle avec Adobe Firefly. Toute reproduction sans autorisation est interdite.</p>
<h2>Polices de caractères</h2><p>Bricolage Grotesque (The Bricolage Grotesque Project Authors), Geist et Geist Mono (The Geist Project Authors), sous licence SIL Open Font License 1.1, hébergées sur ce site.</p>
<h2>Données personnelles et cookies</h2><p>Voir la page <a href="/confidentialite/">Confidentialité</a>.</p>
</div></div></section>`;
  return { path: '/mentions-legales/', html: page({ path: '/mentions-legales/', crumbs: [['Mentions légales', '/mentions-legales/']], title: 'Mentions légales · Kramer Services', description: 'Mentions légales du site kramer.services.', body, noindex: true }) };
}

export function confidentialite() {
  const body = `
${phero({ crumbs: [['Confidentialité', '/confidentialite/']], h1: 'Confidentialité', lede: 'En bref : ce site ne collecte aucune donnée, n\'utilise aucun cookie et ne charge aucune ressource extérieure.' })}
<section class="sec" style="padding-top:0"><div class="wrap"><div class="prose">
<h2>Ce que ce site ne fait pas</h2>
<ul><li>Aucun cookie, aucun traceur publicitaire, aucun outil de mesure d'audience.</li><li>Aucune police, image ou script chargé depuis un autre site.</li><li>Aucun formulaire qui enregistre vos réponses : le formulaire de contact ouvre simplement votre propre messagerie avec un e-mail prérempli.</li></ul>
<p>Aucun bandeau de consentement n'est donc nécessaire.</p>
<h2>Hébergement</h2>
<p>Le site est hébergé par GitHub Pages (GitHub, Inc., États-Unis). Comme tout hébergeur, GitHub peut traiter des données techniques de connexion (dont l'adresse IP) pour assurer le service et sa sécurité, selon sa propre politique de confidentialité.</p>
<h2>Les e-mails que vous m'envoyez</h2>
<p>Responsable de traitement : ${LEGAL.owner} (${NAME}), ${LEGAL.address}.</p>
<p>Les informations contenues dans vos e-mails (nom, commerce, coordonnées, message) sont utilisées uniquement pour vous répondre et, le cas échéant, préparer une proposition commerciale. Base légale : mesures précontractuelles prises à votre demande (article 6.1.b du RGPD). Elles ne sont ni vendues ni transmises à des tiers, et sont conservées au plus trois ans après notre dernier échange, puis supprimées. Les e-mails sont hébergés par Apple (iCloud).</p>
<h2>Vos droits</h2>
<p>Vous pouvez demander l'accès, la rectification, l'effacement ou la limitation de vos données, ou vous opposer à leur traitement, en écrivant à <a data-mail href="#">contact [at] kramer.services</a>. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).</p>
<p class="note">Dernière mise à jour : 16 décembre 2026.</p>
</div></div></section>`;
  return { path: '/confidentialite/', html: page({ path: '/confidentialite/', crumbs: [['Confidentialité', '/confidentialite/']], title: 'Confidentialité · Kramer Services', description: 'Politique de confidentialité de kramer.services : aucun cookie, aucune donnée collectée par le site.', body, noindex: true }) };
}

export function notFound() {
  const body = `
${phero({ tone: 'jaune', art: croquis('pigeon', { w: 220 }), kicker: 'Erreur 404', h1: 'Cette page a <span class="accent">fermé boutique</span>.', lede: 'Elle a peut-être déménagé, ou n\'a jamais existé. Voici quelques adresses sûres.', extra: `<div class="btns" style="margin-top:28px"><a class="btn" href="/">Retour à l'accueil <span class="arr">→</span></a><a class="btn line" href="/tarifs/">Tarifs</a><a class="btn line" href="/contact/">Contact</a></div>` })}`;
  return { path: '/404.html', file: '404.html', html: page({ path: '/404.html', title: 'Page introuvable · Kramer Services', description: 'Cette page n\'existe pas.', body, noindex: true }) };
}
