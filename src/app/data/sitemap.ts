import { ARTICLE_CATEGORIES, EVENT_CATEGORIES as TAX_EVENT_CATEGORIES } from './taxonomies';

/**
 * NovaNews Sitemap Data
 * Complete mapping of all pages, categories, and content types
 * Updated: 2026-03-12
 */

// Define explicit tag mappings for categories to simulate a richer sitemap
const CATEGORY_TAG_MAP: Record<string, string[]> = {
  'nuus': ['aktueel', 'politiek', 'misdaad', 'plaaslik', 'munisipaliteit', 'onderwys', 'omgewing', 'verkeer'],
  'sport': ['rugby', 'sokker', 'krieket', 'atletiek'],
  'sake': ['ekonomie', 'beleggings', 'eiendom', 'landbou'],
  'leefstyl': ['kuns-en-kultuur', 'kos-en-wyn', 'reis', 'vermaak', 'gesondheid'],
  'dink': ['aktueel', 'politiek', 'opinie', 'briewe'],
  'skole': ['onderwys', 'matriek', 'kultuur', 'sport'],
  'skolerugby': ['rugby', 'cravenweek', 'uitslae'],
  'kompetisies': ['pryse', 'kuns-en-kultuur', 'fotografie', 'reis-en-buitelewe'],
};

export const SITEMAP_CATEGORIES = ARTICLE_CATEGORIES.map(cat => ({
  name: cat.name,
  path: `/${cat.slug}`,
  description: cat.description,
  tags: CATEGORY_TAG_MAP[cat.slug] || [] 
}));

export const EVENT_CATEGORIES = TAX_EVENT_CATEGORIES;

/**
 * All NovaNews pages organized by section
 * Single source of truth for sitemap generation
 */
export const SITEMAP_PAGES = [
  { name: 'Tuis', path: '/' },
  // Information
  { name: 'Oor ons', path: '/oor-ons' },
  { name: 'Redaksie', path: '/oor-ons/redaksie' },
  { name: 'Kontak', path: '/kontak' },
  { name: 'Algemene vrae', path: '/vrae' },
  { name: 'Weer', path: '/weer' },
  { name: 'Verkeer', path: '/verkeer' },
  { name: 'Soek', path: '/soek' },
  { name: 'Inhoudsopgawe', path: '/inhoudsopgawe' },
  // Content Hubs
  { name: 'E-Uitgawes', path: '/e-uitgawes' },
  { name: 'My e-uitgawes', path: '/my-e-uitgawes' },
  { name: 'Doodsberrigte', path: '/doodsberrigte' },
  { name: 'Gebeure', path: '/gebeure' },
  { name: 'Dien gebeurtenis in', path: '/gebeure/dien-in' },
  { name: 'Multimedia', path: '/multimedia' },
  { name: 'Kompetisies', path: '/kompetisies' },
  { name: 'Kompetisie terme en voorwaardes', path: '/kompetisie-terme-en-voorwaardes' },
  // Commerce & Subscriptions
  { name: 'Inteken – oorsig', path: '/inteken' },
  { name: 'Inteken – e-uitgawe', path: '/inteken/e-uitgawe' },
  { name: 'Inteken – aflewering (druk)', path: '/inteken/aflewering' },
  { name: 'Mandjie', path: '/mandjie' },
  { name: 'Betaal', path: '/betaal' },
  { name: 'Bestelling bevestiging', path: '/bestelling-bevestiging' },
  // Account
  { name: 'My rekening', path: '/my-rekening' },
  { name: 'Registreer', path: '/registreer' },
  { name: 'Rekening aktivering', path: '/rekening-aktivering' },
  // Advertise
  { name: 'Adverteer', path: '/adverteer' },
  { name: 'Geklassifiseerd', path: '/adverteer/geklassifiseerd' },
  { name: 'Vertoonadvertensies', path: '/adverteer/vertoonadvertensies' },
  { name: 'Pamflette', path: '/adverteer/pamflette' },
  { name: 'Geborgde inhoud', path: '/adverteer/geborgde-inhoud' },
  { name: 'Borgskappe', path: '/adverteer/borgskappe' },
  { name: 'Bylaes', path: '/adverteer/bylaes' },
  // Sponsored
  { name: 'Geborg', path: '/geborg' },
  // Submit
  { name: 'Stuur in', path: '/stuur-in' },
  { name: 'Stuur storie', path: '/stuur-in/storie' },
  { name: 'Stuur lesersbrief', path: '/stuur-in/lesersbrief' },
  { name: 'Stuur terugvoer', path: '/stuur-in/terugvoer' },
  { name: 'Stuur shoutout', path: '/stuur-in/shoutout' },
  { name: 'Stuur wenk', path: '/stuur-in/wenk' },
  // Newsletters
  { name: 'Nuusbrief inteken', path: '/nuusbrief-inteken' },
  { name: 'Nuusbrief-argief', path: '/nuusbrief-argief' },
  { name: 'Bestuur my nuusbriewe', path: '/bestuur-my-nuusbriewe' },
  { name: 'Nuusbrief-bevestiging', path: '/nuusbrief-inteken-bevestiging' },
  { name: 'Nuusbrief-herbetrokkenheid', path: '/nuusbrief-herbetrokkenheid' },
  { name: 'Nuusbrief-uitskryf-bevestiging', path: '/nuusbrief-uitskryf-bevestiging' },
  { name: 'Nuusbrief-uitskryf-sukses', path: '/nuusbrief-uitskryf-sukses' },
  // Thank You Pages
  { name: 'Dankie – advertensie-navraag', path: '/dankie-advertensie-navraag' },
  { name: 'Dankie – kontak', path: '/dankie-vir-kontak' },
  { name: 'Dankie – nuusbrief', path: '/dankie-vir-nuusbrief-inskrywing' },
  { name: 'Dankie – registrasie', path: '/dankie-vir-registrasie' },
  { name: 'Dankie – indiening', path: '/dankie-vir-jou-indiening' },
  { name: 'Dankie – kompetisie', path: '/dankie-vir-kompetisie-inskrywing' },
  // Policies
  { name: 'Beleid hub', path: '/beleid' },
  { name: 'Privaatheidsbeleid', path: '/beleid/privaatheidsbeleid' },
  { name: 'Terme en voorwaardes', path: '/beleid/terme-en-voorwaardes' },
  { name: 'Koekiebeleid', path: '/beleid/koekiebeleid' },
  { name: 'PAIA-handleiding', path: '/beleid/paia' },
  { name: 'Perskode', path: '/beleid/perskode' },
  { name: 'Advertensie-riglyne', path: '/beleid/advertensie-riglyne' },
  { name: 'Algemene gebruikersreëls', path: '/beleid/gebruikersreels' },
  { name: 'KI (AI)-beleid', path: '/beleid/ki-beleid' },
  { name: 'Kommentaarbeleid', path: '/beleid/kommentaarbeleid' },
  { name: 'Terugsendingsbeleid', path: '/beleid/terugsendingsbeleid' },
  { name: 'Klagteprosedure', path: '/beleid/klagteprosedure' },
];

/**
 * Custom Post Types (CPTs) — Dynamic content routes
 */
export const SITEMAP_CPTS = [
  { name: 'Artikels', route: '/artikel/:slug', description: 'Alle nuus- en opinie-artikels' },
  { name: 'E-Uitgawes', route: '/e-uitgawe/:slug', description: 'Digitale koerantediteurs' },
  { name: 'Doodsberrigte', route: '/doodsberrigte/:slug', description: 'Herdenkings en doodsberrigte' },
  { name: 'Gebeure', route: '/gebeure/:id', description: 'Gemeenskapsgebeure en aktiwiteite' },
  { name: 'Multimedia', route: '/multimedia/:slug', description: "Video's, fotogalerye, en podcasts" },
  { name: 'Kompetisies', route: '/kompetisies/:slug', description: 'Aktiewe en afgelope kompetisies' },
  { name: 'Skrywers', route: '/skrywer/:name', description: 'Skrywerprofile en artikels' },
  { name: 'Tags', route: '/etiket/:tag', description: 'Artikels per etiket' },
];