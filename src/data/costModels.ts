/**
 * Default cost assumptions. Every value has a register row (A-07 to A-16, A-23).
 * Do not edit a number here without updating docs/MILESTONES.md Section 5.
 */
import type { Co2Factors, CostAssumptions } from '../types'

/**
 * A-16: 15% of base freight (sea/air) or base fare (passenger).
 * FreightAmigo, "Understanding the bunker adjustment factor", typical moderate-oil
 * BAF 10–15% of base freight (published 28 Jul 2025, updated 17 Jul 2026), accessed 2 Dec 2026.
 * One percentage is used for all modes so the what-if slider has a single control (M5).
 */
export const FUEL_SURCHARGE_PCT = 15

/**
 * A-09: Port handling per TEU per shipment, both ends.
 * Finnsteve Helsinki terminal list from 1 Jan 2025: receiving/delivery EUR 50.30/unit
 * + terminal and registration EUR 13.30/unit = EUR 63.60 at origin.
 * Same tariff applied as a proxy at destination (destination tariffs vary; stated limitation).
 * Source: https://finnsteve.fi/wp-content/uploads/2024/12/1.-Finnsteve-HELSINKI-Price-list-2025.pdf
 * accessed 2 Dec 2026.
 */
export const SEA_PORT_HANDLING_EUR = 63.6 * 2

/**
 * A-08 derivation (UNCTAD Europe–Europe 2023 contract rate, gate-in/gate-out, USD per FEU):
 * 1471 USD/FEU (UNCTAD Review of Maritime Transport 2024, Table III.1, Europe to Europe 2023).
 * ECB annual average 2023: 1 EUR = 1.0813 USD (EXR.A.USD.EUR.SP00.A).
 * 1471 / 1.0813 / 2 = 680.20 EUR/TEU all-in, including THC and surcharges.
 * Subtract A-09 handling 127.20 EUR → 553.00 EUR ocean+BAF.
 * Strip 15% BAF: base = 553.00 / 1.15 = 480.87 EUR.
 * Divide by Helsinki–Rotterdam sea routed distance (haversine × 1.35 ≈ 2100.97 km):
 * 480.87 / 2100.97 = 0.22888 EUR per TEU per km.
 */
export const SEA_PER_TEU_PER_KM = 0.22888

/**
 * A-10: Upply–IRU–Ti European Road Freight Rate Benchmark Q2 2025 (Aug 2025),
 * Warsaw–Duisburg contract EUR 1.32/km for a truck. One trailer ≈ 2 TEU,
 * so EUR 0.66 per TEU per km. Accessed 2 Dec 2026.
 */
export const ROAD_PER_TEU_PER_KM = 0.66

/**
 * A-07: Planning speed for mixed motorway/urban HGV operations.
 * Used only in the time model, not in cost. Conservative relative to an 80 km/h
 * motorway cruise; documented as a planning value (not a measured average speed).
 */
export const ROAD_SPEED_KMH = 60

/**
 * A-12: Finnair Cargo Helsinki terminal charges from 1 Oct 2025:
 * export EUR 0.08/kg + import EUR 0.14/kg = EUR 0.22/kg for origin export plus
 * destination import, using the HEL tariff as the destination proxy.
 * https://cargo.finnair.com (Terminal service charges Oct 2025), accessed 2 Dec 2026.
 */
export const AIR_HANDLING_PER_KG_EUR = 0.22

/**
 * A-11 derivation (IATA Air Cargo Market Analysis, November 2025):
 * global yield with surcharges USD 2.65/kg.
 * ECB 2025 annual average 1 EUR = 1.12998 USD → 2.345 EUR/kg all-in.
 * Subtract handling 0.22 → 2.125 EUR/kg freight+surcharge.
 * Strip 15% fuel surcharge: base = 2.125 / 1.15 = 1.848 EUR/kg.
 * Allocate over Helsinki–Rotterdam air routed distance (haversine × 1.08 ≈ 1680.78 km):
 * 1.848 / 1680.78 = 0.0010995 EUR per kg per km.
 */
export const AIR_PER_KG_PER_KM = 0.0010995

/**
 * A-14 and A-15: Finnair.com Economy Light "from" fares, Helsinki origin,
 * accessed 2 Dec 2026 (https://www.finnair.com/en/offers):
 * Stockholm EUR 47, London EUR 90. Prices include taxes and carrier surcharges.
 * Fitted after removing 15% fuel surcharge:
 *   net = advertised / 1.15
 *   base fare 32 EUR (airport/tax-like intercept)
 *   short: (47/1.15 - 32) / 427.29 km routed HEL–STO = 0.02076 EUR/km
 *   medium: (90/1.15 - 32) / 1966.18 km routed HEL–LON = 0.02353 EUR/km
 * Long-haul band: no spoke from Helsinki exceeds 2500 km routed; 0.021 EUR/km
 * is a planning continuation of the medium band (explicit reason, A-15).
 * Promotional "from" fares understate typical walk-up economy; limitation in the report.
 */
export const PASSENGER_BASE_FARE_EUR = 32
export const PASSENGER_PER_KM_SHORT = 0.02076
export const PASSENGER_PER_KM_MEDIUM = 0.02353
export const PASSENGER_PER_KM_LONG = 0.021

/** A-13: 10 t reference load. 1 TEU = 10 t; air uses 10,000 kg. */
export const REFERENCE_LOAD_KG = 10_000
export const TEU_PAYLOAD_KG = 10_000

/**
 * A-17: UK Government GHG Conversion Factors for Company Reporting 2024
 * (Department for Energy Security and Net Zero, published 10 June 2024),
 * accessed 2 December 2026.
 * https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2024
 * Sea: Freighting goods, cargo ship, container ship, average (kg CO2e / tonne-km).
 * Air freight: Freighting goods, freight flights, short-haul, with radiative forcing.
 * Passenger: Business travel-air, short-haul, economy class, with radiative forcing.
 * Short-haul factors match Helsinki–Europe spokes (all under 2,500 km routed).
 */
export const defaultCo2Factors: Co2Factors = {
  seaKgPerTonneKm: 0.01614,
  airKgPerTonneKm: 1.30213,
  passengerKgPerPassengerKm: 0.18592,
  source:
    'UK Government GHG Conversion Factors for Company Reporting 2024 (DESNZ), accessed 2 Dec 2026',
  year: 2024,
}

export const defaultAssumptions: CostAssumptions = {
  seaPerTEUPerKm: SEA_PER_TEU_PER_KM,
  seaPortHandlingEUR: SEA_PORT_HANDLING_EUR,
  roadPerTEUPerKm: ROAD_PER_TEU_PER_KM,
  roadSpeedKmh: ROAD_SPEED_KMH,
  airPerKgPerKm: AIR_PER_KG_PER_KM,
  airHandlingPerKgEUR: AIR_HANDLING_PER_KG_EUR,
  passengerBaseFareEUR: PASSENGER_BASE_FARE_EUR,
  passengerPerKm: {
    short: PASSENGER_PER_KM_SHORT,
    medium: PASSENGER_PER_KM_MEDIUM,
    long: PASSENGER_PER_KM_LONG,
  },
  fuelSurchargePct: FUEL_SURCHARGE_PCT,
  referenceLoadKg: REFERENCE_LOAD_KG,
  teuPayloadKg: TEU_PAYLOAD_KG,
}
