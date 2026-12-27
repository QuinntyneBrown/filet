import { expect, type Locator, type Page } from '@playwright/test';

/** What the design review needs to frame a view and take it. */
export class ReviewPage {
  constructor(private readonly page: Page) {}

  /** Scrolls a section's heading to just under the header. */
  async bringUp(heading: Locator) {
    await heading.waitFor();
    // Twice: sections above may still be taking their height.
    for (let pass = 0; pass < 2; pass++) {
      await heading.evaluate((el) => {
        const header = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
        window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - header - 16);
      });
      await this.page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    }
  }

  /** Focus as a keyboard gives it, so the ring shows. */
  async focusByKeyboard(target: Locator) {
    await this.page.keyboard.press('Tab');
    await target.focus();
    await expect(target).toBeFocused();
  }

  async capture(path: string, long?: number) {
    await this.page.evaluate(async () => {
      await document.fonts.ready;
    });
    await expect.poll(() => this.page.evaluate(() => [...document.images].filter((i) => i.loading !== 'lazy').every((i) => i.complete))).toBe(true);
    const size = this.page.viewportSize()!;
    // A long render is one tall window from where the view stands, so the header and the docks sit as they do on screen.
    if (long) {
      const top = await this.page.evaluate(() => window.scrollY);
      const height = await this.page.evaluate(() => document.documentElement.scrollHeight);
      await this.page.setViewportSize({ width: size.width, height: Math.max(size.height, Math.min(long, height - top)) });
      await this.page.evaluate((y) => window.scrollTo(0, y), top);
    }
    await this.page.screenshot({ path, type: 'jpeg', quality: 82, animations: 'disabled' });
    await this.page.setViewportSize(size);
  }
}
