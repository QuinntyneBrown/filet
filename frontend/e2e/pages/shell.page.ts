import type { Page } from '@playwright/test';

export class ShellPage {
  constructor(readonly page: Page) {}

  async open(path = '/') {
    return this.page.goto(path);
  }

  heading() {
    return this.page.getByRole('heading', { level: 1 });
  }
}
