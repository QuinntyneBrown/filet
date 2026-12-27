import type { Page } from '@playwright/test';

/** What stands where the prices would, when they could not be loaded. */
export class LoadError {
  constructor(private readonly page: Page) {}

  message() {
    return this.page.getByRole('main').getByRole('alert').first();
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
