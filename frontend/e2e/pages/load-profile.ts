import type { Page } from '@playwright/test';
import { Calculator } from '../components/calculator.component';
import { Leaderboard } from '../components/leaderboard.component';

export interface LoadMeasures {
  /** Milliseconds from navigation start until the hero's store and $/kg were on screen. */
  hero: number;
  lcp: number;
  cls: number;
  tbt: number;
}

/** A mid-range phone on a slow link with an empty cache (L2-052): 1.6 Mbps down, 150 ms round trip, 4× CPU. */
export class LoadProfile {
  constructor(private readonly page: Page) {}

  private async throttle() {
    const session = await this.page.context().newCDPSession(this.page);
    await session.send('Network.enable');
    await session.send('Network.clearBrowserCache');
    await session.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1_600_000 / 8, uploadThroughput: 750_000 / 8 });
    await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }

  private async observe(today: number) {
    await this.page.addInitScript((today) => {
      // The catalog's "today". Playwright's clock would also replace performance.now, which is what is measured.
      Date.now = () => today;
      const seen = { hero: 0, lcp: 0, cls: 0, tbt: 0 };
      // Blocking time counts from the first contentful paint, as Total Blocking Time is defined.
      let painted = Infinity;
      (window as unknown as { measures: typeof seen }).measures = seen;
      const watch = (type: string, take: (entry: any) => void) =>
        new PerformanceObserver((list) => list.getEntries().forEach(take)).observe({ type, buffered: true });
      watch('paint', (entry) => (painted = entry.name === 'first-contentful-paint' ? entry.startTime : painted));
      watch('largest-contentful-paint', (entry) => (seen.lcp = entry.startTime));
      watch('layout-shift', (entry) => (seen.cls += entry.hadRecentInput ? 0 : entry.value));
      const tasks: { startTime: number; duration: number }[] = [];
      watch('longtask', (entry) => {
        tasks.push(entry);
        seen.tbt = tasks.reduce((sum, task) => sum + Math.max(0, task.startTime + task.duration - Math.max(task.startTime, painted) - 50), 0);
      });
      const found = new MutationObserver(() => {
        const store = document.querySelector('[data-testid="hero-store"]');
        const price = document.querySelector('[data-testid="hero-price"]');
        if (!store?.textContent?.trim() || !price?.textContent?.includes('$')) return;
        found.disconnect();
        // The frame after this one has painted them.
        requestAnimationFrame(() => requestAnimationFrame(() => (seen.hero = performance.now())));
      });
      found.observe(document, { childList: true, subtree: true, characterData: true });
    }, today);
  }

  /** Loads the home page from nothing and reads what the browser saw. */
  async load(today: Date): Promise<LoadMeasures> {
    await this.observe(today.getTime());
    await this.throttle();
    await this.page.goto('/', { waitUntil: 'networkidle' });
    await this.page.waitForFunction(() => (window as unknown as { measures: { hero: number } }).measures.hero > 0, undefined, { timeout: 15_000 });
    // The list and the calculator follow the catch; blocking time is not known until both are on the page.
    await new Leaderboard(this.page).drawn();
    await new Calculator(this.page).root().waitFor();
    // Without a first contentful paint nothing would count as blocking, so one must have been reported.
    await this.page.waitForFunction(() => performance.getEntriesByName('first-contentful-paint').length > 0);
    // Long tasks are reported after the task that follows them.
    await this.page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done)))));
    return this.page.evaluate(() => (window as unknown as { measures: LoadMeasures }).measures);
  }
}
