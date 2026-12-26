import type { Locator, Page } from '@playwright/test';

/** The ranked list of offers on the home page. */
export class Leaderboard {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('region', { name: 'Salmon price leaderboard' });
  }

  heading() {
    return this.page.getByRole('heading', { level: 2, name: 'Salmon price leaderboard' });
  }

  count() {
    return this.page.getByTestId('board-count');
  }

  /** The ranked offers, in rank order. */
  ranked() {
    return this.page.getByRole('list', { name: 'Offers', exact: true }).getByRole('listitem');
  }

  unrankedHeading() {
    return this.page.getByRole('heading', { name: 'Listed, not ranked' });
  }

  unranked() {
    return this.page.getByRole('list', { name: 'Listed, not ranked' }).getByRole('listitem');
  }

  /** One offer's row, wherever it is listed. */
  offer(id: string) {
    return this.page.locator(`[data-offer="${id}"]`);
  }

  rank(row: Locator) {
    return row.getByTestId('rank');
  }

  amount(row: Locator) {
    return row.getByTestId('amount');
  }

  /** A row's price with the unit it is named in. */
  price(row: Locator) {
    return row.getByTestId('price');
  }

  /** The column heading over the prices. */
  priceHeading() {
    return this.root().getByTestId('price-heading');
  }

  /** The numeric styling of every price, weight and distance on the board. */
  async numericStyles(): Promise<string[]> {
    const figures = this.page.locator('[data-testid="amount"], [data-testid="side"], [data-testid="detail"] p, .ledger__what, [data-testid="board-count"]');
    return figures.evaluateAll((all) => all.map((el) => getComputedStyle(el).fontVariantNumeric));
  }

  /** The advertised price and serving cost columns, shown from 768px. */
  side(row: Locator) {
    return row.getByTestId('side');
  }

  detail(row: Locator) {
    return row.getByTestId('detail');
  }

  more(row: Locator) {
    return row.getByRole('button', { name: /^(More|Less) about/ });
  }

  sourceLink(row: Locator) {
    return row.getByRole('link', { name: /^Source for/ }).first();
  }

  links() {
    return this.root().getByRole('link');
  }

  /** Every rank shown, with its price, in list order. */
  async ranking(): Promise<{ rank: number; price: number }[]> {
    const rows = await this.ranked().all();
    return Promise.all(
      rows.map(async (row) => ({
        rank: Number((await this.rank(row).innerText()).replace(/\D/g, '')),
        price: Number((await this.amount(row).innerText()).replace(/[$,]/g, '')),
      })),
    );
  }

  /** Whether the control with focus is what a pointer would hit at its centre. */
  focusIsUncovered() {
    return this.page.evaluate(() => {
      const focused = document.activeElement as HTMLElement;
      const box = focused.getBoundingClientRect();
      const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
      return focused !== document.body && !!hit && (focused.contains(hit) || hit.contains(focused));
    });
  }

  /** Every offer row in any list. */
  rows() {
    return this.page.locator('[data-offer]');
  }

  /** The store named on each row, ranked or not. */
  storeNames() {
    return this.rows().getByTestId('store');
  }

  lapsed() {
    return this.page.getByRole('list', { name: 'Expired and stale offers' }).getByRole('listitem');
  }

  showLapsedControl() {
    return this.page.getByRole('button', { name: /^Show expired and stale offers/ });
  }

  hideLapsedControl() {
    return this.page.getByRole('button', { name: /^Hide expired and stale offers/ });
  }

  async showLapsed() {
    await this.showLapsedControl().click();
  }

  async hideLapsed() {
    await this.hideLapsedControl().click();
  }

  badgeIcon(row: Locator, text: string | RegExp) {
    return row.locator('.badge', { hasText: text }).locator('svg');
  }

  /** Follows the row's source link and returns the tab it opens. */
  async openSource(row: Locator) {
    const [tab] = await Promise.all([this.page.context().waitForEvent('page'), this.sourceLink(row).click()]);
    return tab;
  }
}
