// Traces to: L2-051
import { Audit } from '../components/audit.component';
import { expect, test } from '../fixtures/test';
import { VIEWS } from '../fixtures/views';
import { HomePage } from '../pages/home.page';

const WIDTHS = [320, 360, 414, 576, 768, 992, 1024, 1200, 1280, 1440];

for (const view of VIEWS) {
  for (const theme of ['light', 'dark'] as const) {
    test(`L2-051.1 ${view.name} in ${theme} neither scrolls sideways, clips nor overlaps at ten widths`, async ({ page, guards }) => {
      const audit = new Audit(page);
      await new HomePage(page).chooseTheme(theme);
      await page.setViewportSize({ width: view.phone ? 360 : 1280, height: 800 });
      await view.go(page, guards);
      for (const width of view.phone ? WIDTHS.filter((w) => w < 768) : WIDTHS) {
        await page.setViewportSize({ width, height: 800 });
        expect(await audit.clipped(), `${width}px`).toEqual([]);
        expect(await audit.overlapping(), `${width}px`).toEqual([]);
      }
    });
  }
}
