// Traces to: L2-056
import { expect, test } from '../fixtures/test';
import { visitEverything } from '../fixtures/journeys';
import { NotFoundPage } from '../pages/not-found.page';
import { ShellPage } from '../pages/shell.page';

test('L2-056.3 the built pages carry the policy and no journey violates it', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const violations: string[] = [];
  const shell = new ShellPage(page);
  await shell.watchViolations(violations);
  await shell.open('/');
  const policy = shell.contentSecurityPolicy();
  await expect(policy).toHaveCount(1);
  const directives = (await policy.getAttribute('content'))!.split(';').map((d) => d.trim());
  for (const directive of ["default-src 'none'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'none'"]) {
    expect(directives).toContain(directive);
  }
  await visitEverything(shell, new NotFoundPage(page));
  expect(violations).toEqual([]);
});
