import type { Page } from '@playwright/test';

export class Header {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('banner');
  }

  logo() {
    return this.root().getByRole('img', { name: 'filet.to home' });
  }

  navigation() {
    return this.page.getByRole('navigation', { name: /^Main/ });
  }

  link(name: string) {
    return this.navigation().getByRole('link', { name });
  }

  themeToggle() {
    return this.root().getByRole('button', { name: /^Theme:/ });
  }

  async chooseOtherTheme() {
    await this.themeToggle().click();
  }

  async themeName() {
    return this.themeToggle().getAttribute('aria-label');
  }
}
