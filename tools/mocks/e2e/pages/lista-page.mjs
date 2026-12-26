import { MockPage } from './mock-page.mjs';

export class ListaPage extends MockPage {
  constructor(page) {
    super(page);
    this.lines = page.getByRole('main').getByRole('listitem');
    this.undo = page.getByRole('link', { name: 'Undo', exact: true });
    this.blank = page.getByRole('heading', { name: 'Your ticket is blank' });
    this.browse = page.getByRole('link', { name: 'Browse the leaderboard' });
    this.full = page.getByText('La Mia Lista holds 30 offers. Remove one first.');
    this.gone = page.getByText('No longer listed');
    this.removeGone = page.getByRole('button', { name: 'Remove the offer no longer listed' });
    this.expired = page.getByText(/^Expired Dec \d+/);
  }
  remove(store) {
    return this.page.getByRole('link', { name: new RegExp(`^Remove ${store}.* from La Mia Lista$`) });
  }
  dealCard(store) {
    return this.lines.filter({ hasText: store }).getByRole('link', { name: 'Deal card' });
  }
  goto(state = 'default', query) {
    return this.open(`pages/lista/${state}.html`, query);
  }
}
