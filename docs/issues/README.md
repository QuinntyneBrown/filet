# Issues — filet (`filet.to`)

File-based issue tracking for **filet** (`filet.to`). Every epic and vertical-slice issue lives as a numbered Markdown file in `docs/issues/` rather than in GitHub Issues.

## Local Launch Command

Start the zero-dependency Issues Viewer from the repository root:

```sh
npm run issues
```

Then open **<http://127.0.0.1:4321/>** in your browser.

- Override the port with `PORT=5000 npm run issues` (or `PORT=5000 node tools/issues-viewer/server.mjs`).
- Live reload updates the viewer automatically when files under `docs/` change.
- **Disk fallback (no server):** Open `tools/issues-viewer/index.html` directly from disk and choose the repository folder (or its `docs/` folder) to browse issues locally.

## Conventions

- **File naming:** `NNN-short-kebab-slug.md`, numbered sequentially from `001` without gaps. Never reuse an issue number. `TEMPLATE.md` is excluded from the issue list; `README.md` appears as the Overview index.
- **Template:** Copy [TEMPLATE.md](TEMPLATE.md) when creating a new issue or epic.
- **Title:** First `# ` heading formatted as `# NNN — Short Title`.
- **Meta line:** First line containing `**Status:**`, with fields separated by ` · `:
  ```markdown
  **Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day · **Depends on:** #001
  ```
  - **Status:** `Open`, `In Progress`, or `Completed` (`Done` and `Closed` also count as completed).
  - **Type:** `Slice` or `Epic` (epics are tracked separately and excluded from slice completion metrics).
  - **Journey:** Journey code from `docs/journeys.md` (or `n/a`).
  - **Effort:** Estimated effort in days (e.g., `1 day`, `2 days`, `0.5 days`).
  - **Depends on:** Comma-separated issue numbers (e.g., `#001, #002`) or `None`. Dependencies may also be listed in a `## Dependencies` section as Markdown links to numbered issues (e.g., `- [#001 — Title](001-slug.md)`).
- **Checklists:** Standard `- [ ]` / `- [x]` items are counted per issue and aggregated across slices.
- **Linked docs:** Relative links to `.md` files anywhere under `docs/` (such as `../project-brief.md`, `../specs/L2.md`, or sibling issues) open directly inside the viewer.

## Issue Index

| # | Title | Type | Status | Journey | Effort | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| — | *No numbered issues yet. Create the first issue from [TEMPLATE.md](TEMPLATE.md).* | — | — | — | — | — |
