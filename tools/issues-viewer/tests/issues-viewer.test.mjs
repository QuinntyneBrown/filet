import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { listIssues, parseIssueMeta, resolveContained } from '../issues-viewer-handler.mjs';
import { createServer, repoRoot } from '../server.mjs';

const viewerDir = path.join(repoRoot, 'tools', 'issues-viewer');

// Traces to: IV-01 (Tokens, BEM & filet branding)
test('IV-01: server serves semantic tokens stylesheet at /tokens.css with 200 OK', async () => {
  const server = createServer(repoRoot);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    const res = await fetch(`http://127.0.0.1:${port}/tokens.css`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /^text\/css/);
    const css = await res.text();
    assert.match(css, /--color-bg-canvas:/);
    assert.match(css, /--color-brand:/);
    assert.match(css, /--color-brand-ink:/);
    assert.match(css, /--radius-sm-md:/);
    assert.match(css, /\[data-theme="dark"\]/);
  } finally {
    const closed = new Promise((resolve) => server.close(resolve));
    server.closeAllConnections?.();
    await closed;
  }
});

// Traces to: IV-01 (Tokens, BEM & filet branding)
test('IV-01: index.html uses filet branding, local tokens.css, strict BEM, and zero raw colors or utility CSS frameworks', async () => {
  const html = await fs.readFile(path.join(viewerDir, 'index.html'), 'utf8');
  assert.match(html, /<title>filet Issues<\/title>/);
  assert.match(html, /aria-label="filet"/);
  assert.match(html, /href="\.\/tokens\.css"/);
  assert.doesNotMatch(html, /Tutti Issues/i);
  assert.doesNotMatch(html, /tutti-issues-theme/i);
  assert.doesNotMatch(html, /tailwindcss|cdn\.tailwindcss|bootstrap|unocss/i);

  const styleMatch = /<style>([\s\S]*?)<\/style>/.exec(html);
  assert.ok(styleMatch, 'Expected inline BEM style block in index.html');
  const css = styleMatch[1];
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b/, 'index.html styles must use semantic tokens, not raw hex literals');
  assert.doesNotMatch(css, /\brgba?\(/i, 'index.html styles must use semantic tokens, not raw rgb/rgba literals');
});

// Traces to: IV-02 (Structured dependencies parsing)
test('IV-02: parseIssueMeta extracts normalized dependencies from meta line and ## Dependencies section', () => {
  const md = [
    '# 003 — Price Leaderboard',
    '',
    '**Status:** Open · **Type:** Slice · **Journey:** J02 · **Effort:** 2 days · **Depends on:** #1, #002',
    '',
    '## Dependencies',
    '',
    '- [#002 — Static JSON Catalog](002-static-catalog.md)',
    '- [#004 — Unit Switcher](004-unit-switcher.md)',
    '',
    '```markdown',
    '- [#999 — Ignored inside fence](999-ignored.md)',
    '```',
    '',
    '## Definition of done',
    '- [x] L2 requirements written',
    '- [ ] Playwright POM tests green',
  ].join('\n');

  const meta = parseIssueMeta('003-price-leaderboard.md', md);
  assert.deepEqual(meta.dependencies, ['001', '002', '004']);
  assert.equal(meta.status, 'open');
  assert.equal(meta.checkedCount, 1);
  assert.equal(meta.uncheckedCount, 1);
});

// Traces to: IV-02 (Structured dependencies parsing)
test('IV-02: parseIssueMeta returns empty dependencies for None, n/a, README, or self-references', () => {
  const noneIssue = parseIssueMeta(
    '001-foundation.md',
    '# 001 — Foundation\n\n**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day · **Depends on:** None\n',
  );
  assert.deepEqual(noneIssue.dependencies, []);

  const selfRefIssue = parseIssueMeta(
    '002-catalog.md',
    '# 002 — Catalog\n\n**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day · **Depends on:** #002, n/a\n',
  );
  assert.deepEqual(selfRefIssue.dependencies, []);

  const readme = parseIssueMeta('README.md', '# Issues\n\n## Dependencies\n- [#001](001-foundation.md)\n');
  assert.deepEqual(readme.dependencies, []);
});

// Traces to: IV-02 (Template includes Dependencies field)
test('IV-02: docs/issues/TEMPLATE.md documents Depends on metadata and Dependencies section', async () => {
  const tpl = await fs.readFile(path.join(repoRoot, 'docs', 'issues', 'TEMPLATE.md'), 'utf8');
  assert.match(tpl, /\*\*Depends on:\*\*/);
  assert.match(tpl, /^## Dependencies$/m);
});

// Traces to: IV-06 (Path containment & security)
test('IV-06: listIssues excludes TEMPLATE.md and resolveContained blocks traversal outside docs/', async () => {
  const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'filet-unit-'));
  try {
    await fs.mkdir(path.join(tmpRoot, 'docs', 'issues'), { recursive: true });
    await fs.writeFile(path.join(tmpRoot, 'AGENTS.md'), '# Secret outside docs\n', 'utf8');
    await fs.writeFile(path.join(tmpRoot, 'docs', 'project-brief.md'), '# Brief\n', 'utf8');
    await fs.writeFile(path.join(tmpRoot, 'docs', 'issues', 'TEMPLATE.md'), '# NNN — Template\n', 'utf8');
    await fs.writeFile(
      path.join(tmpRoot, 'docs', 'issues', '001-epic.md'),
      '# 001 — Epic: Launch\n\n**Status:** Open · **Type:** Epic · **Journey:** n/a · **Effort:** 3 days\n',
      'utf8',
    );
    await fs.writeFile(
      path.join(tmpRoot, 'docs', 'issues', '002-slice.md'),
      '# 002 — Slice\n\n**Status:** Done · **Type:** Slice · **Journey:** J01 · **Effort:** 1.5 days · **Depends on:** #001\n',
      'utf8',
    );

    const issues = await listIssues(tmpRoot);
    assert.deepEqual(
      issues.map((i) => i.filename),
      ['001-epic.md', '002-slice.md'],
    );
    assert.equal(issues[0].isTracking, true);
    assert.equal(issues[1].status, 'completed');
    assert.equal(issues[1].effortDays, 1.5);
    assert.deepEqual(issues[1].dependencies, ['001']);

    const docsDir = path.join(tmpRoot, 'docs');
    const issuesDir = path.join(docsDir, 'issues');
    assert.ok(await resolveContained(docsDir, '../project-brief.md', issuesDir));
    assert.equal(await resolveContained(docsDir, '../../AGENTS.md', issuesDir), null);
    assert.equal(await resolveContained(docsDir, '/etc/passwd', docsDir), null);
    assert.equal(await resolveContained(docsDir, 'project-brief.md\0.md', docsDir), null);
  } finally {
    await fs.rm(tmpRoot, { recursive: true, force: true });
  }
});

// Traces to: IV-05, IV-06, IV-07 (HTTP API endpoints, error handling, SSE shutdown & status/checklist parsing)
test('IV-05 & IV-07: parseIssueMeta handles statuses, epics, decimal effort, and fenced checkboxes accurately', () => {
  const inProgress = parseIssueMeta(
    '010-radar.md',
    [
      '# 010 — Store Radar',
      '',
      '**Status:** In Progress · **Type:** Slice · **Journey:** n/a · **Effort:** 2.5 days',
      '',
      '- [x] Map rendered',
      '- [ ] Drawer wired',
      '```markdown',
      '- [x] Ignored checkbox inside code fence',
      '```',
    ].join('\n'),
  );
  assert.equal(inProgress.number, '010');
  assert.equal(inProgress.title, 'Store Radar');
  assert.equal(inProgress.status, 'open');
  assert.equal(inProgress.isTracking, false);
  assert.equal(inProgress.journey, null);
  assert.equal(inProgress.effortDays, 2.5);
  assert.equal(inProgress.checkedCount, 1);
  assert.equal(inProgress.uncheckedCount, 1);
  assert.equal(inProgress.totalChecks, 2);

  const closed = parseIssueMeta(
    '011-closed.md',
    '# 011 — Closed Slice\n\n**Status:** Closed · **Type:** Slice · **Journey:** J04 · **Effort:** 1 day\n',
  );
  assert.equal(closed.status, 'completed');
});

// Traces to: IV-06 (HTTP API endpoints, method/path guards, and clean shutdown with open SSE stream)
test('IV-06: HTTP handler serves health, /api/issues, /api/doc, rejects traversal/POST, and closes cleanly with active SSE client', async () => {
  const server = createServer(repoRoot);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  const sseAbort = new AbortController();

  try {
    const healthRes = await fetch(`${base}/__tutti_host/health`);
    assert.equal(healthRes.status, 200);
    assert.deepEqual(await healthRes.json(), { status: 'ok', service: 'issues-viewer' });

    const issuesRes = await fetch(`${base}/api/issues`);
    assert.equal(issuesRes.status, 200);
    const issuesData = await issuesRes.json();
    assert.equal(issuesData.issuesDir, 'docs/issues');
    assert.ok(Array.isArray(issuesData.issues));
    assert.ok(issuesData.issues.some((i) => i.filename === 'README.md'));
    assert.ok(!issuesData.issues.some((i) => i.filename === 'TEMPLATE.md'));

    const docRes = await fetch(`${base}/api/doc?path=${encodeURIComponent('../project-brief.md')}`);
    assert.equal(docRes.status, 200);
    const docData = await docRes.json();
    assert.equal(docData.path, 'docs/project-brief.md');
    assert.match(docData.content, /filet\.to/);

    const traversalRes = await fetch(`${base}/api/doc?path=${encodeURIComponent('../../AGENTS.md')}`);
    assert.equal(traversalRes.status, 400);

    const badMethodRes = await fetch(`${base}/api/issues`, { method: 'POST' });
    assert.equal(badMethodRes.status, 405);
    assert.equal(badMethodRes.headers.get('allow'), 'GET, HEAD');

    const notFoundRes = await fetch(`${base}/does-not-exist`);
    assert.equal(notFoundRes.status, 404);

    // Connect an SSE subscriber and verify server shuts down immediately without hanging.
    const sseRes = await fetch(`${base}/api/events`, { signal: sseAbort.signal });
    assert.equal(sseRes.status, 200);
    assert.match(sseRes.headers.get('content-type') || '', /^text\/event-stream/);
  } finally {
    sseAbort.abort();
    const closed = new Promise((resolve) => server.close(resolve));
    server.closeAllConnections?.();
    await closed;
  }
});
