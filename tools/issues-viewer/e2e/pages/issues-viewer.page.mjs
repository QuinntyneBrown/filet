import { IssueDetailComponent } from '../components/issue-detail.component.mjs';
import { IssueRailComponent } from '../components/issue-rail.component.mjs';

/**
 * Page Object for the filet Issues Viewer application.
 * Owns top-level navigation, branding, theming, viewport/overflow probes, and network error capture.
 */
export class IssuesViewerPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.header = page.getByRole('banner');
    this.brandMark = this.header.getByRole('img', { name: 'filet' });
    this.appTitle = this.header.getByRole('heading', { level: 1, name: 'Issues' });
    this.themeToggle = this.header.getByRole('button', { name: /Switch to (light|dark) theme/ });
    this.rail = new IssueRailComponent(page);
    this.detail = new IssueDetailComponent(page);
    this.failedRequests = [];
    this.pageErrors = [];
  }

  trackErrors() {
    this.failedRequests = [];
    this.pageErrors = [];
    this.page.on('response', (res) => {
      if (res.status() >= 400) {
        this.failedRequests.push({ url: res.url(), status: res.status() });
      }
    });
    this.page.on('pageerror', (err) => {
      this.pageErrors.push(String(err));
    });
  }

  async goto(baseUrl, hash = '') {
    await this.page.goto(`${baseUrl}/${hash}`, { waitUntil: 'domcontentloaded' });
  }

  async toggleTheme() {
    await this.themeToggle.click();
  }

  async pressShortcut(key) {
    await this.page.keyboard.press(key);
  }

  async activeTheme() {
    return this.page.evaluate(() => {
      const explicit = document.documentElement.getAttribute('data-theme');
      if (explicit === 'dark' || explicit === 'light') return explicit;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });
  }

  async resolvedToken(tokenName) {
    return this.page.evaluate(
      (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim(),
      tokenName,
    );
  }

  async hasHorizontalOverflow() {
    return this.page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  }
}
