// Journal articles added on 17 Dec 2026. Each one targets one realistic local query.
// Rules: no invented clients, figures, reviews or results. Market prices are given as
// hedged orders of magnitude; legal points cite the text they come from.
import { PRICES as P, eur } from './config.mjs';

export const MORE_ARTICLES = [
  {
    slug: 'par-quoi-commencer-instagram-site-google-maps', image: 'bandeau-rue', date: '2026-12-17',
    title: 'Instagram, site internet ou Google Maps : par quoi commencer ?',
    seoTitle: 'Instagram, site ou Google Maps : par quoi commencer ?',
    description: 'Petit commerce à Paris, petit budget : commencer par la fiche Google Maps, Instagram ou un site vitrine ? Le bon ordre, selon votre activité.',
    excerpt: 'Budget serré, peu de temps : le bon ordre pour exister en ligne, selon votre type de commerce.',
    related: ['fiche-google-maps-commerce-paris', 'creation-site-vitrine-paris-prix', 'instagram-restaurant-paris'],
    body: `
<p class="lead">Quand on tient un commerce, on n'a ni le temps ni le budget de tout faire en même temps. Bonne nouvelle : il y a un ordre logique, et il commence presque toujours par le moins cher.</p>
<h2>1. D'abord, la fiche Google Maps</h2>
<p>C'est ce que voient les gens qui vous cherchent, ou qui cherchent « fleuriste », « coiffeur » ou « brunch » autour d'eux. Une fiche complète (bonne catégorie, horaires exacts, photos récentes, avis avec réponses) répond déjà à l'essentiel : où vous êtes, quand c'est ouvert, à quoi ça ressemble.</p>
<p>Elle est gratuite côté Google. Ce qui prend du temps, c'est de bien la remplir et de la faire vivre. C'est pour cela que je la conseille en premier : c'est l'effort le plus petit pour l'effet le plus direct. Le pas à pas est dans <a href="/journal/fiche-google-maps-commerce-paris/">notre guide de la fiche Google Maps</a>.</p>
<h2>2. Ensuite, Instagram ou le site ? Ça dépend de ce que vous vendez</h2>
<h3>Instagram d'abord si votre commerce se voit</h3>
<p>Restaurants, cafés, boulangeries, fleuristes, boutiques de créateurs, salons : si vos produits ou votre lieu sont beaux, Instagram est votre vitrine de quartier. Les clients y regardent l'ambiance, les plats, les nouveautés, avant de pousser la porte.</p>
<h3>Le site d'abord si on vous pose des questions</h3>
<p>Si le téléphone sonne pour demander les prix, la carte, les prestations, les délais ou comment commander, un site vitrine fait gagner du temps à tout le monde. C'est aussi le seul endroit qui vous appartient entièrement : Google et Instagram peuvent changer leurs règles, votre site reste à vous.</p>
<h2>3. Puis relier les trois</h2>
<p>Le même nom, la même adresse, les mêmes horaires et le même téléphone partout. La fiche Google pointe vers le site, le site affiche l'Instagram, la bio Instagram renvoie vers le site ou la réservation. Cette cohérence rassure les clients et aide Google à vous faire confiance.</p>
<h2>En résumé</h2>
<table><thead><tr><th>Votre situation</th><th>Commencez par</th></tr></thead><tbody>
<tr><td>Vous n'avez presque rien en ligne</td><td>Fiche Google Maps</td></tr>
<tr><td>Votre lieu et vos produits sont très visuels</td><td>Google Maps, puis Instagram</td></tr>
<tr><td>On vous appelle sans arrêt pour les mêmes questions</td><td>Google Maps, puis site vitrine</td></tr>
<tr><td>Vous ouvrez bientôt</td><td>Les trois ensemble, à partir d'une seule séance photo</td></tr>
</tbody></table>
<p>Pour une ouverture, le <a href="/tarifs/#pack">Pack Lancement</a> réunit les trois pour ${eur(P.pack)}. Sinon, la <a href="/google-maps/">fiche Google Maps</a> démarre à ${eur(P.maps)}.</p>`,
  },
  {
    slug: 'creation-site-vitrine-paris-prix', image: 'service-site', date: '2026-12-17',
    title: 'Combien coûte un site vitrine pour un commerce à Paris ?',
    seoTitle: 'Prix d\'un site vitrine : combien ça coûte à Paris ? (2027)', modified: '2026-12-17',
    description: 'Créateur de site, freelance, agence ou site loué à l\'abonnement : ce que coûte vraiment un site vitrine de commerce à Paris, frais annuels compris.',
    excerpt: 'Site loué, freelance, agence : les vrais coûts, la première année et les suivantes.',
    related: ['nom-de-domaine-commerce', 'par-quoi-commencer-instagram-site-google-maps', 'prix-community-manager-paris'],
    body: `
<p class="lead">« Combien pour un site ? » La réponse honnête est : ça dépend surtout de qui le fait, de qui en est propriétaire, et de ce que vous paierez chaque année ensuite. Voici comment s'y retrouver.</p>
<h2>Combien coûte un site vitrine ?</h2>
<p>En résumé : quelques dizaines d'euros par mois si vous le faites vous-même avec un créateur de site, de quelques centaines à quelques milliers d'euros en forfait avec un freelance, et davantage avec une agence. Ajoutez chaque année le nom de domaine et, selon les cas, l'hébergement et les mises à jour. Chez moi, un site vitrine de trois à cinq pages coûte à partir de ${eur(P.site)}, payé une fois.</p>
<h2>Les quatre façons d'avoir un site</h2>
<h3>1. Le faire soi-même avec un créateur de site</h3>
<p>Les outils grand public (Wix, Squarespace, Shopify pour la vente, etc.) fonctionnent à l'abonnement mensuel ou annuel, de l'ordre de quelques dizaines d'euros par mois selon la formule. C'est la solution la moins chère en argent, la plus chère en temps : textes, photos, mise en page et référencement restent à votre charge. Et le site n'existe que tant que l'abonnement est payé.</p>
<h3>2. Un site loué par une plateforme nationale</h3>
<p>Certaines entreprises proposent un site « clé en main » contre un abonnement mensuel, souvent avec un engagement de un à plusieurs années. Lisez attentivement la durée d'engagement, les conditions de résiliation et ce qui se passe à la fin : dans bien des cas, vous ne repartez ni avec le site, ni parfois avec le nom de domaine.</p>
<h3>3. Un freelance</h3>
<p>Un site vitrine de quelques pages réalisé par un indépendant se facture le plus souvent en forfait, de quelques centaines à quelques milliers d'euros selon le design, les textes, les photos et le nombre de pages. Les écarts sont grands : comparez ce qui est inclus, pas seulement le prix.</p>
<h3>4. Une agence</h3>
<p>Les agences web facturent généralement plus cher, car plusieurs personnes interviennent (chef de projet, graphiste, développeur, rédacteur). Pour un petit commerce, c'est rarement nécessaire.</p>
<h2>Les frais qu'on oublie</h2>
<ul>
<li><strong>Le nom de domaine</strong> (votre-commerce.fr) : quelques euros à une vingtaine d'euros par an selon l'extension et le bureau d'enregistrement. Il doit être à votre nom : voir <a href="/journal/nom-de-domaine-commerce/">pourquoi c'est important</a>.</li>
<li><strong>L'hébergement</strong> : de gratuit (pour un site statique léger) à quelques euros par mois.</li>
<li><strong>Les mises à jour</strong> : horaires, carte, fermetures. Soit vous les faites, soit quelqu'un les fait pour vous.</li>
<li><strong>Les photos</strong> : un site avec des photos de téléphone mal éclairées perd une bonne partie de son intérêt.</li>
</ul>
<h2>Les questions à poser avant de signer</h2>
<ul>
<li>Le nom de domaine sera-t-il enregistré à mon nom ?</li>
<li>Que se passe-t-il si j'arrête de payer ? Est-ce que je garde le site ?</li>
<li>Y a-t-il un engagement de durée ?</li>
<li>Les textes et les photos sont-ils compris ?</li>
<li>Les mentions légales obligatoires sont-elles rédigées ?</li>
<li>Le site est-il rapide sur téléphone ?</li>
</ul>
<h2>Notre prix, pour comparer</h2>
<p>Un site vitrine de trois à cinq pages, design sur mesure, photos faites chez vous, textes, mentions légales et hébergement la première année : à partir de ${eur(P.site)}, payé une fois. Le site et le domaine sont à vous. L'entretien (horaires, carte, vérifications) est optionnel, à ${eur(P.siteMonthly)} par mois. Détails sur la page <a href="/site-internet/">création de site internet à Paris</a>.</p>
<p class="note">Les prix du marché cités sont des ordres de grandeur relevés en décembre 2026. Ils varient selon les prestataires : demandez toujours un devis écrit et détaillé.</p>`,
  },
  {
    slug: 'instagram-restaurant-paris', image: 'secteur-restaurants', date: '2026-12-17',
    title: 'Instagram pour un restaurant à Paris : quoi publier, et à quel rythme',
    seoTitle: 'Instagram pour restaurant à Paris : quoi publier',
    description: 'Bio, stories à la une, photos de plats, rythme de publication : le guide pratique d\'Instagram pour les restaurants, cafés et bistrots parisiens.',
    excerpt: 'Bio, stories à la une, photos de plats, rythme : ce qui remplit vraiment une salle.',
    related: ['prix-community-manager-paris', 'avis-google-commerce', 'instagram-boutique-paris'],
    body: `
<p class="lead">Pour un restaurant, Instagram n'est pas un concours de popularité. C'est l'endroit où un client hésitant vérifie que c'est bon, que c'est ouvert et qu'il peut réserver. Tout le reste est du bonus.</p>
<h2>La bio : répondre à trois questions en deux secondes</h2>
<ul>
<li><strong>Qu'est-ce que c'est ?</strong> « Bistrot de saison », « Cave à manger », « Brunch et café de spécialité ».</li>
<li><strong>Où et quand ?</strong> Arrondissement ou quartier, jours d'ouverture.</li>
<li><strong>Comment venir ?</strong> Un lien vers la réservation ou votre site, et le bouton « Appeler » ou « Itinéraire » activé dans le profil professionnel.</li>
</ul>
<h2>Les stories à la une : votre service client</h2>
<p>Ce sont les petites bulles sous la bio. Elles restent affichées en permanence et répondent aux questions avant qu'on vous les pose : <em>Carte</em>, <em>Horaires</em>, <em>Réserver</em>, <em>Privatisation</em>, <em>L'équipe</em>. Des couvertures sobres et homogènes suffisent.</p>
<h2>Quoi publier</h2>
<ul>
<li><strong>Les plats</strong>, bien sûr, mais photographiés à la lumière du jour, près d'une fenêtre, avant le service.</li>
<li><strong>Les produits et les fournisseurs</strong> : le maraîcher, le fromager, l'arrivage du jour.</li>
<li><strong>L'équipe</strong> : en cuisine, en salle, au passe. Les gens reviennent aussi pour les personnes.</li>
<li><strong>La salle et la terrasse</strong>, à différents moments de la journée.</li>
<li><strong>L'ardoise du jour</strong> en story, chaque midi si vous en avez une.</li>
<li><strong>Les événements</strong> : nouvelle carte, soirée, fermeture annuelle, réouverture.</li>
</ul>
<h2>À quel rythme ?</h2>
<p>La régularité compte plus que la quantité. Deux publications soignées par semaine et quelques stories font bien mieux que dix publications une semaine, puis rien pendant un mois. Choisissez un rythme que vous (ou la personne qui vous aide) pouvez tenir toute l'année.</p>
<h2>Les erreurs fréquentes</h2>
<ul>
<li>Des photos prises le soir, au flash, sur une table encombrée.</li>
<li>Un lien de réservation cassé, ou pas de lien du tout.</li>
<li>Des horaires différents entre Instagram, Google et la porte.</li>
<li>Des messages privés sans réponse pendant des jours.</li>
<li>Oublier la géolocalisation : identifiez toujours votre adresse sur les publications.</li>
</ul>
<h2>Et Google, dans tout ça ?</h2>
<p>Beaucoup de clients découvrent un restaurant sur Google Maps, puis vérifient l'Instagram. Les deux doivent raconter la même chose. Voir aussi <a href="/journal/avis-google-commerce/">comment obtenir plus d'avis Google</a> et la page dédiée aux <a href="/pour/restaurants-et-cafes/">restaurants et cafés</a>.</p>
<p>Vous préférez déléguer ? Je photographie sur place et je publie pour vous, dès ${eur(P.igEssentiel)} par mois, sans engagement. <a href="/instagram/">Gestion Instagram</a>.</p>`,
  },
  {
    slug: 'avis-google-commerce', image: 'service-maps', date: '2026-12-17',
    title: 'Comment avoir plus d\'avis Google (légalement) ?', modified: '2026-12-17',
    seoTitle: 'Comment avoir plus d\'avis Google (légalement) ?',
    description: 'Demander des avis Google au bon moment, répondre aux avis négatifs, ce qui est interdit (faux avis, avis rémunérés) : le guide pour les commerces à Paris.',
    excerpt: 'Demander au bon moment, répondre aux critiques, et ce qui est interdit par la loi.',
    related: ['fiche-google-maps-commerce-paris', 'instagram-restaurant-paris', 'par-quoi-commencer-instagram-site-google-maps'],
    body: `
<p class="lead">Les avis sont souvent la première chose qu'on lit sur une fiche Google. Des avis récents, nombreux et suivis de réponses rassurent. Voici comment en obtenir plus, proprement.</p>
<h2>Demander, tout simplement, au bon moment</h2>
<p>La plupart des clients satisfaits ne pensent pas à laisser un avis. Il suffit souvent de demander, au moment où ils sont contents :</p>
<ul>
<li>À la caisse ou en rendant la monnaie : « Si vous avez aimé, un avis Google nous aide beaucoup. »</li>
<li>Avec un <strong>QR code</strong> posé sur le comptoir, sur l'addition ou sur un sac.</li>
<li>Par un <strong>lien court</strong> envoyé après une prestation (salon, atelier, commande spéciale). Google le fournit dans l'espace de gestion de la fiche, rubrique « Demander des avis ».</li>
</ul>
<h2>Répondre à tous les avis</h2>
<p>Un merci personnalisé aux avis positifs, et une réponse calme aux critiques. Pour un avis négatif :</p>
<ul>
<li>Remerciez pour le retour, sans ironie.</li>
<li>Reconnaissez ce qui peut l'être, expliquez brièvement le reste.</li>
<li>Proposez de poursuivre en privé (téléphone, e-mail).</li>
<li>Ne vous justifiez pas pendant dix lignes : votre réponse est surtout lue par les futurs clients.</li>
</ul>
<p>Un avis qui enfreint les règles de Google (insultes, conflit d'intérêts, contenu hors sujet) peut être signalé depuis la fiche. Un avis simplement sévère, non.</p>
<h2>Ce qui est interdit</h2>
<ul>
<li><strong>Acheter des avis, ou en écrire soi-même.</strong> En France, diffuser ou faire diffuser de faux avis est une pratique commerciale trompeuse (article L121-4 du Code de la consommation), passible de sanctions pénales.</li>
<li><strong>Offrir une contrepartie</strong> (réduction, café offert, cadeau) en échange d'un avis : c'est contraire aux règles de Google, qui peut supprimer les avis concernés ou restreindre la fiche.</li>
<li><strong>Trier les clients</strong> : n'envoyer le lien qu'aux clients dont on pense qu'ils seront contents est aussi interdit par Google. Demandez à tout le monde.</li>
</ul>
<p class="note">Sources : Code de la consommation, articles L121-4 et L111-7-2 (sur Légifrance) ; règles relatives aux contenus interdits et soumis à restrictions de Google Maps. Ce guide ne remplace pas un conseil juridique.</p>
<h2>Faire du QR code un réflexe</h2>
<p>Le plus efficace reste un support visible, au bon endroit : près de la caisse, sur la table, dans le sac. C'est un petit objet, mais demandé chaque jour, il change la vie d'une fiche.</p>
<p>Avec la <a href="/google-maps/">création ou reprise de fiche Google Maps</a> (dès ${eur(P.maps)}), je fournis ce QR code prêt à imprimer. Avec le suivi mensuel, je réponds aux avis pour vous, sous 48 heures.</p>`,
  },
  {
    slug: 'instagram-boutique-paris', image: 'secteur-boutiques', date: '2026-12-17',
    title: 'Instagram pour une boutique : 15 idées de publications qui font venir en magasin',
    seoTitle: 'Instagram pour boutique : 15 idées de publications',
    description: 'Arrivages, coulisses, portraits de créateurs, vitrine : 15 idées de publications Instagram concrètes pour les boutiques et concept stores à Paris.',
    excerpt: 'Arrivages, coulisses, vitrine, créateurs : quinze idées concrètes, sans danser sur des tendances.',
    related: ['instagram-restaurant-paris', 'prix-community-manager-paris', 'par-quoi-commencer-instagram-site-google-maps'],
    body: `
<p class="lead">Une boutique n'a pas besoin de devenir créatrice de contenu. Elle a besoin de montrer, régulièrement, pourquoi ça vaut le coup de passer cette semaine. Voici quinze idées faciles à tenir.</p>
<h2>Montrer ce qui arrive</h2>
<ol>
<li><strong>L'arrivage du jour</strong> : les cartons ouverts, la pièce qui vient d'arriver.</li>
<li><strong>Une pièce, trois façons</strong> : un même produit porté ou mis en scène de trois manières.</li>
<li><strong>Les dernières pièces</strong> : « plus que deux tailles », sans en faire trop.</li>
<li><strong>Le produit en détail</strong> : matière, couture, étiquette, emballage.</li>
<li><strong>La sélection de saison</strong> : rentrée, fêtes, été, cadeaux à moins de 30 €.</li>
</ol>
<h2>Montrer le lieu</h2>
<ol start="6">
<li><strong>La vitrine</strong>, à chaque changement, de jour et à la tombée de la nuit.</li>
<li><strong>L'ouverture</strong> : rideau qui se lève, lumière du matin, premier café.</li>
<li><strong>Un coin de la boutique</strong> que les clients ne remarquent pas toujours.</li>
<li><strong>Le quartier</strong> : la rue, les voisins, le marché d'à côté. Vous en faites partie.</li>
</ol>
<h2>Montrer les personnes</h2>
<ol start="10">
<li><strong>Vous</strong>, au travail. Les clients aiment savoir qui choisit.</li>
<li><strong>Les créateurs et marques</strong> que vous défendez, avec leur histoire.</li>
<li><strong>Les clients</strong>, avec leur accord, ou simplement leurs mains et leurs paquets.</li>
</ol>
<h2>Donner une raison de venir</h2>
<ol start="13">
<li><strong>Les événements</strong> : vernissage, rencontre, vente privée, atelier.</li>
<li><strong>Les infos pratiques</strong> : horaires des fêtes, fermeture d'août, nouveaux jours d'ouverture.</li>
<li><strong>Les questions fréquentes</strong> en story à la une : retours, cartes cadeaux, emballage, livraison.</li>
</ol>
<h2>Trois règles simples</h2>
<ul>
<li>Lumière du jour, fond propre, un seul sujet par photo.</li>
<li>Toujours la géolocalisation de la boutique.</li>
<li>Deux publications par semaine tenues toute l'année valent mieux qu'un mois intense puis le silence.</li>
</ul>
<p>Vous manquez de temps entre deux clients ? Je photographie la boutique et je publie pour vous, dès ${eur(P.igEssentiel)} par mois, sans engagement. Voir la <a href="/instagram/">gestion Instagram</a> et la page dédiée aux <a href="/pour/boutiques-et-createurs/">boutiques et créateurs</a>.</p>`,
  },
  {
    slug: 'nom-de-domaine-commerce', image: 'methode-rencontre', date: '2026-12-17',
    title: 'Nom de domaine : pourquoi il doit être à votre nom (et comment le vérifier)',
    seoTitle: 'Nom de domaine de commerce : à votre nom, et pourquoi',
    description: 'Votre nom de domaine est-il vraiment à vous ? Comment vérifier le titulaire d\'un .fr ou .com, le récupérer, et éviter de perdre votre adresse web.',
    excerpt: 'Si le domaine n\'est pas à votre nom, votre site et vos e-mails ne le sont pas non plus.',
    related: ['creation-site-vitrine-paris-prix', 'par-quoi-commencer-instagram-site-google-maps', 'fiche-google-maps-commerce-paris'],
    body: `
<p class="lead">Le nom de domaine, c'est votre adresse sur internet : votre-commerce.fr. Il porte votre site et souvent vos e-mails. Pourtant, beaucoup de commerçants ne savent pas qui en est réellement propriétaire.</p>
<h2>Pourquoi c'est important</h2>
<p>Le « titulaire » d'un nom de domaine est la personne ou l'entreprise qui en a le contrôle. Si c'est votre prestataire et non vous, il peut en pratique décider de ce qui s'affiche à cette adresse, et rendre le départ compliqué le jour où vous voulez changer de prestataire. Votre adresse, vos e-mails et le référencement accumulé au fil des années en dépendent.</p>
<h2>Comment vérifier</h2>
<ul>
<li><strong>Pour un .fr</strong> : l'Afnic, qui gère l'extension, propose une recherche « Whois » sur son site. Les données personnelles des particuliers y sont masquées, mais le nom d'une entreprise titulaire apparaît en général.</li>
<li><strong>Pour un .com et les autres</strong> : une recherche WHOIS ou RDAP (par exemple via le service de recherche de l'ICANN) indique au moins le bureau d'enregistrement et la date d'expiration.</li>
<li><strong>Le plus simple</strong> : demandez à votre prestataire, par écrit, le nom du titulaire, le bureau d'enregistrement et la date de renouvellement.</li>
</ul>
<h2>Si le domaine n'est pas à vous</h2>
<p>Demandez son transfert à votre nom. La procédure passe en général par un « code de transfert » (ou code d'autorisation) fourni par le bureau d'enregistrement actuel. Pour un .fr, le titulaire doit résider ou être établi dans l'Union européenne ou dans certains pays voisins (Islande, Liechtenstein, Norvège, Suisse).</p>
<h2>Les bons réflexes</h2>
<ul>
<li>Enregistrez le domaine à votre nom, ou au nom de votre entreprise, avec une adresse e-mail que vous consultez.</li>
<li>Activez le renouvellement automatique : un domaine expiré peut être racheté par quelqu'un d'autre.</li>
<li>Gardez quelque part vos identifiants du bureau d'enregistrement.</li>
<li>Choisissez un nom court, facile à dicter au téléphone, sans tiret si possible.</li>
</ul>
<p>Quand je crée un <a href="/site-internet/">site vitrine</a>, le domaine est enregistré à votre nom, et vous gardez tout si nous arrêtons de travailler ensemble. Voir aussi <a href="/journal/creation-site-vitrine-paris-prix/">combien coûte un site vitrine à Paris</a>.</p>`,
  },
];
