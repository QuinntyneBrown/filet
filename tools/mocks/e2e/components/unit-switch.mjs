export class UnitSwitch {
  constructor(page) {
    this.group = page.getByRole('radiogroup', { name: 'Price unit' });
  }
  option(name) {
    return this.group.getByRole('radio', { name, exact: true });
  }
  choose(name) {
    return this.option(name).click();
  }
  async focusChecked() {
    await this.group.locator('[aria-checked="true"]').focus();
  }
}
