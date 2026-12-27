# filet design system

> **Fonts are subset.** `assets/fonts/` holds only the English, French and Italian characters, price symbols and axis ranges filet uses, so the home route stays within its 100 KB font budget. After replacing a font file, run `npm run fonts:subset` (`tools/build/subset-fonts.ts`); add any new character to that script.

Extracted from [docs/mocks](../mocks/README.md) on 2026-12-26. Open [index.html](index.html) locally; no server is needed.

Example prices, stores and dates are copied from the mocks (release R01, dated 2026-12-24). They illustrate components and are not current offers.

## Foundations

| Page | Covers |
|---|---|
| [Color](foundations/color.html) | Ramps, roles, contrast |
| [Typography](foundations/typography.html) | Bodoni Moda and Archivo |
| [Spacing](foundations/spacing.html) | 4px scale |
| [Layout](foundations/layout.html) | Breakpoints and templates |
| [Elevation](foundations/elevation.html) | Shadows and z-order |
| [Shape](foundations/shape.html) | Radii and borders |
| [Motion](foundations/motion.html) | Durations and easing |
| [Iconography](foundations/iconography.html) | Icons and art |
| [Theming](foundations/theming.html) | Light, dark, tiers |
| [Responsive](foundations/responsive.html) | Behaviour by width |
| [Accessibility](foundations/accessibility.html) | WCAG 2.2 AA commitments |
| [Content](foundations/content.html) | Voice and numbers |

## Components

| Component | Variants | States | Source mocks |
|---|---|---|---|
| [Button](components/button.html) | Default, Primary, Quiet, Link style, Icon only | default, hover, focus, active, disabled | pages/home/default, pages/home/error, pages/leaderboard/no-results, dialogs/dossier/default |
| [Link](components/link.html) | Inline, External, Button look | default, hover, focus, active, disabled | pages/home/default, pages/leaderboard/default, dialogs/price-source/default |
| [Unit switcher (segmented control)](components/button-group.html) | Unit switcher | default, hover, focus, active, disabled, selected | pages/home/default, pages/home/unit-lb, pages/home/unit-100g |
| [Chip](components/chip.html) | Filter, In force, Zero results, Dock | default, hover, focus, active, disabled, selected | dialogs/filter-sheet/default, dialogs/filter-sheet/selected, pages/leaderboard/filtered |
| [Menu](components/menu.html) | Actions, Checkable | default, hover, focus, active, disabled, open | core set, unused in v1 |
| [Text field](components/text-field.html) | Decimal, Invalid, Read-only | default, hover, focus, active, disabled, invalid, read-only | pages/calculator/result-pack, pages/calculator/invalid, dialogs/manual-copy/default, pages/chat/empty |
| [Textarea](components/textarea.html) | Editable, Read-only | default, hover, focus, active, disabled, invalid, read-only | dialogs/manual-copy/default |
| [Select](components/select.html) | Ribbon, Field | default, hover, focus, active, disabled, invalid | pages/leaderboard/default, pages/calculator/result-pack |
| [Checkbox](components/checkbox.html) | Single, Group | default, hover, focus, active, disabled, checked, invalid | core set, unused in v1 |
| [Radio group](components/radio-group.html) | Vertical, Horizontal | default, hover, focus, active, disabled, checked, invalid | core set, unused in v1 |
| [Switch](components/switch.html) | Off, On | default, hover, focus, active, disabled, checked | core set, unused in v1 |
| [Form field](components/form-field.html) | With help, With error | default, hover, focus, active, disabled, invalid | pages/calculator/result-pack, pages/calculator/invalid |
| [Form layout](components/form-layout.html) | Two column row, Error summary | static or container | core set, unused in v1 |
| [Top bar](components/top-bar.html) | Site header | default, hover, focus, active, disabled, current | pages/home/default, pages/guide/default |
| [Sidebar navigation](components/sidebar-navigation.html) | Sidebar (core), Guide contents (v1) | default, hover, focus, active, disabled, current | pages/guide/default |
| [Tabs](components/tabs.html) | Underline | default, hover, focus, active, disabled, selected | core set, unused in v1 |
| [Breadcrumb](components/breadcrumb.html) | Two levels | default, hover, focus, active, disabled, current | core set, unused in v1 |
| [Pagination](components/pagination.html) | Numbered | default, hover, focus, active, disabled, current | core set, unused in v1 |
| [Skip link](components/skip-link.html) | Skip to prices | static or container | pages/home/default |
| [Footer](components/footer.html) | Site footer | static or container | pages/home/default |
| [Tab bar](components/tab-bar.html) | Five tabs | default, hover, focus, active, disabled, current | pages/home/default |
| [Filter ribbon and dock](components/dock.html) | Phone dock, Ribbon (768px and up) | default, hover, focus, active, disabled, pressed | pages/leaderboard/default, pages/home/default |
| [Card](components/card.html) | Facts card, Plain (core), Tail corner, Selected (core) | static or container | pages/home/default, pages/calculator/default |
| [Divider](components/divider.html) | Hairline, Ticket tear, Marble, Vertical | static or container | pages/home/default, pages/lista/default |
| [Container, grid and stack](components/container.html) | Grid, Stack, Cluster | static or container | pages/home/default |
| [Dialog](components/dialog.html) | Score, Not rated, Over its scrim | static or container | dialogs/score/default, dialogs/filter-sheet/default, dialogs/price-source/default, dialogs/manual-copy/default |
| [Drawer (store dossier)](components/drawer.html) | With offers, No published price | static or container | dialogs/dossier/default, dialogs/dossier/no-price, dialogs/dossier/loading |
| [Tooltip](components/tooltip.html) | Text | default, hover, focus, active, disabled, visible | core set, unused in v1 |
| [Table](components/table.html) | Default, Dense | default, hover, focus, active, disabled, selected | pages/compare/default |
| [List](components/list.html) | Interactive (core), Unpriced stores (v1) | default, hover, focus, active, disabled, selected | pages/leaderboard/default, pages/radar/default |
| [Description list](components/description-list.html) | Facts grid, Deal card sums | static or container | pages/home/default, pages/deal/default, dialogs/dossier/default |
| [Avatar (store initial)](components/avatar.html) | Initial | static or container | core set, unused in v1 |
| [Badge](components/badge.html) | Neutral, Good, Warning, Danger | static or container | pages/leaderboard/default, dialogs/dossier/expired |
| [Il Taglio score chip](components/score-chip.html) | Chip | default, hover, focus, active, disabled | pages/leaderboard/default, dialogs/score/default |
| [Toast](components/toast.html) | Success, Info, Warning, Danger | default, hover, focus, active, disabled, leaving | notifications/toast/success, notifications/toast/info, notifications/toast/warning, notifications/toast/danger, notifications/toast/stacked |
| [Banner and notice](components/banner.html) | Stale data, Offline, Storage, Inline notice | static or container | notifications/banner/stale, notifications/banner/warning, notifications/banner/storage, pages/guide/default |
| [Inline message](components/inline-message.html) | Hint, Error, Success | static or container | pages/calculator/invalid |
| [Progress bar](components/progress-bar.html) | Determinate, Success (core), Danger (core), Indeterminate (core), Score component (v1) | static or container | dialogs/score/default |
| [Spinner and scale dial](components/spinner.html) | Spinner, Scale dial (v1) | static or container | pages/home/loading |
| [Skeleton](components/skeleton.html) | Row, Composed, Weighing card (v1) | static or container | pages/leaderboard/loading, pages/home/loading, pages/radar/loading, pages/deal/loading |
| [Empty state](components/empty-state.html) | Compact, No matches | default, hover, focus, active, disabled | pages/compare/empty, pages/lista/empty, pages/leaderboard/no-results, pages/leaderboard/empty |
| [Error and not-found](components/error-page.html) | Not found, Load error, Offline, Different catalog version | default, hover, focus, active, disabled | pages/not-found/default, pages/home/error, pages/home/offline-at-load, pages/home/catalog-version-error |
| [Hero slab](components/hero-slab.html) | Hero slab, Without a saving | default, hover, focus, active, disabled | pages/home/default, pages/home/christmas-day, pages/home/boxing-day, pages/home/counter-price, pages/home/last-hour |
| [Price ledger](components/price-ledger.html) | Price ledger, Row opened | default, hover, focus, active, disabled | pages/leaderboard/default, pages/leaderboard/row-open, pages/leaderboard/sort-drive, pages/leaderboard/expired-shown |
| [Offer row](components/offer-row.html) | Offer row, Lapsed | default, hover, focus, active, disabled | dialogs/dossier/default, dialogs/dossier/expired |
| [Comparison table](components/comparison-table.html) | Comparison table, Two offers | default, hover, focus, active, disabled | pages/compare/default, pages/compare/two, pages/compare/expired-offer |
| [Verdict](components/verdict.html) | Verdict | static or container | pages/compare/default |
| [Store radar](components/store-radar.html) | Store radar, List, Key | default, hover, focus, active, disabled | pages/radar/default, pages/radar/focus-rings |
| [Lowest fillet strip](components/banco-strip.html) | Lowest fillet strip | default, hover, focus, active, disabled | pages/radar/default |
| [Truth Calculator result](components/truth-calculator.html) | Truth Calculator result, Edible yield | default, hover, focus, active, disabled | pages/calculator/result-pack, pages/calculator/result-yield, pages/calculator/result-fillets, pages/calculator/no-current-deal |
| [Butcher ticket](components/butcher-ticket.html) | Butcher ticket, Lapsed and unlisted | default, hover, focus, active, disabled | pages/lista/default, pages/lista/removed-undo, pages/lista/expired-and-unlisted, pages/lista/full |
| [Deal card](components/deal-card.html) | Deal card, Expired | default, hover, focus, active, disabled | pages/deal/default, pages/deal/copied, pages/deal/expired |
| [Price proof ticket](components/price-proof.html) | Price proof ticket, Expired, Member price | static or container | dialogs/price-source/default, dialogs/price-source/expired, dialogs/price-source/member-price, dialogs/price-source/anomaly, dialogs/price-source/no-proof-image |
| [Ask filet](components/chat-page.html) | Opening, conversation | model setup, basic search, thinking, price, comparison, guide, no match, expiry, error, retry | pages/chat/empty, pages/chat/default |
| [Cut chart](components/cut-chart.html) | Cut chart | default, hover, focus, active, disabled | pages/guide/default |
| [Lapsed counter card](components/lapsed-card.html) | Lapsed counter card | default, hover, focus, active, disabled | pages/home/empty, pages/home/lapsed-shown |
| [Sticker sum](components/sticker-sum.html) | Sticker sum, Invalid, Worked out | default, hover, focus, active, disabled | pages/home/error, pages/home/success, pages/home/invalid |

Catalog entries not extracted, because no mock uses them and they are not in the core set: accordion, combobox, slider, date picker, file upload, stepper, command palette, popover, stat, code block and timeline. Native `<details>` is used for the folded audit notes (see List).

## Patterns

| Pattern | Covers |
|---|---|
| [Forms](patterns/forms.html) | Calculator and sticker sum |
| [Feedback and loading](patterns/feedback.html) | Toast, banner, skeleton |
| [Empty and error states](patterns/empty-states.html) | Dead ends that help |
| [Navigation and page structure](patterns/navigation.html) | Header, tabs, sections |
| [Dialogs and overlays](patterns/dialogs.html) | Sheets and drawer |
| [Data tables and lists](patterns/tables.html) | Ledger and comparison |
| [Notifications](patterns/notifications.html) | What is shown when |
| [Content and tone](patterns/content.html) | How filet writes |

## Tokens

- [`tokens/tokens.css`](tokens/tokens.css): the source of truth (primitives, semantic roles, light and dark).
- [`tokens/tokens.json`](tokens/tokens.json): DTCG export generated from tokens.css.
- [`tokens/contrast-pairs.json`](tokens/contrast-pairs.json): the checked foreground/background pairs.
- [`assets/components.css`](assets/components.css): the product stylesheet, also used by every mock.

## Changelog

- 2026-12-27, v1.1. Added the Ask filet conversation, self-sizing composer, fifth navigation link, chat width and composer shadow. The speaking salmon is an original decoration shared by the opening screen and answers.

- 2026-12-26, v1.0. `docs/mocks/assets/ui.css` moved to `assets/components.css`; token values moved to `tokens/tokens.css`; fonts moved to `assets/fonts/`. `docs/mocks/assets/tokens.css` now only imports the system tokens, for the generated mock gallery.
- Renamed: `--space-5/6/7/8` to `--space-6/8/12/18` (number = multiples of 4; same pixels); `--radius-22/28/40/110` to `--radius-lg/xl/tail-card/tail-hero`. Values unchanged.
- 2026-12-26, v1.0.1. Expired and stale ledger badges gained the badge component's warning icon; the stale label reads "Stale — verified <date>" (L2-030.2). The content page's expiry example follows L2-004. No token or CSS change.

## Drift found in the mocks

| Mock | Issue | Resolution |
|---|---|---|
| assets/tokens.css | Colour tokens named by hash (`--color-shadow-2885` and seven others) | Renamed to the role they play (`--color-paper-*`, `--color-dock-shadow`, `--color-peach`) |
| assets/tokens.css | Spacing step numbers did not match multiples of 4; `--space-6` defined twice | Renumbered |
| assets/tokens.css | `--shadow-2`, `-3`, `-4` identical; `--shadow-1` none | 3 and 4 alias 2; kept |
| assets/ui.css | Canvas leftovers: unused `@property --tw-*` rules (utility-framework residue) | Removed |
| assets/ui.css | Raw `black` in masks, raw z-index numbers, a raw `0.9s` | Tokens (`--color-mask`, `--z-*`, `--duration-slow`) |
| assets/ui.css | Headings styled by `h1` only inside cards | Also match `h2`, so a card can sit inside a page that has its own `h1` |
| assets/ui.css | Off-grid component sizes (for example 5, 9, 69px) and many type sizes (11 to 156px) | Kept as `--size-*` and `--font-size-*`: snapping would change the locked design. Changing them needs a design round |
| assets/ui.css | Eight radii | Six general plus two signature corners; kept as the brand shape |
| assets/ui.css | No disabled or hover style for fields and inputs | Added from existing tokens (visible only on hover or when disabled) |
| all | Breakpoints 576/768/992/1200 differ from the skill default | Product values kept and documented |
| assets/ui.css | Hover or active looks the same as default on several controls | Documented as is; no new look invented beyond underline or tint hooks |
| pages/*/unit-* | Segments and some chips are links in the static files | The product uses buttons with `aria-checked` / `aria-pressed` |

## Open items

- The questions in the [mocks README](../mocks/README.md#open-questions) stay open (current nav item, per-row score).
- At 360 and 768px the sticky bars cover part of a row until scrolled (axe `target-size`, recorded with the designs).
- No manual screen reader pass has been done on these pages.
- Anatomy markers on component pages are numbered in a row above the example, not placed on each part.

## Verification

Issue 062, Dec 27, 2026. The 23 new states passed the mock checker and the 78 design pages (57 components and 8 patterns) passed the system checker, both with zero errors or warnings. The 79 contrast pairs passed in both themes. All 312 design page layouts at 360px and 1280px in light and dark fit without page overflow, broken images or browser errors.

Original inventory on 2026-12-26.

| Check | Result |
|---|---|
| Magic Patterns inventory against the mocks | 14 screens and 88 live states, none without a mock; mocks hold 16 screens, 112 states, each with 6 rendered screenshots |
| `check_design_system.py docs/design-system` | 77 pages (56 components, 8 patterns), 0 errors, 0 warnings |
| `check_contrast.py tokens/tokens.css` | 156 passed, 0 failed, 0 unresolved (78 pairs, both themes) |
| `check_mocks.py docs/mocks` | 16 screens, 112 mocks, 0 errors, 0 warnings |
| All 77 pages at 360 and 1280px, light and dark | No horizontal scroll, page errors, failed requests or broken images |
| Screenshots read by eye | Index, color, typography, button, dialog, price ledger, comparison table, dock, toast and dialogs pattern; the other pages had only the automated checks |
| Mocks before and after moving the stylesheet | 672 screenshots compared pixel by pixel; 33 differed. Those 33, shot again from both revisions with animations frozen, are identical |
