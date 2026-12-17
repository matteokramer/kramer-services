// Business facts and prices, in one place. Change here, then run `node build/build.mjs`.
export const SITE = 'https://kramer.services';
export const NAME = 'Kramer Services';
export const YEAR = 2026;

// Contact. EMAIL is assembled in the page at runtime against scrapers.
export const EMAIL_USER = 'contact';
export const EMAIL_DOMAIN = 'kramer.services';
export const PHONE = '+33759359582';  // E.164 — turns on the call + WhatsApp buttons
export const PHONE_DISPLAY = PHONE ? PHONE.replace(/^\+33/, '0').replace(/(\d)(?=(\d{2})+$)/g, '$1 ') : null; // 07 59 35 95 82
export const INSTAGRAM = 'kramer.services';        // e.g. 'kramer.services' — adds the Instagram link
export const AREA = 'Paris et petite couronne';

// Legal identity (same EI as the gallery, Kramer Services is a trade name)
export const LEGAL = {
  owner: 'Matteo Kramer',
  form: 'entrepreneur individuel (EI)',
  address: '9 Rue Larrey, 75005 Paris, France',
  siret: '104 030 820 00013',
  rcs: 'RCS Paris 104 030 820',
  vat: 'TVA non applicable, article 293 B du CGI',
};

// Prices — "à partir de", net (franchise en base de TVA). Suggested in the competitor study; confirm.
export const PRICES = {
  maps: 190,          // Fiche Google Maps, one-off
  mapsMonthly: 59,    // Google posts + review replies, monthly option
  igSetup: 390,       // Instagram mise en place, one-off
  igEssentiel: 290,   // per month
  igPlus: 490,        // per month
  site: 990,          // site vitrine, one-off
  siteMonthly: 19,    // care plan (edits, checks), optional
  pack: 1390,         // Pack Lancement = maps + igSetup + site
};
export const eur = n => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' €';
