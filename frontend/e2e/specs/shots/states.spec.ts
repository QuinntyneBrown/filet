// Traces to: L2-057, L2-048
import { Audit } from '../../components/audit.component';
import { axeViolations, expect, test } from '../../fixtures/test';
import { VIEWS } from '../../fixtures/views';
import { HomePage } from '../../pages/home.page';

const PHONE = { width: 360, height: 740 };
const TABLET = { width: 768, height: 900 };
const DESKTOP = { width: 1280, height: 800 };

/** The states of the L2-057 table, by shot. */
const TABLE = {
  A: ['catch of the week', 'no current deal'],
  B: ['leaderboard', 'leaderboard per lb', 'leaderboard per 100g', 'filtered list', 'score explanation', 'filter sheet', 'chat opening'],
  C: ['store radar', 'store dossier', 'unknown store'],
  D: ['calculator result', 'calculator invalid', 'comparator', 'empty comparator', 'ticket', 'empty ticket', 'deal card', 'chat comparison'],
  E: ['guide', 'price proof', 'stale data', 'expired offers shown'],
  F: ['no matches', 'loading', 'load error', 'offline at load', 'offline after load', 'storage blocked', 'not found', 'focus ring'],
};

test('L2-057.1 every state in the shots table has a view under its shot', () => {
  const missing = Object.entries(TABLE).flatMap(([shot, names]) =>
    names.filter((name) => !VIEWS.some((view) => view.shot === shot && view.name === name)).map((name) => `${shot}: ${name}`),
  );
  expect(missing).toEqual([]);
});

for (const view of VIEWS) {
  for (const theme of ['light', 'dark'] as const) {
    test(`L2-057.1 L2-048.1 shot ${view.shot}, ${view.name}, in ${theme}: shown, no axe violation and no sideways scroll`, async ({ page, guards }) => {
      const audit = new Audit(page);
      await new HomePage(page).chooseTheme(theme);
      await page.setViewportSize(PHONE);
      await view.go(page, guards);
      expect(await audit.clipped(), '360px').toEqual([]);
      expect(await axeViolations(page), '360px').toEqual([]);
      if (view.phone) return;
      await page.setViewportSize(TABLET);
      expect(await audit.clipped(), '768px').toEqual([]);
      await page.setViewportSize(DESKTOP);
      expect(await audit.clipped(), '1280px').toEqual([]);
      expect(await axeViolations(page), '1280px').toEqual([]);
    });
  }
}
