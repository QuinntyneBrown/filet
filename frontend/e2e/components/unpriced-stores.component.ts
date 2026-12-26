import type { Page } from '@playwright/test';

/** The audited stores that have no price to show. */
export class UnpricedStores {
  constructor(private readonly page: Page) {}

  heading() {
    return this.page.getByRole('heading', { name: 'Audited, no current price' });
  }

  entries() {
    return this.page.getByRole('list', { name: 'Audited, no current price' }).getByRole('listitem');
  }

  entry(store: string) {
    return this.entries().filter({ has: this.page.getByTestId('store-name').getByText(store, { exact: true }) });
  }

  names() {
    return this.entries().getByTestId('store-name');
  }

  auditNote(store: string) {
    return this.entry(store).getByTestId('audit-note');
  }

  async openAuditNote(store: string) {
    await this.entry(store).getByText('Audit note').click();
  }
}
