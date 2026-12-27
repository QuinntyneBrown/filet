import type { Page } from '@playwright/test';

/** The filters as a bottom sheet, which phones use. */
export class FilterSheet {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('dialog', { name: 'Filters' });
  }

  /** The control in the dock that opens the sheet; it says how many filters are on. */
  opener() {
    return this.page.getByRole('button', { name: /^Filters( \(\d+\))?$/ });
  }

  async open() {
    await this.opener().click();
  }

  /** The sheet itself, inside the dimmed backdrop. */
  panel() {
    return this.root().locator('.dialog');
  }

  closeButton() {
    return this.root().getByRole('button', { name: 'Close' });
  }

  async close() {
    await this.closeButton().click();
  }

  apply() {
    return this.root().getByRole('button', { name: /^Show \d+ offers?$/ });
  }

  clearControl() {
    return this.root().getByRole('button', { name: 'Clear filters' });
  }

  chip(label: string) {
    return this.root().getByRole('button', { name: `Remove filter: ${label}`, exact: true });
  }

  liveCount() {
    return this.root().getByRole('status');
  }
}
