// Traces to: L2-041
import { Notices } from '../components/notices.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

const VALID = {
  'filet.v1.unit': '{"v":1,"value":"lb"}',
  'filet.v1.theme': '{"v":1,"value":"dark"}',
  'filet.v1.compare': '{"v":1,"value":["loblaws-fresh-atlantic-fillet-888"]}',
  'filet.v1.lista': '{"v":1,"value":[{"id":"loblaws-fresh-atlantic-fillet-888","addedAt":"2026-12-24T12:00:00-05:00"}]}',
};
type Key = keyof typeof VALID;

const UNPARSABLE = '{not json';
const CASES: { key: Key; name: string; reset: string; values: string[] }[] = [
  { key: 'filet.v1.unit', name: 'price unit', reset: '{"v":1,"value":"kg"}', values: [UNPARSABLE, '{"v":1,"value":5}', '{"v":1,"value":"oz"}', '{"v":2,"value":"lb"}'] },
  { key: 'filet.v1.theme', name: 'theme', reset: '{"v":1,"value":null}', values: [UNPARSABLE, '{"v":1,"value":true}', '{"v":1,"value":"sepia"}', '{"v":2,"value":"dark"}'] },
  { key: 'filet.v1.compare', name: 'comparison', reset: '{"v":1,"value":[]}', values: [UNPARSABLE, '{"v":1,"value":"all"}', '{"v":2,"value":[]}'] },
  { key: 'filet.v1.lista', name: 'La Mia Lista', reset: '{"v":1,"value":[]}', values: [UNPARSABLE, '{"v":1,"value":{}}', '{"v":2,"value":[]}'] },
];

async function seed(shell: ShellPage, values: Record<string, string>) {
  for (const [key, value] of Object.entries(values)) await shell.store(key, value);
  await shell.reload();
  await expect(shell.prices()).toBeVisible();
}

test('L2-041.1 valid stored values are restored and left as they were', async ({ page }) => {
  const shell = new ShellPage(page);
  const units = new UnitSwitcher(page);
  const notices = new Notices(page);
  await shell.open('/');
  await seed(shell, VALID);
  await expect(units.selected()).toHaveAccessibleName('$/lb');
  await expect(shell.header.themeToggle()).toHaveAccessibleName('Theme: dark. Switch to light');
  for (const [key, value] of Object.entries(VALID)) expect(await shell.stored(key)).toBe(value);
  await expect(notices.storage()).toHaveCount(0);
});

for (const { key, name, reset, values } of CASES) {
  for (const bad of values) {
    test(`L2-041.2 an unreadable ${name} (${bad}) resets alone, is rewritten and is named, L2-041.4 only once`, async ({ page }) => {
      const shell = new ShellPage(page);
      const notices = new Notices(page);
      await shell.open('/');
      await seed(shell, { ...VALID, [key]: bad });
      await expect(notices.storage()).toContainText('Some saved choices were reset.');
      await expect(notices.storage()).toContainText(name);
      for (const other of CASES.filter((c) => c.key !== key)) await expect(notices.storage()).not.toContainText(`Your ${other.name} could not be read`);
      expect(await shell.stored(key)).toBe(reset);
      for (const [otherKey, value] of Object.entries(VALID)) if (otherKey !== key) expect(await shell.stored(otherKey)).toBe(value);

      await shell.reload();
      await expect(shell.prices()).toBeVisible();
      await expect(notices.storage()).toHaveCount(0);
    });
  }
}

test('L2-041.2 the notice can be dismissed, and the next choice is saved', async ({ page }) => {
  const shell = new ShellPage(page);
  const units = new UnitSwitcher(page);
  const notices = new Notices(page);
  await shell.open('/');
  await seed(shell, { 'filet.v1.unit': UNPARSABLE });
  await expect(notices.storage()).toContainText('Your price unit could not be read, so it is back to $/kg.');
  await expect(units.selected()).toHaveAccessibleName('$/kg');
  await notices.dismiss();
  await expect(notices.storage()).toHaveCount(0);
  await units.choose('$/lb');
  await shell.reload();
  await expect(units.selected()).toHaveAccessibleName('$/lb');
  await expect(notices.storage()).toHaveCount(0);
});
