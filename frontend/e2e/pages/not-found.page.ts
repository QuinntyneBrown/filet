import type { Page } from '@playwright/test';

export class NotFoundPage {
  constructor(private readonly page: Page) {}

  heading() {
    return this.page.getByRole('heading', { level: 1, name: 'Page not found' });
  }

  home() {
    return this.page.getByRole('link', { name: 'Go to the prices' });
  }

  async goHome() {
    await this.home().click();
  }
}
