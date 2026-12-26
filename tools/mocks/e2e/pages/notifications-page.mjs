import { MockPage } from './mock-page.mjs';
import { Toasts } from '../components/toasts.mjs';

export class NotificationsPage extends MockPage {
  constructor(page) {
    super(page);
    this.toasts = new Toasts(page);
    // Banners sit between the header and the main landmark.
    this.banner = page.locator('.banner');
    this.dismissNotice = this.banner.getByRole('button', { name: 'Dismiss notice' });
    this.hero = page.getByRole('region', { name: 'Catch of the Week' });
  }
  toast(state, query) {
    return this.open(`notifications/toast/${state}.html`, query);
  }
  bannerState(state, query) {
    return this.open(`notifications/banner/${state}.html`, query);
  }
}
