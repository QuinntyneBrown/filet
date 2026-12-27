// Traces to: L2-040
import { Notices } from '../components/notices.component';
import { SaveButton } from '../components/save-button.component';
import { SavedChoices } from '../components/saved-choices.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { Leaderboard } from '../components/leaderboard.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { ComparePage } from '../pages/compare.page';
import { HomePage } from '../pages/home.page';
import { ListaPage } from '../pages/lista.page';
import { ShellPage } from '../pages/shell.page';

test('L2-040.1 with every storage call throwing, all features work for the visit and one notice says so', async ({ page, guards }) => {
  guards.allowMessages.push('filet: choices cannot be saved');
  const shell = new ShellPage(page);
  const notices = new Notices(page);
  const units = new UnitSwitcher(page);
  const board = new Leaderboard(page);
  const lista = new ListaPage(page);
  const compare = new ComparePage(page);
  await new SavedChoices(page).blockStorage();
  await shell.open('/');
  await board.drawn();
  await expect(notices.unsaved()).toContainText('Your choices will not be saved.');
  await expect(notices.unsaved()).toHaveCount(1);
  for (const theme of ['light', 'dark'] as const) {
    await new HomePage(page).chooseTheme(theme);
    for (const width of [360, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await new HomePage(page).overflowsSideways()).toBe(false);
      expect(await axeViolations(page)).toEqual([]);
    }
  }
  await units.choose('$/lb');
  await expect(units.selected()).toHaveAccessibleName('$/lb');
  await shell.header.chooseOtherTheme();
  await expect(shell.header.themeToggle()).toHaveAccessibleName(/^Theme: light/);
  await board.compare('loblaws-fresh-atlantic-fillet-888');
  await new SaveButton(page).in(board.detail(board.offer('loblaws-fresh-atlantic-fillet-888'))).click();
  await shell.follow('La Mia Lista');
  await expect(lista.items()).toHaveCount(1);
  await shell.follow('Compare');
  await expect(compare.prompt()).toBeVisible();
  await notices.dismissUnsaved();
  await expect(notices.unsaved()).toHaveCount(0);
  await shell.follow('Guide');
  await expect(notices.unsaved()).toHaveCount(0);
});

test('L2-040.2 a quota failure keeps the saved offer on screen with the notice, and L2-040.3 the next change is saved', async ({ page, guards }) => {
  guards.allowMessages.push('filet: choices cannot be saved');
  const shell = new ShellPage(page);
  const notices = new Notices(page);
  const board = new Leaderboard(page);
  const lista = new ListaPage(page);
  const choices = new SavedChoices(page);
  await choices.fillStorage();
  await shell.open('/');
  await board.drawn();
  await expect(notices.unsaved()).toHaveCount(0);
  await board.open('loblaws-fresh-atlantic-fillet-888');
  await new SaveButton(page).in(board.detail(board.offer('loblaws-fresh-atlantic-fillet-888'))).click();
  await expect(notices.unsaved()).toContainText('Your choices will not be saved.');
  await shell.follow('La Mia Lista');
  await expect(lista.items()).toHaveCount(1);
  expect(await lista.stored()).toEqual([]);
  await choices.restoreWrites();
  await new UnitSwitcher(page).choose('$/100g');
  await shell.reload();
  await expect(new UnitSwitcher(page).selected()).toHaveAccessibleName('$/100g');
});
