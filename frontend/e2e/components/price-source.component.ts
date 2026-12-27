import type { Locator, Page } from '@playwright/test';

/** The catalog holds no proof image, so journeys about one serve filet's own icon in its place. */
export const STAND_IN_PROOF = 'proof/stand-in.png';

/** The "Proof" control on an offer and the dialog that says where its price came from. */
export class PriceSource {
  constructor(private readonly page: Page) {}

  /** The control inside one offer's view. */
  trigger(scope: Locator) {
    return scope.getByRole('button', { name: /^Proof/ }).first();
  }

  async openFrom(scope: Locator) {
    await this.trigger(scope).click();
  }

  dialog() {
    return this.page.getByRole('dialog', { name: 'Where this price came from' });
  }

  sourceLink() {
    return this.dialog().getByRole('link', { name: /^Open the source/ });
  }

  image() {
    return this.dialog().getByRole('img', { name: /^Price as advertised/ });
  }

  async imageLoaded() {
    return this.image().evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0);
  }

  async serveImages() {
    await this.page.route('**/proof/*.png', (route) => route.fulfill({ path: `${__dirname}/../../public/brand/apple-touch-icon.png` }));
  }

  async failImages() {
    await this.page.route('**/proof/*.png', (route) => route.abort());
  }

  async close() {
    await this.dialog().getByRole('button', { name: 'Close' }).click();
  }

  async escape() {
    await this.page.keyboard.press('Escape');
  }
}
