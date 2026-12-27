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
    return this.page.getByRole('region', { name: 'Salmon price leaderboard' });
  }

  storeDrawer() {
    return this.page.getByRole('dialog');
  }

  outsideLinks() {
    return this.page.locator('a[href^="http"]');
  }

  /** Outside links that keep a handle on this page, or carry something beyond the address they were given. */
  unsafeOutsideLinks(): Promise<string[]> {
    return this.outsideLinks().evaluateAll((links) =>
      (links as HTMLAnchorElement[])
        .filter((a) => !/noopener/.test(a.rel) || !/noreferrer/.test(a.rel) || /[?&](ref|utm_\w+|uid|session|visitor)=/i.test(a.href))
        .map((a) => a.href),
    );
  }

  /** The scripts fetched from now on, by their text. */
  watchScripts(): Promise<string>[] {
    const scripts: Promise<string>[] = [];
    this.page.on('response', (response) => {
      if (response.url().endsWith('.js')) scripts.push(response.text().catch(() => ''));
    });
    return scripts;
  }

  /** Holds every image, and every script the page itself does not name, for good. */
  async holdBelowTheFold(): Promise<() => number> {
    const html = await (await this.page.request.get('/')).text();
    let held = 0;
    await this.page.route(/\.(js|svg|png)$/, async (route) => {
      const file = new URL(route.request().url()).pathname.slice(1);
      if (file.endsWith('.js') && html.includes(`"${file}"`)) await route.continue();
      else held += 1;
    });
    return () => held;
  }

  comparisonProof(id: string) {
    return this.page.locator(`td.versus__proof[data-column="${id}"]`);
  }

  savedOffers() {
    return this.page.getByRole('list', { name: 'Saved offers' }).getByRole('listitem');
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

  focusedHeading() {
    return this.page.locator('h1:focus');
  }

  async follow(name: string) {
    await this.header.link(name).click();
  }

  async goBack() {
    await this.page.goBack();
  }

  contentSecurityPolicy() {
    return this.page.locator('meta[http-equiv="Content-Security-Policy"]');
  }

  /** Collects policy violations across every later load. */
  async watchViolations(found: string[]) {
    await this.page.exposeFunction('reportViolation', (violation: string) => found.push(violation));
    await this.page.addInitScript(() => {
      document.addEventListener('securitypolicyviolation', (event) =>
        (window as unknown as { reportViolation(v: string): void }).reportViolation(`${event.violatedDirective} ${event.blockedURI}`),
      );
    });
  }

  /** Controls that would sign in, upload or send data to a server. */
  async privilegedControls(): Promise<number> {
    return this.page.locator('form[action], form[method="post" i], input[type="password"], input[type="file"]').count();
  }

  async cookies() {
    return this.page.context().cookies();
  }

  /** Records every call to an API that would raise a browser permission prompt. */
  async watchPermissions() {
    await this.page.addInitScript(() => {
      const asked: string[] = [];
      (window as unknown as { asked: string[] }).asked = asked;
      const spy = (target: object | undefined, method: string) => {
        if (!target) return;
        Object.defineProperty(target, method, { configurable: true, value: () => { asked.push(method); return new Promise(() => {}); } });
      };
      spy(navigator.geolocation, 'getCurrentPosition');
      spy(navigator.geolocation, 'watchPosition');
      spy((window as unknown as { Notification?: object }).Notification, 'requestPermission');
      spy(navigator.mediaDevices, 'getUserMedia');
      spy(navigator.permissions, 'request');
    });
  }

  async permissionsAsked(): Promise<string[]> {
    return this.page.evaluate(() => (window as unknown as { asked: string[] }).asked);
  }

  async holdFonts(): Promise<() => number> {
    let held = 0;
    await this.page.route('**/*.woff2', () => { held += 1; });
    return () => held;
  }

  async fontsStillLoading(): Promise<boolean> {
    return this.page.evaluate(() => document.fonts.status === 'loading');
  }

  async openWithoutWaiting(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /** The font-display of every web font: "swap" is what draws text before the font arrives. */
  async fontDisplayModes(): Promise<string[]> {
    return this.page.evaluate(() => [...new Set([...document.fonts].map((font) => font.display))]);
  }
}
