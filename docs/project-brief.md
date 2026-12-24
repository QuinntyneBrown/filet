# filet (`filet.to`) — Project Brief

## Project Identity

| Field | Value |
| --- | --- |
| **Display Name** | `filet` |
| **Domain** | `filet.to` |
| **Repository Name** | `filet` |
| **Canonical Repository URL** | <https://github.com/QuinntyneBrown/filet> |
| **GitHub Visibility** | `public` |
| **Default Branch** | `main` |
| **Template Source** | `QuinntyneBrown/bozza` |
| **Anchor Postal Code** | `L5A 4E6` (Mississauga, Ontario — Cooksville, Hurontario & Dundas corridor and surrounding GTA west) |
| **Edition** | `filet-v1` |

---

## Supplied Brief (Preserved Verbatim)

> filet (filet.to) is a blazing-fast, unforgettable static web page dedicated to one obsession: helping salmon lovers near L5A 4E6 (Mississauga, Ontario — Cooksville, Hurontario & Dundas corridor and surrounding GTA west) find the absolute best price for the best salmon right now, and know exactly where to buy it. Named with a playful Italian spin (filet.to -> 'filetto'), the experience must look, feel, and read 10x better than a Super Bowl commercial: Milanese culinary editorial craft meets high-voltage visual storytelling, mouthwatering salmon art direction, effortless price clarity, and unmistakable Italian-Canadian fishmonger charm. Core features & journeys: (1) Catch of the Week Hero Spotlight showing today's #1 verified best salmon steal near L5A 4E6 with savings vs Mississauga median, cut & species badge, drive time, flyer expiry countdown, and one-tap directions; (2) Live Salmon Price Leaderboard across verified local grocers & fishmongers near L5A 4E6 (e.g. No Frills, FreshCo, Food Basics, T&T Supermarket, Oceans Fresh Food Market, Highland Farms, Costco, Adonis, Fortinos, Loblaws, Farm Boy, Metro, Sobeys, Whole Foods Square One, Starsky, BTrust, Yuan Ming, and local fishmongers — every store address, distance/drive time from L5A 4E6, price, cut, origin, and promo window verified from real sources, never invented); (3) Instant Normalized Unit-Price Switcher ($/lb, $/kg, $/100g) with tabular numerals plus a Price-Per-Kg Truth Calculator so supermarket flyer math tricks never fool a shopper again; (4) 'Il Taglio' (Filet Value Index) combining true $/kg price, cut & species quality (Wild Pacific Sockeye, Chinook/King, Coho, Fresh Atlantic Fillet skin-on/skinless, Sashimi/Sushi-Grade, Whole Dressed, Smoked/Lox, Frozen Value Packs), freshness verification date, and proximity to L5A 4E6; (5) Instant Filter & Sort Ribbon (species/cut, wild vs farmed, fresh vs frozen vs sashimi, max distance from L5A 4E6, store, sort by lowest $/kg, highest Filet Value Index, or closest drive); (6) Interactive L5A 4E6 Neighborhood Store Radar & Store Dossier Drawer showing drive/transit minutes, hours, seafood counter tips, Ontario Thursday flyer cycle dates, all current salmon offers at that store, and one-tap Google/Apple Maps directions; (7) Side-by-Side Deal Comparator (compare 2-3 offers on true cost per 170g serving, species quality, yield, and trip distance) + 'La Mia Lista' persistent localStorage butcher-ticket shortlist & shareable deal card; (8) Concise Salmon Cut, Species & Freshness Buyer's Guide + transparent 'Verified on <date>' source links and honest stale-flyer badges. Architecture & constraints: 100% static website (zero runtime backend server or database required; static deployable output ready for custom domain filet.to with CNAME/static hosting config and a reproducible static JSON price-catalog schema & refresh script). Built with Angular standalone components + signals (separate .ts/.html/.scss files, strict BEM CSS + CSS custom property design tokens, zero utility CSS frameworks in the repo app/mocks/design-system), full light & dark themes, responsive across 360px grocery-aisle mobile, 768px tablet, and 1280px+/1440px+ desktop, WCAG 2.2 AA accessible (verified contrast, keyboard navigation, reduced-motion support), Playwright Page Object Model E2E tests, and ATDD on every slice. 100% original branding, artwork, and copy.

---

## Brand & Creative Direction

- **Name & Wordplay:** `filet` at `filet.to` — playfully read as **"filetto"**, celebrating the GTA's vibrant Italian-Canadian culinary heritage alongside Mississauga's unmatched multicultural grocery corridor.
- **Editorial Standard:** Must look, feel, and read **10x better than a Super Bowl commercial** — combining Milanese culinary editorial craft, high-voltage visual storytelling, mouthwatering salmon art direction, effortless price clarity, and unmistakable Italian-Canadian fishmonger charm.
- **Originality:** 100% original branding, artwork, typography pairing, and editorial copy. Zero stock-template clichés or borrowed retailer branding assets.

---

## Target Users & Goals

1. **Cooksville & Mississauga Salmon Lovers (`L5A 4E6` corridor and GTA West):** Shoppers along Hurontario & Dundas, Square One, Dixie/Dundas, Burnhamthorpe, and surrounding Mississauga neighbourhoods looking for the best fresh, wild, sashimi-grade, smoked, or value-pack salmon right now.
2. **Grocery-Aisle Price Checkers (Mobile 360px):** Shoppers standing in front of a seafood counter who need an instant `$/lb` ↔ `$/kg` ↔ `$/100g` reality check and a quick comparison against nearby flyers.
3. **Weekly Flyer Planners (Desktop & Tablet):** Households planning their Ontario Thursday-to-Wednesday grocery run across discount, multicultural, specialty, and club stores, comparing cost per 170g serving and trip time before driving out.

---

## Scope

### In Scope (`filet-v1`)
- Single-purpose, 100% static web application deployed for `filet.to` focused exclusively on verified salmon deals near **`L5A 4E6`** (Mississauga, Ontario — Cooksville, Hurontario & Dundas corridor and GTA West).
- All 8 core features and user journeys: Catch of the Week Hero Spotlight, Live Salmon Price Leaderboard, Normalized Unit-Price Switcher (`$/lb`, `$/kg`, `$/100g`) & Price-Per-Kg Truth Calculator, `'Il Taglio'` Filet Value Index, Instant Filter & Sort Ribbon, Interactive `L5A 4E6` Neighborhood Store Radar & Store Fishmonger Dossier Drawer with Maps directions, Side-by-Side Deal Comparator & `'La Mia Lista'` `localStorage` shortlist with shareable deal card, and Salmon Cut/Species/Freshness Buyer's Guide with `Verified on <date>` provenance and stale-flyer transparency.
- Reproducible static JSON price-catalog schema, verified dataset, and refresh/validation script.
- Full light and dark themes, responsive design (`360px`, `768px`, `1280px+` / `1440px+`), WCAG 2.2 AA accessibility, complete interactive states (canonical shots A–F), and Playwright POM E2E + ATDD coverage.

### Out of Scope (`filet-v1`)
- Any runtime backend server, database, live scraper daemon, user authentication, or server-side persistence.
- E-commerce checkout, delivery fulfillment, paid retailer placements, or non-salmon grocery categories.
- Fabricated or unverified prices, store addresses, hours, distances, or promo windows.

---

## Core Features & User Journeys

### 1. Catch of the Week Hero Spotlight
- Showcases today's **#1 verified best salmon steal** near `L5A 4E6`.
- Displays normalized price, savings versus the Mississauga median, cut & species badge, verified drive time from `L5A 4E6`, Ontario flyer expiry countdown, and one-tap directions.

### 2. Live Salmon Price Leaderboard
- Covers verified local grocers and fishmongers near `L5A 4E6`, including:
  - No Frills, FreshCo, Food Basics, T&T Supermarket, Oceans Fresh Food Market, Highland Farms, Costco, Adonis, Fortinos, Loblaws, Farm Boy, Metro, Sobeys, Whole Foods Square One, Starsky, BTrust, Yuan Ming, and local Mississauga fishmongers.
- **Data Verification Policy:** Every store address, distance/drive time from `L5A 4E6`, price, cut, origin, and promo window **must be verified from real sources and never invented**.

### 3. Instant Normalized Unit-Price Switcher & Price-Per-Kg Truth Calculator
- Instant switching between `$/lb`, `$/kg`, and `$/100g` with aligned tabular numerals (`tabular-nums`) across the entire interface.
- Interactive **Price-Per-Kg Truth Calculator** that converts confusing supermarket flyer units (per-lb, per-100g, per-pack, per-fillet weight) into true `$/kg`, `$/lb`, and cost per 170g serving so flyer math tricks never fool a shopper.

### 4. `'Il Taglio'` (Filet Value Index)
- Composite score combining:
  - True normalized `$/kg` price
  - Cut & species quality tier (Wild Pacific Sockeye, Chinook/King, Coho, Fresh Atlantic Fillet skin-on/skinless, Sashimi/Sushi-Grade, Whole Dressed, Smoked/Lox, Frozen Value Packs)
  - Freshness verification date
  - Proximity (distance/drive time) to `L5A 4E6`

### 5. Instant Filter & Sort Ribbon
- Fast client-side filtering by:
  - Species / cut
  - Wild vs. farmed
  - Fresh vs. frozen vs. sashimi
  - Maximum distance from `L5A 4E6`
  - Store
- Instant sorting by:
  - Lowest `$/kg`
  - Highest `'Il Taglio'` Filet Value Index
  - Closest drive from `L5A 4E6`

### 6. Interactive L5A 4E6 Neighborhood Store Radar & Store Dossier Drawer
- Visual neighborhood radar anchored at `L5A 4E6` (Cooksville / Hurontario & Dundas).
- Slide-over / bottom-sheet **Store Fishmonger Dossier Drawer** displaying:
  - Drive and transit minutes from `L5A 4E6`
  - Store hours and verified street address
  - Practical seafood counter tips
  - Ontario Thursday flyer cycle dates
  - All current verified salmon offers at that store
  - One-tap Google Maps and Apple Maps directions

### 7. Side-by-Side Deal Comparator & `'La Mia Lista'` Shortlist
- **Side-by-Side Deal Comparator:** Compare 2–3 salmon offers head-to-head on true cost per 170g serving, species quality, yield, and trip distance.
- **`'La Mia Lista'` Butcher-Ticket Shortlist:** Persistent `localStorage` shortlist styled like an artisanal fishmonger ticket with a shareable deal card.

### 8. Salmon Cut, Species & Freshness Buyer's Guide + Verification Transparency
- Concise editorial guide explaining cuts, species (Sockeye, Chinook/King, Coho, Atlantic, Sashimi-grade, Whole Dressed, Smoked/Lox, Frozen packs), yield, and freshness cues.
- Transparent **`Verified on <date>`** timestamps with real source links on every offer, plus honest **stale-flyer warning badges** whenever a flyer window has lapsed or awaits refresh.

---

## Canonical Review Shots (`filet-v1`)

All design hill-climb iterations, HTML mocks, design-system verifications, and visual reviews must cover these six canonical shots:

- **A.** Super Bowl Hero & Catch of the Week Spotlight (desktop 1280px & phone 360px, light & dark).
- **B.** Live Salmon Price Leaderboard with $/lb · $/kg · $/100g Switcher, Filter Ribbon & Il Taglio Value Index.
- **C.** Interactive L5A 4E6 Mississauga Store Radar & Store Fishmonger Dossier Drawer with Directions.
- **D.** Price-Per-Kg Truth Calculator, Side-by-Side Deal Comparator & 'La Mia Lista' Butcher-Ticket Shortlist.
- **E.** Salmon Cut & Freshness Editorial Buyer's Guide + Freshness Verification & Flyer Expiry Transparency.
- **F.** Complete Interactive States: Empty/No-Matches, Loading Skeletons, Stale-Flyer Warning, Offline/Error & Focus Rings.

---

## Architecture & Technical Constraints

- **100% Static Website:** Zero runtime backend server and zero runtime database.
- **Custom Domain & Static Hosting:** Deployable static build ready for custom domain `filet.to`, including `CNAME` (`filet.to`) and static hosting configuration.
- **Reproducible Static Catalog:** Versioned static JSON price-catalog schema bundled with the static build, paired with a reproducible catalog refresh/validation script that verifies schema shape, unit math, verification dates, and flyer expiry states.
- **Frontend Stack:** Angular standalone components + Angular Signals (`signal`, `computed`, `linkedSignal`).
- **Component Structure:** One folder per component with strictly separate `.ts`, `.html`, and `.scss` files.
- **Styling Architecture:** Strict BEM CSS + CSS custom property design tokens. **Zero utility CSS frameworks** (no Tailwind CSS, UnoCSS, Bootstrap utilities, etc.) in `frontend/`, `docs/mocks/`, or `docs/design-system/`.
- **Theming & Responsiveness:** Full light and dark themes; responsive across `360px` grocery-aisle mobile, `768px` tablet, and `1280px+` / `1440px+` desktop with zero horizontal scroll.
- **Accessibility:** WCAG 2.2 AA compliant — verified foreground/background contrast in both themes, complete keyboard navigation, visible focus rings, ARIA semantics, and `prefers-reduced-motion` support.

---

## Testing, Quality & Success Criteria

- **ATDD on Every Slice:** Every feature slice starts from traceable L1/L2 requirements (`docs/specs/`) and an executable acceptance test verified RED on missing behavior before production code, then GREEN, refactored, and regression-checked.
- **Playwright Page Object Model (POM) E2E:** Browser journeys tested via Playwright with reusable Page and Component objects owning locators/actions and specs asserting visible outcomes across success, failure, and recovery flows. Zero fixed sleeps, skipped tests, or weakened assertions.
- **50-Round Design Hill-Climb:** Visual craft pushed through the 50-round aggressive Magic Patterns MagicOS hill-climb protocol under `docs/design-hill-climb/` before locking mocks, design system, and production UI.
- **Success Criteria:**
  1. A shopper near `L5A 4E6` identifies the #1 verified salmon deal and its true `$/kg` price within 3 seconds of page load on mobile (`360px`) or desktop (`1280px+`).
  2. Unit conversion (`$/lb`, `$/kg`, `$/100g`) and Truth Calculator math are 100% deterministic, accurate, and aligned with tabular numerals.
  3. Every displayed store, address, distance/drive time, offer, and promo window traces to a verified source with visible `Verified on <date>` provenance and honest stale-flyer labeling.
  4. All 6 canonical shots (A–F) pass WCAG 2.2 AA contrast, keyboard navigation, responsive layout, light/dark theme fidelity, and Playwright POM E2E verification on a 100% static production build ready for `filet.to`.
