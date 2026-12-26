import AxeBuilder from '@axe-core/playwright';
import { expect, test as base, type Page } from '@playwright/test';

/** The frozen "today" of the catalog fixtures: Thursday 2026-12-24, noon in Toronto. */
export const NOW = new Date('2026-12-24T12:00:00-05:00');

interface Guards {
  /** Console errors and warnings, and uncaught page errors. */
  problems: string[];
  /** Requests that leave the site or are not GET. */
  foreignRequests: string[];
  /** Status codes a journey expects, such as the 404 page itself. */
  allowStatus: number[];
  /** Set by a journey that drops a connection on purpose. */
  allowNetworkFailure?: boolean;
}

export const test = base.extend<{ guards: Guards }>({
  guards: [
    async ({ page, baseURL }, use) => {
      const guards: Guards = { problems: [], foreignRequests: [], allowStatus: [] };
      page.on('console', (message) => {
        if (message.type() !== 'error' && message.type() !== 'warning') return;
        const expected = guards.allowStatus.some((status) => message.text().includes(`status of ${status}`)) || (guards.allowNetworkFailure && message.text().includes('net::ERR_FAILED'));
        if (!expected) guards.problems.push(message.text());
      });
      page.on('pageerror', (error) => guards.problems.push(error.message));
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
  const viewport = page.viewportSize()!;
  await page.setViewportSize({ width: viewport.width, height: Math.max(viewport.height, await page.evaluate(() => document.documentElement.scrollHeight)) });
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  await page.setViewportSize(viewport);
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
}

export { expect };
