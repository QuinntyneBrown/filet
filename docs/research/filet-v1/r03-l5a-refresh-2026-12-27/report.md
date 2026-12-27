# R03 · Salmon price refresh near `L5A 4E6`, Sunday 2026-12-27

Follows the method of [R01](../r01-l5a-salmon-market/report.md): open the source, record it, keep a screenshot, run
`npm run catalog:validate` and `npm run catalog:build`. Evidence is in [screenshots/](screenshots/) and
[verified-prices.json](verified-prices.json). Nothing was estimated.

## Result

| Offers in the catalog | On 2026-12-27 | On 2027-01-01 |
| --- | ---: | ---: |
| Current | 27 | 5 |
| Stale (no flyer window, checked over 7 days ago) | 0 | 10 |
| Expired flyer | 29 | 41 |
| Total | 56 | 56 |

- **Re-verified today: 6 offers** (Fresh Palace 2, Angelo's 4).
- **Not re-verified today: 50 offers.** 21 still apply by their flyer window or the 7-day rule and keep their
  Dec 24 check date. 29 have expired and keep their real dates.

**Catch of the Week:** Fresh Palace fresh salmon fillet, `$9.99/lb` (`$22.02/kg`), Dec 25-31, tied with Marché
Adonis. It is 16.7% below the `$11.99/lb` median of six current Mississauga fresh fillets. Il Taglio: 84.

## Verified today

| Store | Product | Species / origin | Price | Window | Source |
| --- | --- | --- | --- | --- | --- |
| Fresh Palace | Fresh Salmon Fillet | not named on flyer / not stated | $9.99/lb | Dec 25-31 | <https://www.freshpalace.ca/index.html> |
| Fresh Palace | Fresh Salmon Steak | not named on flyer / not stated | $8.88/lb | Dec 25-31 | same |
| Angelo's | Sushi-grade Atlantic fillet | Atlantic / New Brunswick | $27.99/lb | counter price | <https://angeloswaterfront.ca/fillets/> |
| Angelo's | Smoked Atlantic pieces | Atlantic / New Brunswick | $26.99/lb | counter price | <https://angeloswaterfront.ca/smoked-seafood/> |
| Angelo's | Smoked Atlantic slices | Atlantic / New Brunswick | $13 per sheet | counter price | same |
| Angelo's | Frozen wild smoked sockeye slices | Sockeye / British Columbia | $18.99 per pack | counter price | <https://angeloswaterfront.ca/frozen/> |

Origins for Angelo's come from the product pages (smoked fish is made from the New Brunswick sushi-grade fish).
The app shows no proof crop for Fresh Palace, because its flyer words sit on the fish photo; the capture here is the
evidence. Angelo's says online prices may differ from in-store prices. The catalog keeps `atlantic` for Fresh Palace with
"Species not confirmed" shown, and harvest as not stated.

## Sources not re-verified, and why

| Source | Reason | Effect |
| --- | --- | --- |
| Flipp (flipp.com) | Its [terms](https://corp.flipp.com/terms-of-use/) forbid copying, capturing or scraping content, and cover the website. Read from the 2026-01-05 [archived copy](https://web.archive.org/web/20260105121740/https://corp.flipp.com/terms-of-use/); the live page returned HTTP 500. | Flipp offers keep their Dec 24 check. |
| Metro, Food Basics, Marché Adonis | Terms forbid reproducing or downloading site content without written permission. | Same. |
| Nations and Oceans | Terms forbid copying or scraping. | Same. |
| A1 Cash + Carry, BTrust | Terms forbid scraping or reproduction. | Same. |
| Longo's, Sobeys, T&T, Loblaws, Walmart, Whole Foods | Refused automated visits (HTTP 403 or 456). Not worked around. | Same. |
| Starsky | Its own flyer viewer failed to load. | Dec 17-30 offers keep their Dec 24 check. |
| Farm Boy | Terms allow one personal copy but no re-posting, so no screenshot is published. Its Dec 26-31 flyer still shows cold smoked Atlantic 150 g at $8.99; no fresh salmon. | Dec 24 check kept. |
| Angelo's steaks, tails, organic fillet | Same figures shown today, but without a unit. | Dec 24 check kept. |
| Terra Foodmart | Site timed out. | Same. |
| Costco | The page served another city's warehouse; no salmon price. | No price listed. |
| FreshCo, Montanha | FreshCo's site blocked visits on Dec 24 and was not retried; Montanha has no online price list. | No price listed. |

The R01 screenshots and several earlier offers came from Flipp. Whether to keep using it needs your decision.

No salmon was advertised in the [Yuan Ming](screenshots/yuanming-flyer-dec25-31-seafood.jpg) Dec 25-31 flyer or the
[Food World Plus](screenshots/foodworldplus-flyer.jpg) Dec 26 - Jan 6 flyer.

## Stores

- **Distances:** all 26 driving distances were recomputed with OpenStreetMap OSRM from the anchor; every one matched
  the catalog to 0.01 km.
- **Addresses:** all 26 street addresses were geocoded with OpenStreetMap Nominatim. All but Farm Boy (1.3 km) and
  Real Canadian Superstore (0.8 km) landed within 0.4 km of the stored point. This checks location, not that the store is open.
- **Hours and address from the store's own page or flyer (6):** Angelo's, Fresh Palace, Yuan Ming, Food World Plus,
  Farm Boy, Starsky East. Only these carry a Dec 27 store date.
  - Angelo's hours changed (Thu-Fri to 7 PM; Sunday 11-4).
  - Food World Plus: Mon-Sat 9 AM-9 PM, not 7 AM.
  - Farm Boy postal code is L5H 1G5.
  - Phone numbers changed for Fresh Palace, Food World Plus, Farm Boy and Starsky.
- **Not re-checked:** the other 20 stores' hours, and every transit estimate and drive-time range.

The catalog-wide "verified" date stays **2026-12-24**: it is the last date the whole list was checked.
