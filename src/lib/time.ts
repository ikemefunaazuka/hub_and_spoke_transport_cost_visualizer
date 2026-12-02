import type { CostAssumptions } from '../types'

function assertNonNegativeDistance(distanceKm: number): void {
  if (distanceKm < 0) {
    throw new Error('Distance must be zero or positive')
  }
}

/** Brief planning values (A-04 to A-06, D-05). Overridable for the sensitivity sweep. */
export const SEA_SPEED_KMH = 25
export const SEA_HANDLING_HOURS = 48
export const AIR_SPEED_KMH = 800
export const AIR_HANDLING_HOURS = 6
export const PASSENGER_SPEED_KMH = 700
export const PASSENGER_AIRPORT_HOURS = 3

/** Sea: seaLegKm / 25 + 48 h handling + roadLegKm / roadSpeedKmh (A-04, A-07, D-05). */
export function seaTransitHours(
  seaLegKm: number,
  roadLegKm: number,
  assumptions: CostAssumptions,
  seaSpeedKmh = SEA_SPEED_KMH,
): number {
  assertNonNegativeDistance(seaLegKm)
  assertNonNegativeDistance(roadLegKm)
  return seaLegKm / seaSpeedKmh + SEA_HANDLING_HOURS + roadLegKm / assumptions.roadSpeedKmh
}

/** Air: routedKm / 800 + 6 h handling (A-05). */
export function airTransitHours(routedKm: number): number {
  assertNonNegativeDistance(routedKm)
  return routedKm / AIR_SPEED_KMH + AIR_HANDLING_HOURS
}

/** Passenger: routedKm / 700 + 3 h airport time (A-06). */
export function passengerTransitHours(routedKm: number): number {
  assertNonNegativeDistance(routedKm)
  return routedKm / PASSENGER_SPEED_KMH + PASSENGER_AIRPORT_HOURS
}
