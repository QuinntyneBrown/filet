import fs from 'node:fs';
import path from 'node:path';
import { MockPage, MOCKS } from './mock-page.mjs';

export class GalleryPage extends MockPage {
  /** Every state file in the manifest's folders. */
  files() {
    return fs.readdirSync(MOCKS, { recursive: true })
      .map((file) => file.split(path.sep).join('/'))
      .filter((file) => /^(pages|dialogs|notifications)\/.+\.html$/.test(file));
  }
  button(name) {
    return this.page.getByRole('button', { name, exact: true }).filter({ visible: true }).first();
  }
  /** Buttons a visitor can reach that neither the markup nor the mock runtime answers. */
  deadButtons() {
    return this.page.evaluate(() => [...document.querySelectorAll('button')]
      .filter((el) => !el.disabled && !el.closest('[inert], .mock-bar') && el.getClientRects().length)
      .filter((el) => ![...el.attributes].some((a) => a.name.startsWith('data-')) && !(el.type === 'submit' && el.form))
      .map((el) => el.getAttribute('aria-label') || el.textContent.trim()));
  }
}
