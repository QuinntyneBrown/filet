// Traces to: L2-028, L2-047, L2-049
import { Dossier } from '../components/dossier.component';
import { FilterRibbon } from '../components/filter-ribbon.component';
import { FocusWalk } from '../components/focus-walk.component';
import { Leaderboard } from '../components/leaderboard.component';
import { catalog } from '../fixtures/catalog';
import { expect, test } from '../fixtures/test';
import { ComparePage } from '../pages/compare.page';
import { HomePage } from '../pages/home.page';

const angelos = catalog.stores.find((store: { id: string }) => store.id === 'angelos-waterfront');

test('L2-047.4 a change of sort order is announced once, politely', async ({ page }) => {
  const walk = new FocusWalk(page);
  const ribbon = new FilterRibbon(page);
  await new HomePage(page).open();
  await new Leaderboard(page).drawn();
  await walk.listen();
  await ribbon.sortBy('Closest drive');
  await expect.poll(() => walk.said()).toEqual([{ polite: true, text: expect.stringMatching(/sorted by closest drive/i) }]);
  await ribbon.sortBy('Lowest $/kg');
  await expect.poll(() => walk.said()).toEqual([{ polite: true, text: expect.stringMatching(/sorted by lowest \$\/kg/i) }]);
});

test('L2-049.3 Il Taglio is marked Italian in the comparison and on the leading row', async ({ page }) => {
  const compare = new ComparePage(page);
  const board = new Leaderboard(page);
  await compare.seed(['loblaws-fresh-atlantic-fillet-888', 'adonis-fresh-atlantic-fillet-999']);
  await compare.open();
  await expect(compare.label('score').locator('[lang="it"]')).toHaveText('Il Taglio');
  await new HomePage(page).open();
  await board.drawn();
  await new FilterRibbon(page).sortBy('Highest Il Taglio');
  await expect(board.lead().locator('[lang="it"]')).toHaveText('Il Taglio');
});

test("L2-028.3 a retailer's raw-fish claim in a dossier is attributed to the retailer and links to its source", async ({ page }) => {
  const dossier = new Dossier(page);
  await dossier.open('angelos-waterfront');
  const counter = dossier.section('At the fish counter');
  await expect(counter).toContainText(`${"Angelo's Waterfront Seafood Market"}'s claim, not filet's advice`);
  await expect(counter).toContainText(angelos.tips);
  await expect(counter.getByRole('link', { name: "Source for Angelo's Waterfront Seafood Market's claim" })).toHaveAttribute('href', angelos.sourceUrls[0]);
});

test('L2-028.3 a note with no food-safety claim is not dressed up as one', async ({ page }) => {
  const dossier = new Dossier(page);
  await dossier.open('oceans-hurontario');
  await expect(dossier.section('At the fish counter')).toContainText('Note from Dec 24');
  await expect(dossier.section('At the fish counter')).not.toContainText("claim, not filet's advice");
});
