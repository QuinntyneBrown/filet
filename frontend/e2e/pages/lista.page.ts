import type { Page } from '@playwright/test';

const KEY = 'filet.v1.lista';

/** The butcher ticket at /lista. */
export class ListaPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/lista');
  }

  /** A ticket already on the device when the site is first opened, in the order given. */
  async seed(ids: unknown[]) {
    const entries = ids.map((id, i) => (typeof id === 'string' ? { id, addedAt: new Date(Date.UTC(2026, 11, 1, 0, i)).toISOString() } : id));
    await this.page.addInitScript(([key, value]) => {
      if (sessionStorage.getItem('seeded-lista')) return;
      sessionStorage.setItem('seeded-lista', '1');
      localStorage.setItem(key, value);
    }, [KEY, JSON.stringify({ v: 1, value: entries })]);
  }

  stored() {
    return this.page.evaluate((key) => (JSON.parse(localStorage.getItem(key) ?? 'null')?.value ?? []).map((e: { id: string }) => e.id) as string[], KEY);
  }

  heading() {
    return this.page.getByRole('heading', { level: 1, name: 'La Mia Lista' });
  }

  count() {
    return this.page.getByTestId('lista-count');
  }

  items() {
    return this.page.getByRole('list', { name: 'Saved offers' }).getByRole('listitem');
  }

  stores() {
    return this.items().getByTestId('ticket-store');
  }

  item(store: string) {
    return this.items().filter({ has: this.page.getByTestId('ticket-store').getByText(store, { exact: true }) });
  }

  removeButton(store: string) {
    return this.page.getByRole('button', { name: `Remove ${store} from La Mia Lista` });
  }

  async remove(store: string) {
    await this.removeButton(store).click();
  }

  removed(store: string) {
    return this.page.getByRole('status').filter({ hasText: `Removed ${store} from your list.` });
  }

  /** The live region that speaks of a removal, empty until there is one. */
  removalRegion() {
    return this.page.getByTestId('lista-removed');
  }

  undoButton() {
    return this.page.getByRole('button', { name: 'Undo' });
  }

  async undo() {
    await this.undoButton().click();
  }

  unlisted() {
    return this.items().filter({ hasText: 'No longer listed' });
  }

  async removeUnlisted() {
    await this.page.getByRole('button', { name: 'Remove the offer no longer listed' }).click();
  }

  /** The difference between the cheapest and dearest serving on the ticket. */
  stub() {
    return this.page.getByTestId('ticket-stub');
  }

  emptyHeading() {
    return this.page.getByRole('heading', { name: 'Your ticket is blank' });
  }

  emptyText() {
    return this.page.getByTestId('lista-empty');
  }

  leaderboardLink() {
    return this.page.getByRole('link', { name: 'Browse the leaderboard' });
  }

  compareButton(store: string) {
    return this.item(store).getByRole('button', { name: /^Compare/ });
  }

  /** The worked serving cost under a saved offer. */
  sum(store: string) {
    return this.item(store).getByTestId('ticket-sum');
  }

  dealCardLink(store: string) {
    return this.item(store).getByRole('link', { name: /^Deal card/ });
  }

  async reload() {
    await this.page.reload();
  }

  async overflowsSideways() {
    return this.page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  }
}
