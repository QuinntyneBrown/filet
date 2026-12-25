import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { UnitSwitch } from '../components/unit-switch.mjs';

export const MOCKS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../docs/mocks');

export class MockPage {
  constructor(page) {
    this.page = page;
    this.units = new UnitSwitch(page);
    // Behind a dialog both are inert and hidden from the accessibility tree, so find them by element.
    this.main = page.locator('main');
    this.heading = page.locator('h1');
    this.skipLink = page.getByRole('link', { name: 'Skip to prices' });
    this.themeToggle = page.getByRole('button', { name: /^Theme:/ });
  }
  async open(file, query = '') {
    await this.page.goto(pathToFileURL(path.join(MOCKS, file)).href + query);
  }
  /** Pixels by which the document is wider than the window. */
  overflow() {
    return this.page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  }
  /** WCAG contrast of an element's text against its nearest painted background. */
  contrast(locator) {
    return locator.evaluate((element) => {
      const channels = (value) => value.match(/[\d.]+/g).map(Number);
      const luminance = ([r, g, b]) => [r, g, b]
        .map((v) => v / 255)
        .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
        .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
      let node = element;
      while (node && getComputedStyle(node).backgroundColor === 'rgba(0, 0, 0, 0)') node = node.parentElement;
      const [a, b] = [getComputedStyle(element).color, getComputedStyle(node).backgroundColor]
        .map((value) => luminance(channels(value)))
        .sort((x, y) => y - x);
      return (a + 0.05) / (b + 0.05);
    });
  }
  theme() {
    return this.page.evaluate(() => document.documentElement.dataset.theme);
  }
  behindIsInert() {
    return this.page.evaluate(() => !!document.querySelector('main')?.closest('[inert]'));
  }
}
