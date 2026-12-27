import type { Page } from '@playwright/test';

/** The bars that stay on screen while the page scrolls under them. */
export class StickyBars {
  constructor(private readonly page: Page) {}

  /** The share of the window's height, down its middle, that no sticky or fixed bar lies over. */
  uncovered(): Promise<number> {
    return this.page.evaluate(() => {
      const pinned = (el: Element | null): boolean => !!el && (['sticky', 'fixed'].includes(getComputedStyle(el).position) || pinned(el.parentElement));
      let clear = 0;
      let all = 0;
      for (let y = 1; y < innerHeight; y += 2, all++) if (!pinned(document.elementFromPoint(innerWidth / 2, y))) clear++;
      return clear / all;
    });
  }
}
