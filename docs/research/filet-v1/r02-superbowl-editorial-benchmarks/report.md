# R02 · Super Bowl & Global Culinary Design Benchmarks

**Edition:** `filet-v1` · **Brand:** `filet` (`filet.to` / *"filetto"*)  
**Anchor Postal Code:** `L5A 4E6` — *2091 Hurontario St, Mississauga, ON (Cooksville / Hurontario & Dundas corridor)*  
**Verification Date:** **Thursday, December 24, 2026** (`2026-12-24`, live Playwright Chromium 1.66.1 audit)  
**Interactive Comparison Board:** [benchmark-wall.html](benchmark-wall.html) *(pure HTML + strict BEM + semantic tokens, light & dark themes, lightbox)*  
**Visual Benchmark Wall PNG:** [benchmark-wall-summary.png](benchmark-wall-summary.png)  
**Verified DOM Telemetry Dataset:** [benchmark-metrics.json](benchmark-metrics.json)  
**Proof Screenshots:** [screenshots/](screenshots/) *(24 visually inspected Playwright PNGs: 12 sites × 1280px desktop & 360px mobile)*

---

## 1. Executive Summary

To make **filet** (`filet.to`) look, feel, and read **10× better than a Super Bowl commercial** — fusing **Milanese culinary editorial craft**, **high-voltage seafood art direction**, **effortless price-per-kg clarity**, and **Italian-Canadian fishmonger charm** — we probed **20 world-class global websites** live on **December 24, 2026**, selected **12 unobstructed category champions**, captured **24 verified Playwright screenshots** at exact **`1280×800` desktop** and **`360×800` grocery-aisle mobile** viewports, and extracted real computed DOM typography, layout, navigation, and color telemetry.

![R02 Global Culinary & Editorial Design Benchmark Wall](benchmark-wall-summary.png)

### Key Measured Benchmarks (`2026-12-24`)

| Benchmark Dimension | Measured Result Across 12 Primary Sites | Direct Implication for `filet` (`filet.to`) |
| --- | --- | --- |
| **Live Sites Verified / Screenshots** | **12 live champions · 24 visually inspected PNGs** *(+8 supplementary/gated sites logged transparently)* | Zero fabricated layouts, zero mocked screenshots, zero anti-bot bypass |
| **Median Display : Body Scale Ratio** | **`3.00×`** *(range `0.60×`–`4.50×` across 11 DOM-text sites; `1.50×`–`4.50×` excluding Formafantasma's inverted monograph; top 6 average **`3.39×`**)* | Hero price (`$8.88/lb` · `$19.58/kg`) and editorial headline must hit **`3.2×`–`4.0×`** over 16px body |
| **Dominant Light Surface Palette** | **5 of 8 culinary/luxury consumer leaders** *(5 of 12 overall)* reject clinical `#FFFFFF` for warm paper/stone (`#FFFCF3`, `#F5F0EC`, `#FCFBF6`, `#F6E6D9`, `#FFFEF2`) | Anchor `filet` light mode on warm Milanese travertine parchment (`#FAF7F2` / `#F5F0E8`) so terracotta-salmon hues look edible |
| **Typographic Pairing Pattern** | **8 of 12** pair an expressive editorial serif (`Recoleta`, `ITC Garamond Condensed`, `Exposure`, `Lora`, `Kinfolk Serif`, `Zapf Humanist`, `Advercase`, `Times`) with a crisp sans or tabular mono (`SourceCodePro`, `GT Alpina Typewriter`) | Pair high-contrast Milanese editorial serif display + clean geometric sans + strict `font-variant-numeric: tabular-nums` numerals |
| **Median Desktop Header Height** | **`57.5 px`** *(`58 px` rounded; quiet range `41–76 px`; Kinfolk `54 px`, Apple `44 px`, Formafantasma `41 px`)* | Keep top navigation ≤ `60 px`, capped at 4–5 items, freeing immediate viewport height for Catch of the Week |
| **Mobile `360px` Overflow Integrity** | **`12 / 12` (`100%`) hold exact `scrollWidth === 360px`** | Zero horizontal scroll is non-negotiable table stakes; real mobile differentiation comes from native framing & zero colliding floating widgets |

---

## 2. Capture Methodology, Viewport Contract & Transparent Exclusion Log

### Live Playwright Capture Contract
Every primary benchmark screenshot and DOM metric was captured deterministically via headless **Playwright Chromium `1.66.1`** on **2026-12-24**:
- **Desktop Viewport:** `1280×800` at `1×` DPR (`fullPage: false` above-the-fold first-3-second frame).
- **Mobile Viewport:** `360×800` at `2×` DPR (`720×1600` physical PNG, `isMobile: true`, `hasTouch: true`) matching `filet.to`'s grocery-aisle mobile target.
- **Telemetry Extraction:** Real `window.getComputedStyle()`, `document.fonts` loaded-face inspection, `getBoundingClientRect()` above-the-fold heading/header/media ratios, and exact `document.documentElement.scrollWidth` overflow checks.
- **Standard UI Banner Handling:** Where a standard cookie notice or promotional modal obscured the initial viewport (`Kvarøy Arctic`, `Formafantasma`, `Graza`, `Apple`, `Stripe`, plus supplementary `Sitka Seafood`), normal visible `"Decline"` / `"OK"` / `"Allow selection"` / `"Reject All"` / `"Close"` buttons were clicked — exactly as a real visitor does. Every dismissed selector is logged in [benchmark-metrics.json](benchmark-metrics.json).
- **Zero Anti-Bot Bypass:** Sites returning HTTP 403 or anti-bot browser challenges were immediately excluded and documented honestly below.

### Transparent Log of Supplementary Audited & Excluded Sites (8 Candidates)

| Site | URL | Outcome (`2026-12-24`) | Exact Reason & Editorial Lesson Retained |
| --- | --- | --- | --- |
| **Sitka Seafood Market** | <https://sitkaseafoodmarket.com/> | Audited supplementary (`HTTP 200`, `H1 68.9px`, `0px` mobile overflow) | Captured cleanly, but first-load rendered a full-viewport `"FREE SHRIMP FOR A YEAR & MORE!"` email interstitial blocking the fisherman hero — logged as **Anti-Pattern C04** for `filet.to` to annihilate. |
| **Bona Furtuna** | <https://bonafurtuna.com/> | Audited supplementary (`HTTP 200`, `63px` crimson serif, `0px` mobile overflow) | Strong Italian Carrara-marble editorial aesthetic, but a sticky left-edge `"GET 15% OFF"` vertical tab clipped directly into hero food photography at `360px`. |
| **Osteria Francescana** | <https://osteriafrancescana.it/> | Audited supplementary (`HTTP 200`, `30px` display, `0px` mobile overflow) | Refined dark charcoal Italian gallery luxury with crimson `BOOK` CTA; persistent lower-left cookie card obscured hero framing on automated load. |
| **MICHELIN Guide Ontario** | <https://guide.michelin.com/ca/en/ontario/toronto/restaurants> | **Excluded (`HTTP 403`)** | CloudFront blocked automated Chromium (`"ERROR: The request could not be satisfied"`). Respected access boundary without bypass. |
| **Noma** | <https://noma.dk/> | **Excluded (`HTTP 403`)** | Returned `"Checking your browser..."` anti-bot challenge. Respected boundary without bypass. |
| **Awwwards Food & Drink** | <https://www.awwwards.com/websites/food-drink/> | **Excluded (`HTTP 403`)** | Returned HTTP 403 anti-bot challenge. Respected boundary without bypass. |
| **Eataly Canada** | <https://www.eataly.ca/> | **Excluded (`ERR_HTTP2_PROTOCOL_ERROR`)** | Headless Chromium HTTP/2 transport reset; substituted live **Eataly** flagship portal (<https://www.eataly.com/>) cleanly. |
| **Pasticceria Marchesi 1824** | <https://www.pasticceriamarchesi.com/en.html> | **Excluded (`ERR_HTTP2_PROTOCOL_ERROR`)** | Headless Chromium HTTP/2 transport reset; Milanese heritage gastronomy covered directly by **Peck Milano (1883)** and **Formafantasma (Milano)**. |

---

## 3. Master Quantitative Telemetry Matrix (12 Primary Live Benchmarks)

All measurements below come verbatim from [benchmark-metrics.json](benchmark-metrics.json) captured on **2026-12-24**:

| # | Benchmark | Archetype | Verified URL | Display Font (Computed) | Body Font (Computed) | Desktop H1 / Body (`Ratio`) | Mobile `360px` H1 | Desktop Nav `H` (`Links`) | Fold Media | Ground Hex | Score | Proofs (`1280` · `360`) |
| ---: | --- | --- | --- | --- | --- | --- | ---: | --- | ---: | --- | ---: | --- |
| **01** | **Fishwife** | Seafood Storytelling | [eatfishwife.com](https://eatfishwife.com/) | `Recoleta` (`500`, `1.0` lh) | `Recoleta` / `Albert Sans` | `48px / 16px` (**`3.00×`**) | `30px` | Fluid (`7` pills) | `82%` | `#fffcf3` | **9.4** | [1280](screenshots/01-fishwife-1280.png) · [360](screenshots/01-fishwife-360.png) |
| **02** | **Kvarøy Arctic** | Luxury Salmon Purveyor | [kvaroyarctic.com](https://www.kvaroyarctic.com/) | *Image-baked* (`Montserrat`/`Poppins`) | `sans-serif` (`18px`) | `Img / 18px` (*`N/A`*) | *Image* | `111px` (`10`) | `84%` | `#ffffff` | **7.9** | [1280](screenshots/02-kvaroy-arctic-1280.png) · [360](screenshots/02-kvaroy-arctic-360.png) |
| **03** | **Peck Milano** | Milanese Gastronomy (1883) | [peck.it/en](https://peck.it/en/) | `Raleway` (`900`, `-1px` trk) | `Raleway` (`16px`) | `32px / 16px` (**`2.00×`**) | `32px` | `58px` (`12`) | `70%` | `#ffffff` | **8.6** | [1280](screenshots/03-peck-milano-1280.png) · [360](screenshots/03-peck-milano-360.png) |
| **04** | **Eataly** | Italian Market Hall | [eataly.com](https://www.eataly.com/) | `Lora` (`600`) | `Hanken Grotesk` (`16px`) | `24px / 16px` (**`1.50×`**) | `24px` | `72px` (`2` + search) | `20%` tile | `#f5f0ec` | **9.1** | [1280](screenshots/04-eataly-1280.png) · [360](screenshots/04-eataly-360.png) |
| **05** | **Formafantasma** | Milanese Design Studio | [formafantasma.com](https://formafantasma.com/) | `Times` (`18px` cap / `30px` text) | `Times` (`29.6px`) | `18px / 30px` (*`0.60×`*) | `15.7px` *(22.4px text)* | `41px` (`3`) | `0%` | `#ffffff` / `#121212` | **8.8** | [1280](screenshots/05-formafantasma-1280.png) · [360](screenshots/05-formafantasma-360.png) |
| **06** | **Brightland** | Culinary Art Direction | [brightland.co](https://brightland.co/) | `Advercase` (`300`, `+0.5px`) | `CircularXXWeb` (`16px`) | `54px / 16px` (**`3.38×`**) | `32px` | `63px` (`8`) | `60%` | `#ffffff` | **9.4** | [1280](screenshots/06-brightland-1280.png) · [360](screenshots/06-brightland-360.png) |
| **07** | **Flamingo Estate** | Tactile Luxury Editorial | [flamingoestate.com](https://flamingoestate.com/) | `Exposure VAR` (`400`, `1.0` lh) | `Maison Neue` (`14px`) | `44px / 14px` (**`3.14×`**) | `22px` | `54px` (`5`) | `82%` | `#fcfbf6` | **9.4** | [1280](screenshots/07-flamingo-estate-1280.png) · [360](screenshots/07-flamingo-estate-360.png) |
| **08** | **Graza** | High-Voltage Culinary | [graza.co](https://www.graza.co/) | `ITC Garamond Condensed` (`-2.16px`) | `GT Alpina Typewriter` (`16px`) | `72px / 16px` (**`4.50×`**) | `72px` | Fluid (`6`) | `100%` | `#f6e6d9` | **9.4** | [1280](screenshots/08-graza-1280.png) · [360](screenshots/08-graza-360.png) |
| **09** | **Aesop** | Architectural Parchment | [aesop.com](https://www.aesop.com/) | `Zapf Humanist` (`400`) | `SuisseIntl` (`12px`) | `31px / 12px` (**`2.58×`**) | `25px` | `57px` (`17`) | `68%` | `#fffef2` | **9.1** | [1280](screenshots/09-aesop-1280.png) · [360](screenshots/09-aesop-360.png) |
| **10** | **Kinfolk** | Editorial Magazine Craft | [kinfolk.com](https://www.kinfolk.com/) | `Kinfolk-Serif-Deck` (`-0.4px`) | `Kinfolk-Serif-Text` (`18px`) | `40px / 18px` (**`2.22×`**) | `25px` | `54px` (`2` + menu) | `100%` | `#ffffff` | **9.5** | [1280](screenshots/10-kinfolk-1280.png) · [360](screenshots/10-kinfolk-360.png) |
| **11** | **Apple** | Super Bowl Magnetism | [apple.com](https://www.apple.com/) | `SF Pro Display` (`600`, `-0.28px`) | `SF Pro Text` (`17px`) | `56px / 17px` (**`3.29×`**) | `32px` | `44px` (`13`) | `86%` | `#ffffff` / `#e8f6ff` | **9.6** | [1280](screenshots/11-apple-1280.png) · [360](screenshots/11-apple-360.png) |
| **12** | **Stripe** | Precision Numerical Craft | [stripe.com/en-ca](https://stripe.com/en-ca) | `sohne-var` (`300`, `-0.96px`) | `sohne-var` + `SourceCodePro` | `48px / 16px` (**`3.00×`**) | `34px` | `76px` (`7`) | `80%` | `#ffffff` | **9.5** | [1280](screenshots/12-stripe-1280.png) · [360](screenshots/12-stripe-360.png) |

---

## 4. Site-by-Site Editorial Autopsy (Desktop `1280px` & Mobile `360px`)

### 01 · Fishwife — *Seafood Storytelling & Joyful Color Tension* (`9.4 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/01-fishwife-1280.png) · [360px Mobile](screenshots/01-fishwife-360.png) · <https://eatfishwife.com/>
- **Why the First 3 Seconds Hit:** Fishwife refuses timid "grocery blue" seafood tropes. A blazing crimson tabletop (`#C6132B`) and cobalt ribbon frame an overhead tin assortment while the typography sits safely inside a crisp butter-cream card (`#FFFCF3`) bordered in hairline ink (`1px solid #010101`). `Recoleta` at `48px / 48px` (`1.0` tight leading, `3.00×` body ratio) feels warm, tactile, and joyful; the butter-yellow pill CTA (`#FDCD62`, `70px` radius) pops instantly without fighting the photograph.
- **Mobile `360px` Reality Check:** Stacking the cream card above the overhead tin preserves legibility and 0px overflow — *however*, live capture exposed two flaws: (1) their scrolling top recall ticker collides into the pause/nav arrows on the right, and (2) three stacked nav pill rows push the hero lower than needed.
- **Translate for `filet.to` (Shots A, E):** Place `filet`'s Catch of the Week price card (`$8.88/lb · $19.58/kg`) on a warm parchment editorial slab with crisp ink borders beside expressive original salmon illustration/art direction — maximum color energy *and* effortless WCAG AAA text contrast simultaneously. Never copy Fishwife's artwork or stacked mobile pill bars.

### 02 · Kvarøy Arctic — *Macro Fresh Salmon Art Direction & Contrast Warning* (`7.9 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/02-kvaroy-arctic-1280.png) · [360px Mobile](screenshots/02-kvaroy-arctic-360.png) · <https://www.kvaroyarctic.com/>
- **Why the First 3 Seconds Hit (and Where It Breaks):** Visually, Kvarøy's `84%`-viewport macro photograph of twin fresh Atlantic salmon fillets glistening on crushed ice creates immediate visceral appetite — the clean fat marbling against cold blue-gray ice (`#F16A37` on `#B6CADB`) is textbook color temperature tension. Yet DOM telemetry revealed a fatal engineering defect: **`heroHeading: null`**. `"UNMATCHED TASTE. UNFORGETTABLE TEXTURE."` is **rasterized directly inside the carousel image**, producing zero semantic `<h1>`, weak white-on-ice contrast on desktop, and a cramped mobile hero where the `<` and `>` carousel chevrons stamp across the salmon fillets directly beneath the thin white-on-ice headline at `360px`!
- **Translate for `filet.to` (Shots A, E):** Channel that cold-ice vs luminous-salmon warmth tension in `filet`'s original art direction and color system (warm salmon-terracotta `#B23718` against cold fjord slate `#0C1D29`), while rendering **100% live semantic HTML typography** over controlled contrast surfaces — never baked image text, never auto-advancing carousels.

### 03 · Peck Milano — *Milanese Heritage Gastronomy Since 1883* (`8.6 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/03-peck-milano-1280.png) · [360px Mobile](screenshots/03-peck-milano-360.png) · <https://peck.it/en/>
- **Why the First 3 Seconds Hit:** Peck is Milan's actual 1883 gastronomic temple, and its desktop hero nails architectural Milanese authority: a full-bleed silver-tray photograph pierced cleanly across its lower boundary by a razor-sharp `0px`-radius crimson heritage bar (`#AF0019`) set in `Raleway 900` (`32px`, `-1px` tracking) with a stark white `0px`-corner CTA (`CHRISTMAS MENU`). No mushy drop shadows, no rounded SaaS fluff — pure Milanese print precision.
- **Mobile `360px` Reality Check:** Blindly center-cropping the desktop photograph on `360px` turned the hero image into a blurry metallic corner of a silver tray while pushing the red headline bar low; meanwhile the top desktop bar carries 12 visible items plus emoji holiday banners.
- **Translate for `filet.to` (Shots A, B, C):** Adapt Peck's **architectural overlapping crimson/terracotta heritage band** with sharp `0px`–`4px` editorial geometry (`"L5A 4E6 · Verified Live Dec 24"`) and disciplined white-on-terracotta authority — paired with **dedicated `360px` focal framing** so mobile never crops into empty chrome.

### 04 · Eataly — *Italian Market Hall & Best-in-Class `360px` Bento* (`9.1 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/04-eataly-1280.png) · [360px Mobile](screenshots/04-eataly-360.png) · <https://www.eataly.com/>
- **Why the First 3 Seconds Hit:** Eataly replaces sterile white with warm travertine stone (`#F5F0EC`), deep espresso ink (`#231917`), and a dark roasted-umber utility strip (`#451A07`). Instead of one bloated banner, an asymmetric editorial bento pairs one warm lead story with four clean food tiles (`Restaurants`, `Shop Online`, `Classes`, `Store Events`) set in `Lora 600` over subtle bottom-edge dark scrims.
- **Mobile `360px` Excellence (`9.5 / 10`):** Eataly's `360px` layout is a masterclass in grocery-aisle scannability: slim masthead -> pill search bar -> full-width lead tile -> **2×2 compact category tiles** -> `"More to Explore"` peeking horizontally at the fold bottom. Zero popups, zero overflow, immediate orientation.
- **Translate for `filet.to` (Shots B, C, D):** Borrow Eataly's warm travertine + espresso ink ground and `1 + 2×2` mobile bento rhythm for quick cut/category jumps and neighborhood counter scanning — while cranking up typographic scale well past Eataly's modest `1.50×` (`24px / 16px`) tile headings so `#1 Catch of the Week ($8.88/lb · $19.58/kg)` dominates immediately.

### 05 · Formafantasma (Milano) — *Radical Milanese Editorial Studio Restraint* (`8.8 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/05-formafantasma-1280.png) · [360px Mobile](screenshots/05-formafantasma-360.png) · <https://formafantasma.com/>
- **Why the First 3 Seconds Hit:** Milan's internationally acclaimed design studio strips web UI down to pure Italian monograph architecture: **only 3 top nav links** (`STUDIO · WORKS · UPCOMING`), `41px` header height, `0%` decorative hero media, classic Venetian serif (`Times` at monumental `29.6px` reading scale!), numbered chapter indexing (`1 Studio` / `1.1 – Profile`), and **>70% fearless negative space**. Even bolder, Formafantasma flips automatically into a deep obsidian `#121212` monograph on mobile!
- **Accessibility Defect Caught Live:** On Formafantasma's dark `#121212` mobile screen, the blue navigation links (`STUDIO · WORKS · UPCOMING`) fail WCAG AA contrast (`< 3.0:1`), proving why dark-mode link tokens must shift luminance upward!
- **Translate for `filet.to` (Shots E, F):** Bring Formafantasma's numbered Milanese monograph cadence (`01 Fresh Atlantic` · `02 Wild Pacific` · `03 Sashimi-Grade`) and radical negative space to **Shot E (Salmon Cut & Freshness Buyer's Guide)**, while strictly enforcing **WCAG 2.2 AA ≥ 4.5:1** contrast across both light and dark link tokens.

### 06 · Brightland — *Sunlit Culinary Art Direction & Immediate Trust Ribbon* (`9.4 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/06-brightland-1280.png) · [360px Mobile](screenshots/06-brightland-360.png) · <https://brightland.co/>
- **Why the First 3 Seconds Hit:** Brightland achieves a textbook **`3.38×`** display-to-body scale (`Advercase 54px light` over `CircularXXWeb 16px`), luminous warm-oak editorial food photography (fresh cherry tomatoes + matte ivory ceramic bottles), and a sharp `0px`-radius pure white CTA button (`SHOP THE SET →`) that cuts cleanly against warm wood. Best of all, anchored *directly* beneath the hero fold sits a single-line trust bar (`★★★★★ 4.9/5 Reviews · California's Finest Olive Oil · Fast, Free Shipping`), followed immediately by the next section heading (`Oils & Vinegars`) peeking above `800px`!
- **Mobile `360px` Reality Check (`9.4 / 10`):** Centered eyebrow -> crisp 2-line serif (`32px`) -> full-width crisp white CTA -> vertical basket photo. Only blemish: a bright blue third-party accessibility overlay widget floating at bottom-right.
- **Translate for `filet.to` (Shots A, E):** Adopt Brightland's exact above-the-fold architectural rhythm: warm culinary hero -> `3.4×` serif claim -> razor-crisp primary CTA -> **1-row verification trust ribbon** (`Verified Thu Dec 24, 2026 · 26 L5A 4E6 Stores Audited · Zero Fabricated Prices`) -> Leaderboard peeking cleanly at the bottom edge. Build WCAG 2.2 AA natively — zero third-party accessibility badges.

### 07 · Flamingo Estate — *Inset Architectural Hero Window & Tactile Card Peek* (`9.4 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/07-flamingo-estate-1280.png) · [360px Mobile](screenshots/07-flamingo-estate-360.png) · <https://flamingoestate.com/>
- **Why the First 3 Seconds Hit:** Rather than slamming edge-to-edge full-bleed imagery straight into the browser frame, Flamingo Estate floats its rich botanical-green and gold-candlelight hero inside a generous warm alabaster (`#FCFBF6`) gallery margin with soft architectural corners (`~16px` radius). `Exposure VAR` serif (`44px / 44px`, `3.14×` ratio) pairs with deep forest-sage body ink (`#45523E`, `Maison Neue`) and a clean white pill CTA. On mobile `360px`, `"MOST LOVED"` product cards peek invitingly beneath the rounded hero frame!
- **Mobile `360px` Reality Check:** Two floating bottom-right third-party bubbles (chat widget + blue accessibility icon) overlap directly onto the right-hand product card!
- **Translate for `filet.to` (Shots A, C, D):** Use Flamingo Estate's warm alabaster outer frame (`#FAF7F2`) + inset framed Hero Spotlight card so the desktop screen feels like an art-directed Milanese print spread, and let the `#2` and `#3` leaderboard steals peek cleanly at the bottom of the `360px` viewport — with **zero floating corner widgets**.

### 08 · Graza — *High-Voltage `4.50×` Scale, Typewriter Utility & Electric Tension* (`9.4 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/08-graza-1280.png) · [360px Mobile](screenshots/08-graza-360.png) · <https://www.graza.co/>
- **Why the First 3 Seconds Hit:** Graza recorded the **highest typographic scale contrast in our entire 12-site study: `4.50×` desktop (`72px / 16px`) and `4.80×` mobile (`72px / 15px`)** using `ITC Garamond Condensed` (`-2.16px` tight tracking, `1.0` leading) paired with **`GT Alpina Typewriter` monospace** for navigation (`Cart [0]`) and labels! Moody low-key table lighting makes the warm cream headline (`#FFF4EC`) and electric chartreuse pill CTA (`#D9E021`) detonate off the screen within 0.5 seconds.
- **Mobile `360px` Defect Caught Live:** Look directly at [08-graza-360.png](screenshots/08-graza-360.png) — at `360px`, a round cookie icon on the bottom-left AND a purple accessibility circle on the bottom-right collide *straight onto both ends of the primary `SHOP NOW` button*!
- **Translate for `filet.to` (Shots A, D):** Borrow Graza's **condensed editorial display + typewriter monospace counter motif** (`La Mia Lista [3]` butcher-ticket pill, tabular weight/unit tags, dramatic `3.5×–4.5×` hero price impact) and dark moody editorial photography direction — while enforcing a **strict zero-floating-widget policy** at `360px`.

### 09 · Aesop — *Warm Vellum `#FFFEF2`, Hairline Craft & Apothecary Calm* (`9.1 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/09-aesop-1280.png) · [360px Mobile](screenshots/09-aesop-360.png) · <https://www.aesop.com/>
- **Why the First 3 Seconds Hit:** Aesop invented the modern tactile luxury web vocabulary: warm vellum `#FFFEF2` canvas, dark amber-glass architectural photography, refined `Zapf Humanist` (`31px`, `2.58×` ratio) paired with `SuisseIntl`, and an unmistakable **`0px`-corner `1px` hairline ghost CTA** (`Explore Gift Kits  →`) with generous interior padding and directional arrow alignment. Everything feels unhurried, scholarly, and trustworthy.
- **Defects Caught Live:** Desktop navigation carries **17 visible top-level items** (way too noisy for a focused utility), base body text shrinks to a fragile **`12px`**, and on `360px` mobile the top announcement ticker clips mid-word while the previous carousel slide edge bleeds on the left.
- **Translate for `filet.to` (Shots C, D, E):** Channel Aesop's **warm vellum surface, `1px` hairline dividers, directional arrows (`→`), and apothecary-label key/value formatting** directly into **Shot C (Store Fishmonger Dossier Drawer)** and **Shot D (`'La Mia Lista'` Butcher-Ticket Shortlist)** — while maintaining a minimum `15px–16px` readable body floor and ≤5 nav items.

### 10 · Kinfolk — *Peak Global Editorial Negative Space & `360px` Pacing* (`9.5 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/10-kinfolk-1280.png) · [360px Mobile](screenshots/10-kinfolk-360.png) · <https://www.kinfolk.com/>
- **Why the First 3 Seconds Hit:** Kinfolk proves that **restraint is the loudest signal of luxury**. A razor-thin `54px` masthead holds ONLY the tracked serif wordmark on the left and a minimal 2-bar menu glyph on the right. Below it, custom `Kinfolk-Serif-Deck` (`40.1px`, `-0.4px` tracking) frames one centered floating print cover over vast white negative space, anchored by a quiet `Buy | Read` micro-bar.
- **Mobile `360px` Perfection (`9.7 / 10`):** On a `360px` phone, Kinfolk inserts a razor-clean editorial edition rail (`Buy   1 / 16   Read`) directly above a dramatic blue-linen textile portrait (`SHEILA HICKS`) — zero clutter, effortless vertical rhythm, 0px overflow.
- **Translate for `filet.to` (Shots A, E):** Adopt Kinfolk's ultra-quiet masthead discipline and crisp `360px` edition bar (`L5A 4E6 · Thu Dec 24 · 19 Priced`) while pairing its negative space with immediate numeric payoff above the fold so shoppers read `$8.88/lb ($19.58/kg)` in under 2 seconds.

### 11 · Apple — *Unrivaled Super Bowl First-3-Second Product Magnetism* (`9.6 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/11-apple-1280.png) · [360px Mobile](screenshots/11-apple-360.png) · <https://www.apple.com/>
- **Why the First 3 Seconds Hit (`9.8 / 10` First-3s Score):** Apple remains the global gold standard for **zero-friction single-focal-point choreography**. A compact `44px` translucent header (`rgba(245,245,247,0.8)`) and 1-line time-bound holiday strip (`now through 12.24`) give way to ONE massive visual centerpiece floating in breathing room, ONE tight 2-line display claim (`SF Pro Display 56px / 60px`, `600`, `-0.28px` tracking, **`3.29×`** scale ratio), ONE calm subline, and ONE decisive pill CTA (`#0071E3`). On `360px` mobile (`9.8 / 10`), the second hero (`iPhone`) peeks cleanly into the bottom 200px, inviting scroll without a single awkward wrap or collision.
- **Translate for `filet.to` (Shots A, F):** Import Apple's **ruthless structural hierarchy** (1 hero focal point, `44–56px` calm header, tight 2-line claim, 1 primary CTA, deliberate scroll-peek cadence) — while completely replacing Apple's cold tech-blue aesthetic with warm Milanese culinary warmth (travertine stone, terracotta-salmon, and deep fjord slate).

### 12 · Stripe — *Precision Numerical Storytelling, Tabular Telemetry & Hairline Grids* (`9.5 / 10`)
- **Live Proofs:** [1280px Desktop](screenshots/12-stripe-1280.png) · [360px Mobile](screenshots/12-stripe-360.png) · <https://stripe.com/en-ca>
- **Why the First 3 Seconds Hit:** Stripe solves the exact second half of `filet.to`'s challenge — **making live numerical comparison and unit math look museum-worthy**. Right above its `48px` `sohne-var` (`300` light, `-0.96px` tracking, `3.00×` scale) display headline sits a single quiet live monospace readout in `SourceCodePro`: **`Global GDP running on Stripe: 1.77168981%`**. Faint `1px` architectural vertical column lines run subtly down the page like Swiss grid paper, anchoring crisp `4px`-radius buttons and an ultra-clean logo ribbon below. At `360px` mobile (`9.6 / 10`), the vertical stack is effortless and crisp with zero overflow.
- **Translate for `filet.to` (Shots B, D, F):** Steal Stripe's **live `tabular-nums` telemetry micro-strip** (`L5A 4E6 Active Fillet Median: $23.12/kg · #1 Today: $19.58/kg · Save 46.1% vs Reg.`), subtle **`1px` architectural gridlines**, and crisp utility controls for **Shot B (Leaderboard + `$/lb · $/kg · $/100g` Switcher)** and **Shot D (Price-Per-Kg Truth Calculator)** — while strictly rejecting SaaS violet/magenta gradient meshes!

---

## 5. The 7 Laws of "10× Better Than a Super Bowl Commercial" First-3-Second Impact

Synthesizing all 24 live captures and DOM measurements reveals **seven concrete, measurable design laws** that separate unforgettable global icons from forgettable web templates:

1. **Law 01 — Monumental Typographic Scale Contrast (`≥ 3.0×`) with Tight Leading (`1.00–1.15`):**
   Six of our top-scoring heroes hit **`3.00×` to `4.50×`** display-to-body ratio (`Graza 4.50×`, `Brightland 3.38×`, `Apple 3.29×`, `Flamingo Estate 3.14×`, `Fishwife 3.00×`, `Stripe 3.00×`) paired with negative display letter-spacing (`-0.015em` to `-0.03em`) and tight `1.0–1.15` line-height. On `filet.to`, the Catch of the Week normalized price (`$8.88/lb` / `$19.58/kg`) and Milanese editorial headline must strike at **`3.2×–4.2×`** scale so the shopper gets the answer in **< 1.0 second**.
2. **Law 02 — Warm Edible Parchment Grounds Over Sterile Clinic White:**
   `5 of 8` culinary and luxury consumer benchmarks (`5 of 12` overall) refuse raw `#FFFFFF` in favor of warm cream, vellum, and travertine (`Fishwife #FFFCF3`, `Eataly #F5F0EC`, `Flamingo Estate #FCFBF6`, `Graza #F6E6D9`, `Aesop #FFFEF2`). Warm stone grounds make terracotta-salmon accents feel fresh, appetizing, and Milanese rather than clinical or pharmaceutical; in dark mode, warm obsidian charcoal (`#110F0D` / `#181512`) preserves that exact tactile warmth over bluish tech-dark grays.
3. **Law 03 — Ruthless Single-Focal-Point Fold Choreography:**
   Apple (`9.8`), Graza (`9.7`), Fishwife (`9.6`), Brightland (`9.5`), and Stripe (`9.5`) never dilute the first viewport with competing promo grids, sidebar ads, or dual heroes. `filet.to` opens with **one undisputed #1 verified steal near `L5A 4E6`**, one clear savings callout (`-46.1% vs regular shelf`), one real expiry badge (`Ends Tonight · Dec 24`), and one decisive primary action (`Get Directions · 7 min` / `View All 19 Priced Stores`).
4. **Law 04 — High-Contrast Editorial Serif + Precision Sans/Monospace Duality:**
   `8 of 12` benchmarks pair an expressive serif display voice with a disciplined geometric sans or typewriter monospace (`Graza: ITC Garamond Condensed + GT Alpina Typewriter`; `Eataly: Lora + Hanken Grotesk`; `Brightland: Advercase + CircularXXWeb`; `Stripe: Söhne + SourceCodePro`). For `filet.to`, **Milanese editorial serif** carries culinary storytelling and warmth, **humanist/geometric sans** handles clean UI chrome, and **strict `font-variant-numeric: tabular-nums` monospace/numerals** lock every `$/lb`, `$/kg`, `$/100g`, `$/170g`, `'Il Taglio'` score, and km readout into razor-straight vertical columns.
5. **Law 05 — Immediate Above-the-Fold Trust & Provenance Telemetry:**
   Stripe's live numeric counter (`1.77168981%`) and Brightland's anchored 1-row verification bar prove that compact, factual micro-telemetry right inside the first viewport builds instant authority. `filet.to` anchors a permanent hairline provenance strip directly inside the fold: **`Verified Thu Dec 24, 2026 · 26 L5A 4E6 Retailers Audited · Mississauga Median $23.12/kg · Zero Fabricated Prices`**.
6. **Law 06 — `1px` Architectural Hairlines & Fearless Negative Space (`44–58px` Nav):**
   Kinfolk (`54px` header), Formafantasma (`41px`, 3 links), Apple (`44px`), Aesop (`1px` ghost borders), and Stripe (`1px` vertical grid hairlines) replace heavy drop-shadow card clutter with razor-sharp `1px` rules and generous margins. Quiet structure lets both mouthwatering salmon art direction and bold prices breathe effortlessly.
7. **Law 07 — Grocery-Aisle `360px` Native Craft (Zero Overflow, Zero Collisions, Deliberate Peek):**
   `12/12` benchmarks achieved exact `360px` zero horizontal overflow — that is merely the baseline. True mobile mastery (`Apple 9.8`, `Kinfolk 9.7`, `Stripe 9.6`, `Eataly 9.5`, `Brightland 9.4`) comes from **art-directed `360px` framing**, compact thumb-reachable controls (`≥44px` tap targets), an inviting bottom-edge peek of the next module, and **zero colliding corner widgets**.

---

## 6. The Anti-Pattern Hit List: 12 Generic Template Clichés `filet` (`filet.to`) Must Ruthlessly Annihilate

Every item below is permanently banned from `filet` (`filet.to`) across MagicOS hill-climb rounds, HTML mocks, design tokens, and Angular production code:

| Code | Generic Template Cliché to Annihilate | Observed Evidence / Why It Kills Super Bowl Impact | Mandatory `filet.to` Replacement |
| --- | --- | --- | --- |
| **C01** | **SaaS Purple/Indigo Gradient Meshes & Glassmorphism Blobs** | Instantly reads like a generic AI landing page or B2B fintech clone; destroys culinary appetite and Milanese identity. | Warm travertine paper (`#FAF7F2`), terracotta-salmon (`#B23718`), deep fjord slate (`#0C1D29`), and tactile nocturnal obsidian (`#110F0D`). |
| **C02** | **Supermarket Circular Starbursts & Screaming Red/Yellow Promo Noise** | Mimics cheap grocery junk mail and makes shoppers distrust savings claims as clickbait. | Architectural Peck-inspired `0px`/`4px` heritage ribbons with exact verified math (`-15.3% vs active median`, `-46.1% vs regular`). |
| **C03** | **Text Baked Into Hero Images** | Caught live on **Kvarøy Arctic** (`heroHeading: null`): zero semantic `<h1>`, blurry zoom, white-over-ice contrast failure. | 100% live HTML semantic headings (`<h1>`, `<h2>`) over controlled contrast surfaces or verified gradient scrims (`≥4.5:1` / `≥3:1` AA). |
| **C04** | **First-Load Promo / Email-Capture Interstitials** | Caught live on **Sitka Seafood** (`"FREE SHRIMP FOR A YEAR!"` full-screen gate): infuriating for a shopper standing in a Mississauga seafood aisle. | Zero popups, zero newsletter gates, zero account walls — immediate Catch of the Week price on first paint. |
| **C05** | **Colliding Floating Corner Widgets at `360px`** | Caught live on **Graza** (cookie + accessibility bubbles crashing straight onto `SHOP NOW`), **Flamingo Estate**, **Brightland**, and **Bona Furtuna**. | Zero floating chat bubbles, zero promo side tabs, zero third-party accessibility overlay icons — build WCAG 2.2 AA natively. |
| **C06** | **Unaligned Proportional Price Numerals** | Proportional digits cause `$8.88`, `$19.58`, and `$44.25` to wobble raggedly down a leaderboard, slowing visual comparison. | Universal `font-variant-numeric: tabular-nums` on every price, weight, `'Il Taglio'` score, distance, and countdown. |
| **C07** | **Bootstrap Rounded Card Soup & Muddy Gray Drop Shadows** | Thick diffuse shadows on pure `#FFFFFF` cards scream 2016 template dashboard rather than Milanese culinary magazine. | Crisp `1px` hairline structural rules (`--color-border-hairline`), restrained `0px`–`8px` radii, and tonal surface shifts. |
| **C08** | **Blind Desktop-to-Mobile Photo Center Crops** | Caught live on **Peck Milano `360px`**: cropping a wide landscape hero sliced off the food centerpiece into a blurry metallic corner. | Dedicated `360px` visual framing and responsive crop anchors so the salmon centerpiece and price remain dead-center on phones. |
| **C09** | **14+ Link Mega-Navs & Clipping Announcement Tickers** | Caught live on **Aesop** (`17` visible links, clipping mobile ticker) and **Fishwife** (overlapping ticker text at `360px`). | Single crisp `48–56px` masthead with ≤ 4 anchor links, unit switcher, theme toggle, and `'La Mia Lista [n]'` trigger. |
| **C10** | **Dark-Mode Low-Contrast Accent Links** | Caught live on **Formafantasma `360px`** dark mode where deep blue links sank into `#121212` below WCAG AA. | Dedicated luminance-lifted dark theme tokens (`#F48B6C` salmon-300, `#7AD19A` verified-300, `#F5F0E8` ivory on `#110F0D` — all verified ≥ 4.5:1). |
| **C11** | **Desktop-Shrunk Horizontal-Scroll Data Tables** | Tiny 7-column tables squished onto `360px` phones force pinch-zooming in the grocery aisle. | Desktop tabular precision (Stripe) transforming into crisp scannable stacked butcher-ticket cards (Eataly) at `360px` with `0px` overflow. |
| **C12** | **Fake Urgency Timers & Hidden Flyer Staleness** | Fake `"Only 2 mins left!"` countdowns destroy trust; hiding expired weekend sub-windows (like R01's T&T Dec 18–21 & Nations Dec 18–20 deals) misleads shoppers. | Real Ontario Thursday flyer dates (`Dec 17–24`, `Dec 24–30`), clickable source links, and unmistakable honest stale-flyer warning badges. |

---

## 7. Direct Art-Direction Blueprint for `filet-v1` Canonical Review Shots (A–F)

Translating R02's 12 verified benchmarks + R01's verified `L5A 4E6` Mississauga dataset (`verified-prices.json`) directly into concrete visual specifications for the upcoming **50-Round Magic Patterns MagicOS Hill-Climb** (`osId: 4QKLgrmmqXcN9Q9euLSFvN`), HTML mocks, and Figma-grade design system:

### Foundational Palette & Type DNA (100% Original to `filet` / `"filetto"`)
- **Light Mode Surfaces:** Warm Milanese Travertine Canvas `#FAF7F2` · Elevated Paper Card `#FFFFFF` · Butcher-Paper Sunken Strip `#F5F0E8` · Crisp Hairline Border `#D9CFC0` · Deep Espresso Ink `#181512` · Secondary Ink `#595248`.
- **Dark Mode Surfaces:** Nocturnal Obsidian Stone `#110F0D` · Raised Slate-Charcoal Card `#181512` · Deep Fjord Header `#0C1D29` · Warm Ivory Ink `#F5F0E8` · Muted Warm Stone `#C2B8AA`.
- **Signature Accents:** Milanese Terracotta-Salmon (`#B23718` light / `#F48B6C` dark — WCAG AA verified) · Cold Arctic Fjord Navy (`#0C1D29`) · Verified Fresh Emerald (`#165E34` light / `#7AD19A` dark) · Stale-Flyer Amber (`#8A4F00` light / `#F7C15C` dark).
- **Type Trio:** High-contrast editorial display serif (`3.2×–4.0×` scale, tight `1.04` leading, `-0.02em` tracking) + clean humanist/geometric UI sans (`16px` base, never `<14px`) + crisp monospace (`tabular-nums`) for all currency, weight, `'Il Taglio'` index, and distance readouts.

### Shot-by-Shot Benchmark Translation Map

| Canonical Shot | Primary Benchmark DNA | Concrete Visual & UX Specification Grounded in R01 + R02 |
| --- | --- | --- |
| **Shot A · Super Bowl Hero & Catch of the Week** (`1280px` & `360px`, light & dark) | **Apple** (1-subject command) + **Fishwife** (warm paper card over vivid tension) + **Peck Milano** (crimson heritage band) + **Brightland** (anchored 1-row trust bar) | Inset architectural hero frame showcasing today's 3-way tie **`$8.88/lb`** (**`$19.58/kg` · `$3.33 / 170g`**) Fresh Atlantic Fillet at **Vito's No Frills / Loblaws Port Credit / Superstore Mavis** (`7–8 min` from `L5A 4E6`), `-46.1%` vs regular shelf, real `Ends Tonight · Dec 24` badge, one-tap Maps button, secondary quiet handover note (`Post-Christmas Leader: Marché Adonis $9.99/lb Dec 24–30`), and 1-row verification trust ribbon directly beneath. |
| **Shot B · Live Salmon Price Leaderboard & `'Il Taglio'` Index** | **Stripe** (`1px` gridlines + live `tabular-nums` precision) + **Eataly** (`360px` card hierarchy) | Sticky compact Filter & Sort Ribbon + instant segmented **`$/lb · $/kg · $/100g`** unit switcher snapping every numeral in place without layout shift; crisp `'Il Taglio'` (0–100) score pill; `19` live-priced retailers cleanly ranked with `Verified Dec 24` source links and zero horizontal scroll at `360px`. |
| **Shot C · `L5A 4E6` Neighborhood Store Radar & Fishmonger Dossier Drawer** | **Aesop** (warm parchment apothecary dossier, `1px` rules, `→` cues) + **Peck Milano** (authoritative store card header) | Interactive geographic radar centered on **`2091 Hurontario St (L5A 4E6)`** plotting all 24 Mississauga stores (+ optional regional toggle for Oakville Sobeys/Fortinos); clicking any pin opens a calm Aesop-disciplined Fishmonger Dossier Drawer with OSRM drive & MiWay transit minutes, hours, counter tips (e.g., Highland Farms -> Food World Plus closure notice), current offers, and one-tap Google/Apple Maps links. |
| **Shot D · Truth Calculator, Deal Comparator & `'La Mia Lista'` Shortlist** | **Stripe** (interactive numerical clarity) + **Graza** (`La Mia Lista [3]` monospace ticket charm) + **Aesop** (tactile paper invoice rules) | Pre-seeded with real R01 traps (`Metro 113g $4.99` = `$44.16/kg` vs `$8.88/lb` = `$19.58/kg`; `Sobeys $35/908g + 1,000 Scene+ pts`; `Nations $4.79/lb` whole-fish 62% yield slider); 2–3 deal side-by-side comparator on true `$/170g serving`; perforated artisanal butcher-ticket `'La Mia Lista'` drawer persisted in `localStorage` with shareable deal summary card. |
| **Shot E · Salmon Cut & Freshness Editorial Buyer's Guide + Provenance** | **Kinfolk** (museum negative space & editorial pacing) + **Formafantasma** (Milanese numbered monograph index `01–06`) + **Kvarøy** (cold-ice marbling visual storytelling) | Calm numbered Milanese buyer's monograph decoding Atlantic vs Coho vs Winter Wild Frozen vs Steelhead labeling vs Angelo's 48-hr Sushi-Grade rule, with clickable `Verified 2026-12-24` provenance footnotes and zero decorative stock clutter. |
| **Shot F · Complete Interactive States & WCAG 2.2 AA Focus Rings** | **Stripe** (clean empty/error recovery) + **Apple** (restraint) + native WCAG 2.2 AA (zero third-party overlays) | Honest expired sub-window stale-flyer states using real R01 proofs (**T&T `Dec 18–21`**, **Nations `Fri–Sun Dec 18–20`**), transparent `Unverified Online / Call Counter` cards (Whole Foods, Costco, Montanha), zero-match empty state with 1-tap `Reset Filters`, calm travertine loading skeletons, offline/catalog-error retry banner, and crisp `2px` high-contrast focus rings across both themes. |

---

## 8. Playwright Screenshot Proof Index (All 24 Visually Inspected PNGs)

Every PNG below was captured live on **2026-12-24** via Playwright Chromium `1.66.1` and visually inspected prior to commit:

| # | Benchmark | Desktop `1280×800` Proof (`1× DPR`) | Mobile `360×800` Proof (`2× DPR`) | Key Visual Observation Verified |
| ---: | --- | --- | --- | --- |
| 01 | **Fishwife** | [01-fishwife-1280.png](screenshots/01-fishwife-1280.png) *(1280×800, 652 KB)* | [01-fishwife-360.png](screenshots/01-fishwife-360.png) *(720×1600, 804 KB)* | Warm `#fffcf3` card over crimson hero + butter-yellow CTA; mobile top ticker overlap noted |
| 02 | **Kvarøy Arctic** | [02-kvaroy-arctic-1280.png](screenshots/02-kvaroy-arctic-1280.png) *(1280×800, 1.3 MB)* | [02-kvaroy-arctic-360.png](screenshots/02-kvaroy-arctic-360.png) *(720×1600, 569 KB)* | Visceral twin fresh salmon fillets on ice; exposed image-baked H1 & mobile chevron overlap |
| 03 | **Peck Milano** | [03-peck-milano-1280.png](screenshots/03-peck-milano-1280.png) *(1280×800, 511 KB)* | [03-peck-milano-360.png](screenshots/03-peck-milano-360.png) *(720×1600, 215 KB)* | Bold `#af0019` Milanese 1883 slab breaking photo edge; blind landscape crop on 360px |
| 04 | **Eataly** | [04-eataly-1280.png](screenshots/04-eataly-1280.png) *(1280×800, 636 KB)* | [04-eataly-360.png](screenshots/04-eataly-360.png) *(720×1600, 893 KB)* | Warm `#f5f0ec` stone + espresso ink; spotless 1 + 2×2 mobile bento with zero popups |
| 05 | **Formafantasma** | [05-formafantasma-1280.png](screenshots/05-formafantasma-1280.png) *(1280×800, 80 KB)* | [05-formafantasma-360.png](screenshots/05-formafantasma-360.png) *(720×1600, 142 KB)* | Radical 70% whitespace Milanese monograph; dark mobile shift exposed low-contrast blue links |
| 06 | **Brightland** | [06-brightland-1280.png](screenshots/06-brightland-1280.png) *(1280×800, 796 KB)* | [06-brightland-360.png](screenshots/06-brightland-360.png) *(720×1600, 1.3 MB)* | `3.38×` light serif over warm wood photography + crisp 1-row trust ribbon anchored at fold |
| 07 | **Flamingo Estate** | [07-flamingo-estate-1280.png](screenshots/07-flamingo-estate-1280.png) *(1280×800, 870 KB)* | [07-flamingo-estate-360.png](screenshots/07-flamingo-estate-360.png) *(720×1600, 724 KB)* | Rounded hero window on `#fcfbf6` alabaster + mobile card peek; floating corner bubbles flagged |
| 08 | **Graza** | [08-graza-1280.png](screenshots/08-graza-1280.png) *(1280×800, 910 KB)* | [08-graza-360.png](screenshots/08-graza-360.png) *(720×1600, 761 KB)* | Peak `4.50×` condensed Garamond + typewriter mono; corner badges collide on 360px CTA |
| 09 | **Aesop** | [09-aesop-1280.png](screenshots/09-aesop-1280.png) *(1280×800, 822 KB)* | [09-aesop-360.png](screenshots/09-aesop-360.png) *(720×1600, 898 KB)* | Signature `#fffef2` vellum + `1px` ghost CTA; 17-link desktop nav & clipping mobile ticker flagged |
| 10 | **Kinfolk** | [10-kinfolk-1280.png](screenshots/10-kinfolk-1280.png) *(1280×800, 208 KB)* | [10-kinfolk-360.png](screenshots/10-kinfolk-360.png) *(720×1600, 641 KB)* | Museum whitespace, `54px` quiet masthead, spotless `Buy | 1 / 16 | Read` mobile rhythm |
| 11 | **Apple** | [11-apple-1280.png](screenshots/11-apple-1280.png) *(1280×800, 132 KB)* | [11-apple-360.png](screenshots/11-apple-360.png) *(720×1600, 202 KB)* | `3.29×` single-focal-point command, `44px` header, effortless second-hero mobile fold peek |
| 12 | **Stripe** | [12-stripe-1280.png](screenshots/12-stripe-1280.png) *(1280×800, 454 KB)* | [12-stripe-360.png](screenshots/12-stripe-360.png) *(720×1600, 380 KB)* | Live `SourceCodePro` tabular telemetry + `1px` vertical architectural hairlines + crisp 360px stack |
