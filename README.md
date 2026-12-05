# thetittels.sk

Web značky The Tittels. Statický web v [Astro](https://astro.build), nasadenie na Vercel.

## Spustenie

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # produkčný build
```

## Kde čo meniť

| Čo | Súbor |
| --- | --- |
| Kontaktný e-mail, navigácia, popis webu | `src/data/site.ts` |
| Služby (texty, FAQ, poradie = poradie dielov stroja) | `src/data/services.ts` |
| Dopyt (problémy, roly, otázky) | `src/data/assessment.ts` |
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

## Pred spustením

- Doplniť údaje prevádzkovateľa v `src/pages/ochrana-sukromia.astro` (miesta v hranatých zátvorkách).
- Skontrolovať texty, najmä `O nás` a dva úvodné články.
