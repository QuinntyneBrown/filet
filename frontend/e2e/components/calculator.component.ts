import type { Page } from '@playwright/test';

export type CalculatorField = 'Price ($)' | 'Number of fillets' | 'Pack weight (g)' | 'Weight of each fillet (g)' | 'Edible yield % (optional)';
export type CalculatorBasis = 'per lb' | 'per kg' | 'per 100g' | 'per pack' | 'for a number of fillets';
export type CalculatorLine = 'Per kg' | 'Per lb' | 'Per 100g' | '170g serving' | 'Edible';

/** The Truth Calculator on the home page. */
export class Calculator {
  constructor(private readonly page: Page) {}

  root() {
    return this.page.getByRole('region', { name: 'Truth Calculator' });
  }

  field(name: CalculatorField) {
    return this.root().getByLabel(name, { exact: true });
  }

  basis() {
    return this.root().getByLabel('The price is', { exact: true });
  }

  async chooseBasis(basis: CalculatorBasis) {
    await this.basis().selectOption({ label: basis });
  }

  async fill(name: CalculatorField, value: string) {
    await this.field(name).fill(value);
  }

  /** Focuses a field and moves on without typing. */
  async leave(name: CalculatorField) {
    await this.field(name).focus();
    await this.field(name).blur();
  }

  /** The headline price per kg. */
  result() {
    return this.root().getByTestId('true-price');
  }

  /** One figure of the written-out sum. */
  line(name: CalculatorLine) {
    return this.root()
      .getByRole('group', { name: 'The maths' })
      .locator('dl div')
      .filter({ has: this.page.locator('dt', { hasText: new RegExp(`^${name}$`) }) })
      .locator('strong');
  }

  /** How the result sits against the Catch of the Week. */
  versusHero() {
    return this.root().getByTestId('versus-hero');
  }

  /** What stands where the result will be, while there is none. */
  waiting() {
    return this.root().getByTestId('waiting');
  }

  errors() {
    return this.root().getByRole('alert');
  }

  preset(name: string | RegExp) {
    return this.root().getByRole('button', { name });
  }

  source() {
    return this.root().getByTestId('example-source');
  }

  sourceLink() {
    return this.source().getByRole('link', { name: /^Source/ });
  }

  async reset() {
    await this.root().getByRole('button', { name: 'Reset calculator' }).click();
  }

  async numericStyles(): Promise<string[]> {
    return this.root()
      .locator('[data-testid="true-price"], dd, input')
      .evaluateAll((all) => all.map((el) => getComputedStyle(el).fontVariantNumeric));
  }

  /** Types into a field and returns the milliseconds from the input event to the frame holding the new result. */
  async timeEdit(name: CalculatorField, value: string): Promise<number> {
    await this.page.evaluate(() => {
      (window as unknown as { recalculated: Promise<number> }).recalculated = new Promise((resolve) => {
        addEventListener(
          'input',
          (event) => {
            new MutationObserver((_, observer) => {
              observer.disconnect();
              requestAnimationFrame(() => resolve(performance.now() - event.timeStamp));
            }).observe(document.querySelector('[data-testid="true-price"]')!, { childList: true, characterData: true, subtree: true });
          },
          { capture: true, once: true },
        );
      });
    });
    await this.fill(name, value);
    return this.page.evaluate(() => (window as unknown as { recalculated: Promise<number> }).recalculated);
  }

  /** Every dialog the page tries to open, from this call on. */
  watchDialogs(): string[] {
    const dialogs: string[] = [];
    this.page.on('dialog', (dialog) => {
      dialogs.push(dialog.message());
      void dialog.dismiss();
    });
    return dialogs;
  }

  injectedElements() {
    return this.root().locator('img, script');
  }
}
