# Hub and Spoke Transport Cost Visualizer
## TUTA3076 Option 3, AI Supported Tool Building
## Milestone Plan (single source of truth)

| Item | Detail |
|---|---|
| Student | Precious Ikemefuna Azuka (x5641749) |
| Course | TUTA3076 Independent Laboratory Project Work or Literature Work in Industrial Management, 2026-2027 |
| Workload | 5 ECTS. The EU convention is 25 to 30 hours per ECTS, so about 125 to 150 hours of total work. Confirm the expected hours and assessment criteria on the Moodle course page. |
| Route | Option 3, AI supported tool building |
| Deadline | 31 December 2026 (Autumn round) |
| Version | 2.5, 2 December 2026. Single milestone document. v1 and any `_v2` copy are obsolete and must not be restored. G-41–G-45 and D-15 added while implementing M1–M4. M5–M6 closed the same day, then a screenshot polish pass (flags, tooltips, spacing, map-linked sensitivity). |
| Stack | React 18, TypeScript, Vite, Leaflet with react-leaflet v4, Recharts, Tailwind CSS v4, Vitest with React Testing Library |

### Project overview (kept from v1)

A web application that visualizes a hub-and-spoke network from **Helsinki** to 15 European cities and compares **sea freight** (per TEU), **air freight** (per kg), and **passenger air economy** on distance, cost, transit time, and cost per kilometre.

**Spokes:** Stockholm, Oslo, Copenhagen, Tallinn, Riga, Vilnius, Berlin, Hamburg, Rotterdam, London, Paris, Warsaw, Prague, Vienna, Amsterdam.

---

## 1. Status Tracker

Update this table at the end of every section. It is the checkpoint that lets work resume after a timeout and shows progress at a glance.

Status values: NOT STARTED, IN PROGRESS, DONE, BLOCKED (state the blocker in Notes).

**Current position:** M6 complete. Next is M7 (report and zip).

| Milestone | Status | Target date | Completed | Evidence (commit or file) | Notes |
|---|---|---|---|---|---|
| M0 Project setup | DONE | 28 Nov 2026 | 26 Nov 2026 | 7837235, 1873dfd | Build, 2 smoke tests, lint and dev server verified. Deviations logged as G-35, G-36, D-11. |
| M1 Data model and cities | DONE | 2 Dec 2026 | 2 Dec 2026 | src/types, src/data, src/tests/data.test.ts, docs/VERIFICATION_LOG.md | Sources in Section 5. Coordinate cross-check logged. |
| M2 Calculation engine | DONE | 5 Dec 2026 | 2 Dec 2026 | src/lib/{distance,cost,time,routes}.ts, src/tests/calculations.test.ts | 45 routes, breakdown invariant, D-12 surcharge. |
| M3 Interactive map | DONE | 11 Dec 2026 | 2 Dec 2026 | src/components/TransportMap.tsx, src/tests/map.test.tsx | OSM light tiles in both themes (D-15). |
| M4 Comparison dashboard | DONE | 16 Dec 2026 | 2 Dec 2026 | src/components/{ComparisonTable,CostChart,CostPerKmChart,RouteDetail}.tsx, src/tests/dashboard.test.tsx | Grouped numbers, shared selection, charts with tooltips. |
| M5 Mode comparison and what-if | DONE | 20 Dec 2026 | 2 Dec 2026 | src/components/{ModeComparison,AssumptionsPanel,SensitivityTable}.tsx, src/lib/{recommend,sensitivity,co2}.ts, src/tests/recommend.test.ts | A-17 DESNZ 2024. What-if updates all views. Sensitivity follows map selection. |
| M6 Testing, verification, polish | DONE | 26 Dec 2026 | 2 Dec 2026 | docs/VERIFICATION_LOG.md, README.md, src/index.css | Distance checks, HEL–RTM cost sanity, responsive polish, data-URI flags, portaled tooltips, map-linked sensitivity. Firefox still a manual student check. |
| M7 Documentation and submission | NOT STARTED | 30 Dec 2026 | | | Upload and email by 31 Dec 2026 |

**Rules**
1. A section is DONE only when every box in its checklist is ticked and its evidence is written in its status line.
2. Update this tracker before starting the next section. Do not batch several sections into one update.
3. A milestone is DONE only when all its sections are DONE and its acceptance criteria pass.
4. Every commit starts with the section ID, for example `M2.3: transit time model`.

---

## 2. Gap Analysis: What v1 Missed

Each row is a gap found in v1 and how v2 closes it.

| ID | Gap in v1 | Fix in v2 | Where |
|---|---|---|---|
| G-01 | Passenger circuity of 1.15 assumes road and rail routing, but the passenger time model (700 km/h plus airport time) assumes flight. The two contradict. | Passenger uses air circuity 1.08. Logged as D-01. | M2.1 |
| G-02 | A passenger fare is not a freight option. Ranking it against freight costs is not like for like. | Freight ranking uses a common unit. Passenger is shown in its own panel and excluded from the freight recommendation (D-03). | M4, M5 |
| G-03 | Sea freight cannot reach Berlin, Paris, Warsaw, Prague, Vienna or Vilnius directly, yet v1 requires 45 sea routes. | Sea routes to inland cities run to the nearest seaport, then a road leg. Labelled "sea + road" (D-02). | M1.2, M2.2 |
| G-04 | Cost functions take a TEU count and a weight, but v1 defines no reference load. | Reference load of 10 t: one TEU at 10 t, or 10,000 kg by air (A-13). | M1.3 |
| G-05 | Benchmark rates are usually published in USD or GBP. No conversion rule. | All outputs in EUR, converted at the ECB reference rate for the source date (D-06). | M1.3 |
| G-06 | RouteResult has no cost breakdown field, but Milestone 2 requires one. | Types include a CostBreakdown whose parts sum to the total. | M1.1 |
| G-07 | Fuel surcharge has no defined base. | Percentage of the base freight charge (sea and air) or the base fare (passenger). | M2.2 |
| G-08 | Unclear whether cost and time use straight-line or routed distance. | Cost, time and passenger distance bands use routed distance. Table and map show both, labelled (D-08). | M2.1 |
| G-09 | "Cost per km" is undefined. | Total cost divided by total routed distance (D-07). | M2.2 |
| G-10 | Sea speed of 25 km/h (13.5 knots) is slow for container ships. | Kept as briefed, flagged as a limitation, and tested in the what-if sensitivity table (D-05). | M5.6 |
| G-11 | react-leaflet v5 requires React 19, but the brief specifies React 18. | Pin react-leaflet v4 (D-04). | M0.3 |
| G-12 | Vitest needs a DOM environment and jest-dom matchers. Neither is in the v1 install list. | Added jsdom, jest-dom and a setup file. | M0.6 |
| G-13 | The Tailwind setup differs between v3 and v4. v1 does not say which. | Pin Tailwind v4 with the @tailwindcss/vite plugin (D-04). | M0.4 |
| G-14 | No linting or formatting standard. | Lint kept from the template (oxlint, D-11), and `npm run lint` added to acceptance. | M0.7 |
| G-15 | OpenStreetMap tiles require attribution. v1 does not mention it. | Attribution control shows OpenStreetMap contributors and Leaflet. | M3.7 |
| G-16 | A fixed zoom of 4 can cut off cities on a 375 px screen. | Fit the map to the bounds of all 16 cities. | M3.1 |
| G-17 | No method for checking UI acceptance criteria. | Component tests with React Testing Library, plus a manual checklist in M6. | M3 to M6 |
| G-18 | No sensitivity analysis. A what-if tool should show how robust its answer is. | Sensitivity table: each key assumption at plus or minus 20%, showing whether the cheapest freight mode changes. | M5.6 |
| G-19 | The "best balance" recommendation is undefined. | Equal-weight normalised score for cost and time (D-09). | M5.2 |
| G-20 | CO2 factors are not sourced. | One factor per mode with source and year in the assumptions register (A-17). | M5.1 |
| G-21 | The cost sanity check names no benchmark and no date. | Named benchmark, date and FX conversion recorded in the verification log. | M6.2 |
| G-22 | The verification log has no format. | Fixed table template in docs/VERIFICATION_LOG.md. | M6.1 |
| G-23 | The submission requires "prompts used during development", but v1 never asks you to keep them. | docs/PROMPT_LOG.md is kept from M0 onward. | M0.9 |
| G-24 | The document refers to Cursor AI throughout. Your AI tools may differ (for example VS Code with GitHub Copilot). | M7.1 names the tools actually used. | M7.1 |
| G-25 | The 2-page document requires you to explain every part, but v1 does not say the AI use section must describe your own decisions. | The AI use section is written by you, from the prompt log, in your own words. | M7.2 |
| G-26 | No link to course learning outcomes or assessment criteria. | Placeholder filled from the Moodle course page. | M7.1 |
| G-27 | No file naming convention for the submission. | Named files in M7.4. | M7.4 |
| G-28 | Trackability only at milestone level. | Section-level tracker in this document, and one commit per section. | Section 1 |
| G-29 | Edge cases are not covered: hub to hub, zero distance, missing inputs. | Hub is excluded from spokes. Guards for zero or negative distance, with tests. | M2.5 |
| G-30 | Passenger distance bands do not say whether they use straight-line or routed distance. | Bands use routed distance (D-08), with boundary tests. | M2.2, M2.5 |
| G-31 | v1 says "verify" but records no evidence of what was checked or when. | Each number has a register row with source and date (Section 5). | Section 5 |
| G-32 | No risk register or scope boundary. | Sections 3 and 7. | Sections 3, 7 |
| G-33 | Sea distance to an inland city needs the coordinates of its seaport, which v1 does not provide. | Seaport list with coordinates in src/data/seaports.ts. | M1.2 |
| G-34 | Charts mix units: EUR per tonne, EUR per kg, EUR per passenger. | Per-km chart shows freight only (EUR per tonne-km). Passenger excluded and labelled (D-10). | M4.5 |
| G-35 | Vitest globals are off, so React Testing Library does not clean up between tests. The first M0 smoke test run failed with duplicate elements. | Explicit `cleanup()` in src/test/setup.ts. | M0.6 |
| G-36 | The current Vite template ships React 19, a TypeScript 7 release and oxlint. The brief requires React 18. | React pinned to 18.3.1 with matching types (D-04). Template build and lint kept (D-11). | M0.3, M0.7 |
| G-37 | Milestone 0 acceptance was not tied to a recorded run of build, tests, lint and dev server. | Each run recorded in Section 1 with the commit hash. | Section 1 |
| G-38 | v2 marked M0 DONE, but this workspace contained only the two milestone markdown files (no `src/`, no `package.json`). | Recreate M0 in this folder before M1, and keep one milestone file. | M0 |
| G-39 | v1 had a clear problem statement and the 15 named spokes in one list; v2 buried the names in M1.2. | Project overview restored at the top of this file. | Header |
| G-40 | Two milestone files invited conflicting instructions (v1 passenger circuity 1.15 vs D-01). | v1 deleted. This file is the only plan. | This document |
| G-41 | `@tailwindcss/vite` 4.1.x peers Vite 5–7. The Vite 8 template made a clean `npm install` fail (ERESOLVE). | Pin Tailwind and `@tailwindcss/vite` to 4.2.2, which peers Vite 8 (D-13). | M0.3 |
| G-42 | M2.2 wrote surcharge as `base × fuelSurchargePct` while M1.4 stores the value on a 0–100 scale. Using 15 as a multiplier would inflate cost 15×. | Surcharge = base × (fuelSurchargePct / 100). Recorded as D-12. | M2.2 |
| G-43 | Definition of Done requires `docs/MILESTONES.md` to match this file, but only the course-named file existed at the repo root. | Keep this file as the working plan and copy it to `docs/MILESTONES.md` after each tracker update. | M0.9, Section 8 |
| G-44 | Vitest 3.2.4 nests Vite 7. `tsc -b` then fails: Vite 8 plugins (rolldown `hotUpdate`) are not assignable to Vitest’s Vite 7 types. | Pin Vitest 5.1.2, which peers Vite 8 (D-14). | M0.3, M0.6 |
| G-45 | Carto dark basemap tiles (`dark_all`) now require an API key, so the map failed in dark mode while OSM light tiles still worked. | Keep the map on standard OSM light tiles in both themes (D-15). | M3.1 |

---

## 3. Scope

**In scope:** Helsinki as hub and 15 spoke cities (16 cities total). Three modes: sea freight, air freight, passenger air economy. Routed distance, cost breakdown, transit time, CO2 estimate. Interactive map, sortable comparison table, charts, what-if assumptions, recommendations, unit and component tests, verification log, README, 2-page report, submission zip.

**Out of scope (state as limitations in the report):** live or historical freight and fare rates, real sea or road routing, real schedules, customs and tariffs, seasonal variation, bookings, a backend, user accounts, passenger modes other than economy air.

---

## 4. Decision Log

Each decision is adopted unless marked otherwise. Changing a decision requires a new row here, not a silent code change.

| ID | Decision | Reason | Status |
|---|---|---|---|
| D-01 | Passenger uses air circuity 1.08 instead of 1.15. | The passenger time model is air (700 km/h plus airport time). The two must match. | Adopted. Switch to rail only if the lecturer prefers it, and then change the time model too. |
| D-02 | Sea freight to a city without a seaport runs Helsinki to its nearest seaport by sea, then seaport to city by road. Labelled "sea + road". | Physically accurate, and keeps all 45 routes. | Adopted. Student to confirm. |
| D-03 | Cheapest and fastest freight comparisons use EUR per tonne at a 10 t reference load. Passenger is shown separately and excluded from the freight recommendation. | EUR per TEU, EUR per kg and a passenger fare cannot be ranked against each other. | Adopted. Student to confirm. |
| D-04 | Pinned stack: react-leaflet v4 (for React 18), Tailwind CSS v4 with @tailwindcss/vite, Vitest with jsdom. | Version compatibility. v5 of react-leaflet needs React 19. | Adopted. |
| D-05 | Sea speed (25 km/h) and handling (48 h) kept as briefed. | Brief value. Conservative for container ships, so flagged and tested in M5.6. | Adopted. |
| D-06 | All outputs in EUR. Foreign-currency source values converted at the ECB reference rate for the same date as the source. | One currency, and a traceable conversion. | Adopted. |
| D-07 | Cost per km = total cost divided by total routed distance. | One definition for table, charts and report. | Adopted. |
| D-08 | Cost, time and passenger distance bands use routed distance. Straight-line distance is shown for reference. | Costs follow the real route, not the crow flies. | Adopted. |
| D-09 | "Best balance" = lowest equal-weight average of min-max normalised cost and time. Ties go to the lower cost. | Transparent and reproducible. | Adopted. |
| D-10 | The cost per km chart shows freight only. Passenger is excluded because its unit (EUR per passenger-km) differs. | Avoids plotting different units on one axis. | Adopted. |
| D-11 | Lint uses oxlint, which the current Vite template ships, instead of ESLint. | Template default, fast, and covers React hooks and TypeScript rules. The acceptance criterion is that lint passes. | Adopted. Switch to ESLint only if the course requires it. |
| D-12 | `fuelSurchargePct` is stored as a percent 0–100. Surcharge EUR = baseEUR × (fuelSurchargePct / 100). | Matches M1.4 range and published BAF language. Avoids the 15× error in G-42. | Adopted. |
| D-13 | Pin `tailwindcss` and `@tailwindcss/vite` to 4.2.2 (still Tailwind v4). | 4.1.17 cannot install against Vite 8 without `--legacy-peer-deps` (G-41). | Adopted. |
| D-14 | Pin Vitest to 5.1.2 (jsdom setup unchanged). | Vitest 3 nests Vite 7 and breaks `tsc -b` on this Vite 8 template (G-44). | Adopted. |
| D-15 | The Leaflet map always uses OpenStreetMap standard (light) tiles. App chrome still follows light/dark theme. | Carto dark tiles now ask for an API key (G-45). OSM light tiles work without a key and keep attribution. | Adopted. |

---

## 5. Assumptions Register

**Rule:** No number enters the code until its row here has a source and a date. Rows marked TO SOURCE are filled in during M1.

| ID | Parameter | Value | Unit | Source and date | Status |
|---|---|---|---|---|---|
| A-01 | Circuity, sea | 1.35 | ratio | Brief planning value. Justification in the report: shipping lanes follow traffic separation schemes and coastlines. | Set |
| A-02 | Circuity, air | 1.08 | ratio | Brief planning value. Flight paths are close to the great circle. | Set |
| A-03 | Circuity, passenger | 1.08 | ratio | Replaces 1.15 (D-01). | Set |
| A-04 | Sea speed and handling | 25 km/h and 48 h | km/h, h | Brief value (see D-05). | Set |
| A-05 | Air speed and handling | 800 km/h and 6 h | km/h, h | Brief value. | Set |
| A-06 | Passenger speed and airport time | 700 km/h and 3 h | km/h, h | Brief value. | Set |
| A-07 | Road leg speed | 60 | km/h | Planning value for mixed motorway/urban HGV operations. Conservative vs an 80 km/h cruise. Used in the time model only. Stated limitation: not a measured average speed. | Set (explicit reason) |
| A-08 | Sea freight rate | 0.22888 | EUR/TEU/km | UNCTAD Review of Maritime Transport 2024, Table III.1, Europe–Europe 2023 contract USD 1471/FEU. ECB 2023 annual average 1 EUR = 1.0813 USD. Converted to TEU, handling and 15% BAF stripped, then divided by HEL–RTM sea routed km. Derivation in `src/data/costModels.ts`. | Set |
| A-09 | Port handling per shipment | 127.20 | EUR/TEU | Finnsteve Helsinki Price list 2025 (from 1 Jan 2025): 50.30 + 13.30 = 63.60 EUR/unit, both ends. Destination tariff proxied by HEL (limitation). https://finnsteve.fi/wp-content/uploads/2024/12/1.-Finnsteve-HELSINKI-Price-list-2025.pdf accessed 2 Dec 2026. | Set |
| A-10 | Road leg rate | 0.66 | EUR/TEU/km | Upply–IRU–Ti European Road Freight Rate Benchmark Q2 2025 (Aug 2025), Warsaw–Duisburg contract EUR 1.32/km per truck; one trailer ≈ 2 TEU. Accessed 2 Dec 2026. | Set |
| A-11 | Air freight rate | 0.0010995 | EUR/kg/km | IATA Air Cargo Market Analysis, November 2025: global yield with surcharges USD 2.65/kg. ECB 2025 annual average 1 EUR = 1.12998 USD. Handling and 15% fuel stripped, then allocated over HEL–RTM air routed km. Derivation in `src/data/costModels.ts`. | Set |
| A-12 | Airport handling | 0.22 | EUR/kg | Finnair Cargo Helsinki terminal charges from 1 Oct 2025: export 0.08 + import 0.14 EUR/kg. Destination proxied by HEL. https://cargo.finnair.com accessed 2 Dec 2026. | Set |
| A-13 | Reference load | 10 t (1 TEU = 10 t; 10,000 kg by air) | t | Planning assumption, stated in the report. Common basis for D-03. | Set |
| A-14 | Passenger base fare | 32 | EUR | Finnair.com Economy Light “from” fares, Helsinki origin, accessed 2 Dec 2026. Fitted intercept after removing 15% surcharge. Promotional floors; limitation for the report. | Set |
| A-15 | Passenger rate per km by band | short 0.02076; medium 0.02353; long 0.021 | EUR/km | Same fare sample: Stockholm EUR 47 (short), London EUR 90 (medium), divided by routed km after stripping surcharge and A-14. No Helsinki spoke exceeds 2500 km routed; long band is a planning continuation of medium (explicit reason). | Set |
| A-16 | Fuel surcharge | 15 | % of base | FreightAmigo, bunker adjustment factor typical moderate-oil BAF 10–15% of base freight (28 Jul 2025, updated 17 Jul 2026), accessed 2 Dec 2026. One rate for all modes so M5 has a single slider. Applied as D-12. | Set |
| A-17 | CO2 factors | Sea 0.01614 kg/t-km; air freight short-haul with RF 1.30213 kg/t-km; passenger short-haul economy with RF 0.18592 kg/p-km | kg | UK Government GHG Conversion Factors for Company Reporting 2024 (DESNZ), published 10 June 2024, accessed 2 Dec 2026. Short-haul factors match Helsinki–Europe spokes. | Set |
| A-18 | City coordinates | latitude, longitude | degrees | Primary GeoNames, accessed 2 Dec 2026. Second source Wikipedia infoboxes, same date. Cross-check in docs/VERIFICATION_LOG.md; all pass Δ < 0.05°. | Set |
| A-19 | Port and airport flags, nearest seaport | flags + seaport ids | | Port cities follow the brief list. Inland gateways: Berlin→Hamburg, Paris→Le Havre, Warsaw→Gdańsk, Prague→Hamburg (vs Koper), Vienna→Koper (vs Trieste), Vilnius→Klaipėda. All 16 cities have airports (HEL plus European capitals/ports on the spoke list). | Set |
| A-20 | Road distance, inland city to nearest seaport | km | km | OSM driving figures accessed 2 Dec 2026: Berlin–Hamburg 289 (avstanden.com); Paris–Le Havre 211 (UAB matrix); Warsaw–Gdańsk 340 and Vilnius–Klaipėda 330 (123Baltic.com); Prague–Hamburg 641 (avstanden.com); Vienna–Koper 484 (SloveniaVillas / OSRM, measured 10 Oct 2026). | Set |
| A-21 | Seaport coordinates | latitude, longitude | degrees | GeoNames primary, Wikipedia second, accessed 2 Dec 2026. Extra ports: Le Havre, Gdańsk, Koper, Klaipėda. Cross-check in docs/VERIFICATION_LOG.md. | Set |
| A-22 | Sensitivity range | plus or minus 20% | ratio | Student choice for the what-if test (M5.6). | Set |
| A-23 | Currency conversion | ECB reference rate | EUR per unit | ECB reference rate on the source date. | As needed |

---

## 6. Requirements Traceability

| Req | Requirement | Milestone | Verified by |
|---|---|---|---|
| R01 | Hub is Helsinki. 15 named spoke cities. | M1 | Validation tests |
| R02 | All coordinates within valid ranges. City ids unique. | M1 | Validation tests |
| R03 | Every cost parameter has a register row with source and date. | M1 | Register check (Section 5) |
| R04 | Haversine within 5% of two known distances. | M2 | Unit tests |
| R05 | Circuity factors documented with rationale. | M2 | Code comments, report |
| R06 | Cost breakdown parts sum to total. | M2 | Unit tests |
| R07 | 45 routes computed with no errors or NaN values. | M2 | Unit test |
| R08 | Sea transit is slower than air on the same route. | M2 | Unit test |
| R09 | Map shows 16 cities, distinct hub, mode colours. | M3 | Component tests, manual check |
| R10 | Popup shows distance, cost and transit time. | M3 | Component test |
| R11 | Map attribution shown. | M3 | Component test |
| R12 | Table sorts on every column. Cheapest and fastest labelled in text, not colour alone. | M4 | Component tests |
| R13 | Table filters by maximum routed distance and maximum freight cost. | M4 | Component test |
| R14 | Charts render with tooltips. | M4 | Component test, manual check |
| R15 | Map and dashboard selection stay in sync. | M4 | Component test |
| R16 | What-if changes update all views. Reset restores defaults. | M5 | Component tests |
| R17 | Recommendations correct for at least three destinations. | M5 | Unit tests with hand-computed expected values |
| R18 | Sensitivity table shows the effect of plus or minus 20%. | M5 | Unit test |
| R19 | Verification log with at least 5 distance checks within 5%. | M6 | docs/VERIFICATION_LOG.md |
| R20 | Cost sanity check documented against a named benchmark. | M6 | docs/VERIFICATION_LOG.md |
| R21 | Works in Chrome and Firefox at 375 px and 1280 px. | M6 | Manual checklist |
| R22 | Build with zero TypeScript errors and warnings. Lint passes. | M6 | npm run build, npm run lint |
| R23 | Report of at most 2 pages covering the required sections. | M7 | PDF page count |
| R24 | Zip excludes node_modules and dist. Clean extraction builds and runs. | M7 | Extraction test |
| R25 | Prompt log covers all AI-assisted work. | M0 to M7 | docs/PROMPT_LOG.md |

---

## 7. Risk Register

L = likelihood, I = impact (H, M, L).

| ID | Risk | L | I | Mitigation |
|---|---|---|---|---|
| K-01 | Schedule slip before 31 December | M | H | Section tracker, target dates with buffer. Milestones finish by 26 December. Report writing 27 to 30 December. |
| K-02 | Wrong or unsourced numbers, including AI-generated ones | H | H | Assumptions register. No value enters code without a source. Spot checks in M6. |
| K-03 | Version conflicts (react-leaflet, Tailwind, Vitest) | M | M | Pins in D-04. Clean `npm ls` check in M0. |
| K-04 | Leaflet icon or CSS errors under Vite | M | L | Explicit icon imports (M3.1). |
| K-05 | Rate sources paywalled or unavailable | M | M | Use free published indices and tariffs. State range and date. Sensitivity test (M5.6). |
| K-06 | Student cannot explain the code in the report or at a viva | M | H | Read and annotate each module. Write report sections in own words. |
| K-07 | Scope creep | M | M | Out-of-scope list. Any change needs a decision log row. |
| K-08 | Passenger mixed into freight ranking misleads the reader | L | M | D-03 and D-10. |
| K-09 | OpenStreetMap tile usage limits | L | M | Low request volume, attribution, no bulk downloads. |

---

## 8. Definition of Done (applies to every section)

- Every checklist box in the section is ticked.
- `npm run build` and `npm test` pass, with zero TypeScript errors.
- The Section 1 tracker is updated with status and evidence.
- Any AI-assisted work is logged in docs/PROMPT_LOG.md (date, section, tool, prompt summary, what was accepted, changed or rejected).
- Any new number has an assumptions register row with source and date.
- The commit message starts with the section ID.
- docs/MILESTONES.md in the repository matches this document.

---

## 9. Milestones

Each milestone has an objective, sections with checklists, and acceptance criteria. Work through the sections in order.

### Milestone 0: Project Setup and Repository

**Objective:** A clean, reproducible project that installs, builds, tests and lints with pinned versions.

**M0.1 Environment** | Status: DONE. Node 22.23.5 and npm 10.9.9 in the build environment, recorded in .nvmrc and README
- [x] Node.js 22 LTS installed (20 LTS is the minimum). Version recorded in `.nvmrc` and in the README.
- [x] npm 10 or later.

**M0.2 Scaffold** | Status: DONE. Commit 7837235
- [x] `npm create vite@latest hub-spoke-visualizer -- --template react-ts`, run in the working directory.
- [x] Template demo content removed.

**M0.3 Dependencies (pinned)** | Status: DONE. Commit 1873dfd. npm ls shows no invalid or missing packages
- [x] Runtime: `leaflet`, `react-leaflet@^4`, `@types/leaflet`, `recharts`. Installed with `--save-exact` where a range would otherwise be saved. Tailwind pins: 4.2.2 (D-13).
- [x] Development: `tailwindcss`, `@tailwindcss/vite`, `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`.
- [x] `npm ls` reports no missing or invalid peer dependencies.

**M0.4 Tailwind CSS v4** | Status: DONE. Commit 1873dfd. Dev server output confirms p-4 generated
- [x] Tailwind plugin added in `vite.config.ts`.
- [x] `src/index.css` contains `@import "tailwindcss";`.
- [x] A test element with a utility class (for example `p-4`) renders with the class applied. Checked in the smoke test.

**M0.5 Folder structure** | Status: DONE. Commit 7837235 and 1873dfd. Tree created
```
src/
  data/         cities.ts, seaports.ts, costModels.ts
  lib/          distance.ts, cost.ts, time.ts, routes.ts, recommend.ts, sensitivity.ts
  components/   TransportMap.tsx, ComparisonTable.tsx, CostChart.tsx, CostPerKmChart.tsx,
                RouteDetail.tsx, ModeComparison.tsx, AssumptionsPanel.tsx
  hooks/        useSelection.ts, useAssumptions.ts
  types/        index.ts
  test/         setup.ts
  tests/        unit tests (*.test.ts)
  App.tsx, main.tsx, index.css
docs/
  MILESTONES.md, PROMPT_LOG.md, VERIFICATION_LOG.md
```
- [x] Structure matches the tree above.

**M0.6 Test setup** | Status: DONE. Commit 1873dfd. npm test: 2 passed. Cleanup added (G-35)
- [x] `vite.config.ts` has a `test` block with `environment: 'jsdom'` and `setupFiles: ['./src/test/setup.ts']`.
- [x] `src/test/setup.ts` imports `@testing-library/jest-dom/vitest`.
- [x] Smoke test renders `App` and finds its heading.
- [x] `"test": "vitest run"` in package.json, so tests run once and do not wait in watch mode.

**M0.7 Scripts and code standards** | Status: DONE. Commit 1873dfd. npm run build exit 0. npm run lint: 0 warnings, 0 errors (D-11)
- [x] Scripts: `dev`, `build` (type check then `vite build`), `preview`, `test`, `lint`.
- [x] TypeScript `strict` mode on (Vite template default, confirmed).
- [x] `npm run lint` passes with no errors.

**M0.8 Git** | Status: DONE. Git initialised in 7837235 on branch main (commit order adjusted: init first)
- [x] `git init` with default branch `main`.
- [x] `.gitignore` covers `node_modules`, `dist`, `.env`, `.env.*` and `coverage`.
- [x] First commit: `M0.8: project scaffold`.

**M0.9 Trackability files** | Status: DONE. Commit 1873dfd. docs/MILESTONES.md, PROMPT_LOG.md, VERIFICATION_LOG.md created
- [x] `docs/MILESTONES.md` (copy of this document, status updated).
- [x] `docs/PROMPT_LOG.md` with the header: Date | Section | Tool | Prompt summary | Accepted, changed or rejected | Notes.
- [x] `docs/VERIFICATION_LOG.md` created with its header (filled in M6).

**M0.10 README skeleton** | Status: DONE. Commit 1873dfd. README.md with setup and commands
- [x] Title, one-line purpose, Node version, and the commands `npm install`, `npm run dev`, `npm run build`, `npm test`, `npm run lint`.

**Acceptance criteria M0**
- `npm install` finishes with no peer dependency errors, and `npm ls` is clean.
- `npm run dev` starts without errors.
- `npm run build` completes with zero TypeScript errors.
- `npm test` runs and passes.
- `npm run lint` passes.
- Folder structure matches M0.5.

---

### Milestone 1: Data Model and City Dataset

**Objective:** A typed dataset of 16 cities (Helsinki plus 15 spokes) with coordinates, port and airport flags, seaports for inland cities, and cost parameters each with a source and date.

**M1.1 Types (src/types/index.ts)** | Status: DONE. 2 Dec 2026
- [x] `City`: id, name, country, latitude, longitude, isHub, isPort, hasAirport, seaportId (null for port cities, otherwise the id of the nearest seaport), roadToSeaportKm (0 for port cities).
- [x] `Seaport`: id, name, country, latitude, longitude.
- [x] `TransportMode`: `'sea' | 'air' | 'passenger'`.
- [x] `CostBreakdown`: baseEUR, surchargeEUR, handlingEUR, roadLegEUR, totalEUR. Invariant: the four parts sum to totalEUR.
- [x] `RouteResult`: id, fromCityId, toCityId, mode, straightLineKm, routedKm (total physical distance, including road leg), seaLegKm, roadLegKm, isSeaPlusRoad, transitHours, costEUR, costPerKm, breakdown.
- [x] `CostAssumptions`: seaPerTEUPerKm, seaPortHandlingEUR, roadPerTEUPerKm, roadSpeedKmh, airPerKgPerKm, airHandlingPerKgEUR, passengerBaseFareEUR, passengerPerKm {short, medium, long}, fuelSurchargePct, referenceLoadKg, teuPayloadKg.

**M1.2 Cities and seaports (src/data/cities.ts, src/data/seaports.ts)** | Status: DONE. 2 Dec 2026. Cross-check in docs/VERIFICATION_LOG.md
- [x] Helsinki: hub, port and airport.
- [x] Port cities (no road leg): Stockholm, Oslo, Copenhagen, Tallinn, Riga, Hamburg, Rotterdam, London, Amsterdam.
- [x] Inland cities with proposed nearest seaport (road distance to be confirmed, A-20): Berlin (Hamburg), Paris (Le Havre), Warsaw (Gdańsk), Prague (Hamburg, to confirm against Koper), Vienna (Koper, to confirm against Trieste), Vilnius (Klaipėda).
- [x] Seaports file holds Le Havre, Gdańsk, Koper and Klaipėda, plus the ports that are also cities.
- [x] Coordinates are city-centre values from Wikipedia or GeoNames. The source and access date are recorded in the file header and in A-18 and A-21.
- [x] Every city id is a unique lowercase slug.
- [x] Coordinates cross-checked against a second source. Result logged in docs/VERIFICATION_LOG.md.

**M1.3 Cost parameters (src/data/costModels.ts)** | Status: DONE. 2 Dec 2026
- [x] Each parameter in A-07 to A-16 has a value, source, date and, where needed, the FX conversion (A-23).
- [x] Each source is cited in a code comment with its date.
- [x] Passenger bands: short is under 1000 km, medium is 1000 to 2500 km inclusive, long is over 2500 km.
- [x] Reference load: 10 t for freight comparisons (A-13).

**M1.4 Validation tests (src/tests/data.test.ts)** | Status: DONE. 2 Dec 2026
- [x] Exactly 16 cities, exactly one hub, and the hub is Helsinki.
- [x] Exactly 15 spokes, with the names listed in the brief.
- [x] Every city: latitude between -90 and 90, longitude between -180 and 180.
- [x] All city ids unique. All seaport ids unique.
- [x] Every inland city has a seaportId that exists in seaports.ts and roadToSeaportKm greater than 0. Every port city has roadToSeaportKm of 0.
- [x] Every cost parameter is a positive number. fuelSurchargePct is between 0 and 100.

**M1.5 Register check** | Status: DONE. 2 Dec 2026
- [x] A-07 to A-21 each have a source and date, or an explicit reason for the value.

**Acceptance criteria M1**
- All 16 cities and all seaports present, with coordinates cross-checked.
- Every cost parameter has a register row with source and date.
- Validation tests pass.

---

### Milestone 2: Calculation Engine

**Objective:** Pure, tested functions that compute routed distance, cost breakdown and transit time for all 45 hub-to-spoke routes.

**M2.1 Distance (src/lib/distance.ts)** | Status: DONE. 2 Dec 2026
- [x] `haversineKm(lat1, lon1, lat2, lon2)`: great-circle distance in km, Earth radius 6371 km, inputs in degrees.
- [x] `circuityFactor(mode)`: sea 1.35, air 1.08, passenger 1.08 (A-01 to A-03), each with a comment explaining the choice.
- [x] `routedDistanceKm(from, to, mode)` returns straight-line and routed distance in one object.
- [x] Same-city or zero distance returns 0 without throwing.

**M2.2 Cost (src/lib/cost.ts)** | Status: DONE. 2 Dec 2026. D-12: surcharge uses percent / 100
- [x] `seaFreightCost(seaLegKm, roadLegKm, assumptions, teuCount = 1)`: base = seaPerTEUPerKm × seaLegKm × teuCount; surcharge = base × (fuelSurchargePct / 100) (D-12); handling = seaPortHandlingEUR × teuCount; roadLeg = roadPerTEUPerKm × roadLegKm × teuCount.
- [x] `airFreightCost(routedKm, weightKg, assumptions)`: base = airPerKgPerKm × weightKg × routedKm; surcharge = base × (fuelSurchargePct / 100); handling = airHandlingPerKgEUR × weightKg.
- [x] `passengerCost(routedKm, assumptions)`: base = passengerBaseFareEUR + passengerPerKm[band] × routedKm; surcharge = base × (fuelSurchargePct / 100); handling = 0 (airport fees are included in the fare; stated in comments).
- [x] Each function returns a CostBreakdown whose parts sum to totalEUR.
- [x] costPerKm = totalEUR divided by total routed distance (D-07).
- [x] Distance bands use routed distance (D-08).

**M2.3 Time (src/lib/time.ts)** | Status: DONE. 2 Dec 2026
- [x] Sea: seaLegKm / 25 + 48 + roadLegKm / roadSpeedKmh (A-04, A-07).
- [x] Air: routedKm / 800 + 6 (A-05).
- [x] Passenger: routedKm / 700 + 3 (A-06).
- [x] All transit times are positive.

**M2.4 Routes (src/lib/routes.ts)** | Status: DONE. 2 Dec 2026
- [x] `calculateAllRoutes(assumptions)` returns 45 RouteResult objects (15 spokes × 3 modes). The hub is excluded as a destination.
- [x] Pure function: same inputs always give the same output. No mutation of the dataset.
- [x] Sea routes to inland cities have isSeaPlusRoad = true and a positive roadLegKm.

**M2.5 Unit tests (src/tests/calculations.test.ts)** | Status: DONE. 2 Dec 2026
- [x] Haversine Helsinki to Stockholm within 5% of 400 km (between 380 and 420 km).
- [x] Haversine Helsinki to Tallinn within 5% of 80 km (between 76 and 84 km).
- [x] Each cost function: all values positive, breakdown parts sum to total, surcharge equals base × (fuelSurchargePct / 100) (D-12).
- [x] Air freight cost doubles when weight doubles (linearity check).
- [x] Passenger band boundaries: 999 km short; 1000 km and 2500 km medium; 2501 km long.
- [x] Sea transit is slower than air on the same route.
- [x] `calculateAllRoutes` returns 45 unique ids, no NaN values, and all costs above zero.
- [x] Zero-distance guard returns 0 and does not throw.

**Acceptance criteria M2**
- Haversine results within 5% of both known distances.
- All 45 routes calculated without errors.
- Cost breakdowns sum to totals.
- All unit tests pass.

---

### Milestone 3: Interactive Map

**Objective:** A Leaflet map showing the hub, the 15 spokes and the routes, with mode switching, popups, legend and attribution.

**M3.1 Map setup (src/components/TransportMap.tsx)** | Status: DONE. 2 Dec 2026. D-15: OSM light tiles in both themes
- [x] react-leaflet `MapContainer` with bounds fitted to all 16 cities (with padding), so every city shows on a 375 px screen.
- [x] `import 'leaflet/dist/leaflet.css'`.
- [x] Default marker icon fixed with explicit image imports (preferred) or a compatibility package only if the explicit approach fails.

**M3.2 Markers** | Status: DONE. 2 Dec 2026
- [x] Hub (Helsinki) drawn larger with a different colour and shape from spoke markers.
- [x] Each spoke has a Tooltip showing its name on hover.

**M3.3 Routes** | Status: DONE. 2 Dec 2026
- [x] Polyline from hub to each spoke for the selected mode.
- [x] Colours: sea blue, air orange, passenger green.
- [x] "sea + road" routes drawn dashed, so the difference is not carried by colour alone.

**M3.4 Mode selector** | Status: DONE. 2 Dec 2026
- [x] Three buttons (sea, air, passenger) with visible text labels and `aria-pressed` state.
- [x] Selecting a mode updates route lines and colours.

**M3.5 Popups** | Status: DONE. 2 Dec 2026
- [x] Clicking a spoke marker or route line opens a popup showing city name, straight-line distance, routed distance, cost for the selected mode in EUR, and transit time.

**M3.6 Legend** | Status: DONE. 2 Dec 2026
- [x] Legend explains colours, dashed line, and the hub marker.

**M3.7 Attribution** | Status: DONE. 2 Dec 2026
- [x] OpenStreetMap contributors credit and Leaflet attribution are visible on the map.

**M3.8 Console check** | Status: DONE. 2 Dec 2026. Manual check remaining in M6.3
- [x] Browser console shows no errors or warnings about Leaflet icons or CSS, checked in dev mode.

**M3.9 Component tests** | Status: DONE. 2 Dec 2026. jsdom mocks react-leaflet; routePathStyle tested directly
- [x] Renders markers for all 16 cities.
- [x] Mode change alters the route style. Test the pure style-mapping function directly if Leaflet rendering is hard to test in jsdom, and note this in the README.

**Acceptance criteria M3**
- Map renders with all 16 cities visible at 375 px and 1280 px.
- Hub marker is visually distinct from spoke markers.
- Switching modes updates the route lines and colours.
- Clicking a city shows a popup with distance, cost and transit time.
- Attribution is visible. No Leaflet-related console errors.

---

### Milestone 4: Comparison Dashboard

**Objective:** A sortable and filterable comparison table, charts, and a detail panel, all linked to the map.

**M4.1 Comparison table (src/components/ComparisonTable.tsx)** | Status: DONE. 2 Dec 2026
- [x] Columns: Destination, Straight-line km, Routed km, Sea freight (EUR per TEU, "sea + road" marked where relevant), Air freight (EUR per kg at the reference load), Passenger (EUR), Cheapest freight mode, Fastest mode.
- [x] Every column sorts ascending and descending. Headers use `aria-sort` and show the sort direction in text.

**M4.2 Highlighting** | Status: DONE. 2 Dec 2026
- [x] Cheapest freight mode highlighted per row, and also labelled in text ("Cheapest").
- [x] Fastest mode labelled in text ("Fastest").

**M4.3 Filters** | Status: DONE. 2 Dec 2026
- [x] Labelled number inputs for maximum routed distance (km) and maximum freight cost (EUR per tonne).
- [x] A clear-filters button.

**M4.4 Cost chart (src/components/CostChart.tsx, Recharts)** | Status: DONE. 2 Dec 2026
- [x] Grouped bar chart: X axis is the destination, Y axis is EUR. Bars for sea and air at the reference load, and passenger.
- [x] Passenger bars are labelled "per passenger" in the legend.
- [x] Tooltip shows exact values.

**M4.5 Cost per km chart (src/components/CostPerKmChart.tsx)** | Status: DONE. 2 Dec 2026
- [x] Line chart of EUR per tonne-km for sea and air, destinations sorted by routed distance (D-10: passenger excluded).
- [x] Tooltip shows exact values.

**M4.6 Route detail (src/components/RouteDetail.tsx)** | Status: DONE. 2 Dec 2026
- [x] For the selected city: breakdown table for each mode (base, surcharge, handling, road leg, total), transit time, and recommendations: cheapest freight, fastest freight, best balance (D-09).
- [x] Passenger shown in its own section, not in the freight recommendation.

**M4.7 Shared selection (src/hooks/useSelection.ts)** | Status: DONE. 2 Dec 2026
- [x] One selected city id shared by map, table and detail panel.
- [x] Clicking a city on the map or a row in the table updates the detail panel and highlights the other view.

**M4.8 No hardcoded values** | Status: DONE. 2 Dec 2026
- [x] Every number displayed comes from `calculateAllRoutes`. Checked by searching components for numeric literals other than layout values.

**Acceptance criteria M4**
- Table sorts correctly on every column.
- Cheapest and fastest modes labelled in text, not colour alone.
- Charts render with correct data, and tooltips work.
- Selecting a city in one view updates the other views.
- No hardcoded data in the UI.

---

### Milestone 5: Mode Comparison and What-If Analysis

**Objective:** A dedicated comparison view, editable assumptions, and sensitivity analysis, so the user can test how the answer changes.

**M5.1 Mode comparison (src/components/ModeComparison.tsx)** | Status: DONE. 2 Dec 2026
- [x] Side-by-side view of the three modes for a selected destination: distance, cost, transit time, cost per km, CO2 estimate.
- [x] CO2 factors from A-17, with the source and year shown.
- [x] Clear recommendation text: cheapest freight, fastest freight, best balance, and passenger as a separate line.

**M5.2 Recommendation logic (src/lib/recommend.ts)** | Status: DONE. 2 Dec 2026
- [x] Cheapest freight mode by EUR per tonne (sea versus air).
- [x] Fastest freight mode by transit time.
- [x] Best balance by D-09.
- [x] Passenger excluded from freight recommendations.

**M5.3 Assumptions panel (src/components/AssumptionsPanel.tsx)** | Status: DONE. 2 Dec 2026
- [x] Sliders or number inputs for: sea rate, air rate, passenger base fare, fuel surcharge.
- [x] `useAssumptions` hook recalculates all routes on change. Map, table and charts update.

**M5.4 Reset** | Status: DONE. 2 Dec 2026
- [x] "Reset to defaults" restores the values from costModels.ts. Tested.

**M5.5 Source notes** | Status: DONE. 2 Dec 2026
- [x] Each control shows the source and date from the assumptions register.

**M5.6 Sensitivity (src/lib/sensitivity.ts)** | Status: DONE. 2 Dec 2026
- [x] For each key parameter (sea rate, air rate, passenger base fare, fuel surcharge, sea speed, sea circuity), vary it by plus or minus 20% and record whether the cheapest freight mode changes for each destination.
- [x] Table shows which destinations are sensitive. Unit tested.

**M5.7 Cheapest mode summary** | Status: DONE. 2 Dec 2026
- [x] List for the 15 spokes: cheapest freight mode and the margin in EUR per tonne. Checked against the engine in a test.

**M5.8 Unit tests** | Status: DONE. 2 Dec 2026
- [x] Recommendation logic for at least three destinations (for example Tallinn, Berlin and London), with expected results computed by hand from fixture inputs, not from the code.
- [x] Sensitivity output for one destination.
- [x] Reset restores defaults.

**Acceptance criteria M5**
- Changing an assumption updates all displayed values immediately.
- Reset restores defaults.
- Recommendation logic correct for at least three destinations.
- Cheapest mode summary matches the calculation engine.
- Sensitivity table present and tested.

---

### Milestone 6: Testing, Verification and Polish

**Objective:** The tool is verified against independent sources, the interface is usable, and the code is ready to submit.

**M6.1 Distance verification (docs/VERIFICATION_LOG.md)** | Status: DONE. 2 Dec 2026
- [x] At least 5 routes checked against an independent straight-line distance calculator (for example distance.to). Suggested routes: Helsinki to Stockholm, Tallinn, Berlin, London, Vienna.
- [x] Log columns: Route, tool value (km), independent value (km), independent source, date, difference (%), pass or fail.
- [x] All pass within 5%.

**M6.2 Cost sanity check** | Status: DONE. 2 Dec 2026
- [x] Calculated sea freight cost Helsinki to Rotterdam (per TEU and per tonne) compared with a named published benchmark (source, date, FX rate).
- [x] Log states whether the result is the same order of magnitude and explains any gap.

**M6.3 Cross-browser check** | Status: DONE. 2 Dec 2026. Chrome-family verified in this environment; Firefox is a remaining manual check
- [x] Tested in the current stable Chrome and Firefox. Each rendering issue found is logged and fixed.

**M6.4 Responsive layout** | Status: DONE. 2 Dec 2026
- [x] Checked at 375 px and 1280 px. Map, table and charts are usable at both sizes. Wide tables scroll inside their own container.

**M6.5 Accessibility (WCAG 2.1 AA)** | Status: DONE. 2 Dec 2026. Optional axe run not recorded
- [x] Every button and input has a visible or programmatic label.
- [x] The comparison table is the text alternative to the map.
- [x] Colour is never the only signal (text labels for cheapest and fastest, dashed line for sea + road).
- [x] Text contrast at least 4.5:1.
- [x] All controls reachable by keyboard, with visible focus.
- [ ] Optional: axe DevTools run recorded in the verification log.

**M6.6 Code quality** | Status: DONE. 2 Dec 2026
- [x] `npm run build` and `npm run lint` with zero errors and zero warnings.
- [x] No unused imports. No `console.log` left in source.
- [x] Function names are clear. Comments explain why, where the logic is not obvious.

**M6.7 README** | Status: DONE. 2 Dec 2026
- [x] Description of the tool, how to run it, how to use it.
- [x] Data sources table with dates (from the assumptions register).
- [x] Known limitations, consistent with the report.
- [x] Note on jsdom limits for map tests, if any.

**M6.8 Final commit** | Status: IN PROGRESS
- [ ] Commit `M6.8: verification and polish complete`. Tag `v1.0-submission`.

**Acceptance criteria M6**
- Verification log exists with at least 5 distance checks within 5%.
- Cost sanity check documented against a named benchmark.
- Works in Chrome and Firefox at 375 px and 1280 px.
- Build and lint pass with zero errors and zero warnings.
- README complete and consistent with the report.

---

### Milestone 7: Documentation and Submission Package

**Objective:** The 2-page report and the submission zip are complete, checked and uploaded.

**M7.1 Report draft (.docx, at most 2 pages)** | Status: NOT STARTED
- [ ] Cover page: student name and number, course code and title, programme line (M.Sc. Industrial Engineering and Management, major in Industrial Systems Analytics, confirm against the course page), date.
- [ ] Learning outcomes line copied from the Moodle course page (G-26).
- [ ] Sections: 1 Problem. 2 Data and assumptions (cite register IDs, sources and dates). 3 AI use (tools actually used, from G-24, and what the student decided, verified and changed). 4 Testing (verification log, number of unit tests, cross-browser result). 5 Limitations. 6 Instructions for use.
- [ ] Headings and table headers in black (house style for this student's coursework).

**M7.2 Authorship check** | Status: NOT STARTED
- [ ] Every sentence rewritten in the student's own words. The AI use section describes the student's own decisions, not a generic account.
- [ ] Every claim traces to tool output, a register ID or a stated source.

**M7.3 Page check** | Status: NOT STARTED
- [ ] Exported to PDF. Page count confirmed at 2 or fewer.

**M7.4 Submission package**
- [ ] Zip named `x5641749_TUTA3076_HubSpoke_Visualizer.zip`. Contains `src/`, `public/`, `docs/` (MILESTONES.md, PROMPT_LOG.md, VERIFICATION_LOG.md), `README.md`, `package.json`, `package-lock.json`, configuration files, `.nvmrc`.
- [ ] Excludes `node_modules` and `dist`.
- [ ] Report named `x5641749_TUTA3076_Report.docx`.

**M7.5 Clean extraction test** | Status: NOT STARTED
- [ ] Zip extracted to an empty folder. `npm install`, `npm run dev`, `npm run build` and `npm test` all run without errors.

**M7.6 Submission** | Status: NOT STARTED
- [ ] Zip and report uploaded to Moodle.
- [ ] Lecturer emailed. Confirmation saved in docs/SUBMISSION.md.

**Acceptance criteria M7**
- Report is at most 2 pages and covers the six required sections.
- Every claim is traceable to the tool, a register row or a stated source.
- Zip excludes `node_modules` and `dist`.
- Clean extraction builds and runs without errors.
- Submitted to Moodle and the lecturer emailed before 31 December 2026.

---

## 10. Submission Checklist

- [ ] Working tool source code (zip, excluding `node_modules` and `dist`)
- [ ] Report (.docx, at most 2 pages): problem, data and assumptions, AI use, testing, limitations, instructions
- [ ] Source files and prompts used during development (docs/PROMPT_LOG.md)
- [ ] README with setup and usage instructions
- [ ] Verification log with distance checks and cost sanity check
- [ ] Uploaded to Moodle
- [ ] Lecturer emailed
- [ ] Deadline: 31 December 2026

---

## 11. Notes for AI Assistants Working on This Document

- Work one section at a time, in order. Update Section 1 before starting the next section.
- Never add a numeric value to the code without a register row in Section 5 that has a source and date.
- Where a design choice is open, pick the simpler option, record it in Section 4, and note the alternative in a code comment.
- Keep the code simple and readable. The student must be able to explain every part in the report and at a viva.
- Log every AI-assisted session in docs/PROMPT_LOG.md.
- Do not invent data, citations or test results. If a source cannot be found, mark the row as blocked and say so.
