// Traces to: L2-048
import { Audit } from '../components/audit.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { VIEWS } from '../fixtures/views';
import { HomePage } from '../pages/home.page';

const PHONE = { width: 360, height: 740 };
const DESKTOP = { width: 1280, height: 800 };

for (const view of VIEWS) {
  for (const theme of ['light', 'dark'] as const) {
    test(`L2-048.1 ${view.name} in ${theme} has no WCAG 2.2 A or AA violation`, async ({ page, guards }) => {
      await new HomePage(page).chooseTheme(theme);
      await page.setViewportSize(view.phone ? PHONE : DESKTOP);
      await view.go(page, guards);
      expect(await axeViolations(page)).toEqual([]);
    });
  }

  test(`L2-048.3 ${view.name} has no pointer target under 24px, nor a primary action under 44px on a phone`, async ({ page, guards }) => {
    const audit = new Audit(page);
    await page.setViewportSize(PHONE);
    await view.go(page, guards);
    expect(await audit.smallTargets(24)).toEqual([]);
    expect(await audit.smallTargets(44, true)).toEqual([]);
    if (view.phone) return;
    await page.setViewportSize(DESKTOP);
    expect(await audit.smallTargets(24)).toEqual([]);
  });

  test(`L2-048.4 ${view.name} holds at 320px wide and with text at 200%`, async ({ page, guards }) => {
    const audit = new Audit(page);
    await page.setViewportSize({ width: 320, height: 700 });
    await view.go(page, guards);
    expect(await audit.clipped()).toEqual([]);
    if (view.phone) return;
    await page.setViewportSize(DESKTOP);
    await audit.doubleText();
    expect(await audit.clipped()).toEqual([]);
  });

  test(`L2-048.5 ${view.name} loses nothing under the text spacing overrides`, async ({ page, guards }) => {
    const audit = new Audit(page);
    await page.setViewportSize(PHONE);
    await view.go(page, guards);
    const before = await audit.contents();
    await audit.spaceText();
    expect(await audit.clipped()).toEqual([]);
    expect(await audit.contents()).toEqual(expect.arrayContaining(before));
  });

  test(`L2-048.6 ${view.name} marks no state by colour alone`, async ({ page, guards }) => {
    if (view.phone) await page.setViewportSize(PHONE);
    await view.go(page, guards);
    const { colourOnly } = await new Audit(page).statuses();
    expect(colourOnly).toEqual([]);
  });
}

for (const name of ['leaderboard', 'stale data', 'comparator', 'ticket', 'calculator invalid', 'load error']) {
  test(`L2-048.6 ${name} marks its wild, stale, cheapest, selected or error state`, async ({ page, guards }) => {
    await VIEWS.find((view) => view.name === name)!.go(page, guards);
    expect((await new Audit(page).statuses()).marked).toBeGreaterThan(0);
  });
}
