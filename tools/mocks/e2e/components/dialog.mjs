export class Dialog {
  constructor(page, name) {
    this.page = page;
    this.root = page.getByRole('dialog', { name });
    this.close = this.root.getByRole('button', { name: 'Close' }).or(this.root.getByRole('link', { name: 'Close' }));
  }
  /** Whether the focused element is inside the dialog. */
  containsFocus() {
    return this.root.evaluate((node) => node.contains(document.activeElement));
  }
  /** Tabs `times` times and reports whether focus ever left the dialog. */
  async tabStaysInside(times, key = 'Tab') {
    for (let i = 0; i < times; i += 1) {
      await this.page.keyboard.press(key);
      if (!(await this.containsFocus())) return false;
    }
    return true;
  }
}
