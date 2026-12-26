import type { Page } from '@playwright/test';

export class SkipLink {
  constructor(private readonly page: Page) {}

  link() {
    return this.page.getByRole('link', { name: 'Skip to prices' });
  }

  async use() {
    await this.page.keyboard.press('Enter');
  }
}
