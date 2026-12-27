import type { Page } from '@playwright/test';

const KEY = 'filet.v1.compare';

/** The comparator at /compare. Columns are addressed by offer id. */
export class ComparePage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/compare');
  }

  /** A selection already on the device when the site is first opened. */
  async seed(ids: unknown[]) {
    await this.page.addInitScript(([key, value]) => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem(key, value);
    }, [KEY, JSON.stringify({ v: 1, value: ids })]);
  }

  stored() {
    return this.page.evaluate((key) => (JSON.parse(localStorage.getItem(key) ?? 'null')?.value ?? []) as string[], KEY);
  }

  heading() {
    return this.page.getByRole('heading', { level: 1, name: 'Compare deals' });
  }

  table() {
    return this.page.getByRole('table', { name: 'Offers side by side' });
  }

  /** The store heading each column. */
  stores() {
    return this.table().locator('thead th');
  }

  /** One offer's value of one attribute. */
  value(attribute: string, id: string) {
    return this.table().locator(`[data-attribute="${attribute}"] [data-column="${id}"]`);
  }

  /** Where each column of an attribute starts, as left edges. */
  async lefts(attribute: string): Promise<number[]> {
    return this.table()
      .locator(`[data-attribute="${attribute}"] [data-column]`)
      .evaluateAll((cells) => cells.map((cell) => Math.round(cell.getBoundingClientRect().left)));
  }

  /** Everything in one offer's column. */
  actions(id: string) {
    return this.table().locator(`[data-column="${id}"]`);
  }

  label(attribute: string) {
    return this.table().locator(`[data-attribute="${attribute}"] th`);
  }

  /** Opens "How this is scored" from one offer's score. */
  explainScore(id: string) {
    return this.value('score', id).getByRole('button', { name: /how this is scored|why/i });
  }

  /** The words marked Italian in an attribute's label. */
  labelItalian(attribute: string) {
    return this.label(attribute).locator('[lang="it"]');
  }

  cheapestIcon(id: string) {
    return this.value('serving', id).locator('svg');
  }

  verdict() {
    return this.page.getByTestId('verdict');
  }

  prompt() {
    return this.page.getByRole('status').filter({ hasText: 'Add at least one more' });
  }

  emptyHeading() {
    return this.page.getByRole('heading', { name: 'Nothing to compare yet' });
  }

  leaderboardLink() {
    return this.page.getByRole('link', { name: 'Go to the leaderboard' });
  }

  suggestion(store: string) {
    return this.page.getByRole('button', { name: new RegExp(`^\\+ ${store},`) });
  }

  removeButton(store: string) {
    return this.page.getByRole('button', { name: `Remove ${store} from comparison` });
  }

  async remove(store: string) {
    await this.removeButton(store).click();
  }

  clearButton() {
    return this.page.getByRole('button', { name: 'Clear comparison' });
  }

  async clear() {
    await this.clearButton().click();
  }

  /** What was announced after a change to the selection. */
  announcement() {
    return this.page.getByTestId('compare-announcement');
  }

  droppedNotice() {
    return this.page.getByRole('status').filter({ hasText: /saved offers? (is|are) gone/ });
  }

  async dismissDroppedNotice() {
    await this.droppedNotice().getByRole('button', { name: 'Dismiss notice' }).click();
  }

  async reload() {
    await this.page.reload();
  }

  async overflowsSideways() {
    return this.page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  }
}
