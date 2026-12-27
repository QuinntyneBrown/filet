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

  dossierButton(store: string) {
    return this.entry(store).getByRole('button', { name: /store dossier$/ });
  }

  /** Whether a control is drawn with an outline, so that it reads as something to press. */
  async outlined(control: ReturnType<UnpricedStores['entries']>) {
    return control.evaluate((el) => parseFloat(getComputedStyle(el).borderTopWidth) > 0 && getComputedStyle(el).borderTopStyle !== 'none');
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
