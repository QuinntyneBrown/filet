import AxeBuilder from '@axe-core/playwright';
import { expect, test as base, type Page } from '@playwright/test';

/** The frozen "today" of the catalog fixtures: Thursday 2026-12-24, noon in Toronto. */
export const NOW = new Date('2026-12-24T12:00:00-05:00');

export interface Guards {
  /** Console errors and warnings, and uncaught page errors. */
  problems: string[];
  /** Requests that leave the site or are not GET. */
  foreignRequests: string[];
  /** Status codes a journey expects, such as the 404 page itself. */
  allowStatus: number[];
  /** Set by a journey that drops a connection on purpose. */
  allowNetworkFailure?: boolean;
  /** Text of console messages a journey causes on purpose. */
  allowMessages: string[];
}

export const test = base.extend<{ guards: Guards }>({
  guards: [
    async ({ page, baseURL }, use) => {
      const guards: Guards = { problems: [], foreignRequests: [], allowStatus: [], allowMessages: [] };
      page.on('console', (message) => {
        if (message.type() !== 'error' && message.type() !== 'warning') return;
        const expected = guards.allowStatus.some((status) => message.text().includes(`status of ${status}`)) || (guards.allowNetworkFailure && message.text().includes('net::ERR_FAILED')) || guards.allowMessages.some((text) => message.text().includes(text));
        if (!expected) guards.problems.push(message.text());
      });
      page.on('pageerror', (error) => guards.allowMessages.some((text) => error.message.includes(text)) || guards.problems.push(error.message));
      page.on('request', (request) => {
        const url = request.url();
        if (url.startsWith('data:')) return;
        if (!url.startsWith(baseURL!) || request.method() !== 'GET') guards.foreignRequests.push(`${request.method()} ${url}`);
      });
      await page.clock.setFixedTime(NOW);
      await use(guards);
      expect(guards.problems, 'console errors and warnings').toEqual([]);
      expect(guards.foreignRequests, 'requests outside the site').toEqual([]);
    },
    { auto: true },
  ],
});

/** WCAG 2.2 A and AA violations on the current view, as readable strings. */
export async function axeViolations(page: Page): Promise<string[]> {
  // The whole page is brought into view for the scan: otherwise the sticky tab bar covers whatever happens to be
  // at the bottom edge and it is reported as a target that is too small.
  // A scan of the whole page takes seconds when other browsers share the machine, so each one brings its own time.
  test.setTimeout(test.info().timeout + 20_000);
  const viewport = page.viewportSize()!;
  // With the catch on the page, the list and the calculator are still on their way. Either one arriving under the
  // scan would change the height of the page.
  // The same holds when the catch itself failed and only the list below it was put up.
  if (await page.locator('app-hero, app-leaderboard').count()) {
    await expect(page.locator('app-leaderboard > [data-drawn]')).toBeAttached();
    await expect(page.locator('app-truth-calculator')).toBeAttached();
    // The radar is built when it comes near the screen: it is brought there, so the scan covers it too.
    if ((await page.locator('dialog[open]').count()) === 0) {
      await page.locator('#radar').scrollIntoViewIfNeeded();
      await expect(page.locator('app-radar')).toBeAttached();
      await page.evaluate(() => window.scrollTo(0, 0));
    }
  }
  // Grown again if the page grew meanwhile: left short, the sticky bar would lie across a control. Views sized
  // from the window grow with it, so the attempts are limited.
  for (let attempt = 0, height = viewport.height; attempt < 3; attempt++) {
    const needed = await page.evaluate(() => document.documentElement.scrollHeight);
    if (attempt > 0 && needed <= height) break;
    height = Math.max(viewport.height, needed);
    await page.setViewportSize({ width: viewport.width, height });
  }
  // Traces to: L2-018, L2-027, L2-029. A dialog is visible before its entrance fade finishes.
  // Sample its foreground and background at full opacity, even on fast machines.
  await page.getByRole('dialog').evaluateAll(async (dialogs) => {
    const entrances = dialogs.flatMap((dialog) => dialog.getAnimations({ subtree: true }))
      .filter((animation) => animation.playState === 'running' && Number.isFinite(animation.effect?.getComputedTiming().endTime));
    await Promise.allSettled(entrances.map((animation) => animation.finished));
  });
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  await page.setViewportSize(viewport);
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
}

export { expect };
