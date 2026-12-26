import type { Page } from '@playwright/test';

/** The messages about what was just done. */
export class Toasts {
  constructor(private readonly page: Page) {}

  added() {
    return this.page.getByRole('status').filter({ hasText: 'Added to compare.' });
  }

  /** A refusal is assertive. */
  refused() {
    return this.page.getByRole('alert').filter({ hasText: 'Compare up to 3 offers. Remove one first.' });
  }

  compareLink() {
    return this.added().getByRole('link', { name: 'Compare' });
  }

  async escape() {
    await this.page.keyboard.press('Escape');
  }
}
