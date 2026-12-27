// Traces to: L2-047, L2-048, L2-049, L2-051
import { Audit } from '../components/audit.component';
import { FocusWalk } from '../components/focus-walk.component';
import { SeededFault } from '../components/seeded-fault.component';
import { Header } from '../components/header.component';
import { expect, test } from '../fixtures/test';
import { VIEWS } from '../fixtures/views';

const catalogued = VIEWS.find((view) => view.name === 'guide')!;

test.beforeEach(async ({ page, guards }) => {
  await catalogued.go(page, guards);
});

test('L2-047.1 the keyboard walk notices a control Tab cannot reach', async ({ page }) => {
  const link = new Header(page).link('Compare');
  await new SeededFault(page).unreachable(link);
  expect(await new FocusWalk(page).tabTo(link, 60)).toBe(false);
});

test('L2-047.2 the ring measurement notices a missing ring and a covered control', async ({ page }) => {
  const fault = new SeededFault(page);
  await fault.noFocusRing();
  await fault.coverEverything();
  const rings = await new FocusWalk(page).rings(8);
  expect(rings.filter((ring) => ring.width < 2).length).toBeGreaterThan(0);
  expect(rings.filter((ring) => ring.hidden).length).toBeGreaterThan(0);
});

test('L2-047.5 the audit notices a nameless control and a price without its unit', async ({ page }) => {
  const fault = new SeededFault(page);
  const audit = new Audit(page);
  await fault.namelessButton();
  await fault.bareprice();
  expect(await audit.unnamed()).toHaveLength(1);
  expect(await audit.pricesWithoutUnit()).toEqual(['Today only $4.44']);
});

test('L2-048.3 the audit notices a small pointer target', async ({ page }) => {
  await new SeededFault(page).tinyButton();
  expect(await new Audit(page).smallTargets(24)).toHaveLength(1);
});

test('L2-048.4 L2-051.1 the audit notices content past the edge', async ({ page }) => {
  await new SeededFault(page).tooWide();
  expect(await new Audit(page).clipped()).toContainEqual(expect.stringContaining('page scrolls sideways'));
});

test('L2-048.6 the audit notices a state shown by colour alone', async ({ page }) => {
  await new SeededFault(page).colourOnlyChoice();
  expect((await new Audit(page).statuses()).colourOnly).toHaveLength(1);
});

test('L2-049.2 the audit notices an endless, flashing animation', async ({ page }) => {
  const audit = new Audit(page);
  await new SeededFault(page).endlessFlash();
  expect(await audit.longAnimations()).toHaveLength(1);
  expect(await audit.fastestRepeat()).toBeGreaterThan(3);
});
