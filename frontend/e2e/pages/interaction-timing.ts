import type { Page } from '@playwright/test';
import { FilterRibbon } from '../components/filter-ribbon.component';

type Timed = Window & { interactions: number[] };

/** How long the browser itself says each interaction took from input to the next paint (Event Timing, as INP does). */
export class InteractionTiming {
  constructor(private readonly page: Page) {}

  async observe() {
    await this.page.addInitScript(() => {
      const seen = ((window as unknown as Timed).interactions = [] as number[]);
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { interactionId?: number })[]) {
          if (entry.interactionId) seen.push(entry.duration);
        }
      }).observe({ type: 'event', durationThreshold: 16, buffered: true } as PerformanceObserverInit);
    });
  }

  /** The longest interaction of an action; 0 when none took even 16 ms. */
  async of(action: () => Promise<unknown>): Promise<number> {
    await this.page.evaluate(() => ((window as unknown as Timed).interactions.length = 0));
    await action();
    // Entries are delivered after the frame they measure.
    return this.page.evaluate(
      () => new Promise<number>((done) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => done(Math.max(0, ...(window as unknown as Timed).interactions)))))),
    );
  }

  async filterByFirstSpecies() {
    await new FilterRibbon(this.page).option('Species', 'Atlantic').click();
  }
}
