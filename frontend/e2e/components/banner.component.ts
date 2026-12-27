import type { Page } from '@playwright/test';

/** The persistent warning that the data needs checking. */
export class StaleBanner {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('status').filter({ hasText: 'These prices need checking' });
  }

  dismissControls() {
    return this.root().getByRole('button');
  }
}
