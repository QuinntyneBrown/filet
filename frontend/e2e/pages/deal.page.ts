import type { Page } from '@playwright/test';

export interface Shared {
  title?: string;
  text?: string;
  url?: string;
}

/** The card for one offer at /deal/<id>, and the share fallbacks a browser may force on it. */
export class DealPage {
  constructor(private readonly page: Page) {}

  open(id: string) {
    return this.page.goto(`/deal/${id}`);
  }

  card() {
    return this.page.getByRole('article');
  }

  heading() {
    return this.page.getByRole('heading', { level: 1 });
  }

  price() {
    return this.page.getByTestId('deal-price');
  }

  sourceLink() {
    return this.card().getByRole('link', { name: /^Source for/ });
  }

  notice() {
    return this.page.getByRole('alert');
  }

  shareButton() {
    return this.page.getByRole('button', { name: 'Share', exact: true });
  }

  async share() {
    await this.shareButton().click();
  }

  copied() {
    return this.page.getByRole('status').filter({ hasText: 'Copied.' });
  }

  /** Every message or dialog the page may have raised. */
  messages() {
    return this.page.getByRole('dialog').or(this.page.locator('.toasts .notice')).or(this.page.getByRole('alert'));
  }

  manualDialog() {
    return this.page.getByRole('dialog', { name: 'Copy this deal' });
  }

  manualText() {
    return this.manualDialog().getByRole('textbox');
  }

  /** What is selected in the manual copy field. */
  selectedText() {
    return this.manualText().evaluate((field) => {
      const { value, selectionStart, selectionEnd } = field as HTMLTextAreaElement;
      return value.slice(selectionStart, selectionEnd);
    });
  }

  async closeManual() {
    await this.manualDialog().getByRole('button', { name: 'Close' }).click();
  }

  currentOffersLink() {
    return this.page.getByRole('link', { name: 'See current offers' });
  }

  notFound() {
    return this.page.getByRole('heading', { level: 1, name: 'Offer not found' });
  }

  /** A "Deal card" link on an offer elsewhere on the site. */
  linkIn(scope: ReturnType<DealPage['card']>) {
    return scope.getByRole('link', { name: /^Deal card/ });
  }

  /** Stands in for Web Share: it records what it was given and then resolves or rejects. */
  async stubShare(rejectWith?: 'AbortError' | 'NotAllowedError') {
    await this.page.addInitScript((failure) => {
      const calls: unknown[] = [];
      (window as unknown as { shared: unknown[] }).shared = calls;
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: (data: unknown) => {
          calls.push(data);
          return failure ? Promise.reject(new DOMException('stub', failure)) : Promise.resolve();
        },
      });
    }, rejectWith ?? null);
  }

  async removeShare() {
    await this.page.addInitScript(() => Object.defineProperty(navigator, 'share', { configurable: true, value: undefined }));
  }

  shared(): Promise<Shared[]> {
    return this.page.evaluate(() => (window as unknown as { shared: Shared[] }).shared);
  }

  async allowClipboard() {
    await this.page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  }

  clipboard() {
    return this.page.evaluate(() => navigator.clipboard.readText());
  }

  async denyClipboard() {
    await this.page.addInitScript(() => {
      Object.defineProperty(navigator.clipboard, 'writeText', { configurable: true, value: () => Promise.reject(new DOMException('denied', 'NotAllowedError')) });
    });
  }

  async reload() {
    await this.page.reload();
  }

  async overflowsSideways() {
    return this.page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  }
}
