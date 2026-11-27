// Screenshoty referencií do src/assets/references.
//
// Prvé spustenie (prehliadač sa stiahne len raz):
//   npm i --no-save playwright && npx playwright install chromium
// Potom:
//   npm run shots              všetky weby zo src/data/proof.ts, ktoré majú `shot`
//   npm run shots -- btw.sk    len vybrané
//
// Zachytí stránku v šírke 1440 px s dvojnásobným rozlíšením, najviac 2 400 px na výšku
// (v rámčeku na webe sa pri prejdení myšou posúva nadol). Cookie lišty a pop-upy pred
// zachytením skúsi zavrieť; keď niečo prekáža, screenshot sa dá kedykoľvek nahradiť ručne.
import { readFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
const out = new URL('src/assets/references/', root);
const WIDTH = 1440;
const MAX_HEIGHT = 2400;

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  console.error('Chýba Playwright. Spustite: npm i --no-save playwright && npx playwright install chromium');
  process.exit(1);
}

// Zoznam webov čítame priamo z proof.ts, aby sa nemuselo nič udržiavať dvakrát.
const source = await readFile(new URL('src/data/proof.ts', root), 'utf8');
const sites = [...source.matchAll(/name:\s*'([^']+)',\s*href:\s*'([^']+)'[\s\S]*?shot:\s*'([^']+)'/g)].map(
  ([, name, href, shot]) => ({ name, href, shot }),
);
const only = process.argv.slice(2);
const todo = only.length ? sites.filter((s) => only.includes(s.name)) : sites;
if (!todo.length) {
  console.error('Nenašiel sa žiadny web s `shot`.', only.length ? `Hľadané: ${only.join(', ')}` : '');
  process.exit(1);
}

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: WIDTH, height: 900 },
  deviceScaleFactor: 2,
  locale: 'sk-SK',
  reducedMotion: 'reduce',
});

for (const site of todo) {
  const page = await context.newPage();
  try {
    await page.goto(site.href, { waitUntil: 'networkidle', timeout: 45_000 });
    // Súhlas s cookies: najčastejšie texty tlačidiel.
    const accept = page.getByRole('button', { name: /prijať|súhlasím|povoliť všetk|accept|allow all|rozumiem/i });
    if (await accept.first().isVisible().catch(() => false)) await accept.first().click().catch(() => {});
    // Obrázky s lazy loadingom sa načítajú až pri skrolovaní.
    await page.evaluate(async (max) => {
      for (let y = 0; y < Math.min(document.body.scrollHeight, max); y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 150));
      }
      window.scrollTo(0, 0);
    }, MAX_HEIGHT);
    await page.waitForTimeout(800);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    const path = fileURLToPath(new URL(site.shot, out));
    await page.screenshot({
      path,
      type: 'jpeg',
      quality: 86,
      fullPage: true,
      clip: { x: 0, y: 0, width: WIDTH, height: Math.min(height, MAX_HEIGHT) },
    });
    console.log(`✓ ${site.name} → src/assets/references/${site.shot}`);
  } catch (err) {
    console.error(`✗ ${site.name}: ${err.message.split('\n')[0]}`);
    process.exitCode = 1;
  } finally {
    await page.close();
  }
}

await browser.close();
