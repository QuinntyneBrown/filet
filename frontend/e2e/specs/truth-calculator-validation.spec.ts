// Traces to: L2-011
import { Calculator, type CalculatorField } from '../components/calculator.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const PRICE = 'Price: enter 0.01 to 10000.00, using a dot and at most two decimals.';

async function open(home: HomePage, calc: Calculator) {
  await home.open();
  await expect(calc.root()).toBeVisible();
}

async function expectRefused(calc: Calculator, field: CalculatorField, message: string, label: string) {
  await expect(calc.field(field), label).toHaveAttribute('aria-invalid', 'true');
  await expect(calc.field(field), label).toHaveAccessibleDescription(new RegExp(message.replace(/[.]/g, '\\.')));
  await expect(calc.errors(), label).toContainText(message);
  await expect(calc.result(), label).toHaveCount(0);
  await expect(calc.waiting(), label).toContainText('Fix the marked field to see a result.');
}

test('L2-011.1 a bad price names the field and its range, and no result is shown', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  await expect(calc.errors()).toHaveCount(0);
  for (const value of ['0', '-1', 'abc', '4,99', '10000.01', '1.999', '']) {
    await calc.fill('Price ($)', '5');
    await expect(calc.result()).toBeVisible();
    await calc.fill('Price ($)', value);
    await expectRefused(calc, 'Price ($)', PRICE, `"${value}"`);
  }
});

test('L2-011.1 an empty price is marked when the field is left without typing', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  await calc.leave('Price ($)');
  await expectRefused(calc, 'Price ($)', PRICE, 'left empty');
});

test('L2-011.1 weight, count and yield name their own ranges', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  await calc.fill('Price ($)', '12');
  await calc.chooseBasis('per pack');
  await calc.fill('Pack weight (g)', '0');
  await expectRefused(calc, 'Pack weight (g)', 'Weight: enter 1 to 100000 grams.', 'pack');
  await calc.chooseBasis('for a number of fillets');
  await calc.fill('Weight of each fillet (g)', '170');
  await calc.fill('Number of fillets', '2.5');
  await expectRefused(calc, 'Number of fillets', 'Number of fillets: enter a whole number from 1 to 100.', 'count');
  await calc.fill('Number of fillets', '2');
  await calc.fill('Edible yield % (optional)', '101');
  await expectRefused(calc, 'Edible yield % (optional)', 'Edible yield: enter 1 to 100 percent.', 'yield');
});

test('L2-011.2 correcting the field clears the message and shows the result', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  await calc.fill('Price ($)', '4,99');
  await expectRefused(calc, 'Price ($)', PRICE, 'comma');
  await calc.fill('Price ($)', ' $4.99 ');
  await expect(calc.errors()).toHaveCount(0);
  await expect(calc.field('Price ($)')).toHaveAttribute('aria-invalid', 'false');
  await expect(calc.result()).toHaveText('$11.00/kg');
});

test('L2-011.4 an empty yield shows no edible figure and no error', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  await calc.fill('Price ($)', '4.79');
  await calc.fill('Edible yield % (optional)', '62');
  await expect(calc.line('Edible')).toBeVisible();
  await calc.fill('Edible yield % (optional)', '');
  await calc.leave('Edible yield % (optional)');
  await expect(calc.result()).toHaveText('$10.56/kg');
  await expect(calc.line('Edible')).toHaveCount(0);
  await expect(calc.errors()).toHaveCount(0);
});

test('L2-011.5 markup typed into a field is invalid text and nothing runs', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  const dialogs = calc.watchDialogs();
  const markup = '<img src=x onerror=alert(1)>';
  await calc.fill('Price ($)', markup);
  await expectRefused(calc, 'Price ($)', PRICE, 'markup');
  await expect(calc.field('Price ($)')).toHaveValue(markup);
  await expect(calc.injectedElements()).toHaveCount(0);
  expect(dialogs).toEqual([]);
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-011.1 the ${theme} calculator with errors is accessible and never scrolls sideways`, async ({ page }) => {
    const home = new HomePage(page);
    const calc = new Calculator(page);
    await home.chooseTheme(theme);
    await open(home, calc);
    await calc.chooseBasis('for a number of fillets');
    await calc.fill('Price ($)', '9,99');
    await calc.fill('Number of fillets', '0');
    await calc.fill('Weight of each fillet (g)', '0');
    await expect(calc.errors()).toHaveCount(3);
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      expect(await axeViolations(page)).toEqual([]);
      expect(await home.overflowsSideways()).toBe(false);
    }
  });
}
