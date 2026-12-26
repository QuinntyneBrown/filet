// Traces to: L2-025
import { Leaderboard } from '../components/leaderboard.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { ComparePage } from '../pages/compare.page';
import { HomePage } from '../pages/home.page';
import { ShellPage } from '../pages/shell.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const NOFRILLS = 'nofrills-fresh-atlantic-fillet-888';
const WALMART = 'walmart-coho-side-897';
const ADONIS = 'adonis-fresh-atlantic-fillet-999';
const WHOLE = 'nations-whole-salmon-479-expired-dec20';
const STEAK = 'tnt-atlantic-steak-898-expired-dec21';
const UPCOMING = 'loblaws-boxing-portions-113g-500';

/** Edits one offer of the published catalog. */
const offer = (catalog: any, id: string) => catalog.offers.find((o: any) => o.id === id);

test('L2-025.1 each offer shows every attribute, with unknowns stated', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS, WALMART, ADONIS]);
  await compare.open();
  const expected: Record<string, [string, string | RegExp]> = {
    serving: ['One 170g serving costs', '$3.33'],
    unit: ['Per kg', '$19.58'],
    species: ['Species', 'Atlantic'],
    cut: ['Cut', 'Fillet'],
    harvest: ['Harvest', 'Farmed'],
    state: ['State', 'Fresh'],
    origin: ['Origin', 'Not stated'],
    score: ['Il Taglio score, out of 100', /^\s*\d{1,3}\s*$/],
    yield: ['Edible yield', 'Not published'],
    km: ['Road distance', '4.00 km'],
    drive: ['Drive (estimate)', '8–11 min'],
    validity: ['Validity', 'Ends tonight'],
  };
  for (const [attribute, [label, value]] of Object.entries(expected)) {
    await expect(compare.label(attribute)).toHaveText(label);
    await expect(compare.value(attribute, LOBLAWS)).toContainText(value);
    for (const id of [WALMART, ADONIS]) await expect(compare.value(attribute, id)).not.toBeEmpty();
  }
  await expect(compare.value('serving', LOBLAWS)).toContainText('$19.58/kg × 0.170 kg');
  await expect(compare.value('species', WALMART)).toHaveText('Coho');
  await expect(compare.value('cut', WALMART)).toHaveText('Side');
  await expect(compare.value('harvest', WALMART)).toHaveText('Unspecified');
  await expect(compare.value('unit', WALMART)).toContainText('$0.20 more');
  await expect(compare.value('proof', LOBLAWS)).toContainText('Verified on Dec 24, 2026');
  await expect(compare.value('proof', LOBLAWS).getByRole('link', { name: /^Source for/ })).toHaveAttribute('href', /^https:/);
});

test('L2-025.1 the verdict says which to take, why, and what is not alike', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed([ADONIS, WALMART, LOBLAWS]);
  await compare.open();
  await expect(compare.verdict()).toContainText('Take the Loblaws fillet.');
  await expect(compare.verdict()).toContainText('$3.33 a 170g serving, $0.03 under Walmart Supercentre. Not like for like: Atlantic fillet against Coho side. The Loblaws price: ends tonight, verified Dec 24.');
});

test('L2-008.2 L2-025.1 unit prices follow the chosen unit and name it', async ({ page }) => {
  const compare = new ComparePage(page);
  const units = new UnitSwitcher(page);
  await compare.seed([LOBLAWS, WALMART]);
  await compare.open();
  await units.choose('$/lb');
  await expect(compare.label('unit')).toHaveText('Per lb');
  await expect(compare.value('unit', LOBLAWS)).toContainText('$8.88');
  await expect(compare.value('unit', WALMART)).toContainText('$0.09 more');
  await units.choose('$/100g');
  await expect(compare.label('unit')).toHaveText('Per 100g');
  await expect(compare.value('unit', LOBLAWS)).toContainText('$1.96');
});

test('L2-025.2 the lowest serving cost is marked by text and icon', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed([ADONIS, LOBLAWS]);
  await compare.open();
  await expect(compare.value('serving', LOBLAWS)).toContainText('Lowest');
  await expect(compare.cheapestIcon(LOBLAWS)).toBeVisible();
  await expect(compare.value('serving', ADONIS)).not.toContainText('Lowest');
  await expect(compare.value('serving', ADONIS)).toContainText('+$0.41');
  await expect(compare.cheapestIcon(ADONIS)).toHaveCount(0);
});

test('L2-025.2 equal lowest serving costs are all marked', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS, ADONIS, NOFRILLS]);
  await compare.open();
  for (const id of [LOBLAWS, NOFRILLS]) {
    await expect(compare.value('serving', id)).toContainText('Lowest');
    await expect(compare.cheapestIcon(id)).toBeVisible();
  }
  await expect(compare.value('serving', ADONIS)).not.toContainText('Lowest');
  await expect(compare.verdict()).toContainText("$3.33 a 170g serving, the same as Vito's No Frills.");
});

test('L2-025.3 a whole salmon shows its sourced yield and the cost of 170 g of edible fish', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const shell = new ShellPage(page);
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS]);
  await home.open();
  await board.drawn();
  await board.showLapsed();
  await board.compare(WHOLE);
  await shell.follow('Compare (2)');
  await expect(compare.value('yield', WHOLE)).toHaveText('about 62% (estimate)');
  await expect(compare.label('edible')).toHaveText('Per edible 170g');
  await expect(compare.value('edible', WHOLE)).toHaveText('$2.90');
  await expect(compare.value('edible', LOBLAWS)).toHaveText('Not a whole fish');
  await expect(compare.value('serving', WHOLE)).toContainText('$1.80');
  await expect(compare.value('serving', WHOLE)).toContainText('Lowest, expired');
  await expect(compare.value('score', WHOLE)).toHaveText('Not rated: the flyer has expired');
  await expect(compare.verdict()).toContainText('No call to make.');
  await expect(compare.verdict()).toContainText('It takes two current, confirmed prices.');
});

test('L2-025.4 without a sourced yield it reads Not published and no edible cost is computed', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS, WALMART]);
  await compare.open();
  await expect(compare.value('yield', LOBLAWS)).toHaveText('Not published');
  await expect(compare.value('yield', WALMART)).toHaveText('Not published');
  await expect(compare.value('edible', LOBLAWS)).toHaveCount(0);
});

test('L2-025.4 a whole salmon whose yield is not sourced gets no edible cost', async ({ page }) => {
  const home = new HomePage(page);
  const compare = new ComparePage(page);
  await home.serveCatalog((catalog) => delete offer(catalog, WHOLE).yield);
  await compare.seed([WHOLE, LOBLAWS]);
  await compare.open();
  await expect(compare.value('yield', WHOLE)).toHaveText('Not published');
  await expect(compare.value('edible', WHOLE)).toHaveCount(0);
});

test('L2-025.5 expired, stale and upcoming offers are labelled, and replacing one recomputes the mark', async ({ page }) => {
  const home = new HomePage(page);
  const compare = new ComparePage(page);
  await home.serveCatalog((catalog) => Object.assign(offer(catalog, WALMART), { window: null, verifiedAt: '2026-12-10T12:00:00-05:00' }));
  await compare.seed([WHOLE, WALMART, UPCOMING]);
  await compare.open();
  await expect(compare.value('product', WHOLE)).toContainText('Expired Dec 20');
  await expect(compare.value('product', WALMART)).toContainText('Stale — verified Dec 10, 2026');
  await expect(compare.value('product', UPCOMING)).toContainText('Starts Dec 26');
  await expect(compare.value('serving', WHOLE)).toContainText('Lowest, expired');

  await compare.remove('Nations Fresh Foods');
  await compare.suggestion('Loblaws').click();
  await expect(compare.value('product', LOBLAWS)).not.toContainText(/Expired|Stale|Starts/);
  await expect(compare.value('serving', LOBLAWS)).toContainText('Lowest');
});

test('L2-025.5 an offer that lapses while it is compared takes its label', async ({ page }) => {
  const home = new HomePage(page);
  const compare = new ComparePage(page);
  await home.controlTime(new Date('2026-12-24T23:59:30-05:00'));
  await compare.seed([LOBLAWS, ADONIS]);
  await compare.open();
  await home.passTime(2000);
  await expect(compare.value('product', LOBLAWS)).not.toContainText('Expired');
  await home.passTime(60_000);
  await expect(compare.value('product', LOBLAWS)).toContainText('Expired Dec 24');
});

test('L2-025.2 an unconfirmed price and an unweighed one are said to be so', async ({ page }) => {
  const home = new HomePage(page);
  const compare = new ComparePage(page);
  await home.serveCatalog((catalog) => {
    offer(catalog, LOBLAWS).verification = 'verified_with_anomaly_caveat';
    offer(catalog, ADONIS).basis = 'unweighed';
    offer(catalog, WALMART).memberCondition = 'Members only';
  });
  await compare.seed([LOBLAWS, WALMART, ADONIS]);
  await compare.open();
  await expect(compare.value('serving', LOBLAWS)).toContainText('Lowest, unconfirmed');
  await expect(compare.value('serving', ADONIS)).toHaveText('Not published');
  await expect(compare.value('unit', ADONIS)).toHaveText('Not published');
  await expect(compare.value('product', WALMART)).toContainText('Members only');
  await expect(compare.verdict()).toContainText('No call to make.');
});

test('L2-025.6 at 360px three offers align by attribute with no sideways scroll', async ({ page }) => {
  const home = new HomePage(page);
  const compare = new ComparePage(page);
  await home.resize(360);
  await compare.seed([WHOLE, WALMART, STEAK]);
  await compare.open();
  await expect(compare.value('serving', WHOLE)).toContainText('$1.80');
  const columns = await compare.lefts('product');
  expect(new Set(columns).size).toBe(3);
  for (const attribute of ['serving', 'unit', 'species', 'cut', 'harvest', 'state', 'origin', 'score', 'yield', 'edible', 'km', 'drive', 'validity', 'proof']) {
    expect(await compare.lefts(attribute), attribute).toEqual(columns);
  }
  expect(await compare.overflowsSideways()).toBe(false);
});

for (const theme of ['light', 'dark'] as const) {
  for (const width of [360, 768, 1280]) {
    test(`L2-025.6 three compared offers pass axe without sideways scroll, ${theme} at ${width}px`, async ({ page }) => {
      const home = new HomePage(page);
      const compare = new ComparePage(page);
      await home.chooseTheme(theme);
      await home.resize(width);
      await compare.seed([LOBLAWS, WALMART, WHOLE]);
      await compare.open();
      await expect(compare.value('serving', LOBLAWS)).toContainText('$3.33');
      expect(await axeViolations(page)).toEqual([]);
      expect(await compare.overflowsSideways()).toBe(false);
      // Without the expired fish, the lowest current price takes the salmon fill.
      await compare.remove('Nations Fresh Foods');
      await expect(compare.value('serving', LOBLAWS)).toContainText('Lowest');
      expect(await axeViolations(page)).toEqual([]);
    });
  }
}
