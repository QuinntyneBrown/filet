/**
 * Component Object for the Issues Viewer main document pane:
 * toolbar, back button, Rendered/Raw view toggle, dependency navigation panel, rendered article, raw view, notices, and empty states.
 */
export class IssueDetailComponent {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.pane = page.getByRole('main');
    this.backButton = this.pane.getByRole('button', { name: /Back to issue/ });
    this.docPath = this.pane.locator('#doc-path');
    this.viewGroup = this.pane.getByRole('group', { name: 'View' });
    this.renderedButton = this.viewGroup.getByRole('button', { name: 'Rendered', exact: true });
    this.rawButton = this.viewGroup.getByRole('button', { name: 'Raw', exact: true });
    this.viewer = this.pane.locator('#viewer');
    this.article = this.viewer.getByRole('article');
    this.rawPre = this.viewer.locator('pre.raw');
    this.emptyState = this.viewer.locator('.document__empty');
    this.errorNotice = this.viewer.locator('.notice--danger');
    this.dependenciesRegion = this.viewer.getByRole('region', { name: 'Dependencies' });
    this.dependsOnList = this.dependenciesRegion.getByRole('list', { name: 'Depends on' });
    this.requiredByList = this.dependenciesRegion.getByRole('list', { name: 'Required by' });
  }

  heading(name, level) {
    return this.article.getByRole('heading', { name, level });
  }

  docLink(name) {
    return this.article.getByRole('link', { name });
  }

  checkboxes() {
    return this.article.getByRole('checkbox');
  }

  table() {
    return this.article.getByRole('table');
  }

  codeBlocks() {
    return this.article.locator('pre code');
  }

  dependencyButton(issueNumber) {
    return this.dependsOnList.getByRole('button', { name: new RegExp(`#${escapeRegex(issueNumber)}\\b`) });
  }

  missingDependencyItem(issueNumber) {
    return this.dependsOnList.getByRole('listitem').filter({ hasText: `#${issueNumber}` });
  }

  requiredByButton(issueNumber) {
    return this.requiredByList.getByRole('button', { name: new RegExp(`#${escapeRegex(issueNumber)}\\b`) });
  }

  async switchToRaw() {
    await this.rawButton.click();
  }

  async switchToRendered() {
    await this.renderedButton.click();
  }

  async clickDocLink(name) {
    await this.docLink(name).click();
  }

  async goBackToIssue() {
    await this.backButton.click();
  }

  async openDependency(issueNumber) {
    await this.dependencyButton(issueNumber).click();
  }

  async openRequiredBy(issueNumber) {
    await this.requiredByButton(issueNumber).click();
  }
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
