import type { Page } from '@playwright/test';

export type UnitName = '$/lb' | '$/kg' | '$/100g';

/** The site-wide price unit control in the header. */
export class UnitSwitcher {
  constructor(private readonly page: Page) {}

  group() {
    return this.page.getByRole('banner').getByRole('radiogroup', { name: 'Price unit' });
  }

  option(unit: UnitName) {
    return this.group().getByRole('radio', { name: unit, exact: true });
  }

  selected() {
    return this.group().getByRole('radio', { checked: true });
  }

  /** What assistive technology is told when the unit changes. */
  announcement() {
    return this.page.getByRole('banner').locator('[aria-live="polite"]');
  }

  async choose(unit: UnitName) {
    await this.option(unit).click();
  }

  async press(key: 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown') {
    await this.page.keyboard.press(key);
  }

  /** Chooses a unit and returns the milliseconds from the click to the frame holding the new prices. */
  async timeSwitch(unit: UnitName): Promise<number> {
    await this.page.evaluate(() => {
      (window as unknown as { switched: Promise<number> }).switched = new Promise((resolve) => {
        addEventListener(
          'click',
          (event) => {
            const amount = document.querySelector('[data-testid="amount"]')!;
            new MutationObserver((_, observer) => {
              observer.disconnect();
              requestAnimationFrame(() => resolve(performance.now() - event.timeStamp));
            }).observe(amount, { childList: true, characterData: true, subtree: true });
          },
          { capture: true, once: true },
        );
      });
    });
    await this.choose(unit);
    return this.page.evaluate(() => (window as unknown as { switched: Promise<number> }).switched);
  }
}
