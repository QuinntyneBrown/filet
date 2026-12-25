# Definition of Done — filet (`filet.to`)

The bar every numbered issue in [docs/issues/](issues/README.md) clears before it is **Completed**. Do the eight steps in order. [AGENTS.md](../AGENTS.md) wins if this file and it disagree.

Mark a step that does not apply as `N/A — <reason>` in the issue. Never skip one silently. The checklist in [the issue template](issues/TEMPLATE.md) mirrors these steps.

Before starting, read every relevant `SKILL.md` in `.agents/skills/` and `.claude/skills/` ([AGENTS.md §6](../AGENTS.md)).

## 1. L1/L2 requirements added or updated

- Use `engineering-requirements`. Requirements live in `docs/specs/L1.md` and `docs/specs/L2.md`.
- Every L2 has testable acceptance criteria and a status. The issue links each L2 it delivers.

## 2. Journeys updated at start

- Record the journey, its effort and completion % in `docs/journeys.md` before building. Create the file if it does not exist yet.

## 3. Magic Patterns design confirmed (UI)

- Every affected screen, dialog and state exists in the `filet` MagicOS project registered in [docs/designs.md](designs.md). Never create a second project or use `legacy_*` tools.
- Specs decide behaviour; Magic Patterns decides look. Link the frame in the issue.

## 4. HTML mocks match the design (UI)

- Use `writing-html-mocks`. Cover every state, light and dark, at 360px, 768px and 1280px+, in `docs/mocks/`.
- Pure HTML, strict BEM and design tokens. No utility CSS, JSX or MagicOS boilerplate.

## 5. Design system updated (UI)

- Use `extracting-design-systems` for any new or changed component or token, in `docs/design-system/`.
- Contrast passes WCAG 2.2 AA in both themes.

## 6. Detailed design written

- Use `writing-software-design-documents`, in `docs/detailed-designs/<subsystem>/<feature>/`, before production code.

## 7. Acceptance tests written and failing, then passing; `npm test` green

Follow `implementing-incrementally`, one thin slice at a time ([AGENTS.md §6](../AGENTS.md)):

1. **Map** every acceptance criterion to an executable acceptance test annotated `// Traces to: L2-xxx`.
2. **RED:** run it before writing production code. It must fail on the missing behaviour, not on setup, import or build errors. Resolve unexpected passes and errors first.
3. **GREEN:** make the smallest coherent change that passes, and re-run.
4. **Refactor and regress:** run unit tests, build, contrast and mock checks (where applicable) and the E2E suite.

Browser journeys use Playwright against the running static app with the Page Object Model:

- Page and component objects own locators and actions; specs hold visible outcome assertions and no raw CSS or XPath selectors.
- Cover success, failure and recovery.
- No fixed sleeps, no skipped tests, no weakened assertions.

Components are Angular standalone with signals, one folder each with separate `.ts`, `.html` and `.scss`.

`npm test` must pass. A new test suite is added to `npm test` in the change that introduces it.

Report for each slice: criterion ID, test path, exact commands, RED evidence, GREEN evidence and regression evidence. Explain any non-browser exemption.

## 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

- Set each L2 to Implemented or Partial (say what is missing). Bring journeys to final effort and %.
- Set the issue to `**Status:** Completed`, tick its checklist and its epic, and update [the issue index](issues/README.md).
- Stage only this task's files. Fetch and rebase, run the required checks on the exact revision, push without force, and verify `origin/main` equals or contains the full commit SHA ([AGENTS.md §8](../AGENTS.md)).
- Deploying is not part of done.

## Data integrity (every step)

Never invent a price, store, hour, distance, promo window, score or test result. Every offer shows `Verified on <date>` with a source link, and expired or unverified windows show an honest warning ([AGENTS.md §1](../AGENTS.md)).
