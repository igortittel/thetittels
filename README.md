# thetittels.sk

Web značky The Tittels. Statický web v [Astro](https://astro.build), nasadenie na Vercel.

## Spustenie

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # produkčný build
npm test         # testy formulára, bez siete a bez skutočných e-mailov
```

## Kde čo meniť

| Čo | Súbor |
| --- | --- |
| Kontaktný e-mail, navigácia, popis webu, údaje prevádzkovateľa, GTM | `src/data/site.ts` |
| Služby (texty, FAQ, poradie = poradie dielov stroja) | `src/data/services.ts` |
| Dopyt (problémy, roly, otázky) | `src/data/assessment.ts` |
| Kontrola a odoslanie formulárov | `src/server/lead.ts` |
| Bezpečnostné hlavičky a CSP | `vercel.json` |
| Potvrdzovací e-mail pre návštevníka | `src/emails/confirmation.ts` |
| Referencie (značky, weby, nástroje) | `src/data/proof.ts` |
| Pohyb pri skrolovaní (GSAP) | `src/scripts/motion.ts` |
| 3D stroj na úvode (tvary dielov) | `src/scripts/machine.ts` |
| Články | `src/content/blog/*.md` |
| Farby, písmo, rozostupy | `src/styles/global.css` |

Nový článok je nový `.md` súbor v `src/content/blog/` s hlavičkou `title`, `description`, `date`.
S `draft: true` sa nezverejní.

## Premenné prostredia (Vercel)

Vzor je v `.env.example`.

- `RESEND_API_KEY`, `LEAD_FROM_EMAIL`: odosielanie dopytov z formulárov e-mailom cez Resend.
  `LEAD_FROM_EMAIL` musí byť adresa presne na doméne overenej v Resend (pri overenej `mail.thetittels.sk`
  napr. `web@mail.thetittels.sk`). Bez týchto hodnôt formuláre vrátia chybu. Dôvod každej chyby
  (chýbajúca premenná, odpoveď Resend) je v logoch funkcie `/api/lead` na Verceli.
- Po odoslaní formulára dostane návštevník automatické potvrdenie (`src/emails/confirmation.ts`).
  Pri dopyte obsahuje odporúčanú rolu, služby a zhrnutie odpovedí. Voľný text (správu, firmu) zámerne
  neopakuje, aby sa formulár nedal zneužiť na posielanie textu cudzím ľuďom.
  Je to servisná správa, nie reklama: bez marketingového súhlasu do nej nepatrí ponuka služieb ani výzvy.
- `LEAD_TO_EMAIL`: kam dopyty chodia (predvolene e-mail zo `src/data/site.ts`).
- `PUBLIC_GTM_ID`: prepíše ID Google Tag Managera. Predvolené `GTM-WF63TJHL` je v `src/data/site.ts`;
  s ním sa načíta GTM s Consent Mode v2 a cookie lišta.

## Limit odoslaní formulára

Najviac 5 odoslaní za 10 minút z jednej IP stráži pravidlo vo Vercel Firewall (Project → Firewall → Rules),
nie kód: cesta `/api/lead` (začiatok cesty), metóda `POST`, Rate Limit, Fixed Window, 600 sekúnd, 5 požiadaviek,
kľúč IP, akcia 429. Formulár na 429 ukáže zrozumiteľnú správu.

## Bezpečnostné hlavičky

CSP je zatiaľ len `Report-Only`: nič neblokuje, porušenia vypíše konzola prehliadača. `'unsafe-inline'` v skriptoch
je potrebné pre GTM (vlastné HTML tagy, napríklad Meta Pixel) a inline skripty na statických stránkach.
Keď v GTM pribudne nový nástroj, treba jeho domény doplniť do `vercel.json`.

## Pred spustením

- Skontrolovať texty, najmä `O nás` a dva úvodné články.
