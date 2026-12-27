import type { Locator, Page } from '@playwright/test';

/** The control that writes an offer on La Mia Lista. `scope` is the row, card or column it sits in. */
export class SaveButton {
  constructor(private readonly page: Page) {}

  in(scope: Locator = this.page.locator('body')) {
    return scope.getByRole('button', { name: /^(Add to|Saved to) La Mia Lista/ });
  }

  added() {
    return this.page.getByRole('status').filter({ hasText: 'Added to La Mia Lista.' });
  }

  already() {
    return this.page.getByRole('status').filter({ hasText: 'Already on La Mia Lista.' });
  }

  /** A refusal is assertive. */
  full() {
    return this.page.getByRole('alert').filter({ hasText: 'La Mia Lista holds 30 offers. Remove one first.' });
  }
}
