import type { Page } from '@playwright/test';

const CATALOG = '**/data/catalog*.json';

type Edit = (catalog: any) => void;

export class HomePage {
  private version = 0;

  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  heading(name: string) {
    return this.page.getByRole('heading', { level: 1, name });
  }

  body() {
    return this.page.locator('body');
  }

  catch() {
    return this.page.getByTestId('hero');
  }

  status() {
    return this.page.getByRole('status');
  }

  alert() {
    return this.page.getByRole('alert');
  }

  busyRegions() {
    return this.page.locator('main [aria-busy="true"]');
  }

  skeletons() {
    return this.page.getByTestId('skeleton');
  }

  /** The labels of the facts beside the catch: serving, distance and advertised price. */
  factLabels() {
    return this.page.getByRole('main').getByRole('term').filter({ hasText: /serving|From|Advertised/ });
  }

  /** The room between the marble rule under the catch and the heading of the list. */
  async gapUnderRule() {
    const rule = (await this.page.getByRole('main').locator('.marble').first().boundingBox())!;
    const heading = (await this.page.getByRole('heading', { name: 'Salmon price leaderboard' }).boundingBox())!;
    return Math.round(heading.y - rule.y - rule.height);
  }

  summary() {
    return this.page.getByTestId('catalog-summary');
  }

  notice() {
    return this.page.getByTestId('notice');
  }

  retry() {
    return this.page.getByRole('button', { name: 'Retry' });
  }

  fetchCurrent() {
    return this.page.getByRole('button', { name: 'Fetch the current list' });
  }

  /** Any dollar amount shown in the main region. */
  prices() {
    return this.page.getByRole('main').getByText(/\$\s?\d/);
  }

  /** Slows the processor, as a mid-range phone would be. */
  async throttleCpu(rate: number) {
    const session = await this.page.context().newCDPSession(this.page);
    await session.send('Emulation.setCPUThrottlingRate', { rate });
  }

  /** Every request made from this call on. */
  watchRequests(): string[] {
    const requests: string[] = [];
    this.page.on('request', (request) => requests.push(request.url()));
    return requests;
  }

  /** Offered under the skeleton, for a shopper who cannot wait for the list. */
  stickerShortcut() {
    return this.page.getByRole('button', { name: 'Check a sticker price now' });
  }

  stickerField() {
    return this.page.getByRole('textbox', { name: 'Sticker price $' });
  }

  /** Keeps the catalog response waiting until the returned function is called. */
  async holdCatalog(): Promise<() => void> {
    let release!: () => void;
    const released = new Promise<void>((resolve) => (release = resolve));
    await this.page.route(CATALOG, async (route) => {
      await released;
      // A route registered earlier, such as a failing one, still gets its say.
      await route.fallback();
    });
    return release;
  }

  /**
   * Stops the app giving up on a held catalog after its 10 s limit, which long scans on a busy machine outlast.
   * The limit itself is covered by L2-046.1.
   */
  async waitForeverForCatalog() {
    await this.page.addInitScript(() => {
      const later = window.setTimeout.bind(window);
      window.setTimeout = ((run: TimerHandler, delay?: number, ...rest: unknown[]) => (delay === 10_000 ? 0 : later(run, delay, ...rest))) as typeof window.setTimeout;
    });
  }

  /** Serves the published catalog with one edit applied. */
  async serveCatalog(edit: Edit) {
    await this.page.route(CATALOG, async (route) => {
      const response = await route.fetch();
      const catalog = await response.json();
      edit(catalog);
      await route.fulfill({ response, json: catalog });
    });
  }

  async failCatalog(how: 404 | 500 | 'abort' | 'bad json' | 'silence') {
    await this.page.route(CATALOG, async (route) => {
      if (how === 'abort') await route.abort();
      else if (how === 'bad json') await route.fulfill({ contentType: 'application/json', body: '{"metadata":' });
      else if (how !== 'silence') await route.fulfill({ status: how, body: '' });
    });
  }

  async restoreCatalog() {
    await this.page.unroute(CATALOG);
  }

  /** Puts timers under test control, so the load time limit passes without waiting. */
  async controlTime(now: Date) {
    await this.page.clock.install({ time: now });
  }

  async passTime(milliseconds: number) {
    await this.page.clock.fastForward(milliseconds);
  }

  /** Sets a mark that only survives if the page is not reloaded. */
  async markWindow() {
    await this.page.evaluate(() => ((window as unknown as { mark: boolean }).mark = true));
  }

  async stillMarked() {
    return this.page.evaluate(() => (window as unknown as { mark?: boolean }).mark === true);
  }

  async retryByKeyboard() {
    await this.retry().focus();
    await this.page.keyboard.press('Enter');
  }

  focusedHeading() {
    return this.page.locator('h1:focus');
  }

  async overflowsSideways() {
    return this.page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  }

  async chooseTheme(theme: 'light' | 'dark') {
    await this.page.emulateMedia({ colorScheme: theme });
  }

  async reduceMotion() {
    await this.page.emulateMedia({ reducedMotion: 'reduce' });
  }

  async runningAnimations() {
    return this.page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && Number(a.effect?.getComputedTiming().duration) > 1).length);
  }

  async resize(width: number) {
    await this.page.setViewportSize({ width, height: 800 });
  }

  /** Records layout shift, and any price figure shown while skeletons are up, from the first frame. */
  async watchLoading() {
    await this.page.addInitScript(() => {
      const record = { layoutShift: 0, digitsWhileLoading: [] as string[] };
      (window as unknown as { loading: typeof record }).loading = record;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
          if (!entry.hadRecentInput) record.layoutShift += entry.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
      new MutationObserver(() => {
        const main = document.querySelector('main');
        if (!main?.querySelector('[data-testid="skeleton"]')) return;
        // A placeholder price is a dollar sign or a figure with cents; labels such as "170g serving" are neither.
        const text = main.textContent ?? '';
        if (/\$|\d\.\d\d/.test(text)) record.digitsWhileLoading.push(text);
      }).observe(document, { childList: true, subtree: true, characterData: true });
    });
  }

  async loadingRecord() {
    return this.page.evaluate(() => (window as unknown as { loading: { layoutShift: number; digitsWhileLoading: string[] } }).loading);
  }
}
