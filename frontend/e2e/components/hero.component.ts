import type { Page } from '@playwright/test';

/** The Catch of the Week panel at the top of the home page, in either of its two forms. */
export class Hero {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByTestId('hero');
  }

  title() {
    return this.root().getByRole('heading', { level: 1 });
  }

  store() {
    return this.root().getByTestId('hero-store');
  }

  /** The headline price, in the selected unit. */
  mainPrice() {
    return this.root().getByTestId('hero-price');
  }

  /** The $/kg figure wherever it stands: the headline, or the line under it in another unit. */
  pricePerKg() {
    return this.root().getByTestId('hero-per-kg').or(this.root().getByTestId('hero-price').and(this.root().locator('[data-per="kg"]')));
  }

  alsoAt() {
    return this.root().getByTestId('hero-also-at');
  }

  product() {
    return this.root().getByTestId('hero-product');
  }

  badge(text: string) {
    return this.root().getByTestId('hero-badges').getByText(text, { exact: true });
  }

  drive() {
    return this.root().getByTestId('hero-drive');
  }

  saving() {
    return this.root().getByTestId('hero-saving');
  }

  facts() {
    return this.root().getByTestId('hero-facts');
  }

  countdown() {
    return this.root().getByTestId('hero-countdown');
  }

  directions(provider: 'Google Maps' | 'Apple Maps') {
    return this.root().getByRole('link', { name: new RegExp(`^Directions to .+ in ${provider}$`) });
  }

  /** The thumb-reach control that phones get on the panel itself. */
  phoneDirections() {
    return this.root().getByRole('link', { name: /^Get directions to .+ in Google Maps$/ });
  }

  sourceLink() {
    return this.root().getByRole('link', { name: /^Verified on .+: source for / });
  }

  noDealMessage() {
    return this.root().getByRole('heading', { name: 'No verified current fresh fillet deal' });
  }

  lapsedPrice() {
    return this.root().getByTestId('hero-lapsed');
  }

  showLapsedControl() {
    return this.root().getByRole('button', { name: 'Show expired and stale offers' });
  }

  async showLapsed() {
    await this.showLapsedControl().click();
  }

  checkStickerControl() {
    return this.root().getByRole('button', { name: 'Check a sticker price' });
  }

  askAtCounter() {
    return this.root().getByRole('link', { name: /^Ask at the counter/ });
  }

  /** Opens a directions link and returns the address the new tab asked for, without leaving the machine. */
  async follow(link: ReturnType<Hero['root']>): Promise<URL> {
    const context = this.page.context();
    await context.route(/^https:\/\/(www\.google\.com|maps\.apple\.com)\//, (route) => route.fulfill({ contentType: 'text/html', body: '<title>maps</title>' }));
    const [popup] = await Promise.all([context.waitForEvent('page'), link.click()]);
    await popup.waitForLoadState();
    const url = new URL(popup.url());
    await popup.close();
    return url;
  }

  /** Whether all of an element is inside the first screen, before any scrolling. */
  async wholly(element: ReturnType<Hero['root']>): Promise<boolean> {
    const box = await element.boundingBox();
    const viewport = this.page.viewportSize()!;
    const scrolled = await this.page.evaluate(() => window.scrollY);
    return !!box && scrolled === 0 && box.x >= 0 && box.y >= 0 && box.x + box.width <= viewport.width && box.y + box.height <= viewport.height;
  }

  /** The two columns of the wide layout, as their left edges. */
  async columns(): Promise<number[]> {
    return this.root()
      .getByTestId('hero-grid')
      .evaluate((grid) => [...new Set([...grid.children].map((child) => Math.round(child.getBoundingClientRect().left)))]);
  }

  /** The longest line of running text in the panel, in characters of its own font. */
  async widestMeasure(): Promise<number> {
    return this.root()
      .locator('p')
      .evaluateAll((all) => Math.max(...all.map((p) => p.getBoundingClientRect().width / (parseFloat(getComputedStyle(p).fontSize) * 0.5))));
  }

  storeDossier() {
    return this.root().getByRole('button', { name: /^Store dossier/ });
  }

  /** The controls under the facts that should carry a picture as well as a word. */
  compareControls() {
    return [this.compareButton(), this.root().getByRole('link', { name: /^Deal card/ })];
  }

  /** The line that says when the price was checked. */
  verifiedLine() {
    return this.root().getByTestId('hero-verified');
  }

  /** Pixels between the picture on the verified line and the words after it. */
  async pictureGap(): Promise<number> {
    return this.verifiedLine()
      .locator('svg')
      .evaluate((svg) => parseFloat(getComputedStyle(svg).marginInlineEnd));
  }

  /** How many pictures a control or line carries. */
  pictures(element: ReturnType<Hero['root']>) {
    return element.locator('svg');
  }

  compareButton() {
    return this.root().getByRole('button', { name: /^Compare/ });
  }

}
