import type { Page } from '@playwright/test';

/** The banner that says which saved choices were reset. */
export class Notices {
  constructor(private readonly page: Page) {}

  storage() {
    return this.page.getByTestId('storage-notice');
  }

  async dismiss() {
    await this.page.getByRole('button', { name: 'Dismiss notice' }).click();
  }
}
