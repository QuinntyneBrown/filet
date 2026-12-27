// Traces to: L2-039
import { SaveButton } from '../components/save-button.component';
import { expect, NOW, test } from '../fixtures/test';
import { ListaPage } from '../pages/lista.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const ADONIS = 'adonis-fresh-atlantic-fillet-999';

test('L2-039.2 a change to the ticket in one tab shows in the other without a reload', async ({ page, context }) => {
  const lista = new ListaPage(page);
  await lista.seed([LOBLAWS, ADONIS]);
  await lista.open();
  await expect(lista.items()).toHaveCount(2);
  const other = await context.newPage();
  await other.clock.setFixedTime(NOW);
  const second = new ListaPage(other);
  await second.open();
  await second.remove('Loblaws');
  await expect(lista.stores()).toHaveText(['Marché Adonis']);
  await second.undo();
  await expect(lista.stores()).toHaveText(['Loblaws', 'Marché Adonis']);
  await lista.remove('Marché Adonis');
  await expect(second.stores()).toHaveText(['Loblaws']);
  await expect(new SaveButton(other).full()).toHaveCount(0);
});
