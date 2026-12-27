// Traces to: L2-039
import { FilterRibbon } from '../components/filter-ribbon.component';
import { Leaderboard } from '../components/leaderboard.component';
import { SavedChoices } from '../components/saved-choices.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { SaveButton } from '../components/save-button.component';
import { expect, NOW, test } from '../fixtures/test';
import { ListaPage } from '../pages/lista.page';
import { ShellPage } from '../pages/shell.page';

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

test('L2-039.1 after using every feature only the four values are kept, and there is no cookie', async ({ page }) => {
  const shell = new ShellPage(page);
  const board = new Leaderboard(page);
  const save = new SaveButton(page);
  await shell.open('/');
  await board.drawn();
  await new UnitSwitcher(page).choose('$/lb');
  await shell.header.chooseOtherTheme();
  await board.compare('loblaws-fresh-atlantic-fillet-888');
  await save.in(board.detail(board.offer('loblaws-fresh-atlantic-fillet-888'))).click();
  await new FilterRibbon(page).choose('Species', 'Atlantic');
  for (const link of ['Compare', 'La Mia Lista', 'Guide', 'Prices']) await shell.follow(link);
  const { local, session, cookies } = await new SavedChoices(page).dump();
  expect(Object.keys(local).sort()).toEqual(['filet.v1.compare', 'filet.v1.lista', 'filet.v1.theme', 'filet.v1.unit']);
  const values = Object.fromEntries(Object.entries(local).map(([key, text]) => [key, JSON.parse(text)]));
  const id = expect.stringMatching(/^[a-z0-9-]+$/);
  expect(values['filet.v1.unit']).toEqual({ v: 1, value: 'lb' });
  expect(values['filet.v1.theme']).toEqual({ v: 1, value: 'dark' });
  expect(values['filet.v1.compare']).toEqual({ v: 1, value: [id] });
  expect(values['filet.v1.lista']).toEqual({ v: 1, value: [{ id, addedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/) }] });
  expect(session).toEqual([]);
  expect(cookies).toBe('');
});
