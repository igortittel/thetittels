export type Service = {
  slug: string;
  name: string;
  short: string;
  tag: string;
  today: string;
  after: string;
  lead: string;
  when: string[];
  // Bez zoznamu sa sekcia „Na konci máte v rukách“ nezobrazí.
  get?: string[];
  faq: { q: string; a: string }[];
  // Voliteľná sekcia navyše: téma, ktorú služba pokrýva do hĺbky.
  // `ring`: kroky idú dookola, zobrazia sa ako kruh, ktorý sa otáča pri skrolovaní.
  // `cta`: tlačidlo pod sekciou, napríklad na kontaktný formulár s predvyplnenou správou.
  focus?: {
    title: string;
    lead: string;
    items: { title: string; text: string }[];
    ring?: boolean;
    cta?: { label: string; href: string };
  };
  // Voliteľné tlačidlá v úvode stránky. Prvé je hlavné.
  actions?: { label: string; href: string }[];
  // Voliteľný cenník: typické prípady, cena a čo je v nej.
  offers?: { title: string; lead: string; items: { title: string; price: string; text: string }[] };
  // Voliteľný priebeh spolupráce krok za krokom.
  steps?: { title: string; items: { title: string; text: string }[] };
  // Voliteľná scéna, ktorá sa hýbe pri skrolovaní. `flow`: spleť procesov, `agent`: AI vybavuje e-mail.
  // Kresba je v src/components/Flow.astro a Agent.astro, počíta so štyrmi krokmi.
  visual?: { kind: 'flow' | 'agent'; title: string; lead: string; items: { title: string; text: string }[] };
  // Voliteľná sekcia: prečo práve my.
  pitch?: { title: string; text: string[] };
  // Voliteľný princíp v troch vrstvách: komu je ktorá vrstva určená ako prvému.
  layers?: { title: string; lead: string; items: { layer: string; motto: string; text: string }[] };
};

export const services: Service[] = [
  {
    slug: 'web-development',
    name: 'Tvorba a správa webu',
    short: 'Nový web, oprava toho súčasného aj starostlivosť po spustení.',
    tag: 'WEB',
    today: 'Zákazník si vás nájde, nepochopí, čo presne robíte, a zavolá konkurencii.',
    after: 'Zákazník hneď pochopí, čo ponúkate, a ozve sa vám.',
    lead: 'Staviame a spravujeme weby pre živnostníkov a malé firmy. Postavíme nový, opravíme ten, ktorý máte, a po spustení sa oň postaráme. Jednoduchý web začína na 499 € bez DPH.',
    actions: [
      { label: 'Chcem nový web', href: '/kontakt/?tema=novy-web' },
      { label: 'Bezplatná kontrola webu', href: '/kontakt/?tema=kontrola-webu' },
    ],
    offers: {
      title: 'Čo robíme a koľko to stojí',
      lead: 'Presnú sumu poznáte po úvodnom rozhovore, ešte predtým, než sa do čohokoľvek pustíme. Ceny sú bez DPH.',
      items: [
        {
          title: 'Jednoduchý web',
          price: 'od 499 €',
          text: 'Jedna stránka s vašou ponukou a kontaktom. V cene je cookie lišta, ochrana osobných údajov aj základné meranie.',
        },
        {
          title: 'Väčší web alebo e-shop',
          price: 'podľa rozsahu',
          text: 'Viac podstránok, rezervácie alebo predaj s platbami a dopravou.',
        },
        {
          title: 'Správa webu',
          price: 'od 99 € mesačne',
          text: 'Aktualizácie, zálohy, bezpečnosť a pravidelné úpravy. Cena závisí od rozsahu, na ktorom sa dohodneme.',
        },
      ],
    },
    when: [
      'Zákazníci prichádzajú na odporúčanie, ale z webu sa neozve nikto.',
      'Začínate podnikať alebo pridávate novú službu.',
      'Web máte, ale nikto sa oň nestará.',
      'Kvôli každej drobnej zmene musíte niekoho naháňať.',
    ],
    pitch: {
      title: 'Najprv cesta k dopytu, potom vzhľad',
      text: [
        'Pekný web ešte nič nepredá. Návštevník musí rýchlo pochopiť, čo ponúkate, prečo si vybrať vás a čo má urobiť ďalej.',
        'Kampaniam a meraniu sa venujeme viac ako dvanásť rokov. Web preto navrhujeme tak, aby sa dalo zmerať, či prináša dopyty, a podľa toho ho zlepšovať.',
      ],
    },
    steps: {
      title: 'Ako to prebieha',
      items: [
        {
          title: 'Porozprávame sa',
          text: 'Prejdeme, čo robíte, pre koho a čo má web priniesť. Potom dostanete presnú cenu.',
        },
        {
          title: 'Pripravíme obsah',
          text: 'Navrhneme, čo má byť na webe a v akom poradí. Texty a fotky dodáte vy, alebo základné texty pripravíme my.',
        },
        {
          title: 'Navrhneme a postavíme',
          text: 'Obsahu dáme vzhľad a web postavíme tak, aby dobre fungoval na mobile aj na počítači.',
        },
        {
          title: 'Spustíme a zmeriame',
          text: 'Web spustíme so základným meraním. Doména, hosting aj prístupy sú na vaše meno.',
        },
        {
          title: 'Postaráme sa oň',
          text: 'Ak chcete, zostane v našej správe. Ak nie, staráte sa oň sami.',
        },
      ],
    },
    layers: {
      title: 'Zrozumiteľný pre ľudí, Google aj AI',
      lead: 'Zákazník vás môže nájsť sám, cez vyhľadávač alebo cez AI asistenta. Web pripravíme pre všetky tri cesty.',
      items: [
        {
          layer: 'Dizajn',
          motto: 'Pre ľudí',
          text: 'Prehľadná stránka, texty bez žargónu a kontakt, ktorý netreba hľadať. Aj na mobile.',
        },
        {
          layer: 'Kód',
          motto: 'Pre vyhľadávače',
          text: 'Jasná štruktúra, popisné nadpisy, štruktúrované dáta a mapa stránok, aby Google vedel, čo na webe je.',
        },
        {
          layer: 'Obsah',
          motto: 'Pre AI asistentov',
          text: 'Čo robíte, pre koho, kde a za koľko, napísané ako jednoznačné fakty, ktoré netreba hádať.',
        },
      ],
    },
    focus: {
      title: 'Web už máte? Skontrolujeme ho zadarmo',
      lead: 'Pošlite nám jeho adresu. Pozrieme sa naň očami návštevníka aj z pohľadu bezpečnosti a dostanete zrozumiteľný report: čo je v poriadku, čo nie a ako to riešiť.',
      cta: { label: 'Chcem bezplatnú kontrolu', href: '/kontakt/?tema=kontrola-webu' },
      items: [
        {
          title: 'Prvý dojem',
          text: 'Či je na prvej obrazovke jasné, čo ponúkate a čo má návštevník urobiť. Na počítači aj na mobile.',
        },
        {
          title: 'Vyhľadávače a AI',
          text: 'Či majú Google a AI asistenti z čoho čítať: nadpisy, popisy a štruktúrované dáta.',
        },
        {
          title: 'Systém a doplnky',
          text: 'Či web prezrádza zastarané verzie, ku ktorým sú známe bezpečnostné chyby.',
        },
        {
          title: 'Kľúče a ochrana',
          text: 'Či vo verejnom kóde nezostal tajný kľúč a či sú zapnuté základné ochranné nastavenia.',
        },
        {
          title: 'Cookies a súhlas',
          text: 'Či sledovanie nebeží skôr, než ho návštevník povolí.',
        },
        {
          title: 'E-mail a doména',
          text: 'Či je vaša doména chránená pred podvodníkmi, ktorí by posielali e-maily vo vašom mene.',
        },
      ],
    },
    faq: [
      {
        q: 'Čo k cene webu ešte pripočítať?',
        a: 'Doménu a hosting. Zabezpečujete si ich vy, takže sú od začiatku na vaše meno. Mesačná správa je dobrovoľná.',
      },
      {
        q: 'Kto dodá texty a fotky?',
        a: 'Ideálne vy. Svoje podnikanie poznáte najlepšie a vlastné fotky pôsobia dôveryhodnejšie než fotobanka. Ak ich nemáte, pripravíme základné texty, ktoré potom spolu doladíme.',
      },
      {
        q: 'Vlastný kód alebo WordPress?',
        a: 'Väčšina klientov nechce web spravovať, chce, aby fungoval. Pre nich je lepší vlastný kód: je rýchlejší, nepotrebuje pluginy ani ich aktualizácie a úpravy urobíme za vás. WordPress odporučíme, keď chcete obsah meniť často sami alebo ho upravuje viac ľudí.',
      },
      {
        q: 'Viete prebrať a opraviť existujúci web?',
        a: 'Áno. Najprv sa pozrieme, čo sa dá opraviť. Prerábať od základu odporučíme len vtedy, keď by opravy vyšli drahšie než nový web.',
      },
      {
        q: 'Robíte aj e-shopy?',
        a: 'Áno, vrátane platieb a dopravy. A keďže robíme aj meranie a kampane, e-shop na ne napojíme hneď od spustenia, nie dodatočne.',
      },
      {
        q: 'Prečo web pripravovať aj pre AI asistentov?',
        a: 'AI asistenti už vedia sami prehľadať weby, porovnať ponuky a vyplniť formulár za človeka. Ak na vašom webe nenájdu jasné odpovede, môžu odporučiť niekoho iného. A jasné odpovede ocenia aj ľudia.',
      },
      {
        q: 'Je bezplatná kontrola to isté ako bezpečnostný audit?',
        a: 'Nie. Kontrola je pasívna: pozrieme sa len na to, čo vidí každý návštevník, teda na verejný kód, cookies a DNS záznamy. Do ničoho sa neprihlasujeme a nič nemeníme. Ukáže riziká viditeľné zvonka, no nenahrádza penetračný test. Ak ho váš web potrebuje, odporučíme špecialistu. Hlbšiu kontrolu s prístupom nájdete v službe Bezpečnosť webu.',
      },
    ],
  },
  {
    slug: 'bezpecnost-webu',
    name: 'Bezpečnosť webu',
    short: 'Nájdeme slabé miesta vášho webu, opravíme ich a pripravíme vás na deň, keď sa niečo pokazí.',
    tag: 'BEZPEČNOSŤ',
    today: 'Web beží, tak sa predpokladá, že je v poriadku.',
    after: 'Web je skontrolovaný, chyby sú opravené a máte plán pre prípad, že sa niečo pokazí.',
    lead: 'Väčšina webov sa po spustení už nikdy neskontroluje. Pozrieme sa na ten váš zvonka aj zvnútra, zoradíme riziká podľa dôležitosti a opravíme ich. Dostanete report, ktorému rozumie aj človek mimo IT.',
    when: [
      'Web zbiera údaje zákazníkov: objednávky, rezervácie, dopyty alebo prihlásenia.',
      'Aplikáciu ste postavili s pomocou AI a pred spustením ju nikto neskontroloval.',
      'Neviete, kto má do webu prístup a kedy naposledy niekto vyskúšal obnovu zálohy.',
      'Ste agentúra a chcete klientom ponúknuť kontrolu, na ktorú nemáte vlastného človeka.',
    ],
    get: [
      'Report s rizikami zoradenými podľa dôležitosti a s postupom opravy.',
      'Hodinový hovor, na ktorom výsledky prejdeme a dohodneme, čo riešiť ako prvé.',
      'Jasnú cenu opráv, ak ich chcete nechať na nás.',
    ],
    focus: {
      title: 'Čo pri kontrole pozeráme',
      lead: 'Pracujeme s vaším písomným súhlasom a v dohodnutom rozsahu. Najprv hľadáme známe chyby, potom prejdeme prístupy, nastavenia a zálohy.',
      cta: { label: 'Mám záujem o kontrolu', href: '/kontakt/?tema=bezpecnost-webu' },
      items: [
        {
          title: 'Prístup k údajom',
          text: 'Či sa jeden zákazník nedostane k objednávkam alebo dokladom iného.',
        },
        {
          title: 'Kľúče a heslá',
          text: 'Či neunikajú v kóde stránky ani v histórii projektu.',
        },
        {
          title: 'Kód a doplnky',
          text: 'Zastarané pluginy a knižnice so známymi zraniteľnosťami.',
        },
        {
          title: 'Databáza a súbory',
          text: 'Kto čo vidí a či nie sú citlivé súbory verejné.',
        },
        {
          title: 'Zálohy',
          text: 'Či existujú a či sa z nich dá web naozaj obnoviť.',
        },
        {
          title: 'Účty a dodávatelia',
          text: 'Prístupy, dvojfaktorové overenie a plán pre prípad, že vypadne hosting alebo databáza.',
        },
      ],
    },
    faq: [
      {
        q: 'Koľko stojí bezpečnostná kontrola?',
        a: 'Bežný web alebo menšia aplikácia 490 € bez DPH. Väčší projekt naceníme podľa rozsahu a cenu poznáte vopred. Opravy naceníme až podľa toho, čo nájdeme.',
      },
      {
        q: 'Čím sa líši od bezplatnej kontroly webu?',
        a: 'Bezplatná kontrola vidí len to, čo bežný návštevník. Táto ide aj dovnútra: do kódu, databázy, prístupov a záloh. Preto na ňu potrebujeme váš súhlas a prístup.',
      },
      {
        q: 'Je to penetračný test?',
        a: 'Nie. Kontrola odhalí časté a známe slabiny. Penetračný test ide hlbšie a robí ho špecialista. Ak ho potrebujete, povieme vám to a pomôžeme s prípravou aj s opravami.',
      },
      {
        q: 'Môže kontrola web poškodiť alebo zhodiť?',
        a: 'Testujeme prednostne na kópii webu a s čerstvou zálohou. Čo by mohlo obmedziť prevádzku, vopred dohodneme.',
      },
      {
        q: 'Bude potom web stopercentne bezpečný?',
        a: 'Nie, to vám nemôže sľúbiť nikto. Riziko výrazne znížime a pripravíme postup, čo robiť, ak sa niečo stane.',
      },
      {
        q: 'Čo po kontrole?',
        a: 'Web sa mení a nové chyby pribúdajú. V rámci správy od 99 € mesačne bez DPH sa postaráme o aktualizácie, zálohy a priebežnú bezpečnosť.',
      },
      {
        q: 'Spolupracujete s agentúrami?',
        a: 'Áno. Kontrolu dodáme vám a klientovi ju odovzdáte pod vlastnou značkou.',
      },
    ],
  },
  {
    slug: 'nastavenie-trackingu',
    name: 'Nastavenie trackingu',
    short: 'GTM, GA4, Conversions API a e-commerce eventy, ktorým sa dá veriť.',
    tag: 'TRACKING',
    today: 'GA4, reklamné účty a e-shop ukazujú každý iné číslo.',
    after: 'Objednávky v e-shope, GA4 aj reklame sedia tak blízko, ako sa len dá.',
    lead: 'Bez spoľahlivých dát sa kampane riadia podľa pocitu. Nastavíme Google Tag Manager, GA4, Meta Conversions API a e-commerce meranie tak, aby čísla v nástrojoch sedeli s tým, čo vidíte v objednávkach. Cieľom je, aby sa každá objednávka objavila v každom nástroji.',
    when: [
      'E-shop, GA4 a reklamné účty ukazujú každý iné čísla.',
      'Po zmene webu alebo cookie lišty prestali chodiť konverzie.',
      'Chcete merať celý nákupný proces, nielen poslednú objednávku.',
    ],
    get: [
      'Merací plán: ktoré eventy, kde a prečo.',
      'Nastavený GTM kontajner, GA4, Consent Mode a server-side odosielanie (CAPI).',
      'Dokumentáciu, podľa ktorej sa v meraní vyzná aj ďalší človek.',
    ],
    focus: {
      title: 'Prečo čísla nesedia a čo s tým robíme',
      lead: 'Povieme to na rovinu: presne 1:1 to nebude vždy. Časť návštevníkov meranie obmedzuje a nedá sa to obísť bez porušenia ich voľby. Robíme maximum preto, aby bol rozdiel čo najmenší a vedeli ste ho vysvetliť.',
      items: [
        {
          title: 'iPhone a Safari',
          text: 'iOS skracuje životnosť cookies, maže sledovacie parametre z odkazov a skrýva IP adresu. Časť ciest k nákupu sa tak roztrhne.',
        },
        {
          title: 'Blokovače reklám',
          text: 'Rozšírenia v prehliadači a niektoré prehliadače samy blokujú meracie skripty úplne.',
        },
        {
          title: 'Odmietnuté cookies',
          text: 'Kto súhlas nedá, toho nemeriame. Consent Mode aspoň dopočíta odhad, koľko konverzií chýba.',
        },
        {
          title: 'Čo s tým robíme',
          text: 'Server-side meranie, Conversions API, rozšírené konverzie a pravidelné porovnanie s objednávkami naprieč všetkými nástrojmi.',
        },
      ],
    },
    faq: [
      {
        q: 'Čo je Conversions API a potrebujem ho?',
        a: 'Conversions API posiela udalosti do Mety priamo zo servera, nielen z prehliadača. Vyplatí sa každému, kto inzeruje na Mete a prichádza o konverzie pre blokovanie cookies a reklamy. Pri malom rozpočte stačí aj dobre nastavený Pixel.',
      },
      {
        q: 'Funguje meranie aj so súhlasmi podľa GDPR?',
        a: 'Áno. Tagy naviažeme na súhlas návštevníka cez Consent Mode, takže sa meria len to, na čo máte povolenie.',
      },
      {
        q: 'Treba meranie postaviť odznova, alebo stačí opraviť to, čo máme?',
        a: 'Väčšinou stačí opraviť. Začíname auditom, z ktorého vyjde zoznam: čo funguje, čo meria zle a čo chýba.',
      },
      {
        q: 'Prečo čísla v GA4 nikdy nesedia presne s e-shopom?',
        a: 'Časť ľudí odmietne cookies, časť má blokovač reklám a iPhone obmedzuje meranie sám. Snažíme sa, aby objednávky sedeli 1:1 vo všetkých nástrojoch. Kde to nejde, zostane rozdiel, ktorý je malý, stabilný a viete ho vysvetliť.',
      },
      {
        q: 'Čo od nás budete potrebovať?',
        a: 'Prístup do GTM, GA4 a reklamných účtov a kontakt na človeka, ktorý vie upraviť web alebo e-shop.',
      },
    ],
  },
  {
    slug: 'platene-kampane',
    name: 'Platené kampane',
    short: 'Meta, Google a ChatGPT Ads, ktoré sa riadia podľa zisku, nie podľa preklikov.',
    tag: 'KAMPANE',
    today: 'Reklama beží a nikto nevie povedať, či sa vracia.',
    after: 'Každý mesiac viete, koľko ste minuli, čo ste za to dostali a prečo.',
    lead: 'Nastavíme a spravujeme kampane v Meta, Google aj ChatGPT Ads. Rozpočet presúvame tam, kde zarába, a čo nezarába, vypneme. Reporty píšeme ľudskou rečou: nielen čísla, ale aj čo znamenajú pre váš biznis a čo s nimi urobíme.',
    when: [
      'Do reklamy dávate peniaze a neviete povedať, či sa vracajú.',
      'Kampane beží niekto „popri práci" a mesiace sa v nich nič nezmenilo.',
      'Rozbiehate nový produkt alebo e-shop a potrebujete prvé predaje.',
    ],
    get: [
      'Audit účtov s konkrétnym zoznamom, čo nechať, čo opraviť a čo vypnúť.',
      'Štruktúru kampaní, publiká a kreatívne zadania.',
      'Priebežnú optimalizáciu a mesačný report ľudskou rečou, s praktickými súvislosťami a ďalšími krokmi.',
    ],
    faq: [
      {
        q: 'Aký rozpočet na reklamu dáva zmysel?',
        a: 'Záleží na marži a cene objednávky. Pred spustením spolu spočítame, koľko môže stáť jeden zákazník, aby sa kampaň oplatila. Ak čísla nevychádzajú, povieme to skôr, než miniete prvé euro.',
      },
      {
        q: 'Čo sú ChatGPT Ads a oplatia sa?',
        a: 'Reklamy, ktoré sa zobrazujú pod odpoveďou v ChatGPT ľuďom s verziou zadarmo a s programom Go. Sú označené a odpovede neovplyvňujú. Vyberajú sa podľa toho, čo človek práve rieši, nie podľa presných kľúčových slov. V Európe sú dostupné od augusta 2026, preto ich odporúčame najprv vyskúšať s menším rozpočtom popri Meta a Google a porovnať, koľko stojí jeden zákazník.',
      },
      {
        q: 'Preberiete aj existujúci účet?',
        a: 'Áno. Čo v ňom funguje, necháme bežať. Nezačíname od nuly len preto, aby bolo vidieť zmenu.',
      },
      {
        q: 'Kedy uvidíme výsledky?',
        a: 'Prvé dáta prídu v priebehu dní. Na rozhodnutia treba počkať, kým sa nazbiera dosť konverzií. Pred spustením si povieme, aký je cieľ a kedy ho vyhodnotíme.',
      },
      {
        q: 'Ako vyzerá mesačný report?',
        a: 'Ako krátky list, nie tabuľka plná skratiek. Čo sa stalo, prečo sa to stalo a čo s tým urobíme. Napríklad: tržby z kampaní klesli, lebo konkurencia zlacnila, preto presúvame rozpočet na produkty, kde máme lepšiu cenu.',
      },
      {
        q: 'Komu patria reklamné účty?',
        a: 'Vám. Kampane bežia vo vašich účtoch a keď spolupráca skončí, všetko zostáva u vás.',
      },
      {
        q: 'Potrebujeme mať najprv meranie?',
        a: 'Aspoň základ áno. Bez neho sa nedá povedať, čo zarába. Ak chýba, začneme ním.',
      },
    ],
  },
  {
    slug: 'marketingova-automatizacia',
    name: 'Automatizácia a omnichannel',
    short: 'E-mail, SMS, WhatsApp a reklama, ktoré na seba nadväzujú. Správa v pravý čas, bez ručného posielania.',
    tag: 'AUTOMATIZÁCIA',
    today: 'Všetkým chodí ten istý newsletter a každý kanál ide po svojom.',
    after: 'Správa príde vtedy a tam, kde ju človek čaká, a každý krok nadväzuje na predošlý.',
    lead: 'Prepojíme e-mail, SMS, WhatsApp, web a reklamu do jednej cesty zákazníka. Postavíme automatizované scenáre od uvítania cez opustený košík až po ďalší nákup a obsah prispôsobíme tomu, čo človek naozaj urobil.',
    when: [
      'Všetkým kontaktom posielate ten istý newsletter.',
      'Zákazníci nakúpia raz a viac sa neozvú.',
      'Kanály spravujú rôzni ľudia a navzájom o sebe nevedia.',
      'Zákazník dostane zľavu e-mailom deň po tom, čo nakúpil za plnú cenu.',
    ],
    get: [
      'Mapu celej cesty zákazníka s vhodným kanálom pre každý krok: e-mail, SMS, WhatsApp alebo push.',
      'Segmentáciu a personalizáciu postavenú na vašich dátach.',
      'Prepojenie nástrojov a dát, aby mali všetci rovnaký obraz.',
      'Nastavené a otestované automatizácie vrátane merania výsledkov.',
    ],
    focus: {
      title: 'Cesta zákazníka dookola',
      ring: true,
      lead: 'Každý krok vidíme ako súčasť jednej cesty. To, čo sa stalo v jednom kanáli, určuje, čo zákazník dostane v ďalšom.',
      items: [
        { title: 'Uvidí reklamu', text: 'Kampaň osloví ľudí, ktorí sú vašimi zákazníkmi najbližšie.' },
        { title: 'Preklikne sa', text: 'Cez kanál, ktorý mu sedí, a pristane na stránke, ktorá nadväzuje na to, čo videl.' },
        { title: 'Pozerá web', text: 'Web reaguje na to, odkiaľ prišiel a čo hľadá.' },
        { title: 'Odíde bez nákupu', text: 'Pripomenieme sa remarketingom, e-mailom alebo správou, podľa toho, kde skončil.' },
        { title: 'Nakúpi', text: 'Potvrdenie, doručenie a starostlivosť po nákupe idú bez ručnej práce.' },
        { title: 'Komunikuje s vami', text: 'Podpora aj obchod vidia, čo kúpil a čo dostal, a nadviažu na to.' },
        { title: 'Kúpi znova', text: 'Doplnok, ďalší produkt alebo vyššia verzia v čase, keď to dáva zmysel.' },
        { title: 'Zostáva s vami', text: 'Newsletter a remarketing, ktoré nerušia, a cesta začína odznova.' },
      ],
    },
    faq: [
      {
        q: 'V akom nástroji pracujete?',
        a: 'Pracujeme s tým, čo už máte, ak to stačí. Skúsenosti máme s HubSpotom, Bloomreachom aj ActiveCampaign. Nový nástroj odporučíme až vtedy, keď ten súčasný brzdí to, čo potrebujete.',
      },
      {
        q: 'Kedy dáva zmysel SMS alebo WhatsApp namiesto e-mailu?',
        a: 'Keď je správa krátka a záleží na čase: potvrdenie objednávky, doručenie, pripomienka termínu alebo opustený košík. Na dlhší obsah a newsletter zostáva e-mail. Každý kanál použijeme tam, kde má najväčší zmysel, a len s potrebným súhlasom.',
      },
      {
        q: 'Koľko kontaktov treba mať, aby sa to oplatilo?',
        a: 'Základné scenáre ako uvítanie a opustený košík sa oplatia aj pri pár stovkách kontaktov. Zložitejšia personalizácia má zmysel až pri väčšej databáze.',
      },
      {
        q: 'Čím začať?',
        a: 'Scenármi, ktoré sú najbližšie k nákupu: uvítanie, opustený košík a starostlivosť po nákupe. Tie sa vrátia najskôr.',
      },
      {
        q: 'Ako spoznáme, že automatizácia funguje?',
        a: 'Každý scenár má vopred určené číslo, podľa ktorého ho hodnotíme, napríklad podiel dokončených objednávok alebo opakovaných nákupov. Čo nezaberá, upravíme alebo vypneme.',
      },
      {
        q: 'Nebudú automatické správy pôsobiť ako spam?',
        a: 'Nie, ak vychádzajú z toho, čo človek naozaj urobil, a prídu v správnom čase. Súčasťou návrhu sú aj pravidlá, kedy správu neposlať.',
      },
      {
        q: 'Je omnichannel len pre veľké firmy?',
        a: 'Nie. Aj malý e-shop vie prepojiť reklamu, web, e-mail, SMS a remarketing. Rozdiel je len v počte scenárov, nie v princípe.',
      },
    ],
  },
  {
    slug: 'automatizacia-procesov',
    name: 'Automatizácia procesov',
    short: 'Opakovanú ručnú prácu prenechajte systému.',
    tag: 'PROCESY',
    today: 'Ľudia prepisujú údaje z jedného systému do druhého.',
    after: 'Systémy si údaje posielajú samy a tím robí prácu, na ktorú treba hlavu.',
    lead: 'Prejdeme s vami, ako u vás práca naozaj prebieha, nájdeme kroky, ktoré sa opakujú, a navrhneme, ako ich zjednodušiť alebo automatizovať. Najprv proces, až potom nástroj.',
    when: [
      'Ľudia prepisujú údaje z jedného systému do druhého.',
      'Reporty, faktúry alebo ponuky skladáte každý týždeň ručne.',
      'Proces stojí na jednom človeku a keď chýba, zastaví sa.',
    ],
    visual: {
      kind: 'flow',
      title: 'Zo spleti jeden stroj',
      lead: 'Takto dnes vyzerá veľa firiem: každý systém je zvlášť a údaje medzi nimi nosia ľudia. Skrolujte a pozrite sa, ako to rozmotáme.',
      items: [
        { title: 'Dnes: každý s každým', text: 'Objednávku niekto prepíše do faktúry, potom do skladu a nakoniec do reportu.' },
        { title: 'Zmapujeme', text: 'Prejdeme proces s vašimi ľuďmi a označíme trasy, na ktorých sa stráca najviac času.' },
        { title: 'Prepojíme', text: 'Systémy, ktoré už máte, napojíme na jeden stred. Údaj zadáte raz a dostane sa všade, kam má.' },
        { title: 'Beží to samo', text: 'Bežné prípady prejdú bez zásahu. K človeku sa dostane len to, o čom treba rozhodnúť.' },
      ],
    },
    get: [
      'Zmapovaný proces s vyznačenými miestami, kde sa stráca čas.',
      'Návrh zmien zoradený podľa pomeru prínosu a náročnosti.',
      'Postavené automatizácie a krátky návod pre tím.',
    ],
    faq: [
      {
        q: 'Treba kvôli tomu meniť systémy, ktoré používame?',
        a: 'Väčšinou nie. Vo väčšine prípadov stačí prepojiť to, čo už máte.',
      },
      {
        q: 'Ako zistíte, čo sa oplatí automatizovať?',
        a: 'Spočítame, koľko času krok zaberá, ako často sa opakuje a čo stojí chyba. Podľa toho zoradíme, čím začať a čo nechať tak.',
      },
      {
        q: 'Čo ak sa proces časom zmení?',
        a: 'Automatizácie staviame tak, aby ich vedel upraviť aj niekto z vášho tímu, a odovzdávame ich s krátkym návodom.',
      },
      {
        q: 'Týka sa to len marketingu?',
        a: 'Nie. Najčastejšie ide o reporty, ponuky, faktúry a prenos údajov medzi systémami.',
      },
    ],
  },
  {
    slug: 'ai',
    name: 'AI v praxi',
    short: 'AI zapojená do každodennej práce a AI agenti, ktorí za vás vybavia opakované úlohy.',
    tag: 'AI',
    today: 'AI skúša každý sám a výsledky sa nedajú porovnať.',
    after: 'Tím má postupy, ktoré mu každý týždeň ušetria hodiny.',
    lead: 'Pomôžeme vám nájsť činnosti, kde AI ušetrí najviac času, a zapojíme ju priamo do nástrojov, ktoré váš tím používa každý deň. Kde to dáva zmysel, postavíme AI agenta, ktorý celú úlohu vybaví sám a človeka zavolá len vtedy, keď treba rozhodnúť.',
    when: [
      'AI v tíme skúša každý sám a výsledky sa nedajú porovnať.',
      'Opakovane píšete podobné texty, odpovede alebo reporty.',
      'Chcete vedieť, kde sa AI oplatí a kde je to len módna vlna.',
      'Tím sa topí v dopytoch, e-mailoch alebo objednávkach, ktoré sa vybavujú stále rovnako.',
    ],
    visual: {
      kind: 'agent',
      title: 'Jeden e-mail, štyri kroky',
      lead: 'Zákazníčka sa pýta, kde má objednávku. Skrolujte a pozrite sa, ako ju AI agent vybaví. Ide o ukážku s vymyslenými údajmi.',
      items: [
        { title: 'Prečíta', text: 'Zistí, o čo ide, a vyberie to podstatné: produkt, číslo objednávky, problém.' },
        { title: 'Dohľadá', text: 'Pozrie sa do e-shopu a ku kuriérovi. Odpoveď stojí na údajoch, nie na odhade.' },
        { title: 'Pripraví odpoveď', text: 'Napíše ju vaším tónom a podľa pravidiel, ktoré ste mu dali.' },
        { title: 'Opýta sa človeka', text: 'Vrátenie peňazí schvaľuje človek. Čo smie agent sám, určujete vy.' },
      ],
    },
    get: [
      'Prehľad činností s odhadom ušetreného času.',
      'Nastavené pracovné postupy, AI agentov a prepojenie s vašimi nástrojmi.',
      'Školenie tímu na vlastných úlohách, nie na ukážkových príkladoch.',
    ],
    focus: {
      title: 'AI agenti',
      lead: 'Chatbot odpovie na otázku. Agent vybaví celú úlohu: prečíta si podklady, pozrie sa do vašich systémov, urobí niekoľko krokov za sebou a výsledok odovzdá človeku alebo rovno ďalej.',
      items: [
        {
          title: 'Odpovede zákazníkom',
          text: 'Na základe vašich podkladov, cenníka a stavu objednávky. Ťažké prípady posunie človeku.',
        },
        {
          title: 'Triedenie dopytov',
          text: 'Prečíta e-mail alebo formulár, zistí, o čo ide, doplní údaje do CRM a pridelí ho správnemu človeku.',
        },
        {
          title: 'Ponuky a reporty',
          text: 'Pozbiera čísla z viacerých nástrojov a pripraví návrh, ktorý človek len skontroluje.',
        },
        {
          title: 'Jasné mantinely',
          text: 'Agent vie, čo smie a čo nie, kedy sa má opýtať a každý jeho krok sa dá spätne dohľadať.',
        },
      ],
    },
    faq: [
      {
        q: 'Čím sa AI agent líši od chatbota?',
        a: 'Chatbot odpovedá na otázky. Agent samostatne vykoná viac krokov za sebou v nástrojoch, ktoré mu sprístupníte, napríklad v e-maile, CRM alebo e-shope. Preto pri ňom vopred určujeme, čo smie urobiť sám a čo musí schváliť človek.',
      },
      {
        q: 'Kde začať s AI vo firme?',
        a: 'Pri jednej opakovanej úlohe, ktorá zaberá veľa času a kde chyba veľa nestojí. Na nej sa tím naučí pracovať s AI a výsledok sa dá ľahko zmerať.',
      },
      {
        q: 'Sú naše dáta v bezpečí?',
        a: 'Pred nasadením určíme, ktoré dáta do AI nástrojov ísť môžu a ktoré nie, a podľa toho vyberieme nástroj aj nastavenia.',
      },
      {
        q: 'Nahradí AI ľudí v tíme?',
        a: 'O to nejde. Cieľom je, aby ľudia trávili menej času rutinou a viac prácou, na ktorú treba úsudok.',
      },
      {
        q: 'Aké AI nástroje používate?',
        a: 'Vyberáme podľa úlohy a podľa toho, čo už vo firme máte. Nástroj je až druhý krok. Prvý je vedieť, ktorú prácu má uľahčiť.',
      },
      {
        q: 'Ako zmeriame, že sa to oplatilo?',
        a: 'Pri každej úlohe si vopred zapíšeme, koľko času zaberá dnes. Po zavedení to zmeriame znova.',
      },
    ],
  },
  {
    slug: 'brand',
    name: 'Brand',
    short: 'Vizuálna identita a pravidlá, podľa ktorých značka drží pokope.',
    tag: 'BRAND',
    today: 'Značka vyzerá inak na webe, v reklame a na faktúre.',
    after: 'Jedny pravidlá, podľa ktorých vás ľudia spoznajú všade.',
    lead: 'Navrhneme vizuálnu identitu a spíšeme ju do dizajn manuálu alebo brandbooku. Výsledkom je sada pravidiel, podľa ktorej vie pracovať grafik, agentúra aj váš tím.',
    when: [
      'Značka vyzerá inak na webe, v reklame a na faktúre.',
      'Začínate a potrebujete viac než len logo.',
      'Každý dodávateľ si vašu značku vykladá po svojom.',
    ],
    get: [
      'Logo, farby, písmo a vizuálny štýl.',
      'Dizajn manuál s príkladmi použitia.',
      'Podklady pripravené pre web, sociálne siete a tlač.',
    ],
    faq: [
      {
        q: 'Aký je rozdiel medzi dizajn manuálom a brandbookom?',
        a: 'Dizajn manuál popisuje, ako značka vyzerá: logo, farby, písmo a ich použitie. Brandbook k tomu pridáva, ako značka hovorí a za čím stojí.',
      },
      {
        q: 'Logo už máme. Treba ho meniť?',
        a: 'Nie nutne. Ak funguje, necháme ho a doplníme pravidlá okolo neho: farby, písmo a príklady použitia.',
      },
      {
        q: 'Potrebuje malá firma dizajn manuál?',
        a: 'Stačí krátky. Aj pár strán ušetrí čas pri každom letáku, príspevku či ponuke a značka prestane vyzerať zakaždým inak.',
      },
      {
        q: 'Viete na brand nadviazať webom?',
        a: 'Áno. Keď robíme oboje, web vychádza z tých istých pravidiel a netreba nič prekladať medzi dodávateľmi.',
      },
    ],
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
