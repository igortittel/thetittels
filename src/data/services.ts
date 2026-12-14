export type Service = {
  slug: string;
  name: string;
  short: string;
  tag: string;
  today: string;
  after: string;
  lead: string;
  when: string[];
  get: string[];
  faq: { q: string; a: string }[];
  // Voliteľná sekcia navyše: téma, ktorú služba pokrýva do hĺbky.
  // `ring`: kroky idú dookola, zobrazia sa ako kruh, ktorý sa otáča pri skrolovaní.
  focus?: { title: string; lead: string; items: { title: string; text: string }[]; ring?: boolean };
  // Voliteľný princíp v troch vrstvách: komu je ktorá vrstva určená ako prvému.
  layers?: { title: string; lead: string; items: { layer: string; motto: string; text: string }[] };
};

export const services: Service[] = [
  {
    slug: 'web-development',
    name: 'Web development',
    short: 'Weby a e-shopy na mieru, aktuálne a bezpečné. WordPress alebo vlastný kód.',
    tag: 'WEB',
    today: 'Každá úprava webu trvá týždne a nikto nevie, kedy sa naposledy aktualizoval.',
    after: 'Text si zmeníte sami, web je aktuálny a citlivé údaje z neho neunikajú.',
    lead: 'Staviame weby a e-shopy, ktoré sú rýchle, dajú sa spravovať a majú meranie pripravené od prvého dňa. Na WordPresse tam, kde potrebujete redakčný systém, a vo vlastnom kóde tam, kde rozhoduje výkon. Existujúce weby skontrolujeme aj z pohľadu bezpečnosti.',
    when: [
      'Web je pomalý a každá úprava trvá týždne.',
      'Spúšťate nový produkt, službu alebo e-shop.',
      'Súčasný web vyzerá dobre, ale neprináša dopyty.',
      'Neviete, či sú pluginy aktuálne a či z webu neunikajú údaje zákazníkov.',
    ],
    get: [
      'Štruktúru a obsah navrhnuté podľa toho, čo má návštevník urobiť.',
      'Web pripravený pre ľudí, vyhľadávače aj AI agentov: čistý kód, štruktúrované dáta, rýchle načítanie.',
      'Meranie, formuláre a zaškolenie, aby ste si obsah menili sami.',
    ],
    layers: {
      title: 'Pre ľudí, roboty aj AI agentov',
      lead: 'Web dnes nečíta len človek. Vyhľadávače ho prechádzajú robotmi a čoraz častejšie za zákazníka nakúpi, rezervuje alebo pošle dopyt AI agent. Preto web staviame tak, aby každý z nich našiel všetky informácie, ktoré potrebuje na vykonanie želanej akcie.',
      items: [
        {
          layer: 'Frontend',
          motto: 'Human first',
          text: 'To, čo vidí a ovláda človek, navrhujeme pre človeka: jasná cesta k cieľu, čitateľné texty, prístupnosť a rýchle načítanie aj na mobile.',
        },
        {
          layer: 'Backend',
          motto: 'Robots first',
          text: 'Pod povrchom je web pripravený pre stroje: sémantický kód, štruktúrované dáta, sitemap, llms.txt, stabilné adresy a rýchla odpoveď servera.',
        },
        {
          layer: 'Obsah',
          motto: 'AI agents first',
          text: 'Ceny, podmienky, dostupnosť a postup objednávky píšeme ako jednoznačné fakty, nie slogany. AI agent tak bez hádania zistí, čo ponúkate, a akciu dokončí za svojho používateľa.',
        },
      ],
    },
    focus: {
      title: 'Bezpečnosť webu',
      lead: 'Väčšina napadnutých webov nepadne pre šikovného hackera, ale pre plugin, ktorý roky nikto neaktualizoval. Web skontrolujeme tak, ako ho vidí útočník, a výsledok dostanete v reči, ktorej rozumiete.',
      items: [
        {
          title: 'Aktuálne verzie',
          text: 'Jadro, pluginy a šablóny porovnáme s verejnými databázami známych zraniteľností.',
        },
        {
          title: 'Citlivé informácie',
          text: 'Či z webu neuniká konfigurácia, zálohy, prístupové kľúče v kóde alebo mená používateľov.',
        },
        {
          title: 'Cookies a súhlas',
          text: 'Či sa sledovacie nástroje naozaj zastavia, keď návštevník cookies odmietne.',
        },
        {
          title: 'E-mail a doména',
          text: 'SPF, DKIM a DMARC, aby sa za vašu doménu nemohol vydávať podvodník.',
        },
        {
          title: 'Server a hlavičky',
          text: 'HTTPS, bezpečnostné hlavičky a nastavenie cookies, ktoré chránia prihlásenie.',
        },
        {
          title: 'Report podľa naliehavosti',
          text: 'Čo riešiť dnes, čo tento týždeň a čo pri najbližšej úprave. Bez strašenia a bez žargónu.',
        },
      ],
    },
    faq: [
      {
        q: 'WordPress alebo vlastný kód?',
        a: 'WordPress sa hodí, keď obsah upravuje viac ľudí a potrebujete hotové rozšírenia. Vlastný kód je vhodný pre menší web, kde chcete maximálnu rýchlosť a minimum údržby. Odporučíme to, čo vám ušetrí viac starostí.',
      },
      {
        q: 'Robíte aj e-shopy?',
        a: 'Áno, vrátane platieb, dopravy a e-commerce merania.',
      },
      {
        q: 'Viete prebrať a opraviť existujúci web?',
        a: 'Áno. Najprv sa pozrieme, čo sa dá opraviť. Prerábať od základu odporučíme len vtedy, keď by opravy vyšli drahšie než nový web.',
      },
      {
        q: 'Kto sa o web stará po spustení?',
        a: 'Vy, ak chcete. Web odovzdáme so zaškolením a všetky prístupy sú na vaše meno. Ak sa o aktualizácie a úpravy starať nechcete, dohodneme sa na správe.',
      },
      {
        q: 'Viete skontrolovať bezpečnosť nášho súčasného webu?',
        a: 'Áno. Základný sken je pasívny: web navštívime ako bežný návštevník, prečítame jeho kód, cookies a verejné DNS záznamy. Do ničoho sa neprihlasujeme a nič nemeníme. Dostanete report so zoznamom nálezov, rizikom a riešením ku každému z nich.',
      },
      {
        q: 'Nahrádza to penetračný test?',
        a: 'Nie. Odhalí najčastejšie problémy: zastarané pluginy, známe zraniteľnosti, uniknuté údaje a chyby v súhlasoch. Ak váš web potrebuje hĺbkový test, povieme vám to a odporučíme špecialistu.',
      },
      {
        q: 'Prečo riešiť AI agentov už teraz?',
        a: 'Noví AI asistenti už vedia sami prehľadať weby, porovnať ponuky a vyplniť formulár za človeka. Ak im web nedá jasné informácie, odporučia konkurenciu, ktorá ich dáva. Pre ľudí sa web nezhorší, len k nim pribudne ďalší typ návštevníka.',
      },
      {
        q: 'Bude web pripravený na kampane a meranie?',
        a: 'Áno. Meranie, súhlasy a konverzie nastavujeme ako súčasť webu, nie až po spustení.',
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
    short: 'Meta a Google Ads, ktoré sa riadia podľa zisku, nie podľa preklikov.',
    tag: 'KAMPANE',
    today: 'Reklama beží a nikto nevie povedať, či sa vracia.',
    after: 'Každý mesiac viete, koľko ste minuli, čo ste za to dostali a prečo.',
    lead: 'Nastavíme a spravujeme kampane v Meta a Google Ads. Rozpočet presúvame tam, kde zarába, a čo nezarába, vypneme. Reporty píšeme ľudskou rečou: nielen čísla, ale aj čo znamenajú pre váš biznis a čo s nimi urobíme.',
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
    name: 'Marketingová automatizácia',
    short: 'E-mail, SMS, WhatsApp a ďalšie priame kanály. Správa v pravý čas, bez ručného posielania.',
    tag: 'AUTOMATIZÁCIA',
    today: 'Všetkým chodí ten istý newsletter a ďalšie kanály ležia ladom.',
    after: 'Správa príde vtedy a tam, kde ju človek čaká, a nikto ju neposiela ručne.',
    lead: 'Navrhneme a postavíme automatizované scenáre: uvítaciu sériu, opustený košík, starostlivosť po nákupe aj návrat neaktívnych zákazníkov. Nekončíme pri e-maile. Zapojíme aj SMS, WhatsApp, push notifikácie a ďalšie priame kanály a obsah prispôsobíme tomu, čo človek naozaj urobil.',
    when: [
      'Všetkým kontaktom posielate ten istý newsletter.',
      'Zákazníci nakúpia raz a viac sa neozvú.',
      'Máte nástroj na automatizáciu, ale používate z neho desatinu.',
      'E-maily už ľudia neotvárajú a chcete ich osloviť tam, kde naozaj sú.',
    ],
    get: [
      'Mapu scenárov s vhodným kanálom pre každý krok: e-mail, SMS, WhatsApp alebo push.',
      'Segmentáciu a personalizáciu postavenú na vašich dátach.',
      'Nastavené a otestované automatizácie vrátane merania výsledkov.',
    ],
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
    ],
  },
  {
    slug: 'omnichannel',
    name: 'Omnichannel',
    short: '360° pohľad na zákazníka: od prvej reklamy po ďalší nákup.',
    tag: 'OMNICHANNEL',
    today: 'Reklama, web, e-mail a obchodník idú každý po svojom.',
    after: 'Vidíte celú cestu zákazníka a každý krok nadväzuje na ten predošlý.',
    lead: 'Pozrieme sa na zákazníka z každej strany: od chvíle, keď prvýkrát uvidí reklamu, cez web a nákup až po ďalší predaj. Prepojíme kampane, web, automatizáciu aj priamu komunikáciu, aby na seba nadväzovali a váš obchod alebo podpora videli, čo sa so zákazníkom dialo predtým.',
    when: [
      'Kanály spravujú rôzni ľudia a navzájom o sebe nevedia.',
      'Zákazník dostane zľavu e-mailom deň po tom, čo nakúpil za plnú cenu.',
      'Obchodníci volajú ľuďom bez toho, aby vedeli, čo si pozerali.',
    ],
    get: [
      'Mapu celej cesty zákazníka a návrh komunikácie podľa jeho fázy, nie podľa kanála.',
      'Prepojenie nástrojov a dát, aby mali všetci rovnaký obraz.',
      'Pravidlá, kedy správu posiela systém a kedy sa ozve človek.',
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
        q: 'Je omnichannel len pre veľké firmy?',
        a: 'Nie. Aj malý e-shop vie prepojiť reklamu, web, e-mail, SMS a remarketing. Rozdiel je len v počte scenárov, nie v princípe.',
      },
      {
        q: 'Čím sa to líši od marketingovej automatizácie?',
        a: 'Automatizácia rieši, čo pošle systém sám. Omnichannel rieši celú cestu zákazníka, aby na seba nadväzovali všetky kanály vrátane reklamy, webu a ľudí: obchodníka aj podpory.',
      },
      {
        q: 'Aké nástroje na to potrebujeme?',
        a: 'Väčšinou stačí to, čo už máte: nástroj na e-maily, reklamné účty a CRM. Dôležité je, aby si medzi sebou vymieňali dáta.',
      },
      {
        q: 'Kde začať?',
        a: 'Pri jednom momente, kde nesúlad zákazník cíti najviac. Typicky je to chvíľa po nákupe alebo po dopyte.',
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
