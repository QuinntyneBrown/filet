// Traces to: L2-054
import { expect, test } from '../fixtures/test';
import { visitEverything } from '../fixtures/journeys';
import { NotFoundPage } from '../pages/not-found.page';
import { ShellPage } from '../pages/shell.page';

test('L2-054.1 no view has a sign-in, server form or upload, and there is no admin route', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const shell = new ShellPage(page);
  await visitEverything(shell, new NotFoundPage(page), async () => {
    expect(await shell.privilegedControls()).toBe(0);
  });
});
