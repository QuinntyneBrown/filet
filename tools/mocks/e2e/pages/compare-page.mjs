import { MockPage } from './mock-page.mjs';

export class ComparePage extends MockPage {
  constructor(page) {
    super(page);
    this.table = page.getByRole('table', { name: 'Offers side by side' });
    this.stores = this.table.getByRole('columnheader');
    this.columns = this.table.locator('thead th');
    this.lowest = this.table.getByText(/^Lowest/);
    this.clear = page.getByRole('link', { name: 'Clear comparison' });
    this.toast = page.getByRole('status').filter({ hasText: 'Compare up to 3 offers. Remove one first.' });
    this.dismiss = page.getByRole('button', { name: 'Dismiss notice' });
    this.empty = page.getByRole('heading', { name: 'Nothing to compare yet' });
  }
  remove(store) {
    return this.page.getByRole('link', { name: new RegExp(`^Remove (Marché )?${store} from comparison$`) });
  }
  add(store) {
    return this.page.getByRole('link', { name: new RegExp(`^\\+ (Marché )?${store}`) });
  }
  goto(state = 'default', query) {
    return this.open(`pages/compare/${state}.html`, query);
  }
}
