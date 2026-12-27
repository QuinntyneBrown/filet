import type { Page } from '@playwright/test';

/** The banner shown while the device has no connection, and the message when it returns. */
export class OfflineIndicator {
  constructor(private readonly page: Page) {}

  banner() {
    return this.page.getByRole('status').filter({ hasText: 'You are offline.' });
  }

  backOnline() {
    return this.page.getByRole('status').filter({ hasText: 'You are back online.' });
  }
}
