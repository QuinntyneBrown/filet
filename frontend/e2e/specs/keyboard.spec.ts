// Traces to: L2-047
import { expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

for (const route of ['/', '/guide', '/lista', '/compare']) {
  test(`L2-047.3 ${route} has one h1, ordered headings, four landmarks and the skip link first`, async ({ page }) => {
    const shell = new ShellPage(page);
    await shell.open(route);
    await expect(shell.headings()).toHaveCount(1);
    const levels = await shell.headingLevels();
    expect(levels[0]).toBe(1);
    levels.slice(1).forEach((level, i) => expect(level - levels[i]).toBeLessThanOrEqual(1));
    await expect(shell.header.root()).toHaveCount(1);
    await expect(shell.header.navigation()).toHaveCount(1);
    await expect(shell.main()).toHaveCount(1);
    await expect(shell.footer.root()).toHaveCount(1);
    await shell.tab();
    await expect(shell.skipLink.link()).toBeFocused();
    await expect(shell.skipLink.link()).toBeInViewport();
  });
}

test('L2-047.3 the skip link moves focus to the prices, from any view', async ({ page }) => {
  const shell = new ShellPage(page);
  for (const route of ['/', '/guide']) {
    await shell.open(route);
    await shell.tab();
    await shell.skipLink.use();
    await expect(page).toHaveURL(/\/(#prices)?$/);
    await expect(shell.prices()).toBeFocused();
  }
});

test('L2-047.6 a route change names the view in the title and focuses its heading', async ({ page }) => {
  const shell = new ShellPage(page);
  await shell.open('/');
  await expect(page).toHaveTitle('Catch of the Week · filet');
  await expect(shell.focusedHeading()).toHaveCount(0);
  for (const [link, title, heading] of [
    ['Guide', 'Guide · filet', 'At the fish counter'],
    ['Compare', 'Compare · filet', 'Compare deals'],
    ['La Mia Lista', 'La Mia Lista · filet', 'La Mia Lista'],
    ['Prices', 'Catch of the Week · filet', 'Catch of the Week'],
  ]) {
    await shell.follow(link);
    await expect(page).toHaveTitle(title);
    await expect(shell.focusedHeading()).toHaveText(heading);
  }
  await shell.goBack();
  await expect(shell.focusedHeading()).toHaveText('La Mia Lista');
});
