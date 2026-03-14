/**
 * Navigation data for Nova News
 * Header and Footer menu structures
 *
 * @wordpress-patterns header, header-transparent, header-masthead, footer, footer-simple
 * @wordpress-parts parts/header.html, parts/footer.html
 * @see /guidelines/components/patterns/header/README.md
 * @see /guidelines/components/patterns/footer/README.md
 */

import pressCouncilLogo from "figma:asset/b65e04d9bca837fe59d564b9a5c81e06d132d3a8.png";
import wanIfraLogo from "figma:asset/f482683b284adea205ba8414607510526ef08307.png";
import fcjLogo from "figma:asset/b829544a17c90494ed9a73fa9b4a127647d9301f.png";

export const TOP_NAVIGATION = [
  { label: "Inhoudsopgawe", href: "/inhoudsopgawe" },
  { label: "E-uitgawes", href: "/e-uitgawes" },
  { label: "Beleid", href: "/beleid" },
  { label: "Gebeure", href: "/gebeure" },
  { label: "Kontak", href: "/kontak" },
  { label: "Vrae", href: "/vrae" },
  { label: "Nuusbrief", href: "/nuusbrief-inteken" },
];

export const CATEGORY_NAVIGATION = [
  { label: "Tuis", href: "/" },
  { label: "Nuus", href: "/nuus" },
  { label: "Skole", href: "/skole" },
  { label: "Sport", href: "/sport" },
  { label: "Skolerugby", href: "/skolerugby" },
  { label: "Sake", href: "/sake" },
  { label: "Leefstyl", href: "/leefstyl" },
  { label: "Dink", href: "/dink" },
];

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/novanews", icon: "Facebook" },
  { label: "Instagram", href: "https://instagram.com/novanews", icon: "Instagram" },
  { label: "X", href: "https://x.com/novanews", icon: "XSocial" },
  { label: "YouTube", href: "https://www.youtube.com/@novanews", icon: "Youtube" },
  { label: "LinkedIn", href: "https://linkedin.com/company/novanews", icon: "Linkedin" },
  { label: "TikTok", href: "https://www.tiktok.com/@novanews", icon: "TikTok" },
  { label: "Email", href: "mailto:lesers@novanews.co.za", icon: "Mail" },
];

// Maintain compatibility if other components import MAIN_NAVIGATION
export const MAIN_NAVIGATION = CATEGORY_NAVIGATION;

/**
 * Header top bar links (desktop only, black bar above logo).
 * Single source of truth — used by Header.tsx.
 */
export const getHeaderTopBarLinks = (t: (k: string) => string) => [
  { label: t('nav.developers'), href: "/ontwikkelaar" },
  { label: t('nav.about'), href: "/oor-ons" },
  { label: t('nav.ourTeam'), href: "/oor-ons/redaksie" },
  { label: t('nav.policy'), href: "/beleid" },
  { label: t('nav.contact'), href: "/kontak" },
  { label: t('nav.advertise'), href: "/adverteer" },
  { label: t('nav.faq'), href: "/vrae" },
  { label: t('nav.newsletter'), href: "/nuusbrief-inteken" },
];

export const HEADER_TOP_BAR_LINKS = [
  { label: "Ontwikkelaars", href: "/ontwikkelaar" },
  { label: "Oor ons", href: "/oor-ons" },
  { label: "Ons span", href: "/oor-ons/redaksie" },
  { label: "Beleid", href: "/beleid" },
  { label: "Kontak", href: "/kontak" },
  { label: "Adverteer", href: "/adverteer" },
  { label: "Algemene vrae", href: "/vrae" },
  { label: "Nuusbrief", href: "/nuusbrief-inteken" },
];

/**
 * Desktop category bar links (horizontal nav below logo).
 * Single source of truth — used by Header.tsx.
 */
export const getHeaderCategoryBarLinks = (t: (k: string) => string) => [
  { label: t('nav.home'), href: "/" },
  { label: t('nav.news'), href: "/nuus" },
  { label: t('nav.sport'), href: "/sport" },
  { label: t('nav.think'), href: "/dink" },
  { label: t('nav.business'), href: "/sake" },
  { label: t('nav.lifestyle'), href: "/leefstyl" },
  { label: t('nav.events'), href: "/gebeure" },
  { label: t('nav.multimedia'), href: "/multimedia" },
  { label: t('nav.obituaries'), href: "/doodsberrigte" },
  { label: t('nav.eEditions'), href: "/e-uitgawes" },
];

export const HEADER_CATEGORY_BAR_LINKS = [
  { label: "Tuis", href: "/" },
  { label: "Nuus", href: "/nuus" },
  { label: "Sport", href: "/sport" },
  { label: "Dink", href: "/dink" },
  { label: "Sake", href: "/sake" },
  { label: "Leefstyl", href: "/leefstyl" },
  { label: "Gebeure", href: "/gebeure" },
  { label: "Multimedia", href: "/multimedia" },
  { label: "Doodsberrigte", href: "/doodsberrigte" },
  { label: "E-uitgawes", href: "/e-uitgawes" },
];

export const getFooterLinkColumns = (t: (k: string) => string) => [
  {
    title: t('footer.categories'),
    links: [
      { label: t('nav.news'), href: "/nuus" },
      { label: t('nav.sport'), href: "/sport" },
      { label: t('nav.business'), href: "/sake" },
      { label: t('nav.lifestyle'), href: "/leefstyl" },
      { label: t('nav.think'), href: "/dink" },
      { label: t('nav.schools'), href: "/skole" },
      { label: t('nav.schoolRugby'), href: "/skolerugby" },
    ],
  },
  {
    title: t('footer.content'),
    links: [
      { label: t('nav.eEditions'), href: "/e-uitgawes" },
      { label: t('nav.events'), href: "/gebeure" },
      { label: t('nav.multimedia'), href: "/multimedia" },
      { label: t('nav.obituaries'), href: "/doodsberrigte" },
      { label: t('nav.competitions'), href: "/kompetisies" },
      { label: t('nav.newsletterArchive'), href: "/nuusbrief-argief" },
      { label: t('nav.submit'), href: "/stuur-in" },
    ],
  },
  {
    title: t('footer.services'),
    links: [
      { label: t('footer.weather'), href: "/weer" },
      { label: t('footer.traffic'), href: "/verkeer" },
      { label: t('nav.newsletter'), href: "/nuusbrief-inteken" },
      { label: t('header.account'), href: "/my-rekening" },
      { label: t('footer.register'), href: "/registreer" },
      { label: t('nav.faq'), href: "/vrae" },
    ],
  },
  {
    title: "Nova News",
    links: [
      { label: t('nav.about'), href: "/oor-ons" },
      { label: t('nav.ourTeam'), href: "/oor-ons/redaksie" },
      { label: t('nav.contact'), href: "/kontak" },
      { label: t('nav.advertise'), href: "/adverteer" },
      { label: t('nav.policy'), href: "/beleid" },
    ],
  },
  {
    title: t('footer.legal'),
    links: [
      { label: t('footer.privacyPolicy'), href: "/beleid/privaatheidsbeleid" },
      { label: t('footer.termsAndConditions'), href: "/beleid/terme-en-voorwaardes" },
      { label: t('footer.cookiePolicy'), href: "/beleid/koekiebeleid" },
      { label: t('footer.aiPolicy'), href: "/beleid/ki-beleid" },
      { label: t('footer.commentPolicy'), href: "/beleid/kommentaar-beleid" },
      { label: t('footer.returnsPolicy'), href: "/beleid/terugkeringbeleid" },
    ],
  },
];

export const FOOTER_LINK_COLUMNS = [
  {
    title: "Kategorieë",
    links: [
      { label: "Nuus", href: "/nuus" },
      { label: "Sport", href: "/sport" },
      { label: "Sake", href: "/sake" },
      { label: "Leefstyl", href: "/leefstyl" },
      { label: "Dink", href: "/dink" },
      { label: "Skole", href: "/skole" },
      { label: "Skolerugby", href: "/skolerugby" },
    ],
  },
  {
    title: "Inhoud",
    links: [
      { label: "E-uitgawes", href: "/e-uitgawes" },
      { label: "Gebeure", href: "/gebeure" },
      { label: "Multimedia", href: "/multimedia" },
      { label: "Doodsberrigte", href: "/doodsberrigte" },
      { label: "Kompetisies", href: "/kompetisies" },
      { label: "Nuusbrief-argief", href: "/nuusbrief-argief" },
      { label: "Stuur nuus in", href: "/stuur-in" },
    ],
  },
  {
    title: "Dienste",
    links: [
      { label: "Weer", href: "/weer" },
      { label: "Verkeer", href: "/verkeer" },
      { label: "Nuusbrief", href: "/nuusbrief-inteken" },
      { label: "My rekening", href: "/my-rekening" },
      { label: "Registreer", href: "/registreer" },
      { label: "Algemene vrae", href: "/vrae" },
    ],
  },
  {
    title: "Nova News",
    links: [
      { label: "Oor ons", href: "/oor-ons" },
      { label: "Ons span", href: "/oor-ons/redaksie" },
      { label: "Kontak ons", href: "/kontak" },
      { label: "Adverteer", href: "/adverteer" },
      { label: "Beleid", href: "/beleid" },
    ],
  },
  {
    title: "Regte",
    links: [
      { label: "Privaatheidsbeleid", href: "/beleid/privaatheidsbeleid" },
      { label: "Terme en voorwaardes", href: "/beleid/terme-en-voorwaardes" },
      { label: "Koekiebeleid", href: "/beleid/koekiebeleid" },
      { label: "KI (AI)-beleid", href: "/beleid/ki-beleid" },
      { label: "Kommentaarbeleid", href: "/beleid/kommentaar-beleid" },
      { label: "Terugsendingsbeleid", href: "/beleid/terugsendingsbeleid" },
    ],
  },
];

export const getFooterLegalLinks = (t: (k: string) => string) => [
  { label: t('nav.policy'), href: "/beleid" },
  { label: t('footer.privacyPolicy'), href: "/beleid/privaatheidsbeleid" },
  { label: t('footer.termsAndConditions'), href: "/beleid/terme-en-voorwaardes" },
  { label: t('nav.tableOfContents'), href: "/inhoudsopgawe" },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Beleid", href: "/beleid" },
  { label: "Privaatheidsbeleid", href: "/beleid/privaatheidsbeleid" },
  { label: "Terme en voorwaardes", href: "/beleid/terme-en-voorwaardes" },
  { label: "Inhoudsopgawe", href: "/inhoudsopgawe" },
];

export const getFooterContent = (t: (k: string) => string) => ({
  newsletter: {
    title: t('footer.newsletter.title'),
    description: t('footer.newsletter.description'),
    placeholder: t('footer.newsletter.placeholder'),
    buttonText: t('footer.newsletter.buttonText')
  },
  brand: {
    description: t('footer.brand.description')
  },
  contact: {
    title: t('nav.contact'),
    address: "Loft Office East (LOE4), The Zone, 187 Oxford Road, Rosebank, 2196",
    email: "lesers@novanews.co.za"
  },
  accreditations: {
    title: t('footer.accreditations.title'),
    items: [
      { name: "Press Council of South Africa", url: "https://presscouncil.org.za/", image: pressCouncilLogo },
      { name: "WAN-IFRA", url: "https://wan-ifra.org/", image: wanIfraLogo },
      { name: "Interactive Advertising Bureau South Africa", url: "https://iabsa.net/", image: "https://novanews.co.za/wp-content/uploads/2025/02/iab-logo.png" },
      { name: "Forum of Community Journalists", url: "https://fcjonline.co.za/", image: fcjLogo }
    ]
  },
  bottom: {
    publicationInfo: t('footer.bottom.publicationInfo')
  }
});

export const FOOTER_CONTENT = {
  newsletter: {
    title: "Kry ons gratis nuusbrief",
    description: "Ontvang die jongste nuus elke Dinsdag en Vrydag in jou inkassie.",
    placeholder: "Jou e-posadres",
    buttonText: "Nuusbrief"
  },
  brand: {
    description: "Nova News is a trusted national newspaper keeping you at the forefront of the week's news and events."
  },
  contact: {
    title: "Kontak",
    address: "Loft Office East (LOE4), Tweede verdieping, The Zone, Oxfordstraat 187, Rosebank, 2196",
    email: "lesers@novanews.co.za"
  },
  accreditations: {
    title: "Akkreditasies",
    items: [
      { name: "Press Council of South Africa", url: "https://presscouncil.org.za/", image: pressCouncilLogo },
      { name: "WAN-IFRA", url: "https://wan-ifra.org/", image: wanIfraLogo },
      { name: "Interactive Advertising Bureau South Africa", url: "https://iabsa.net/", image: "https://novanews.co.za/wp-content/uploads/2025/02/iab-logo.png" },
      { name: "Forum of Community Journalists", url: "https://fcjonline.co.za/", image: fcjLogo }
    ]
  },
  bottom: {
    publicationInfo: "'n Publikasie van Novus Media, 'n divisie van Novus Holdings."
  }
};

export const getFooterNavigation = (t: (k: string) => string) => ({
  social: {
    facebook: "https://www.facebook.com/novanews",
    x: "https://x.com/novanews",
    instagram: "https://instagram.com/novanews",
    youtube: "https://www.youtube.com/@novanews",
    linkedin: "https://linkedin.com/company/novanews",
    tiktok: "https://www.tiktok.com/@novanews",
    email: "mailto:lesers@novanews.co.za"
  },
  copyright: `© ${new Date().getFullYear()} Nova News. ${t('footer.copyright')}`
});

export const FOOTER_NAVIGATION = {
  social: {
    facebook: "https://www.facebook.com/novanews",
    x: "https://x.com/novanews",
    instagram: "https://instagram.com/novanews",
    youtube: "https://www.youtube.com/@novanews",
    linkedin: "https://linkedin.com/company/novanews",
    tiktok: "https://www.tiktok.com/@novanews",
    email: "mailto:lesers@novanews.co.za"
  },
  copyright: `© ${new Date().getFullYear()} Nova News. Alle regte voorbehou.`
};

/**
 * Mobile Menu — primary category grid.
 * Single source of truth — used by MobileMenu.tsx.
 * Icons are mapped separately inside the component.
 */
export const getMobileCategoryLinks = (t: (k: string) => string) => [
  { label: t('nav.home'), href: "/" },
  { label: t('nav.news'), href: "/nuus" },
  { label: t('nav.sport'), href: "/sport" },
  { label: t('nav.schools'), href: "/skole" },
  { label: t('nav.business'), href: "/sake" },
  { label: t('nav.lifestyle'), href: "/leefstyl" },
  { label: t('nav.think'), href: "/dink" },
  { label: t('nav.events'), href: "/gebeure" },
  { label: t('nav.multimedia'), href: "/multimedia" },
  { label: t('nav.obituaries'), href: "/doodsberrigte" },
  { label: t('nav.eEditions'), href: "/e-uitgawes" },
  { label: t('nav.competitions'), href: "/kompetisies" },
  { label: t('nav.newsletterArchive'), href: "/nuusbrief-argief" },
];

export const MOBILE_CATEGORY_LINKS = [
  { label: "Tuis", href: "/" },
  { label: "Nuus", href: "/nuus" },
  { label: "Sport", href: "/sport" },
  { label: "Skole", href: "/skole" },
  { label: "Sake", href: "/sake" },
  { label: "Leefstyl", href: "/leefstyl" },
  { label: "Dink", href: "/dink" },
  { label: "Gebeure", href: "/gebeure" },
  { label: "Multimedia", href: "/multimedia" },
  { label: "Doodsberrigte", href: "/doodsberrigte" },
  { label: "E-uitgawes", href: "/e-uitgawes" },
  { label: "Kompetisies", href: "/kompetisies" },
  { label: "Nuusbrief-argief", href: "/nuusbrief-argief" },
];

/**
 * Mobile Menu — secondary / utility links.
 * Single source of truth — used by MobileMenu.tsx.
 * Icons are mapped separately inside the component.
 */
export const getMobileSecondaryLinks = (t: (k: string) => string) => [
  { label: t('nav.about'), href: "/oor-ons" },
  { label: t('nav.ourTeam'), href: "/oor-ons/redaksie" },
  { label: t('nav.advertise'), href: "/adverteer" },
  { label: t('nav.contact'), href: "/kontak" },
  { label: t('nav.faq'), href: "/vrae" },
  { label: t('nav.submit'), href: "/stuur-in" },
  { label: t('footer.weather'), href: "/weer" },
  { label: t('footer.traffic'), href: "/verkeer" },
  { label: t('nav.newsletter'), href: "/nuusbrief-inteken" },
  { label: t('nav.policy'), href: "/beleid" },
  { label: t('nav.tableOfContents'), href: "/inhoudsopgawe" },
];

export const MOBILE_SECONDARY_LINKS = [
  { label: "Oor ons", href: "/oor-ons" },
  { label: "Ons span", href: "/oor-ons/redaksie" },
  { label: "Adverteer", href: "/adverteer" },
  { label: "Kontak", href: "/kontak" },
  { label: "Algemene vrae", href: "/vrae" },
  { label: "Stuur in", href: "/stuur-in" },
  { label: "Weer", href: "/weer" },
  { label: "Verkeer", href: "/verkeer" },
  { label: "Nuusbrief", href: "/nuusbrief-inteken" },
  { label: "Beleid", href: "/beleid" },
  { label: "Inhoudsopgawe", href: "/inhoudsopgawe" },
];

/**
 * Sitemap — Structured page listings.
 * Single source of truth for the Inhoudsopgawe page.
 */
export const SITEMAP_SUBMIT = [
  { name: "Stuur in (hub)", path: "/stuur-in" },
  { name: "Stuur in – storie", path: "/stuur-in/storie" },
  { name: "Stuur in – lesersbrief", path: "/stuur-in/lesersbrief" },
  { name: "Stuur in – terugvoer", path: "/stuur-in/terugvoer" },
  { name: "Stuur in – shoutout", path: "/stuur-in/shoutout" },
  { name: "Dien gebeurtenis in", path: "/gebeure/dien-in" },
];

export const SITEMAP_MAIN_PAGES = [
  { name: "Tuis", path: "/" },
  { name: "Oor ons", path: "/oor-ons" },
  { name: "Ons span / redaksie", path: "/oor-ons/redaksie" },
  { name: "Kontak ons", path: "/kontak" },
  { name: "Algemene vrae", path: "/vrae" },
  { name: "Soek", path: "/soek" },
  { name: "Weer", path: "/weer" },
  { name: "Verkeer", path: "/verkeer" },
  { name: "Doodsberrigte", path: "/doodsberrigte" },
  { name: "Multimedia", path: "/multimedia" },
  { name: "Gebeure", path: "/gebeure" },
  { name: "Nuusbrief-argief", path: "/nuusbrief-argief" },
  { name: "Inhoudsopgawe", path: "/inhoudsopgawe" },
];

export const SITEMAP_CATEGORY_PAGES = [
  { name: "Nuus", path: "/nuus" },
  { name: "Sport", path: "/sport" },
  { name: "Sake", path: "/sake" },
  { name: "Leefstyl", path: "/leefstyl" },
  { name: "Dink", path: "/dink" },
  { name: "Skole", path: "/skole" },
  { name: "Skolerugby", path: "/skolerugby" },
  { name: "Kompetisies", path: "/kompetisies" },
];

export const SITEMAP_EEDITION_PAGES = [
  { name: "E-uitgawes (winkel)", path: "/e-uitgawes" },
  { name: "My e-uitgawes / My biblioteek", path: "/my-e-uitgawes" },
];

export const SITEMAP_ADVERTISE_PAGES = [
  { name: "Adverteer (oorsig)", path: "/adverteer" },
  { name: "Geklassifiseerde advertensies", path: "/adverteer/geklassifiseerd" },
  { name: "Vertoonadvertensies", path: "/adverteer/vertoonadvertensies" },
  { name: "Pamflette", path: "/adverteer/pamflette" },
  { name: "Geborgde inhoud", path: "/adverteer/geborgde-inhoud" },
  { name: "Borgskappe", path: "/adverteer/borgskappe" },
  { name: "Bylaes", path: "/adverteer/bylaes" },
];

export const SITEMAP_SUBSCRIPTION_PAGES = [
  { name: "Inteken – oorsig", path: "/inteken" },
  { name: "Inteken – e-uitgawe", path: "/inteken/e-uitgawe" },
  { name: "Inteken – aflewering (druk)", path: "/inteken/aflewering" },
  { name: "Mandjie", path: "/mandjie" },
  { name: "Betaal", path: "/betaal" },
  { name: "Bestelling bevestiging", path: "/bestelling-bevestiging" },
];

export const SITEMAP_ACCOUNT_PAGES = [
  { name: "My rekening (teken in)", path: "/my-rekening" },
  { name: "Registreer", path: "/registreer" },
  { name: "Rekening aktivering", path: "/rekening-aktivering" },
];

export const SITEMAP_NEWSLETTER_PAGES = [
  { name: "Nuusbrief-inteken", path: "/nuusbrief-inteken" },
  { name: "Bestuur my nuusbriewe", path: "/bestuur-my-nuusbriewe" },
  { name: "Inskrywing bevestiging", path: "/nuusbrief-inteken-bevestiging" },
  { name: "Herbetrokkenheid", path: "/nuusbrief-herbetrokkenheid" },
  { name: "Uitskrywing bevestiging", path: "/nuusbrief-uitskryf-bevestiging" },
  { name: "Uitskrywing sukses", path: "/nuusbrief-uitskryf-sukses" },
];

export const SITEMAP_THANK_YOU_PAGES = [
  { name: "Dankie – advertensie-navraag", path: "/dankie-advertensie-navraag" },
  { name: "Dankie – kontak", path: "/dankie-vir-kontak" },
  { name: "Dankie – nuusbrief-inskrywing", path: "/dankie-vir-nuusbrief-inskrywing" },
  { name: "Dankie – registrasie", path: "/dankie-vir-registrasie" },
  { name: "Dankie – indiening", path: "/dankie-vir-jou-indiening" },
  { name: "Dankie – kompetisie", path: "/dankie-vir-kompetisie-inskrywing" },
];

export const SITEMAP_COMPETITION_PAGES = [
  { name: "Kompetisies (argief)", path: "/kompetisies" },
  { name: "Kompetisie terme en voorwaardes", path: "/kompetisie-terme-en-voorwaardes" },
];

export const SITEMAP_LEGAL_PAGES = [
  { name: "Beleid (oorsig)", path: "/beleid" },
  { name: "Privaatheidsbeleid", path: "/beleid/privaatheidsbeleid" },
  { name: "Terme en voorwaardes", path: "/beleid/terme-en-voorwaardes" },
  { name: "Koekiebeleid", path: "/beleid/koekiebeleid" },
  { name: "PAIA-handleiding", path: "/beleid/paia" },
  { name: "Algemene gebruikersreëls", path: "/beleid/gebruikersreels" },
  { name: "Advertensie-riglyne", path: "/beleid/advertensie-riglyne" },
  { name: "Perskode", path: "/beleid/perskode" },
  { name: "KI (AI)-beleid", path: "/beleid/ki-beleid" },
  { name: "Kommentaarbeleid", path: "/beleid/kommentaarbeleid" },
  { name: "Terugsendingsbeleid", path: "/beleid/terugsendingsbeleid" },
  { name: "Klagteprosedure", path: "/beleid/klagteprosedure" },
  { name: "Kompetisie terme en voorwaardes", path: "/kompetisie-terme-en-voorwaardes" },
];

/**
 * Developer Tools — internal dev portal navigation.
 * Single source of truth for the /ontwikkelaar pages.
 * NOTE: Only routes with defined page components are listed here.
 * Updated: 2026-02-25 — Added Launch Checklist, fixed Email Previews path
 */
export const SITEMAP_DEV_TOOLS = [
  { name: "Dev Hub", path: "/ontwikkelaar" },
  { name: "Ontwerpstelsel", path: "/ontwikkelaar/ontwerpstelsel" },
  { name: "Token-kartering", path: "/ontwikkelaar/token-kartering" },
  { name: "Komponentblaaier", path: "/ontwikkelaar/komponente" },
  { name: "Afdeling-style", path: "/ontwikkelaar/afdeling-style" },
  { name: "Roetekaart", path: "/ontwikkelaar/roetes" },
  { name: "Datastruktuur", path: "/ontwikkelaar/data" },
  { name: "Riglyne", path: "/ontwikkelaar/riglyne" },
  { name: "WordPress Migrasie", path: "/ontwikkelaar/wordpress" },
  { name: "E-pos Voorskou", path: "/ontwikkelaar/e-pos-voorskou" },
  { name: "Stelselkonfig", path: "/ontwikkelaar/stelselkonfig" },
  { name: "Inhoud", path: "/ontwikkelaar/inhoud" },
  { name: "Lansering Kontrolelys", path: "/ontwikkelaar/lansering" },
  { name: "Beelde-bateblaaier", path: "/ontwikkelaar/beelde" },
  { name: "Patroonblaaier", path: "/ontwikkelaar/patrone" },
  { name: "Blok-stylblaaier", path: "/ontwikkelaar/blok-styl" },
  { name: "Template-blaaier", path: "/ontwikkelaar/sjablone" },
  { name: "Template-deelblaaier", path: "/ontwikkelaar/sjablone-onderdeel" },
  { name: "Inc-lêerblaaier", path: "/ontwikkelaar/inc-map" },
  { name: "Ikoonblaaier", path: "/ontwikkelaar/ikone" },
];