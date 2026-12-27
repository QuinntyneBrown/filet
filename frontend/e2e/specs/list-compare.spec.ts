// Traces to: L2-008, L2-015, L2-024
import { ScoreDialog } from '../components/score-dialog.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { expect, test } from '../fixtures/test';
import { ComparePage } from '../pages/compare.page';
import { ListaPage } from '../pages/lista.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const ADONIS = 'adonis-fresh-atlantic-fillet-999';

test('L2-024.1 two offers chosen on La Mia Lista appear side by side', async ({ page }) => {
  const lista = new ListaPage(page);
  const compare = new ComparePage(page);
  await lista.seed([LOBLAWS, ADONIS]);
  await lista.open();
  await lista.compareButton('Loblaws').click();
  await lista.compareButton('Marché Adonis').click();
  await expect(lista.compareButton('Loblaws')).toHaveAttribute('aria-pressed', 'true');
  await compare.open();
  await expect(compare.stores()).toHaveCount(2);
});

test('L2-024.2 a fourth offer chosen on La Mia Lista is refused and can be chosen after one is removed', async ({ page }) => {
  const lista = new ListaPage(page);
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS, ADONIS, 'walmart-coho-side-897']);
  await lista.seed([LOBLAWS, 'sobeys-coho-fillet-899']);
  await lista.open();
  await lista.compareButton('Sobeys').click();
  await expect(page.getByText('Compare up to 3 offers. Remove one first.')).toBeVisible();
  await expect(lista.compareButton('Sobeys')).toHaveAttribute('aria-pressed', 'false');
  await lista.compareButton('Loblaws').click();
  await lista.compareButton('Sobeys').click();
  await expect(lista.compareButton('Sobeys')).toHaveAttribute('aria-pressed', 'true');
});

test('L2-015.3 a compared score opens how it is scored, and gives the focus back', async ({ page }) => {
  const compare = new ComparePage(page);
  const score = new ScoreDialog(page);
  await compare.seed([LOBLAWS, ADONIS]);
  await compare.open();
  await compare.explainScore(LOBLAWS).click();
  await expect(score.weights()).toHaveCount(4);
  await expect(score.components()).toHaveCount(4);
  await expect(score.total()).toContainText('88');
  await score.escape();
  await expect(compare.explainScore(LOBLAWS)).toBeFocused();
});

test('L2-008.2 the ticket works its serving cost from the chosen unit and names it', async ({ page }) => {
  const lista = new ListaPage(page);
  await lista.seed([LOBLAWS]);
  await lista.open();
  await expect(lista.sum('Loblaws')).toContainText('$19.58/kg × 0.170 kg = $3.33 a serving');
  await new UnitSwitcher(page).choose('$/lb');
  await expect(lista.sum('Loblaws')).toContainText('170 g at $8.88/lb = $3.33 a serving');
  await expect(lista.sum('Loblaws')).not.toContainText('/kg');
});
