import { MockPage } from './mock-page.mjs';

export class CalculatorPage extends MockPage {
  constructor(page) {
    super(page);
    this.price = page.getByLabel('Price ($)');
    this.basis = page.getByLabel('The price is');
    this.grams = page.getByLabel(/weight/i);
    this.count = page.getByRole('textbox', { name: 'Number of fillets' });
    this.yield = page.getByLabel(/^Edible yield/);
    this.sum = page.getByRole('group', { name: 'The maths' });
    this.truePrice = page.locator('[aria-live="polite"]').filter({ has: page.getByRole('heading', { name: 'Your true price appears here' }).or(page.getByText('True price', { exact: true })) });
    this.errors = page.getByRole('alert');
    this.reset = page.getByRole('link', { name: 'Reset calculator' });
  }
  preset(name) {
    return this.page.getByRole('link', { name, exact: true }).filter({ visible: true });
  }
  goto(state = 'default', query) {
    return this.open(`pages/calculator/${state}.html`, query);
  }
}
