import { MockPage } from './mock-page.mjs';
import { Dialog } from '../components/dialog.mjs';

export class LeaderboardPage extends MockPage {
  storeButton(name) {
    return this.page.getByRole('button', { name, exact: true }).filter({ visible: true }).first();
  }
  constructor(page) {
    super(page);
    this.rows = page.getByRole('list', { name: 'Offers' }).getByRole('listitem');
    this.filterSheet = new Dialog(page, 'Filters');
    this.scoring = new Dialog(page, 'How this is scored');
    this.filtersButton = page.getByRole('link', { name: 'Filters', exact: true });
    this.firstScore = page.getByRole('link', { name: /Il Taglio score out of 100/ }).first();
    this.firstMore = page.getByRole('link', { name: /^More about/ }).first();
    this.firstLess = page.getByRole('link', { name: /^Less about/ }).first();
    this.clearFilters = page.getByRole('link', { name: 'Clear filters' });
    this.removeCoho = page.getByRole('link', { name: 'Remove filter: Coho' });
    this.retry = page.getByRole('link', { name: 'Try again' });
    this.unpriced = page.locator('.unpriced > li');
    this.proofButton = page.getByRole('link', { name: 'Proof', exact: true }).or(page.getByRole('button', { name: 'Proof', exact: true })).first();
    this.showExpired = page.getByRole('link', { name: /Show expired and stale offers/ });
    this.busy = page.locator('[aria-busy="true"]');
    this.status = page.getByRole('status');
    this.harvest = this.main.getByLabel('Harvest');
    this.distance = this.main.getByLabel('Max driving distance');
    this.cohoChip = this.main.getByRole('group', { name: 'Species' }).getByText(/^Coho/);
    this.resultsHeading = page.getByRole('heading', { name: 'Salmon price leaderboard' });
    this.sortSelect = page.getByRole('combobox', { name: 'Sort by' });
    this.dockSort = page.getByRole('group', { name: 'Sort by' });
  }
  sortOption(name) {
    return this.dockSort.getByRole('button', { name, exact: true });
  }
  /** Position of the first ranked or unranked row that mentions the text. */
  async position(text) {
    return (await this.rows.allInnerTexts()).findIndex((row) => row.includes(text));
  }
  goto(state = 'default', query) {
    return this.open(`pages/leaderboard/${state}.html`, query);
  }
}
