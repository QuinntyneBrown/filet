import type { Page } from '@playwright/test';

export class Footer {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('contentinfo');
  }

  buildLine() {
    return this.root().getByTestId('build-line');
  }
}
