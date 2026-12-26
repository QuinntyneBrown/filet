import type { Page } from '@playwright/test';

/** What the board says when the filters match nothing. */
export class NoMatches {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('region', { name: 'No matches' });
  }

  clearControl() {
    return this.root().getByRole('button', { name: 'Clear filters' });
  }

  async clear() {
    await this.clearControl().click();
  }

  async change() {
    await this.root().getByRole('button', { name: 'Change filters' }).click();
  }

  /** The offers to relax one filter. */
  ways() {
    return this.root().getByRole('listitem');
  }

  way(name: string) {
    return this.root().getByRole('button', { name: new RegExp(`^${name}`) });
  }

  async take(name: string) {
    await this.way(name).click();
  }
}
