import type { Locator, Page } from '@playwright/test';

/** The ranked list of offers on the home page. */
export class Leaderboard {
  constructor(private readonly page: Page) {}

  /** The rows are drawn a few at a time after the catch (L2-052.2); this waits until every one is on the page. */
  async drawn() {
    await this.page.locator('[data-drawn]').waitFor({ state: 'attached' });
  }

  root() {
    return this.page.getByRole('region', { name: 'Salmon price leaderboard' });
  }

  heading() {
    return this.page.getByRole('heading', { level: 2, name: 'Salmon price leaderboard' });
  }

  headingSize() {
    return this.heading().evaluate((el) => getComputedStyle(el).fontSize);
  }

  /** Whether the note on how many offers are held sits under the ranked list, not between the heading and it. */
  async coverageFollowsList(): Promise<boolean> {
    const note = await this.coverage().elementHandle();
    return this.page.getByRole('list', { name: 'Offers', exact: true }).evaluate((list, note) => !!(list.compareDocumentPosition(note!) & Node.DOCUMENT_POSITION_FOLLOWING), note);
  }

  coverage() {
    return this.page.getByTestId('catalog-summary');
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
    await this.drawn();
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
    await this.drawn();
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

  /** The ids of every current offer shown, ranked first. */
  async currentIds(): Promise<string[]> {
    await this.drawn();
    const ids = (list: Locator) => list.evaluateAll((rows) => rows.map((row) => row.getAttribute('data-offer')!));
    return [...(await ids(this.ranked())), ...(await ids(this.unranked()))];
  }

  /** Every offer row in any list. */
  rows() {
    return this.page.locator('[data-offer]');
  }

  /** The store named on each row, ranked or not. */
  storeNames() {
    return this.rows().getByTestId('store');
  }

  lapsedList() {
    return this.page.getByRole('list', { name: 'Expired and stale offers' });
  }

  lapsed() {
    return this.lapsedList().getByRole('listitem');
  }

  showLapsedControl() {
    return this.root().getByRole('button', { name: /^Show expired and stale offers/ });
  }

  hideLapsedControl() {
    return this.root().getByRole('button', { name: /^Hide expired and stale offers/ });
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

  /** The line over the first row, saying why it leads. */
  lead() {
    return this.root().locator('.ledger__lead');
  }

  /** The words marked Italian in the line over the first row. */
  leadItalian() {
    return this.lead().locator('[lang="it"]');
  }

  proof(row: Locator) {
    return row.getByRole('button', { name: /^Proof/ });
  }

  dialog() {
    return this.page.getByRole('dialog');
  }

  /** The score control on a row; it opens the explanation. */
  score(row: Locator) {
    return row.getByRole('button', { name: /Il Taglio score out of 100, how this is scored/ });
  }

  scoreNumber(row: Locator) {
    return row.getByTestId('score');
  }

  /** The reason a row gives for having no score. */
  notRatedReason(row: Locator) {
    return row.getByTestId('not-rated');
  }

  notRated(row: Locator) {
    return row.getByRole('button', { name: /^Not rated/ });
  }

  async explainScore(row: Locator) {
    await this.score(row).click();
  }

  async explainNotRated(row: Locator) {
    await this.notRated(row).click();
  }

  upcoming() {
    return this.page.getByRole('list', { name: 'Starting soon' }).getByRole('listitem');
  }

  async showUpcoming() {
    await this.page.getByRole('button', { name: /^Show offers starting soon/ }).click();
  }

  /** The space between a row's words and its price, in pixels. */
  priceGap(row: Locator) {
    return row.evaluate((el) => {
      const words = document.createRange();
      words.selectNodeContents(el.querySelector('.ledger__amount')!);
      return words.getBoundingClientRect().left - el.querySelector('.ledger__main')!.getBoundingClientRect().right;
    });
  }

  sortControl() {
    return this.root().getByRole('combobox', { name: 'Sort by' });
  }

  async sortBy(choice: 'Lowest $/kg' | 'Highest Il Taglio') {
    await this.sortControl().selectOption({ label: choice });
  }

  /** The sort buttons in the dock, the phone's form of the sort control. */
  dockSort(choice: 'Cheapest' | 'Il Taglio') {
    return this.page.getByRole('group', { name: 'Sort by' }).getByRole('button', { name: choice });
  }

  /** The offer ids of the ranked list, top to bottom. */
  async rankedIds(): Promise<string[]> {
    await this.drawn();
    return this.ranked().evaluateAll((rows) => rows.map((row) => row.getAttribute('data-offer')!));
  }

  /** Every score shown, by offer id. */
  async scores(): Promise<Record<string, number>> {
    await this.drawn();
    return Object.fromEntries(
      await this.page.getByTestId('score').evaluateAll((all) => all.flatMap((el) => {
        const row = el.closest<HTMLElement>('[data-offer]')!;
        return row.hidden ? [] : [[row.getAttribute('data-offer')!, Number(el.textContent)]];
      })),
    );
  }

  /** The store name on a row, which opens that store's dossier. */
  storeLink(row: Locator) {
    return row.getByRole('button', { name: /dossier$/ });
  }

  async openStore(row: Locator) {
    await this.storeLink(row).click();
  }

  /** The line on each row that says what the offer is and how far the store is. */
  async distances(): Promise<string[]> {
    await this.drawn();
    return this.page.locator('.ledger__what').allInnerTexts();
  }

  compareButton(row: Locator) {
    return row.getByRole('button', { name: /^Compare/ });
  }

  /** Opens a row's detail if it is shut. */
  async open(id: string) {
    await this.drawn();
    const row = this.offer(id);
    if (!(await this.detail(row).count())) await this.more(row).click();
  }

  /** Marks a row for comparison, opening its detail first if it is shut. */
  async compare(id: string) {
    await this.drawn();
    const row = this.offer(id);
    if (!(await this.detail(row).count())) await this.more(row).click();
    await this.compareButton(row).click();
  }
}
