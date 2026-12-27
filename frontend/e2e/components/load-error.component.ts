import type { Page } from '@playwright/test';

/** What stands where the prices would, when they could not be loaded. */
export class LoadError {
  constructor(private readonly page: Page) {}

  message() {
    return this.page.getByRole('main').getByRole('alert').first();
  }

  /** How wide the closed-stall drawing on show was decoded: 0 when it never arrived. */
  artWidth() {
    // A drawing that failed has no box, so it is picked by the theme's styling rather than by visibility.
    return this.page.locator('.closed__art').evaluateAll(async (arts: HTMLImageElement[]) => {
      const art = arts.find((candidate) => getComputedStyle(candidate).display !== 'none')!;
      return art.decode().then(() => art.naturalWidth, () => 0);
    });
  }

  retryButton() {
    return this.page.getByRole('button', { name: /^(Retry|Fetch the current list)$/ });
  }

  async typeSticker(price: string, per: 'lb' | '100 g') {
    await this.page.getByRole('textbox', { name: 'Sticker price $' }).fill(price);
    await this.page.getByRole('combobox', { name: 'Priced per' }).selectOption({ label: per });
  }

  /** What the sum under the sticker says. */
  sum() {
    return this.page.getByTestId('sticker-sum');
  }

  async retry() {
    await this.retryButton().click();
  }
}
