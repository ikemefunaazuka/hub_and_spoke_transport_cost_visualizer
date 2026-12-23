# Prompt log

Student: Precious Ikemefuna Azuka (x5641749). Course: TUTA3076, Option 3 (AI supported tool building).

This is how I used AI to build the Hub and Spoke Transport Cost Visualizer, in the order the work was done. The prompts are summaries in my own words, not copies of the chat. For each step I note what I asked for, what I got back, and what I kept or had to send back.

**Tools:** Cursor with Grok 4.6 for the plan, code and tests.

**Dates:** The Cursor sessions below are from 2 December 2026. An earlier project setup is dated 26 November in my milestone plan, but I started again from an empty folder on 2 December, so that is where this log starts. The code was committed once, at the end of that day.

## How I worked

1. Agree on a plan before any code.
2. Ask for one or two milestones at a time, in order: data, calculations, map, dashboard, what-if, testing.
3. Run it and look at it in the browser.
4. Send screenshots of what is wrong and ask again.
5. No number goes into the code without a source and a date.

## 1. Sorting out the plan

**What I asked:** I had two milestone files that did not agree with each other. I asked Cursor to scan both, keep version 2 if it covered everything, delete the other one, and then start on milestones 1 and 2.

**What came back:** Version 2 was enough, but it had lost the short project overview and the list of the 15 cities, so those were added back. It also marked the project setup as done, although the folder had no code in it.

**What I kept or changed:** One plan only. The old plan gave passengers a circuity factor of 1.15, which fits road or rail, while the time model was for flights. We went with 1.08, the same as air freight.

## 2. Project setup (M0)

**What I asked:** Create the Vite and React 18 project again in this folder, with fixed versions of Leaflet, Tailwind and Vitest.

**What came back:** The current Vite template installs React 19, so React had to be pinned to 18.3.1 with react-leaflet 4.

**What went wrong:**
- Tailwind 4.1 would not install with Vite 8. Fixed by using 4.2.2.
- Vitest 3 brought its own older Vite and broke the type check. Fixed by using 5.1.2.

**What I kept or changed:** The linter that comes with the template (oxlint) instead of adding ESLint.

## 3. City data and cost figures (M1)

**What I asked:** Find real sources for the cost parameters. Do not make them up.

**What came back:** Published figures with the calculation written next to each one in `src/data/costModels.ts`: UNCTAD for sea, IATA for air, Finnsteve and Finnair Cargo for handling, Upply, IRU and Ti for road, Finnair for fares, and ECB for exchange rates. City coordinates came from GeoNames and were compared with Wikipedia.

**What I kept or changed:** Accepted, with two weak points noted. The Finnair fares are the lowest advertised prices, so real tickets usually cost more. The 15% fuel surcharge comes from a freight company's blog.

## 4. Calculation engine (M2)

**What I asked:** Build the distance, cost, time and route calculations, with tests.

**What came back:** 45 routes from one function, and a cost breakdown that always adds up to the total.

**What went wrong:** The plan stored the fuel surcharge as 15 but multiplied by it directly, which would have made it 15 times the base cost instead of 15%. The formula was corrected to divide by 100, and a test now checks it.

## 5. Map and dashboard (M3 and M4)

**What I asked:** Finish the map and the comparison dashboard. Add dark mode, a header and footer, a scroll-to-top button and a glass style, and use the logo and images I had made.

**What came back:** The map, sortable table, charts and route detail, all following the same selected city.

**What went wrong:** The dark map tiles needed an API key, so the map failed in dark mode.

**What I kept or changed:** The map stays on the normal OpenStreetMap tiles in both themes. Only the rest of the page goes dark.

## 6. First round of screenshots

**What I asked:** I went through the page and sent screenshots of the problems: text that was hard to read in dark mode, the logo, filters, charts, missing thousand separators, flags, icons, tooltips, and a sensitivity section that looked empty.

**What came back:** Better contrast, grouped numbers and new mode icons. The sensitivity section was not broken. It shows 0 changes because sea freight stays cheapest at ±20%, so a sentence was added to explain that.

**What I kept or changed:** Accepted. I also gave Cursor new icon and hero images to replace the generic icons and emoji.

## 7. Mode comparison, what-if and sensitivity (M5 and M6)

**What I asked:** If the map and dashboard are done, finish the mode comparison, what-if controls, sensitivity test, verification log and README.

**What came back:** Recommendations, the assumptions panel, the sensitivity table, CO2 estimates, the checks and a first README.

**What I kept or changed:** The calculations were in place, but the screenshots still showed several interface problems, so I did not accept the interface yet.

## 8. Getting the interface right

This took two rounds.

**What I asked:** Fix the missing flags, the cut-off tooltips in the comparison, tight padding, unclear collapse icons, the mobile layout and the position of the reset tooltip. The sensitivity section should also follow the city I pick on the map. I asked for a proper README and an updated prompt log as well.

**First try, only partly accepted:** Windows still showed country letters instead of flags, the table tooltips were still cut off, and the reset tooltip sat in the middle of the panel. It was also easy to miss that the sensitivity section had changed city.

**Second try, accepted:** I sent the request again with a screenshot of every section. The flags became small images inside the code, the tooltips were placed outside the table, and the selected city now comes first in the sensitivity section with its live costs above it.
