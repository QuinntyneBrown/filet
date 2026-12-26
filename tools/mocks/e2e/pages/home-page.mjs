import { MockPage } from './mock-page.mjs';

export class HomePage extends MockPage {
  constructor(page) {
    super(page);
    this.hero = page.getByRole('region', { name: /Catch of the Week|No verified current|arriving/ });
    this.offers = page.getByRole('list', { name: 'Offers' });
    this.retry = page.getByRole('link', { name: 'Retry' });
    this.showLapsed = page.getByRole('link', { name: /Show expired and stale offers/ }).first();
    this.sum = page.getByRole('form', { name: 'Show me the sticker.' });
    this.stickerPrice = this.sum.getByRole('textbox', { name: 'Sticker price $' });
    this.radar = page.getByRole('region', { name: /radar/i });
    this.radarStores = page.getByRole('list', { name: 'Stores, closest by road first' }).getByRole('listitem');
    this.calculator = page.getByRole('region', { name: /Truth Calculator/ });
    this.calculatorPrice = this.calculator.getByLabel('Price ($)');
    this.storeDossier = this.hero.getByRole('button', { name: 'Store dossier' }).or(this.hero.getByRole('link', { name: 'Store dossier' }));
  }
  googleMaps(store = 'Loblaws') {
    return this.hero.getByRole('link', { name: `Directions to ${store} in Google Maps`, exact: true });
  }
  async checkSticker(price) {
    await this.stickerPrice.fill(price);
    await this.stickerPrice.press('Enter');
  }
  /** Pixels by which any part of the sticker result spills out of its own box. */
  sumOverflow() {
    return this.sum.locator('[aria-live] > *').evaluateAll((parts) => Math.max(...parts.map((part) => part.scrollWidth - part.clientWidth)));
  }
  goto(state = 'default', query) {
    return this.open(`pages/home/${state}.html`, query);
  }
}
