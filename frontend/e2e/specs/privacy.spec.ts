// Traces to: L2-055
import { expect, test } from '../fixtures/test';
import { visitEverything } from '../fixtures/journeys';
import { NotFoundPage } from '../pages/not-found.page';
import { ShellPage } from '../pages/shell.page';

// The fixture's request guard fails any test that leaves the site or sends more than a GET.
test('L2-055.1 a full session makes no third-party request and sets no cookie', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const shell = new ShellPage(page);
  await visitEverything(shell, new NotFoundPage(page));
  expect(guards.foreignRequests).toEqual([]);
  expect(await shell.cookies()).toEqual([]);
});

test('L2-055.3 no browser permission is requested', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const shell = new ShellPage(page);
  await shell.watchPermissions();
  await visitEverything(shell, new NotFoundPage(page), async () => {
    expect(await shell.permissionsAsked()).toEqual([]);
  });
});
