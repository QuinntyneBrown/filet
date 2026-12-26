import { MockPage } from './mock-page.mjs';

export class NotFoundPage extends MockPage {
  constructor(page) {
    super(page);
    this.title = page.getByRole('heading', { level: 1 });
    this.wayOut = page.getByRole('main').getByRole('link');
  }
  goto(state = 'default', query) {
    return this.open(`pages/not-found/${state}.html`, query);
  }
}
