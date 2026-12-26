import { MockPage } from './mock-page.mjs';
import { Dialog } from '../components/dialog.mjs';

export class DealPage extends MockPage {
  constructor(page) {
    super(page);
    this.share = page.getByRole('button', { name: 'Share' });
    this.copied = page.getByRole('status').filter({ hasText: 'Copied.' });
    this.expired = page.getByRole('alert');
    this.manual = new Dialog(page, 'Copy this deal');
    this.manualText = this.manual.root.getByRole('textbox');
    this.source = page.getByRole('main').getByRole('link', { name: 'Source' });
  }
  goto(state = 'default', query) {
    return this.open(`pages/deal/${state}.html`, query);
  }
  /** Replace the platform's share and clipboard before the page loads. */
  stubSharing({ share, clipboard }) {
    return this.page.addInitScript(([share, clipboard]) => {
      const fail = (name) => () => Promise.reject(Object.assign(new Error(name), { name }));
      window.shared = [];
      Object.defineProperty(navigator, 'share', { configurable: true, value: share === 'ok' ? (data) => { window.shared.push(data.text); return Promise.resolve(); } : share === 'cancel' ? fail('AbortError') : undefined });
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: clipboard === 'ok' ? () => Promise.resolve() : fail('NotAllowedError') } });
    }, [share, clipboard]);
  }
  sharedTexts() {
    return this.page.evaluate(() => window.shared);
  }
  selectedText() {
    return this.manualText.evaluate((el) => el.value.slice(el.selectionStart, el.selectionEnd));
  }
}
