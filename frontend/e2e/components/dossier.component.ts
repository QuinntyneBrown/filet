import type { Page } from '@playwright/test';

export type OfferGroup = 'Salmon offers here' | 'Starting soon' | 'Expired or stale';

/** One store's drawer (a bottom sheet below 768px) at /store/<id>. */
export class Dossier {
  constructor(private readonly page: Page) {}

  async open(id: string) {
    await this.page.goto(`/store/${id}`);
  }

  root() {
    return this.page.getByRole('dialog');
  }

  named(name: string) {
    return this.page.getByRole('dialog', { name, exact: true });
  }

  heading() {
    return this.root().getByRole('heading', { level: 2 });
  }

  closeButton() {
    return this.root().getByRole('button', { name: 'Close' });
  }

  section(name: string) {
    return this.root().getByRole('region', { name, exact: true });
  }

  offers(group: OfferGroup) {
    return this.section(group).getByRole('listitem');
  }

  /** The value beside a label such as "Drive". */
  fact(label: string) {
    return this.root().getByTestId(`fact-${label.toLowerCase().replaceAll(' ', '-')}`);
  }

  phone() {
    return this.root().locator('a[href^="tel:"]');
  }

  storeSources() {
    return this.root().getByRole('link', { name: /^Store source/ });
  }

  notes() {
    return this.root().getByTestId('store-note');
  }

  /** Every price figure in the drawer. */
  amounts() {
    return this.root().locator('.deal__amount');
  }

  /** The line on one offer that says when its price was checked. */
  verifiedNote(offer: ReturnType<Dossier['offers']>) {
    return offer.getByTestId('offer-verified');
  }

  pictures(element: ReturnType<Dossier['offers']>) {
    return element.locator('svg');
  }

  rank(offer: ReturnType<Dossier['offers']>) {
    return offer.getByTestId('rank');
  }

  async close() {
    await this.closeButton().click();
  }

  async escape() {
    await this.page.keyboard.press('Escape');
  }

  async back() {
    await this.page.goBack();
  }

  async clickBackdrop() {
    await this.page.mouse.click(5, 5);
  }

  async wheel() {
    await this.page.mouse.move(5, 300);
    await this.page.mouse.wheel(0, 600);
  }

  async scrollY() {
    return this.page.evaluate(() => window.scrollY);
  }

  /** Tabs this many times and says whether focus was ever outside the dialog. */
  async tabsStayInside(times: number, shift = false): Promise<boolean> {
    for (let i = 0; i < times; i++) {
      await this.page.keyboard.press(shift ? 'Shift+Tab' : 'Tab');
      if (!(await this.page.evaluate(() => !!document.activeElement?.closest('dialog')))) return false;
    }
    return true;
  }

  async hasFocusInside() {
    return this.root().evaluate((dialog) => dialog.contains(document.activeElement));
  }

  async box() {
    return this.root().locator('.dialog').boundingBox();
  }

  /** One offer's card in the dossier. */
  offer(id: string) {
    return this.root().locator(`[data-offer="${id}"]`);
  }

  compareButton(id: string) {
    return this.root().locator(`[data-offer="${id}"]`).getByRole('button', { name: /^Compare/ });
  }

}

/** The view for a store id that is not in the catalog. */
export class StoreNotFound {
  constructor(private readonly page: Page) {}

  heading() {
    return this.page.getByRole('heading', { level: 1, name: 'Store not found' });
  }

  allStores() {
    return this.page.getByRole('link', { name: 'See all stores' });
  }
}
