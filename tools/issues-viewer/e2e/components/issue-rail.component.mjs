/**
 * Component Object for the Issues Viewer left rail:
 * search input, status filter group, Hide epics toggle, metrics, progress bar, and issue list.
 */
export class IssueRailComponent {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.rail = page.getByRole('complementary', { name: 'Issues' });
    this.searchInput = this.rail.getByRole('searchbox', { name: 'Search issues' });
    this.statusFilterGroup = this.rail.getByRole('group', { name: 'Filter by status' });
    this.hideEpicsCheckbox = this.rail.getByRole('checkbox', { name: 'Hide epics' });
    this.progressBar = this.rail.getByRole('progressbar', { name: 'Slice completion' });
    this.issueList = this.rail.getByRole('list');
    this.issueRows = this.issueList.getByRole('button');
    this.statsRegion = this.rail.locator('#stats');
    this.emptyStateItem = this.issueList.locator('.issue-list__empty');
    this.footer = this.rail.locator('.rail__foot');
  }

  statusFilterButton(label) {
    return this.statusFilterGroup.getByRole('button', { name: label, exact: true });
  }

  issueRowByTitle(title) {
    return this.issueList.getByRole('button', { name: new RegExp(escapeRegex(title)) });
  }

  issueRowByNumber(number) {
    return this.issueList.getByRole('button', { name: new RegExp(`^#${escapeRegex(number)}\\b`) });
  }

  statRow(label) {
    return this.statsRegion.locator('.stats__row', { hasText: label });
  }

  async filterByStatus(label) {
    await this.statusFilterButton(label).click();
  }

  async setHideEpics(checked) {
    if (checked) {
      await this.hideEpicsCheckbox.check();
    } else {
      await this.hideEpicsCheckbox.uncheck();
    }
  }

  async search(query) {
    await this.searchInput.fill(query);
  }

  async clearSearch() {
    await this.searchInput.fill('');
  }

  async selectIssueByNumber(number) {
    await this.issueRowByNumber(number).click();
  }

  async selectIssueByTitle(title) {
    await this.issueRowByTitle(title).click();
  }
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
