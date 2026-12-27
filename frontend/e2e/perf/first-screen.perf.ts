// Traces to: L2-052
import { readdirSync, readFileSync } from 'node:fs';
import { Hero } from '../components/hero.component';
import { expect, test } from '../fixtures/test';
import { LoadProfile } from '../pages/load-profile';

const data = `${__dirname}/../../../dist/data`;
const published = JSON.parse(readFileSync(`${data}/${readdirSync(data).find((name) => /^catalog\.[0-9a-f]+\.json$/.test(name))}`, 'utf8'));

// The header date of the catalog is its oldest check, so the day is taken from the newest one.
const checked = Math.max(...published.offers.map((offer: { verifiedAt: string }) => Date.parse(offer.verifiedAt)));

// The published prices, on the day they were last checked, on the phone and link of L2-052.
test('L2-052.1 on a throttled phone the first screen shows the best deal and its true $/kg within three seconds', async ({ browser }) => {
  test.setTimeout(60_000);
  const context = await browser.newContext({ baseURL: 'http://127.0.0.1:4323', viewport: { width: 360, height: 740 } });
  const page = await context.newPage();
  const { hero: shown } = await new LoadProfile(page).load(new Date(checked));
  const hero = new Hero(page);
  console.log(`published catalog, 360x740: ${await hero.store().innerText()}, ${await hero.mainPrice().innerText()} per kg, on screen at ${shown.toFixed(0)} ms`);
  expect(shown).toBeLessThanOrEqual(3000);
  expect(await hero.wholly(hero.mainPrice()), '$/kg on the first screen').toBe(true);
  expect(await hero.wholly(hero.store()), 'store on the first screen').toBe(true);
  await expect(hero.mainPrice()).toHaveAttribute('data-per', 'kg');
  await context.close();
});
