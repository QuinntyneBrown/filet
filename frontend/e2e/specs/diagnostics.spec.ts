// Traces to: L2-059
import { Connection } from '../components/connection.component';
import { LoadError } from '../components/load-error.component';
import { SavedChoices } from '../components/saved-choices.component';
import { expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

test('L2-059.1 the footer on every view names the edition, build, schema and verification date', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const shell = new ShellPage(page);
  for (const path of ['/', '/compare', '/lista', '/guide', '/no-such-page']) {
    await shell.open(path);
    await expect(shell.footer.buildLine()).toHaveText(/^Edition filet-v1 · Build [0-9a-f]{7,}(\+changes)? · Catalog schema 1\.0 · Verified on Dec 24, 2026$/);
  }
});

test('L2-059.3 a failed load and failed storage each log one console message, without stored content', async ({ page, guards }) => {
  guards.allowStatus.push(500);
  guards.allowMessages.push('filet: ');
  const messages: string[] = [];
  page.on('console', (message) => message.text().startsWith('filet: ') && messages.push(message.text()));
  const error = new LoadError(page);
  const connection = new Connection(page);
  await new SavedChoices(page).blockStorage('secret-saved-value');
  await connection.failCatalog(500);
  await new ShellPage(page).open('/');
  await expect(error.message()).toContainText('The price list failed to load.');
  await expect.poll(() => messages.length).toBe(2);
  expect(messages.filter((text) => text.includes('price catalog did not load (HTTP 500)'))).toHaveLength(1);
  expect(messages.filter((text) => text.includes('choices cannot be saved on this device'))).toHaveLength(1);
  expect(messages.join(' ')).not.toContain('secret-saved-value');
});
