import type { Page } from '@playwright/test';
import { Footer } from '../components/footer.component';
import { Header } from '../components/header.component';
import { MobileTabBar } from '../components/mobile-tab-bar.component';
import { SkipLink } from '../components/skip-link.component';

export class ShellPage {
  readonly header: Header;
  readonly footer: Footer;
  readonly tabBar: MobileTabBar;
  readonly skipLink: SkipLink;

  constructor(readonly page: Page) {
    this.header = new Header(page);
    this.footer = new Footer(page);
    this.tabBar = new MobileTabBar(page);
    this.skipLink = new SkipLink(page);
  }

  async open(path = '/') {
    return this.page.goto(path);
  }

  heading() {
    return this.page.getByRole('heading', { level: 1 });
  }

  headings() {
    return this.page.getByRole('heading', { level: 1 });
  }

  main() {
    return this.page.getByRole('main');
  }

  prices() {
    return this.page.getByRole('region', { name: 'Catch of the Week' });
  }

  async tab() {
    await this.page.keyboard.press('Tab');
  }

  focused() {
    return this.page.locator(':focus');
  }

  async title() {
    return this.page.title();
  }

  async language() {
    return this.page.locator('html').getAttribute('lang');
  }

  /** Heading levels in document order, as rendered and visible. */
  async headingLevels(): Promise<number[]> {
    return this.page
      .locator('h1, h2, h3, h4, h5, h6')
      .evaluateAll((all) => all.filter((h) => h.getClientRects().length > 0).map((h) => Number(h.tagName[1])));
  }

  /** Visible text holding one of the Italian terms without an Italian language mark. */
  async unmarkedItalian(terms: string[]): Promise<string[]> {
    return this.page.locator('body').evaluate((body, list) => {
      const found: string[] = [];
      const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? '';
        if (!list.some((term) => text.toLowerCase().includes(term.toLowerCase()))) continue;
        if (!node.parentElement?.closest('[lang="it"]')) found.push(text.trim());
      }
      return found;
    }, terms);
  }

  async italicised(term: string) {
    return this.page.locator('[lang="it"]', { hasText: term }).count();
  }

  /** Animations that are still moving something, after any load-time ones have had their say. */
  async runningAnimations(): Promise<number> {
    return this.page.evaluate(
      () => document.getAnimations().filter((a) => a.playState === 'running' && Number(a.effect?.getComputedTiming().duration) > 1).length,
    );
  }

  /** Longest transition or animation any element declares, in seconds. */
  async longestMotion(): Promise<number> {
    return this.page.locator('body').evaluate((body) =>
      Math.max(
        0,
        ...[body, ...body.querySelectorAll('*')].flatMap((el) => {
          const style = getComputedStyle(el);
          const animated = style.animationName === 'none' ? '0s' : style.animationDuration;
          return `${style.transitionDuration},${animated}`.split(',').map((d) => parseFloat(d));
        }),
      ),
    );
  }

  async overflowsSideways(): Promise<boolean> {
    return this.page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  }

  /** The theme the page is painted in, read from the canvas colour actually applied. */
  async paintedTheme(): Promise<'light' | 'dark'> {
    const colour = await this.page.locator('body').evaluate((body) => getComputedStyle(body).backgroundColor);
    const [r, g, b] = colour.match(/\d+/g)!.map(Number);
    return r + g + b > 384 ? 'light' : 'dark';
  }

  /** Records the theme the moment <body> appears on later loads: nothing can be painted before that. */
  async recordFirstPaint() {
    await this.page.addInitScript(() => {
      new MutationObserver((_, observer) => {
        if (!document.body) return;
        observer.disconnect();
        (window as unknown as { firstTheme: string | null }).firstTheme = document.documentElement.getAttribute('data-theme');
      }).observe(document, { childList: true, subtree: true });
    });
  }

  async firstPaintTheme() {
    return this.page.evaluate(() => (window as unknown as { firstTheme: string | null }).firstTheme);
  }

  async store(key: string, value: string) {
    await this.page.evaluate(([k, v]) => localStorage.setItem(k, v), [key, value]);
  }

  async stored(key: string) {
    return this.page.evaluate((k) => localStorage.getItem(k), key);
  }

  async blockStorage() {
    await this.page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get: () => { throw new DOMException('blocked', 'SecurityError'); } }));
  }

  async reload() {
    await this.page.reload();
  }
}
