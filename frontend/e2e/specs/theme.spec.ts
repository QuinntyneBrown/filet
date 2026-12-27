// Traces to: L2-042
import { axeViolations, expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

const KEY = 'filet.v1.theme';

test('L2-042.1 with no stored choice the theme follows the system and tracks changes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  const shell = new ShellPage(page);
  await shell.open('/');
  await expect(shell.header.themeToggle()).toHaveAccessibleName('Theme: dark. Switch to light');
  expect(await shell.paintedTheme()).toBe('dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(shell.header.themeToggle()).toHaveAccessibleName('Theme: light. Switch to dark');
  expect(await shell.paintedTheme()).toBe('light');
  expect(await shell.stored(KEY)).toBeNull();
});

test('L2-042.2 a chosen theme applies from the first paint after reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  const shell = new ShellPage(page);
  await shell.open('/');
  await shell.header.chooseOtherTheme();
  await expect(shell.header.themeToggle()).toHaveAccessibleName('Theme: dark. Switch to light');
  await shell.recordFirstPaint();
  await shell.reload();
  await expect(shell.header.themeToggle()).toHaveAccessibleName('Theme: dark. Switch to light');
  expect(await shell.firstPaintTheme()).toBe('dark');
  expect(await shell.paintedTheme()).toBe('dark');
  await expect(shell.header.logo()).toHaveAttribute('src', /logo-dark/);
  expect(await axeViolations(page)).toEqual([]);
});

test('L2-042.3 the theme control names the current theme when focused', async ({ page }) => {
  const shell = new ShellPage(page);
  await shell.open('/');
  await shell.header.themeToggle().focus();
  await expect(shell.header.themeToggle()).toBeFocused();
  await expect(shell.header.themeToggle()).toHaveAccessibleName('Theme: light. Switch to dark');
});

test('L2-042.1 a damaged stored value falls back to the system theme and a new choice repairs it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  const shell = new ShellPage(page);
  await shell.open('/');
  await shell.store(KEY, '{not a theme');
  await shell.reload();
  await expect(shell.header.themeToggle()).toHaveAccessibleName('Theme: dark. Switch to light');
  await shell.header.chooseOtherTheme();
  expect(await shell.stored(KEY)).toBe('{"v":1,"value":"light"}');
  await shell.reload();
  await expect(shell.header.themeToggle()).toHaveAccessibleName('Theme: light. Switch to dark');
});

test('L2-042.2 with storage blocked the choice still applies for the visit', async ({ page, guards }) => {
  guards.allowMessages.push('filet: choices cannot be saved');
  const shell = new ShellPage(page);
  await shell.blockStorage();
  await shell.open('/');
  await shell.header.chooseOtherTheme();
  await expect(shell.header.themeToggle()).toHaveAccessibleName('Theme: dark. Switch to light');
  expect(await shell.paintedTheme()).toBe('dark');
});
