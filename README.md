# Hub and Spoke Transport Cost Visualizer

Planning tool that compares **sea freight**, **air freight**, and **passenger air economy** from **Helsinki** to 15 European cities. Coursework for **TUTA3076** Option 3 (AI supported tool building), University of Vaasa.

The app is a static front end. Every cost, time, and CO2 figure is a sourced planning estimate in **EUR**. It is not a live quote, booking engine, or tariff API.

| | |
|---|---|
| Student | Precious Ikemefuna Azuka (`x5641749`) |
| Course | TUTA3076 Independent Laboratory Project Work or Literature Work in Industrial Management, 2026–2027 |
| Deadline | 31 December 2026 |
| Status | Milestones 0–6 complete in this repository. Milestone 7 is the report and submission zip. |

## Features

- Interactive Leaflet map of the Helsinki hub and 15 spokes, with sea / air / passenger routes
- Sortable, filterable comparison table (distance, cost, cheapest freight, fastest mode)
- Grouped cost chart and freight-only cost-per-km chart
- Route detail with a full cost breakdown per mode
- Mode comparison with CO2 estimates and pill-style recommendations
- What-if sliders for sea rate, air rate, passenger base fare, and fuel surcharge
- Sensitivity table (±20% on key assumptions) tied to the selected spoke
- Light and dark chrome; the map stays on OpenStreetMap standard tiles in both themes

## Spokes

Stockholm, Oslo, Copenhagen, Tallinn, Riga, Vilnius, Berlin, Hamburg, Rotterdam, London, Paris, Warsaw, Prague, Vienna, Amsterdam.

Inland sea routes (Berlin, Paris, Warsaw, Prague, Vienna, Vilnius) are labelled **sea + road**: Helsinki to the nearest seaport by sea, then a road leg.

## Tech stack

| Layer | Choice |
|---|---|
| UI | React 18, TypeScript, Vite 8 |
| Map | Leaflet + react-leaflet v4 |
| Charts | Recharts |
| Style | Tailwind CSS v4 (`@tailwindcss/vite`) plus project CSS |
| Tests | Vitest, jsdom, React Testing Library |
| Lint | oxlint |

Pinned versions live in `package.json` (React 18.3.1, react-leaflet 4.2.1, Tailwind 4.2.2, Vitest 5.1.2). react-leaflet v5 requires React 19, so v4 is required.

## Requirements

- Node.js **22 LTS** (see `.nvmrc`). Node 20 LTS is the minimum.
- npm 10 or later.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Type-check and production build |
| `npm run preview` | Serve the production build |
| `npm test` | Unit and component tests (single run) |
| `npm run lint` | oxlint |

## How to use the tool

1. **Map** — switch mode, then click a spoke or a route line. Popups show distance, cost, and transit time. The selected city is shared with the table, route detail, what-if strip, and sensitivity card.
2. **Comparison table** — sort any column. Filter by maximum routed kilometres or EUR per tonne. Click a destination to jump to route detail.
3. **Charts** — grouped cost bars (passenger labelled per person) and freight-only EUR per tonne-km.
4. **Route detail / mode comparison** — breakdowns, recommendations (cheapest freight, fastest freight, best balance), and CO2. Passenger is shown separately and is not a freight option.
5. **What-if** — change a rate. All views recalculate at once. The live cost strip uses the selected spoke and highlights the map’s current mode. **Reset to defaults** restores `src/data/costModels.ts`.
6. **Sensitivity** — each key assumption is shocked by ±20%. The selected map destination is listed first and in a dedicated card. Use the chevron to expand or collapse a parameter.

On a narrow screen, swipe wide tables sideways. Section headings collapse with a chevron if you want a shorter page.

## Project layout

```
src/
  data/         cities, seaports, cost models (sourced numbers)
  lib/          distance, cost, time, routes, recommend, sensitivity, CO2
  components/   map, table, charts, detail, what-if, chrome
  hooks/        selection, assumptions, theme
  types/        shared TypeScript types
  tests/        Vitest suites
docs/
  MILESTONES.md          copy of the working plan
  PROMPT_LOG.md          AI-assisted sessions
  VERIFICATION_LOG.md    coordinate, distance, and cost checks
```

The working milestone plan is `TUTA3076_HubSpoke_Visualizer_Milestones.md` at the repository root. `docs/MILESTONES.md` must match it.

## Data sources

Every numeric assumption has a register row in the milestone document (Section 5) and a comment in `src/data/costModels.ts`. Do not change a number in code without updating that register.

| ID | Parameter | Source (summary) | Date |
|---|---|---|---|
| A-08 | Sea rate | UNCTAD Review of Maritime Transport 2024, Europe–Europe 2023, ECB 2023 FX | 2024 / 2023 |
| A-09 | Port handling | Finnsteve Helsinki Price list 2025 | accessed 2 Dec 2026 |
| A-10 | Road leg | Upply–IRU–Ti European Road Freight Rate Benchmark Q2 2025 | Aug 2025 |
| A-11 | Air rate | IATA Air Cargo Market Analysis, November 2025, ECB 2025 FX | Nov 2025 |
| A-12 | Airport handling | Finnair Cargo Helsinki terminal charges from 1 Oct 2025 | accessed 2 Dec 2026 |
| A-14, A-15 | Passenger fare | Finnair.com Economy Light “from” fares | accessed 2 Dec 2026 |
| A-16 | Fuel surcharge | FreightAmigo typical moderate-oil BAF 10–15% | accessed 2 Dec 2026 |
| A-17 | CO2 factors | UK Government GHG Conversion Factors 2024 (DESNZ) | 2024 |
| A-18, A-21 | Coordinates | GeoNames, cross-checked with Wikipedia | accessed 2 Dec 2026 |
| A-23 | FX | ECB reference / annual average on the source date | as needed |

City-centre coordinates are GeoNames. Map tiles and attribution: OpenStreetMap contributors and Leaflet.

## Ranking rules

- Freight ranking uses **EUR per tonne** at a **10 t** reference load (one TEU or 10,000 kg by air).
- **Passenger air is not a freight option** and is excluded from cheapest / best-balance freight labels.
- **Best balance** is the lower equal-weight average of min-max normalised cost and time. Ties go to the lower cost.
- Cost, time, and passenger distance bands use **routed** distance. Straight-line distance is shown for reference.
- Cost per km is total EUR divided by total routed kilometres.

## Testing

```bash
npm test
npm run lint
npm run build
```

- Calculation tests cover haversine checks, cost-breakdown invariants, 45 routes, recommendations, and sensitivity.
- Map tests mock `react-leaflet` in jsdom. Leaflet canvas rendering is a manual check (see `docs/VERIFICATION_LOG.md`).
- Component tests cover table sort/filter, reset-to-defaults, and selection sync into the sensitivity card and live cost strip.

## Browser support

Checked in a Chromium-family browser at about 375 px and 1280 px. Firefox is a remaining manual check on the student’s machine.

## Known limitations

- Rates are planning values, not live freight or fare APIs.
- Sea and road distances use circuity factors, not a router or AIS tracks.
- Sea speed 25 km/h and 48 h handling are brief values (conservative for container ships).
- Destination port and airport tariffs are proxied by Helsinki tariffs where a local tariff was not used.
- Passenger “from” fares are promotional floors and understate typical walk-up economy.
- No customs, tariffs, seasonality, schedules, or bookings.
- Carto dark map tiles were not used: they now require an API key. The map stays on OSM standard tiles in both themes.

## Licence and authorship

Coursework for TUTA3076, 2026–2027. Student: Precious Ikemefuna Azuka (x5641749). Not licensed for commercial use.
