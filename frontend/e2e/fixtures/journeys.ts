import { expect } from './test';
import { NotFoundPage } from '../pages/not-found.page';
import { ShellPage } from '../pages/shell.page';

/** Every view the application has so far, including an unknown address, with a theme change. */
export async function visitEverything(shell: ShellPage, notFound: NotFoundPage, visit: () => Promise<void> = async () => {}) {
  await shell.open('/');
  await expect(shell.heading()).toBeVisible();
  await shell.header.chooseOtherTheme();
  await visit();
  for (const name of ['Compare', 'La Mia Lista', 'Guide', 'Chat', 'Prices']) {
    await shell.follow(name);
    await expect(shell.heading()).toBeVisible();
    await visit();
  }
  for (const path of ['/admin', '/login']) {
    await shell.open(path);
    await expect(notFound.heading()).toBeVisible();
    await visit();
  }
  await notFound.goHome();
  await expect(shell.prices()).toBeVisible();
}
