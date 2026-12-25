import { MockPage } from './mock-page.mjs';

export class HomePage extends MockPage {
  constructor(page) {
    super(page);
    this.hero = page.getByRole('region', { name: /Catch of the Week|No verified current|arriving/ });
    this.googleMaps = this.hero.getByRole('link', { name: 'Directions to Loblaws in Google Maps', exact: true });
    this.retry = page.getByRole('link', { name: 'Retry' });
    this.showLapsed = page.getByRole('link', { name: /Show expired and stale offers/ }).first();
  }
  goto(state = 'default', query) {
    return this.open(`pages/home/${state}.html`, query);
  }
}
