# R04 · Salmon price check near `L5A 4E6`, Sunday 2026-12-27, second read

A second read on the same day as [R03](../r03-l5a-refresh-2026-12-27/report.md). Sources were opened again and no
price was carried forward. Evidence is in [screenshots/](screenshots/) and
[verified-prices.json](verified-prices.json). Nothing was estimated.

## Result

| Offers in the catalog | On 2026-12-27 |
| --- | ---: |
| Current | 27 |
| Stale (no flyer window, checked over 7 days ago) | 0 |
| Expired flyer | 29 |
| Total | 56 |

- **Verified in this read: 5 offers** (Fresh Palace 2, Angelo's 3). No price changed, so only their check times moved.
- **Not verified in this read: 51 offers.** Their prices, windows and check times are unchanged.
- The catalog-wide "verified" date stays **2026-12-24**, the last date the whole list was checked.

**Catch of the Week:** Fresh Palace fresh salmon fillet, `$9.99/lb` (`$22.02/kg`), Dec 25-31, tied with Marché
Adonis (not re-read; its flyer window still applies).

## Verified

| Store | Product | Price | Window | Read at | Evidence |
| --- | --- | --- | --- | --- | --- |
| Fresh Palace | [Fresh Salmon Fillet](https://www.freshpalace.ca/index.html) | $9.99/lb | Dec 25-31 | 07:14 | [flyer](screenshots/freshpalace-flyer-dec25-31.jpg) |
| Fresh Palace | [Fresh Salmon Steak](https://www.freshpalace.ca/index.html) | $8.88/lb | Dec 25-31 | 07:14 | same |
| Angelo's | [Sushi-grade Atlantic fillet](https://angeloswaterfront.ca/fillets/) | $27.99/lb | counter price | 07:12 | [page](screenshots/angelos-fillets.jpg) |
| Angelo's | [Smoked Atlantic pieces](https://angeloswaterfront.ca/smoked-seafood/) | $26.99/lb | counter price | 07:12 | [page](screenshots/angelos-smoked.jpg) |
| Angelo's | [Smoked Atlantic slices](https://angeloswaterfront.ca/smoked-seafood/) | $13 per sheet | counter price | 07:12 | same |

Fresh Palace's flyer does not name the species. Angelo's pages say in-store prices may differ, and their footer reads
"Updated November 20, 2026".

## Not verified, and why

| Offers | Reason |
| --- | --- |
| Angelo's frozen wild smoked sockeye, $18.99 | The [listing](screenshots/angelos-frozen.jpg) shows no unit or weight. R03 counted it earlier today, so its Dec 27 time stays. The catalog treats it as an unweighed pack and computes no unit price. |
| Angelo's steaks $17.99, tails $21.99, organic $32.99 | Same figures, without a unit. They keep their Dec 24 check. |
| Farm Boy cold smoked 150 g, $8.99 | Read in the flyer, but the terms forbid re-posting, so there is no screenshot to check it against. Dec 24 check kept. |
| Fresh Palace $7.98 steak; Farm Boy $11.99 coho | No longer shown. Both flyer windows ended Dec 24, so they already show as expired. |
| Flipp-sourced offers | Flipp's terms forbid copying. Not used. |
| Metro, Food Basics, Adonis, Nations, Oceans, A1, BTrust, Terra | Terms forbid copying. |
| Longo's, Sobeys, T&T, Loblaws, Walmart, Whole Foods, FreshCo | Refused automated visits earlier. Not worked around. |
| No Frills, Fortinos | Their terms pages would not load, so no price page was opened. |
| Starsky | Its flyer viewer answered HTTP 403. |
| Costco, Montanha, Real Canadian Superstore | No usable own price source, or not opened. |

The per-offer reasons are in `offersNotChecked` in [verified-prices.json](verified-prices.json). Terms and refusals
marked there as carried from R03 were not tested again. Terra Foodmart's home and flyer pages were loaded before its
terms had been read; no price or store detail from them was recorded.

Store dates did not move: the six stores read today already carry 2026-12-27.

## For the owner to decide

- **Farm Boy's window.** The catalog shows the smoked salmon offer through 2027-01-01. The flyer read today prints
  Dec 26-31, and the store is closed Jan 1. The catalog was not changed, because this run has no publishable evidence.
- **Two new listings at Angelo's**, both prepared products and not added: salmon burgers, "$13 each" (package size
  unclear), and a salmon/sea bass roast, $34.99 with no unit.
- **Terra Foodmart** has a site (terrafoodmart.com), and its contact details appear to differ from the catalog. Someone
  should check them.
- **Flipp:** most unverified offers depend on it or on sites that refuse or forbid access.

No app change is needed.
