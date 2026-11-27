// Referencie: s kým sme pracovali, čo sme postavili a aké nástroje poznáme.
export const clients = ['Billa', 'SPP', 'New Era Barbers', 'Ala Palla', 'Shantala Baby Spa', 'Supershape'];

// Weby, ktoré sme postavili. Poradie v zozname = poradie na webe.
//
// `shot`: screenshot v src/assets/references (napr. 'btw.jpg'), široký aspoň 1440 px. Môže byť
//   vyšší ako okno (celá stránka): v rámčeku je vidieť vrch a pri prejdení myšou sa stránka
//   pomaly posunie nadol. Astro z neho spraví WebP vo viacerých veľkostiach.
//   Vyrobí ich `npm run shots` (návod je v scripts/shots.mjs). Bez screenshotu sa ukáže nákres.
// `soon`: web ešte nie je verejný, zobrazí sa bez odkazu s popiskom „Pred spustením“.
// `hidden`: na webe sa vôbec nezobrazí.
export type Site = {
  name: string;
  href: string;
  summary: string;
  work: string[];
  year?: number;
  shot?: string;
  soon?: boolean;
  hidden?: boolean;
};

// TODO: doplniť `summary`, `work` a `year` podľa skutočnosti.
export const sites: Site[] = [
  {
    name: 'btw.sk',
    href: 'https://btw.sk',
    summary: '[Jedna veta: pre koho je web a čo na ňom návštevník urobí.]',
    work: ['Web', 'Vývoj'],
    shot: 'btw.jpg',
  },
  {
    name: 'chvilumimo.sk',
    href: 'https://chvilumimo.sk',
    summary: '[Jedna veta: pre koho je web a čo na ňom návštevník urobí.]',
    work: ['Web', 'Vývoj'],
    shot: 'chvilumimo.jpg',
  },
  {
    name: 'servisnyzaznam.sk',
    href: 'https://servisnyzaznam.sk',
    summary: '[Jedna veta: pre koho je web a čo na ňom návštevník urobí.]',
    work: ['Web', 'Vývoj'],
    shot: 'servisnyzaznam.jpg',
  },
  {
    name: 'obvs.sk',
    href: 'https://obvs.sk',
    summary: '[Jedna veta: pre koho je web a čo na ňom návštevník urobí.]',
    work: ['Web', 'Vývoj'],
    shot: 'obvs.jpg',
    hidden: true,
  },
];

// `logo` je súbor v public/logos. Bloomreach a ActiveCampaign ho zatiaľ nemajú: stačí pridať SVG
// (oficiálne súbory sú v brand kite výrobcu) a doplniť cestu, bez neho sa zobrazí len názov.
export const tools: { name: string; logo?: string }[] = [
  { name: 'HubSpot', logo: '/logos/hubspot.svg' },
  { name: 'Bloomreach' },
  { name: 'Google Ads', logo: '/logos/google-ads.svg' },
  { name: 'Google Tag Manager', logo: '/logos/google-tag-manager.svg' },
  { name: 'Meta Ads', logo: '/logos/meta-ads.svg' },
  { name: 'Google Analytics 4', logo: '/logos/google-analytics-4.svg' },
  { name: 'ActiveCampaign' },
];
