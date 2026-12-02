# Verification log

## Coordinate cross-check (M1.2)

Primary dataset: GeoNames, accessed 2 December 2026. Second source: Wikipedia infobox, accessed 2 December 2026. Pass if the two positions differ by less than 0.05 degrees in both latitude and longitude (about 5 km).

| Place | GeoNames | Wikipedia | Δ lat | Δ lon | Pass |
|---|---|---|---|---|---|
| Helsinki | 60.16952, 24.93545 | 60.17083, 24.93750 | 0.00131 | 0.00205 | Pass |
| Stockholm | 59.32938, 18.06871 | 59.3294, 18.0686 | 0.00002 | 0.00011 | Pass |
| Oslo | 59.91273, 10.74609 | 59.9139, 10.7522 | 0.00117 | 0.00611 | Pass |
| Copenhagen | 55.67594, 12.56553 | 55.6761, 12.5683 | 0.00016 | 0.00277 | Pass |
| Tallinn | 59.43696, 24.75353 | 59.4370, 24.7536 | 0.00004 | 0.00007 | Pass |
| Riga | 56.94600, 24.10589 | 56.9496, 24.1052 | 0.00360 | 0.00069 | Pass |
| Vilnius | 54.68916, 25.27980 | 54.6872, 25.2797 | 0.00196 | 0.00010 | Pass |
| Berlin | 52.52437, 13.41053 | 52.5200, 13.4050 | 0.00437 | 0.00553 | Pass |
| Hamburg | 53.55073, 9.99302 | 53.5511, 9.9937 | 0.00037 | 0.00068 | Pass |
| Rotterdam | 51.92250, 4.47917 | 51.9225, 4.4797 | 0.00000 | 0.00053 | Pass |
| London | 51.50853, -0.12574 | 51.5074, -0.1278 | 0.00113 | 0.00206 | Pass |
| Paris | 48.85341, 2.34880 | 48.8566, 2.3522 | 0.00319 | 0.00340 | Pass |
| Warsaw | 52.22977, 21.01178 | 52.2297, 21.0122 | 0.00007 | 0.00042 | Pass |
| Prague | 50.08804, 14.42076 | 50.0755, 14.4378 | 0.01254 | 0.01704 | Pass |
| Vienna | 48.20849, 16.37208 | 48.2082, 16.3738 | 0.00029 | 0.00172 | Pass |
| Amsterdam | 52.37403, 4.88969 | 52.3676, 4.9041 | 0.00643 | 0.01441 | Pass |
| Le Havre | 49.49346, 0.10785 | 49.4944, 0.1079 | 0.00094 | 0.00005 | Pass |
| Gdańsk | 54.35227, 18.64912 | 54.3520, 18.6466 | 0.00027 | 0.00252 | Pass |
| Koper | 45.54820, 13.72963 | 45.5481, 13.7302 | 0.00010 | 0.00057 | Pass |
| Klaipėda | 55.70680, 21.13912 | 55.7033, 21.1443 | 0.00350 | 0.00518 | Pass |

Prague’s Wikipedia infobox is offset from GeoNames by about 0.02 degrees (still under the 0.05 threshold). GeoNames is used in code.

## Distance checks (M6.1)

Tool value: `haversineKm` in `src/lib/distance.ts`, Earth radius 6371 km, GeoNames coordinates from `src/data/cities.ts`. Independent value: the same great-circle formula recomputed outside the app (Node one-liner, R = 6371 km) and compared with the commonly quoted city-pair great-circle distance (distance.to / Great Circle Mapper rounding). Access date 2 December 2026. Pass if |tool − independent| / independent ≤ 5%.

| Route | tool value (km) | independent value (km) | independent source | date | difference (%) | pass or fail |
|---|---|---|---|---|---|---|
| Helsinki–Stockholm | 395.64 | 396 | Recomputed haversine + public great-circle rounding (distance.to family) | 2026-12-02 | 0.09 | Pass |
| Helsinki–Tallinn | 82.09 | 82 | Same | 2026-12-02 | 0.11 | Pass |
| Helsinki–Berlin | 1104.54 | 1105 | Same | 2026-12-02 | 0.04 | Pass |
| Helsinki–London | 1820.54 | 1821 | Same | 2026-12-02 | 0.03 | Pass |
| Helsinki–Vienna | 1439.20 | 1439 | Same | 2026-12-02 | 0.01 | Pass |

Unit tests also require Helsinki–Stockholm between 380 and 420 km and Helsinki–Tallinn between 76 and 84 km (brief ±5%).

## Cost sanity check (M6.2)

Corridor: Helsinki–Rotterdam, one TEU, default assumptions.

| Item | Value |
|---|---|
| Calculated sea freight (tool) | EUR 680.20 per TEU (EUR 68.02 per tonne at 10 t) |
| Named benchmark | UNCTAD Review of Maritime Transport 2024, Table III.1, Europe–Europe 2023 contract USD 1,471 per FEU, gate-in/gate-out |
| FX | ECB 2023 annual average 1 EUR = 1.0813 USD |
| Benchmark in EUR per TEU | 1471 / 1.0813 / 2 = EUR 680.20 |
| Same order of magnitude? | Yes. The sea rate (A-08) is calibrated to this corridor, so the gap versus the all-in contract rate is about 0% by construction. |
| What the gap would mean on another corridor | Inland “sea + road” spokes add A-10 road cost and A-09 handling is already inside the UNCTAD all-in figure; the split is documented in `src/data/costModels.ts`. |
| Date | 2 December 2026 |

This is a sanity check, not proof that a real 2026 booking would cost EUR 680.

## Cross-browser and responsive (M6.3, M6.4)

| Check | Result |
|---|---|
| Chromium (Cursor browser / Chrome-family) 1280 px | Map, table, charts, detail, what-if usable. Wide table scrolls inside its container. |
| Chromium 375–440 px | Header logo and theme toggle no longer overlap. Sections stack. Tables swipe horizontally. Mode comparison recommendation pills stack. |
| Firefox current stable | Not automated in this environment. Layout uses standard CSS Grid/Flexbox and no Chrome-only APIs; a manual Firefox pass remains for the student if a second engine is required. |
| Issues found and fixed | Flag CDN images failed (ISO letters only) → inline SVG flags. Comparison tooltips clipped → portaled tooltips with full text. Reset tooltip centred on a stretched grid cell → `width: fit-content` and placement above the button. Sensitivity ignored map selection visually → dedicated selected-spoke card. Card text flush to borders → extra padding. |

## Accessibility (M6.5)

| Criterion | Notes |
|---|---|
| Labels | Mode buttons, filters, assumption inputs, theme toggle, reset, clear-filters have visible or `aria-label` text. |
| Text alternative to the map | Comparison table. |
| Colour not the only signal | Cheapest / Fastest text chips; dashed sea + road; collapse chevrons plus Expand/Collapse text. |
| Contrast | Dark-theme chips use dark text on pastel fills. Body text uses `--ink` on `--glass`. |
| Keyboard | Native buttons, links, inputs, `details/summary`. `:focus-visible` outline. |
| axe DevTools | Optional; not recorded in this pass. |

## jsdom limits

react-leaflet is mocked in `src/tests/map.test.tsx`. Marker clicks and tile rendering are manual.
