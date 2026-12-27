import type { Page } from '@playwright/test';

export class MobileTabBar {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('navigation', { name: 'Main, mobile' });
  }

  link(name: string) {
    return this.root().getByRole('link', { name });
  }
}
