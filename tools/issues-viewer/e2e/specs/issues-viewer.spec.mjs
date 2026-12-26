import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { repoRoot } from '../../server.mjs';
import { startFixtureServer, startRepoServer } from '../helpers/fixture-server.mjs';
import { IssuesViewerPage } from '../pages/issues-viewer.page.mjs';

const issuesDir = path.join(repoRoot, 'docs', 'issues');
const readIssueFile = (name) => readFileSync(path.join(issuesDir, name), 'utf8');

test.describe('IV-01: Tokens, BEM styling, filet branding, theming and responsiveness', () => {
  test('renders filet branding with zero 404/network errors, resolves design tokens, toggles light/dark themes, and has zero horizontal overflow at desktop and phone widths', async ({ page }) => {
    const server = await startFixtureServer({ docs: {} });
    const viewer = new IssuesViewerPage(page);
    viewer.trackErrors();

    try {
      await viewer.goto(server.baseUrl);

      await expect(page).toHaveTitle(/filet Issues/);
      await expect(viewer.brandMark).toBeVisible();
      await expect(viewer.appTitle).toBeVisible();
      await expect(viewer.rail.emptyStateItem).toHaveText('No issues yet.');

      expect(viewer.failedRequests).toEqual([]);
      expect(viewer.pageErrors).toEqual([]);

      const canvasToken = await viewer.resolvedToken('--color-bg-canvas');
      const brandToken = await viewer.resolvedToken('--color-brand');
      expect(canvasToken).not.toBe('');
      expect(brandToken).not.toBe('');

      const initialTheme = await viewer.activeTheme();
      await viewer.toggleTheme();
      const toggledTheme = await viewer.activeTheme();
      expect(toggledTheme).not.toBe(initialTheme);

      await page.reload({ waitUntil: 'domcontentloaded' });
      expect(await viewer.activeTheme()).toBe(toggledTheme);

      // Keyboard shortcut 't' switches theme back
      await viewer.pressShortcut('t');
      expect(await viewer.activeTheme()).toBe(initialTheme);

      // Desktop 1280px check
      await page.setViewportSize({ width: 1280, height: 800 });
      expect(await viewer.hasHorizontalOverflow()).toBe(false);

      // Grocery-aisle mobile 360px check
      await page.setViewportSize({ width: 360, height: 780 });
      expect(await viewer.hasHorizontalOverflow()).toBe(false);
    } finally {
      await server.close();
    }
  });
});

test.describe('IV-05: Empty states and repository index-only state', () => {
  test('renders clean empty state and zeroed completion metrics when docs/issues/ has no files', async ({ page }) => {
    const server = await startFixtureServer({ docs: {} });
    const viewer = new IssuesViewerPage(page);
    viewer.trackErrors();

    try {
      await viewer.goto(server.baseUrl);

      await expect(viewer.rail.emptyStateItem).toHaveText('No issues yet.');
      await expect(viewer.detail.emptyState).toContainText('No issues found in docs/issues/.');
      await expect(viewer.rail.statRow('Slices complete')).toContainText('0 / 0 (0%)');
      await expect(viewer.rail.progressBar).toHaveAttribute('aria-valuenow', '0');
      await expect(viewer.rail.statRow('Effort done')).toContainText('0 / 0 days');
      await expect(viewer.rail.statRow('Checklist')).toContainText('0 / 0');

      expect(viewer.failedRequests).toEqual([]);
      expect(viewer.pageErrors).toEqual([]);
    } finally {
      await server.close();
    }
  });

  test('renders repository docs/issues/README.md as Overview, excludes TEMPLATE.md, and recovers from empty status filter', async ({ page }) => {
    const server = await startFixtureServer({
      docs: {
        'docs/issues/README.md': readIssueFile('README.md'),
        'docs/issues/TEMPLATE.md': readIssueFile('TEMPLATE.md'),
      },
    });
    const viewer = new IssuesViewerPage(page);
    viewer.trackErrors();

    try {
      await viewer.goto(server.baseUrl);

      await expect(viewer.rail.issueRows).toHaveCount(1);
      await expect(viewer.rail.issueRowByTitle('Issues — filet')).toContainText('Overview');
      await expect(viewer.detail.docPath).toHaveText('docs/issues/README.md');
      await expect(viewer.detail.article).toContainText('npm run issues');
      await expect(viewer.rail.statRow('Slices complete')).toContainText('0 / 0 (0%)');

      // Filtering by Open produces empty-filter message; switching back to All recovers cleanly
      await viewer.rail.filterByStatus('Open');
      await expect(viewer.rail.emptyStateItem).toHaveText('No issues match the filters.');
      await viewer.rail.filterByStatus('All');
      await expect(viewer.rail.issueRows).toHaveCount(1);

      expect(viewer.failedRequests).toEqual([]);
      expect(viewer.pageErrors).toEqual([]);
    } finally {
      await server.close();
    }
  });
});

test.describe('IV-08: Repository backlog coverage', () => {
  test('lists every numbered repository issue beside the Overview and plan, and counts only slices', async ({ page }) => {
    const numbered = readdirSync(issuesDir).filter((name) => /^\d{3,}-.*\.md$/.test(name));
    const slices = numbered.map(readIssueFile).filter((text) => !/\*\*Type:\*\* Epic/.test(text));
    const done = slices.filter((text) => /\*\*Status:\*\* (Completed|Done|Closed)/.test(text));
    const server = await startRepoServer();
    const viewer = new IssuesViewerPage(page);
    viewer.trackErrors();

    try {
      await viewer.goto(server.baseUrl);

      expect(numbered.length).toBeGreaterThan(0);
      // Every other Markdown file is listed too: the Overview and the implementation plan.
      await expect(viewer.rail.issueRows).toHaveCount(numbered.length + 2);
      await expect(viewer.rail.issueRowByTitle('Implementation plan')).toBeVisible();
      await expect(viewer.rail.issueRowByTitle('Issues — filet')).toContainText('Overview');
      await expect(viewer.rail.issueRowByTitle('NNN')).toHaveCount(0);
      await expect(viewer.rail.statRow('Slices complete')).toContainText(`${done.length} / ${slices.length} (`);

      expect(viewer.failedRequests).toEqual([]);
      expect(viewer.pageErrors).toEqual([]);
    } finally {
      await server.close();
    }
  });
});

test.describe('IV-06: Issue detail rendering, Raw/Rendered view, in-place doc links, and broken-link recovery', () => {
  test('renders full Markdown issue detail, toggles Raw view, opens linked docs in place, and recovers from a missing doc error', async ({ page }) => {
    const server = await startFixtureServer({
      docs: {
        'docs/project-brief.md': [
          '# filet Project Brief',
          '',
          'Anchor postal code: **L5A 4E6** (Mississauga, Ontario).',
        ].join('\n'),
        'docs/issues/001-hero-spotlight.md': [
          '# 001 — Catch of the Week Hero Spotlight',
          '',
          '**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day · **Depends on:** None',
          '',
          '## Goal',
          'Show the #1 verified salmon steal near L5A 4E6.',
          '',
          '## Verification Table',
          '| Metric | Value |',
          '| --- | --- |',
          '| Anchor | L5A 4E6 |',
          '',
          '```json',
          '{ "unit": "$/kg" }',
          '```',
          '',
          '## References',
          '- [Project Brief](../project-brief.md)',
          '- [Missing Spec](../specs/missing-spec.md)',
          '',
          '## Definition of done',
          '- [x] L2 requirements written',
          '- [ ] Playwright POM tests green',
        ].join('\n'),
      },
    });
    const viewer = new IssuesViewerPage(page);

    try {
      await viewer.goto(server.baseUrl);

      await expect(viewer.detail.docPath).toHaveText('docs/issues/001-hero-spotlight.md');
      await expect(viewer.detail.heading('001 — Catch of the Week Hero Spotlight', 1)).toBeVisible();
      await expect(viewer.detail.table()).toContainText('L5A 4E6');
      await expect(viewer.detail.codeBlocks()).toContainText('"unit": "$/kg"');
      await expect(viewer.detail.checkboxes()).toHaveCount(2);
      await expect(viewer.detail.checkboxes().nth(0)).toBeChecked();
      await expect(viewer.detail.checkboxes().nth(1)).not.toBeChecked();

      // Toggle Raw and back to Rendered
      await viewer.detail.switchToRaw();
      await expect(viewer.detail.rawButton).toHaveAttribute('aria-pressed', 'true');
      await expect(viewer.detail.rawPre).toContainText('# 001 — Catch of the Week Hero Spotlight');
      await viewer.detail.switchToRendered();
      await expect(viewer.detail.renderedButton).toHaveAttribute('aria-pressed', 'true');
      await expect(viewer.detail.heading('001 — Catch of the Week Hero Spotlight', 1)).toBeVisible();

      // Open valid relative doc link in place, then return with Back button
      await viewer.detail.clickDocLink('Project Brief');
      await expect(viewer.detail.docPath).toHaveText('docs/project-brief.md');
      await expect(viewer.detail.backButton).toBeVisible();
      await expect(viewer.detail.heading('filet Project Brief', 1)).toBeVisible();
      await viewer.detail.goBackToIssue();
      await expect(viewer.detail.docPath).toHaveText('docs/issues/001-hero-spotlight.md');
      await expect(viewer.detail.backButton).toBeHidden();

      // Failure & recovery: broken doc link renders danger notice and Back recovers cleanly
      await viewer.detail.clickDocLink('Missing Spec');
      await expect(viewer.detail.errorNotice).toContainText('Could not open docs/specs/missing-spec.md');
      await expect(viewer.detail.backButton).toBeVisible();
      await viewer.detail.goBackToIssue();
      await expect(viewer.detail.docPath).toHaveText('docs/issues/001-hero-spotlight.md');
      await expect(viewer.detail.heading('001 — Catch of the Week Hero Spotlight', 1)).toBeVisible();
    } finally {
      await server.close();
    }
  });
});

test.describe('IV-03 & IV-04: Dependencies display, blocked/resolved state, navigation, and missing dependency handling', () => {
  test('surfaces blocked vs resolved dependency badges in the rail, renders clickable Dependencies and Required by links, navigates between issues, and handles missing dependencies cleanly', async ({ page }) => {
    const server = await startFixtureServer({
      docs: {
        'docs/issues/001-catalog-schema.md': [
          '# 001 — Static Catalog Schema',
          '',
          '**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day · **Depends on:** None',
          '',
          '## Goal',
          'Define the versioned static JSON salmon catalog schema.',
        ].join('\n'),
        'docs/issues/002-unit-switcher.md': [
          '# 002 — Unit Price Switcher',
          '',
          '**Status:** Open · **Type:** Slice · **Journey:** J02 · **Effort:** 1 day · **Depends on:** #001',
          '',
          '## Goal',
          'Switch between $/lb, $/kg, and $/100g with tabular numerals.',
        ].join('\n'),
        'docs/issues/003-deal-comparator.md': [
          '# 003 — Side-by-Side Deal Comparator',
          '',
          '**Status:** Open · **Type:** Slice · **Journey:** J03 · **Effort:** 2 days · **Depends on:** #001, #002, #099',
          '',
          '## Dependencies',
          '- [#002 — Unit Price Switcher](002-unit-switcher.md)',
          '',
          '## Goal',
          'Compare up to three Mississauga salmon offers side by side.',
        ].join('\n'),
      },
    });
    const viewer = new IssuesViewerPage(page);
    viewer.trackErrors();

    try {
      await viewer.goto(server.baseUrl);

      // Rail badges reflect resolved vs blocked dependencies
      await expect(viewer.rail.issueRowByNumber('002')).toContainText('Depends on #001');
      await expect(viewer.rail.issueRowByNumber('003')).toContainText('Blocked by #002, #099');

      // Select #003 and inspect its Dependencies panel
      await viewer.rail.selectIssueByNumber('003');
      await expect(viewer.detail.dependenciesRegion).toBeVisible();
      await expect(viewer.detail.dependencyButton('001')).toContainText('Static Catalog Schema');
      await expect(viewer.detail.dependencyButton('001')).toContainText('Completed');
      await expect(viewer.detail.dependencyButton('002')).toContainText('Unit Price Switcher');
      await expect(viewer.detail.dependencyButton('002')).toContainText('Open');
      await expect(viewer.detail.missingDependencyItem('099')).toContainText('Missing');

      // Click dependency #002 -> navigates directly to issue #002
      await viewer.detail.openDependency('002');
      await expect(viewer.rail.issueRowByNumber('002')).toHaveAttribute('aria-current', 'true');
      await expect(viewer.detail.docPath).toHaveText('docs/issues/002-unit-switcher.md');
      await expect(viewer.detail.heading('002 — Unit Price Switcher', 1)).toBeVisible();

      // #002 shows both Depends on (#001) and Required by (#003)
      await expect(viewer.detail.dependencyButton('001')).toContainText('Completed');
      await expect(viewer.detail.requiredByButton('003')).toContainText('Side-by-Side Deal Comparator');

      // Click Required by #003 -> navigates back to #003
      await viewer.detail.openRequiredBy('003');
      await expect(viewer.rail.issueRowByNumber('003')).toHaveAttribute('aria-current', 'true');
      await expect(viewer.detail.docPath).toHaveText('docs/issues/003-deal-comparator.md');

      expect(viewer.failedRequests).toEqual([]);
      expect(viewer.pageErrors).toEqual([]);
    } finally {
      await server.close();
    }
  });
});

test.describe('IV-07: Epics, status filters, search recovery, completion metrics, and live SSE reload', () => {
  test('tracks slice completion excluding epics, filters by status/epic/search with recovery, and updates metrics and unblocked dependencies live via SSE', async ({ page }) => {
    const server = await startFixtureServer({
      docs: {
        'docs/issues/README.md': '# Issues Index\n\nOverview of temporary fixtures.\n',
        'docs/issues/001-epic-filet-v1.md': [
          '# 001 — Epic: filet-v1 Launch',
          '',
          '**Status:** Open · **Type:** Epic · **Journey:** n/a · **Effort:** 4.5 days',
          '',
          '- [x] [#002 — Verified Catalog](002-verified-catalog.md)',
          '- [ ] [#003 — Price Leaderboard](003-price-leaderboard.md)',
          '- [ ] [#004 — Store Radar](004-store-radar.md)',
        ].join('\n'),
        'docs/issues/002-verified-catalog.md': [
          '# 002 — Verified Catalog',
          '',
          '**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day · **Depends on:** None',
          '',
          '- [x] Schema defined',
          '- [x] Validator green',
        ].join('\n'),
        'docs/issues/003-price-leaderboard.md': [
          '# 003 — Price Leaderboard',
          '',
          '**Status:** In Progress · **Type:** Slice · **Journey:** J02 · **Effort:** 2 days · **Depends on:** #002',
          '',
          '- [x] Requirements linked',
          '- [ ] UI implemented',
          '- [ ] E2E green',
        ].join('\n'),
        'docs/issues/004-store-radar.md': [
          '# 004 — Store Radar',
          '',
          '**Status:** Open · **Type:** Slice · **Journey:** J03 · **Effort:** 1.5 days · **Depends on:** #003',
          '',
          '- [ ] Map rendered',
          '- [ ] Directions tested',
        ].join('\n'),
      },
    });
    const viewer = new IssuesViewerPage(page);
    viewer.trackErrors();

    try {
      await viewer.goto(server.baseUrl);

      // Slice metrics exclude the Epic (#001) and README
      await expect(viewer.rail.statRow('Slices complete')).toContainText('1 / 3 (33%)');
      await expect(viewer.rail.progressBar).toHaveAttribute('aria-valuenow', '33');
      await expect(viewer.rail.statRow('Effort done')).toContainText('1 / 4.5 days');
      await expect(viewer.rail.statRow('Checklist')).toContainText('3 / 7');
      await expect(viewer.rail.statRow('Epics')).toContainText('1');

      // Status badges & checklist counts
      await expect(viewer.rail.issueRowByNumber('001')).toContainText('Epic');
      await expect(viewer.rail.issueRowByNumber('002')).toContainText('Completed');
      await expect(viewer.rail.issueRowByNumber('002')).toContainText('☑ 2/2');
      await expect(viewer.rail.issueRowByNumber('003')).toContainText('In progress');
      await expect(viewer.rail.issueRowByNumber('003')).toContainText('☑ 1/3');
      await expect(viewer.rail.issueRowByNumber('004')).toContainText('Blocked by #003');
      await expect(viewer.rail.issueRowByNumber('004')).toContainText('☑ 0/2');

      // Hide epics filter
      await viewer.rail.setHideEpics(true);
      await expect(viewer.rail.issueRows).toHaveCount(4);
      await expect(viewer.rail.issueRowByNumber('001')).toHaveCount(0);
      await viewer.rail.setHideEpics(false);
      await expect(viewer.rail.issueRows).toHaveCount(5);

      // Status filters: Open & Completed & recovery to All
      await viewer.rail.filterByStatus('Completed');
      await expect(viewer.rail.issueRows).toHaveCount(1);
      await expect(viewer.rail.issueRowByNumber('002')).toBeVisible();

      await viewer.rail.filterByStatus('Open');
      await expect(viewer.rail.issueRows).toHaveCount(3);
      await expect(viewer.rail.issueRowByNumber('003')).toBeVisible();
      await expect(viewer.rail.issueRowByNumber('004')).toBeVisible();

      await viewer.rail.filterByStatus('All');
      await expect(viewer.rail.issueRows).toHaveCount(5);

      // Search with zero-match empty state and recovery
      await viewer.rail.search('nonexistent-salmon-cut');
      await expect(viewer.rail.emptyStateItem).toHaveText('No issues match the filters.');
      await viewer.rail.clearSearch();
      await expect(viewer.rail.issueRows).toHaveCount(5);

      // Live SSE update: complete #003 on disk -> metrics, progress bar, and #004 dependency state update automatically
      await server.writeDoc(
        'docs/issues/003-price-leaderboard.md',
        [
          '# 003 — Price Leaderboard',
          '',
          '**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 2 days · **Depends on:** #002',
          '',
          '- [x] Requirements linked',
          '- [x] UI implemented',
          '- [x] E2E green',
        ].join('\n'),
      );

      await expect(viewer.rail.statRow('Slices complete')).toContainText('2 / 3 (67%)');
      await expect(viewer.rail.progressBar).toHaveAttribute('aria-valuenow', '67');
      await expect(viewer.rail.statRow('Effort done')).toContainText('3 / 4.5 days');
      await expect(viewer.rail.statRow('Checklist')).toContainText('5 / 7');
      await expect(viewer.rail.issueRowByNumber('003')).toContainText('Completed');
      await expect(viewer.rail.issueRowByNumber('003')).toContainText('☑ 3/3');
      await expect(viewer.rail.issueRowByNumber('004')).toContainText('Depends on #003');

      expect(viewer.failedRequests).toEqual([]);
      expect(viewer.pageErrors).toEqual([]);
    } finally {
      await server.close();
    }
  });
});
