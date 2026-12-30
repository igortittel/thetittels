// Dopyt: návštevník označí, čo rieši, a dostane odporúčanie roly a služieb.
// Všetko sa dá meniť tu, komponenty si dáta len čítajú.

// `phrase` dopĺňa úvodnú vetu „…a najviac nás trápi, že ___.“
export type Problem = { id: string; label: string; phrase: string; services: string[]; role?: string };

export const problems: Problem[] = [
  { id: 'k1', label: 'Kampane míňajú, ale nezarábajú', phrase: 'kampane nezarábajú', services: ['platene-kampane'] },
  { id: 'k2', label: 'Nevieme, ktorý kanál naozaj predáva', phrase: 'nevieme, čo naozaj predáva', services: ['nastavenie-trackingu', 'platene-kampane'] },
  { id: 't1', label: 'Čísla v GA4 a v reklame nesedia', phrase: 'čísla v GA4 nesedia', services: ['nastavenie-trackingu'] },
  { id: 't2', label: 'E-shop nemá poriadne meranie nákupov', phrase: 'e-shop nemá poriadne meranie', services: ['nastavenie-trackingu'] },
  { id: 'a1', label: 'Zákazníci nakúpia raz a nevrátia sa', phrase: 'zákazníci sa nevracajú', services: ['marketingova-automatizacia'] },
  { id: 'a2', label: 'Všetkým posielame ten istý e-mail', phrase: 'všetkým posielame to isté', services: ['marketingova-automatizacia'] },
  { id: 'a3', label: 'Zákazníkov oslovujeme len e-mailom', phrase: 'oslovujeme len e-mailom', services: ['marketingova-automatizacia'] },
  { id: 'o1', label: 'Reklama, web, e-mail a obchod idú každý po svojom', phrase: 'kanály idú každý po svojom', services: ['marketingova-automatizacia'] },
  { id: 'o2', label: 'Nevidíme celú cestu zákazníka od reklamy po ďalší nákup', phrase: 'nevidíme celú cestu zákazníka', services: ['marketingova-automatizacia'] },
  { id: 'p1', label: 'Veľa vecí robíme ručne a dookola', phrase: 'veľa robíme ručne', services: ['automatizacia-procesov'] },
  { id: 'i1', label: 'AI skúšame, ale v práci nám nepomáha', phrase: 'AI nám v práci nepomáha', services: ['ai'] },
  { id: 'i2', label: 'Chceme AI agenta, ktorý vybaví opakované úlohy', phrase: 'chceme AI agenta', services: ['ai', 'automatizacia-procesov'] },
  { id: 'w1', label: 'Web je pomalý a ťažko sa upravuje', phrase: 'web je pomalý', services: ['web-development'] },
  { id: 'w2', label: 'Potrebujeme nový web alebo e-shop', phrase: 'potrebujeme nový web', services: ['web-development'] },
  { id: 'w3', label: 'Nevieme, či je web bezpečný a aktuálny', phrase: 'nevieme, či je web bezpečný', services: ['bezpecnost-webu', 'web-development'] },
  { id: 'b1', label: 'Značka vyzerá všade inak', phrase: 'značka vyzerá všade inak', services: ['brand'] },
  // Tieto dve nemajú konkrétnu službu, vedú rovno k role.
  { id: 's1', label: 'Chýba nám marketingová stratégia a plán', phrase: 'nemáme stratégiu ani plán', services: [], role: 'strateg' },
  { id: 's2', label: 'Chceme nezávislý pohľad na to, čo robí agentúra', phrase: 'nevieme, či agentúra robí dobre', services: [], role: 'konzultant' },
  // Bez služby aj roly: ak nie je označené nič iné, vyjde marketingový konzultant.
  { id: 'x1', label: 'Niečo iné', phrase: 'riešime niečo iné', services: [] },
];

// Oblasti na kolese v prvom kroku. Každý problém okrem „Niečo iné“ patrí práve do jednej.
export const areas: { name: string; ask: string; problems: string[] }[] = [
  { name: 'Reklama', ask: 'Čo drhne v reklame?', problems: ['k1', 'k2'] },
  { name: 'Meranie', ask: 'Čo drhne v meraní?', problems: ['t1', 't2'] },
  { name: 'Zákazníci', ask: 'Čo drhne pri zákazníkoch?', problems: ['a1', 'a2', 'a3', 'o1', 'o2'] },
  { name: 'Procesy', ask: 'Čo drhne v procesoch?', problems: ['p1'] },
  { name: 'AI', ask: 'Čo drhne pri AI?', problems: ['i1', 'i2'] },
  { name: 'Web', ask: 'Čo drhne na webe?', problems: ['w1', 'w2', 'w3'] },
  { name: 'Značka', ask: 'Čo drhne pri značke?', problems: ['b1'] },
  { name: 'Stratégia', ask: 'Čo drhne v stratégii?', problems: ['s1', 's2'] },
];

export type Role = { id: string; title: string; text: string; services: string[] };

// Rola sa vyberá podľa toho, ktorej sada služieb sa najviac prekrýva s výberom.
export const roles: Role[] = [
  {
    id: 'ppc',
    title: 'PPC špecialista',
    text: 'Vezmeme si kampane v Meta, Google aj ChatGPT Ads. Rozpočet pôjde tam, kde zarába.',
    services: ['platene-kampane'],
  },
  {
    id: 'analytik',
    title: 'Webový analytik',
    text: 'Dáme do poriadku meranie, aby ste sa pri rozhodovaní mohli oprieť o čísla.',
    services: ['nastavenie-trackingu'],
  },
  {
    id: 'performance',
    title: 'Performance manažér',
    text: 'Vezmeme si na starosť kampane aj meranie, aby ste vedeli, čo zarába, a rozpočet išiel tam.',
    services: ['platene-kampane', 'nastavenie-trackingu'],
  },
  {
    id: 'automation',
    title: 'Špecialista na automatizáciu',
    text: 'Postavíme scenáre cez e-mail, SMS aj WhatsApp, ktoré sa o zákazníka starajú samy od prvého nákupu.',
    services: ['marketingova-automatizacia'],
  },
  {
    id: 'growth',
    title: 'Growth manažér',
    text: 'Prepojíme získavanie zákazníkov s tým, čo sa deje po nákupe: kampane, meranie aj automatizáciu.',
    services: ['platene-kampane', 'nastavenie-trackingu', 'marketingova-automatizacia'],
  },
  {
    id: 'procesy',
    title: 'Procesný konzultant',
    text: 'Nájdeme, kde váš tím stráca hodiny, a opakované kroky zjednodušíme alebo zautomatizujeme.',
    services: ['automatizacia-procesov'],
  },
  {
    id: 'ai',
    title: 'AI konzultant',
    text: 'Ukážeme, kde AI vášmu tímu ušetrí čas, zapojíme ju do nástrojov, ktoré už používate, a kde treba, postavíme AI agenta.',
    services: ['ai'],
  },
  {
    id: 'ops',
    title: 'Špecialista na procesy a AI',
    text: 'Nájdeme, kde váš tím stráca hodiny, a automatizácie aj AI agentov rovno postavíme a zavedieme do praxe.',
    services: ['automatizacia-procesov', 'ai'],
  },
  {
    id: 'dev',
    title: 'Web developer',
    text: 'Postavíme alebo dáme do poriadku web, ktorý je rýchly, bezpečný, aktuálny a má meranie od prvého dňa.',
    services: ['web-development', 'bezpecnost-webu'],
  },
  {
    id: 'ecommerce',
    title: 'E-commerce manažér',
    text: 'Dáme dokopy e-shop, jeho meranie a kampane tak, aby na seba nadväzovali.',
    services: ['web-development', 'nastavenie-trackingu', 'platene-kampane'],
  },
  {
    id: 'brand',
    title: 'Brand dizajnér',
    text: 'Navrhneme identitu a pravidlá, podľa ktorých bude značka vyzerať všade rovnako.',
    services: ['brand'],
  },
  {
    id: 'build',
    title: 'Web a brand štúdio',
    text: 'Dostanete web, ktorý je rýchly a dá sa spravovať, a značku, ktorá vyzerá všade rovnako.',
    services: ['web-development', 'brand'],
  },
];

// Roly bez pevnej sady služieb: vyberajú sa priamo (problém s `role`) alebo pri širokom výbere.
export const wideRoles: Record<string, Role> = {
  konzultant: {
    id: 'konzultant',
    title: 'Marketingový konzultant',
    text: 'Pozrieme sa na váš marketing zvonka a povieme, čo funguje, čo nie a čo s tým.',
    services: [],
  },
  strateg: {
    id: 'strateg',
    title: 'Marketingový stratég',
    text: 'Riešite viac vecí naraz. Začneme poradím: čo opraviť hneď, čo počká a čo netreba robiť vôbec.',
    services: [],
  },
};

// `multi` znamená, že sa dá označiť viac možností.
export const steps = {
  business: {
    legend: 'Čo predávate',
    multi: true,
    options: [
      'Fyzický produkt',
      'Digitálny produkt',
      'Službu na mieste (salón, kurzy, prevádzka)',
      'Službu na diaľku',
      'Niečo iné',
    ],
  },
  audience: {
    legend: 'Komu predávate',
    multi: false,
    options: ['Ľuďom', 'Firmám', 'Ľuďom aj firmám'],
  },
  timing: {
    legend: 'Kedy chcete začať',
    multi: false,
    options: ['Čo najskôr', 'Do troch mesiacov', 'Zatiaľ zisťujeme možnosti'],
  },
  form: {
    legend: 'Akú spoluprácu hľadáte',
    multi: false,
    options: ['Jednorazový projekt', 'Dlhodobú spoluprácu', 'Konzultáciu', 'Ešte nevieme'],
  },
};
