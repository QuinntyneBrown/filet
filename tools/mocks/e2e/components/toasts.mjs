export class Toasts {
  constructor(page) {
    this.region = page.locator('[aria-live="polite"].toasts');
    this.all = this.region.locator('.notice');
    this.dismiss = this.region.getByRole('button', { name: 'Dismiss notice' });
  }
  action(name) {
    return this.region.getByRole('link', { name, exact: true });
  }
}
