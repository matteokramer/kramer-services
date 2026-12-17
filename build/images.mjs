// Every image the site uses, in one place.
// The build renders an <img> when images/<name>.(webp|jpg|png) exists, and a neutral
// placeholder when it doesn't. Run `node build/build.mjs --list` to (re)write the
// Firefly shopping list (IMAGE-LIST.md) from this file.

// Appended to every Firefly prompt so the set looks like one shoot.
export const STYLE = 'Editorial lifestyle photography shot on 35mm film, soft natural daylight, warm muted palette of cream, oak, terracotta and deep bistro green, gentle film grain, shallow depth of field, authentic and unposed. No text, no letters, no logos, no signage lettering, no watermark.';

export const IMAGES = {
  // ---------- Home ----------
  'bandeau-rue': {
    ratio: '21:9', size: '2400 x 1030', where: 'Home, full-bleed street band (bleu duotone) behind the "Pourquoi Kramer Services" quote',
    alt: 'Une rue commerçante parisienne au petit matin, vitrines et terrasses',
    prompt: 'Wide view of a quiet Parisian neighbourhood street early morning, a row of small independent shops with painted wooden shopfronts, café terrace chairs being set out, cobblestones, Haussmann facades, soft golden light from the side, a cyclist passing in the distance, slightly elevated eye level.',
  },
  // A fictional bakery feed shown inside the phone mockup. Shown as an example, never as a client.
  'feed-avatar': { ratio: '1:1', size: '400 x 400', where: 'Not used since design v3 (phone mockup removed)', alt: '', decorative: true,
    prompt: 'Overhead close-up of a single golden croissant on a cream linen napkin, centred, plain background, simple and graphic.' },
  'feed-01': { ratio: '1:1', size: '1080 x 1080', where: '/instagram/ example grid (natural colour, labelled as an example), 1', alt: '', decorative: true,
    prompt: 'Close-up of hands dusting flour over sourdough loaves on a wooden bakery counter, morning light through the window.' },
  'feed-02': { ratio: '1:1', size: '1080 x 1080', where: '/instagram/ example grid (natural colour, labelled as an example), 2', alt: '', decorative: true,
    prompt: 'Overhead shot of an espresso cup and a pain au chocolat on a small round marble café table, saucer and spoon, crumbs.' },
  'feed-03': { ratio: '1:1', size: '1080 x 1080', where: '/instagram/ example grid (natural colour, labelled as an example), 3', alt: '', decorative: true,
    prompt: 'A small Parisian bakery shopfront painted deep green, seen from across the street at dawn, warm light inside, no readable sign.' },
  'feed-04': { ratio: '1:1', size: '1080 x 1080', where: '/instagram/ example grid (natural colour, labelled as an example), 4', alt: '', decorative: true,
    prompt: 'Rows of fruit tarts in a glass display case, apricot and raspberry, shot at a slight angle, reflections in the glass.' },
  'feed-05': { ratio: '1:1', size: '1080 x 1080', where: '/instagram/ example grid (natural colour, labelled as an example), 5', alt: '', decorative: true,
    prompt: 'Portrait of a smiling baker in a linen apron holding a tray of baguettes, standing in the doorway of the shop, candid.' },
  'feed-06': { ratio: '1:1', size: '1080 x 1080', where: '/instagram/ example grid (natural colour, labelled as an example), 6', alt: '', decorative: true,
    prompt: 'Macro of a croissant torn in half showing honeycomb layers, buttery texture, dark background.' },
  'feed-07': { ratio: '1:1', size: '1080 x 1080', where: '/instagram/ example grid (natural colour, labelled as an example), 7', alt: '', decorative: true,
    prompt: 'A customer paper bag with two baguettes sticking out, held under an arm on a Paris street, motion blur of passers-by.' },
  'feed-08': { ratio: '1:1', size: '1080 x 1080', where: '/instagram/ example grid (natural colour, labelled as an example), 8', alt: '', decorative: true,
    prompt: 'Overhead flat lay of baking ingredients on a wooden table: flour, eggs, butter block, wooden spoon, linen cloth, graphic composition.' },
  'feed-09': { ratio: '1:1', size: '1080 x 1080', where: '/instagram/ example grid (natural colour, labelled as an example), 9', alt: '', decorative: true,
    prompt: 'Warm interior of a small bakery at closing time, empty wooden shelves, a single lamp, chalkboard without writing, cosy atmosphere.' },

  // ---------- Sectors (home cards + sector pages) ----------
  'secteur-restaurants': { ratio: '4:5', size: '1200 x 1500', where: 'Duotone print on /pour/restaurants-et-cafes/',
    alt: 'Un bistrot parisien en service, assiettes posées sur le comptoir en zinc',
    prompt: 'Inside a small Parisian bistro during lunch service, plates of food being set on a zinc counter, a waiter in a white apron slightly blurred, bentwood chairs, mirrors and warm pendant lights.' },
  'secteur-boutiques': { ratio: '4:5', size: '1200 x 1500', where: 'Duotone print on /pour/boutiques-et-createurs/',
    alt: 'Une boutique de créateur à Paris, vêtements et objets sur des étagères en bois',
    prompt: 'A small independent concept store in Paris, linen clothes on a wooden rail, ceramics on oak shelves, a shop owner arranging a display, daylight from a tall window.' },
  'secteur-beaute': { ratio: '4:5', size: '1200 x 1500', where: 'Duotone print on /pour/beaute-et-bien-etre/',
    alt: 'Un salon de coiffure parisien lumineux, fauteuil et miroir',
    prompt: 'A bright boutique hair salon in Paris, one vintage leather chair in front of a round mirror, plants, terrazzo floor, a hairdresser preparing tools, calm and elegant.' },
  'secteur-artisans': { ratio: '4:5', size: '1200 x 1500', where: 'Duotone print on /pour/artisans-et-commerces-de-quartier/',
    alt: 'Les mains d\'une fleuriste composant un bouquet dans son atelier',
    prompt: 'Close-up of a florist\'s hands tying a seasonal bouquet on a worn wooden workbench in a small Paris flower shop, buckets of flowers in the background.' },

  // ---------- Services ----------
  'service-instagram': { ratio: '4:5', size: '1200 x 1500', where: '/instagram/ hero image',
    alt: 'Une photo de café prise au téléphone sur une table de terrasse',
    prompt: 'Over-the-shoulder view of hands holding a smartphone, photographing a cappuccino and a slice of cake on a café terrace table, the phone screen not visible, Paris street softly blurred behind.' },
  'service-site': { ratio: '3:2', size: '1800 x 1200', where: '/site-internet/ hero image',
    alt: 'Une commerçante consulte un ordinateur portable sur le comptoir de sa boutique',
    prompt: 'A shop owner leaning on the wooden counter of her small Paris boutique, looking at an open laptop seen from behind so the screen is not visible, coffee cup next to it, relaxed.' },
  'service-maps': { ratio: '4:5', size: '1200 x 1500', where: '/google-maps/ hero image',
    alt: 'Une passante cherche une adresse sur son téléphone devant une vitrine',
    prompt: 'A young woman on a Paris pavement checking her phone in front of an inviting shop window at dusk, phone screen not visible, warm window light on her face, street life around.' },

  // ---------- Method / about ----------
  'methode-rencontre': { ratio: '3:2', size: '1800 x 1200', where: 'Home "Comment ça se passe" + /a-propos/',
    alt: 'Une conversation au comptoir entre un commerçant et Kramer Services, carnet ouvert',
    prompt: 'Two people talking across the counter of a small café, one taking notes in a paper notebook, the other gesturing while explaining, morning light, friendly and informal, faces partly turned away.' },
  'apropos-matteo': { ratio: '4:5', size: '1200 x 1500', where: '/a-propos/ portrait',
    alt: 'Matteo Kramer, fondateur de Kramer Services', real: true,
    prompt: 'REAL PHOTO — not Firefly. A natural portrait of Matteo in a Paris street or café, daylight, looking relaxed. A phone photo in portrait mode is fine.' },

  // ---------- Portfolio ----------
  'realisation-kramer-paris': { ratio: '16:10', size: '1440 x 900', where: 'Home case study, /site-internet/, /realisations/ + /realisations/galerie-kramer/ (ink frame, jaune offset)',
    alt: 'Page d\'accueil du site kramer.paris, galerie d\'art contemporain', real: true,
    prompt: 'REAL SCREENSHOT — not Firefly. Captured 17 Dec 2026 with headless Chrome at 1440 x 900 from https://kramer.paris (no browser bars). Recapture when the gallery site changes.' },
  'realisation-kramer-instagram': { ratio: '4:5', size: '1080 x 1350', where: '/realisations/galerie-kramer/ (slot hidden until the file exists)',
    alt: 'Le compte Instagram @galeriekramer sur téléphone', real: true,
    prompt: 'REAL SCREENSHOT — not Firefly. Phone screenshot of the @galeriekramer Instagram profile grid.' },

  // ---------- Journal ----------
  'journal-prix': { ratio: '16:9', size: '1600 x 900', where: 'Article: prix community manager Paris',
    alt: 'Un carnet, un café et un téléphone posés sur une table de bistrot',
    prompt: 'A marble bistro table with an open paper notebook, a pen, an espresso and a smartphone face down, seen from above at an angle, morning light, planning a budget.' },
  'journal-maps': { ratio: '16:9', size: '1600 x 900', where: 'Article: fiche Google Maps',
    alt: 'Une vitrine de commerce parisien éclairée à la tombée du jour',
    prompt: 'A welcoming small shop window in Paris at blue hour, warm interior light spilling onto the pavement, a couple walking towards the door, no readable signage.' },

  // ---------- Croquis: ink scribble illustrations (Firefly, Nano Banana Pro) ----------
  // Converted to transparent PNG masks in images/croquis/ and drawn in the site ink with CSS (see croquis() in layout.mjs).
  // Untouched originals: BRAND/illustrations/firefly-originals/.
  'croquis/croquis-boulanger': { ratio: 'libre', size: '575 x 760', where: '/tarifs/ hero', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a baker with a moustache and apron holding baguettes. No text, no letters.' },
  'croquis/croquis-boutique': { ratio: 'libre', size: '623 x 760', where: '/pour/boutiques-et-createurs/ hero', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a boutique owner with a beret and round glasses holding a small vase with a sprig. No text, no letters.' },
  'croquis/croquis-cafe': { ratio: 'libre', size: '760 x 718', where: 'Home "Comment ça se passe" + /journal/ hero', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a round bistro table with two espressos, an open notebook, a pencil and a croissant. No text, no letters.' },
  'croquis/croquis-coiffeuse': { ratio: 'libre', size: '424 x 760', where: '/pour/beaute-et-bien-etre/ hero', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a hairdresser with piled curly hair holding scissors and a comb. No text, no letters.' },
  'croquis/croquis-commerce': { ratio: 'libre', size: '760 x 705', where: '/contact/ hero', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a little shopfront with a striped scalloped awning, the shopkeeper waving in the doorway. No text, no letters.' },
  'croquis/croquis-epingle': { ratio: 'libre', size: '720 x 760', where: '/google-maps/ hero', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a map pin with a heart over a doodled street grid with a café and trees. No text, no letters.' },
  'croquis/croquis-fleuriste': { ratio: 'libre', size: '602 x 760', where: '/pour/artisans-et-commerces-de-quartier/ hero', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a florist with a bob haircut and striped top holding a bouquet. No text, no letters.' },
  'croquis/croquis-ordinateur': { ratio: 'libre', size: '760 x 517', where: '/site-internet/ hero', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a laptop showing a little shopfront with a cursor, a plant and a coffee cup. No text, no letters.' },
  'croquis/croquis-pigeon': { ratio: 'libre', size: '735 x 760', where: 'Home hero (on the phone mockup) + 404', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a plump Paris pigeon. No text, no letters.' },
  'croquis/croquis-serveur': { ratio: 'libre', size: '510 x 760', where: 'La carte (home + /tarifs/), /pour/restaurants-et-cafes/ hero', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a café waiter holding a tray with an espresso and a croissant. No text, no letters.' },
  'croquis/croquis-telephone': { ratio: 'libre', size: '760 x 628', where: '/instagram/ hero', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of two hands photographing a croissant and a coffee with a phone. No text, no letters.' },
  'croquis/croquis-velo': { ratio: 'libre', size: '760 x 547', where: 'Footer, every page', alt: '', decorative: true, illustration: true,
    prompt: 'Loose hand-drawn ink illustration, black ink and grainy crayon shading on white paper, playful editorial doodle, of a bicycle with baguettes and tulips in the front basket. No text, no letters.' },
};
