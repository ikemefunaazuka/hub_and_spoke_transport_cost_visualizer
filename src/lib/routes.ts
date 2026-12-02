import { CITIES, getHub, getSpokes } from '../data/cities'
import type {
  City,
  CostAssumptions,
  RouteCalcOptions,
  RouteResult,
  TransportMode,
} from '../types'
import { airFreightCost, costPerKm, passengerCost, seaFreightCost } from './cost'
import { routedDistanceKm } from './distance'
import { airTransitHours, passengerTransitHours, seaTransitHours } from './time'

const MODES: TransportMode[] = ['sea', 'air', 'passenger']

function assertFinitePositiveCost(route: RouteResult): void {
  const values = [
    route.costEUR,
    route.transitHours,
    route.breakdown.totalEUR,
    route.straightLineKm,
    route.routedKm,
  ]
  if (values.some((value) => !Number.isFinite(value))) {
    throw new Error(`Non-finite result for ${route.id}`)
  }
}

/**
 * All hub-to-spoke routes for the three modes (15 × 3 = 45).
 * Pure: does not mutate CITIES. The hub is never a destination.
 */
export function calculateAllRoutes(
  assumptions: CostAssumptions,
  cities: readonly City[] = CITIES,
  options: RouteCalcOptions = {},
): RouteResult[] {
  const hub = cities.find((city) => city.isHub) ?? getHub()
  const spokes = cities === CITIES ? getSpokes() : cities.filter((city) => !city.isHub)
  const results: RouteResult[] = []

  for (const spoke of spokes) {
    for (const mode of MODES) {
      const distance = routedDistanceKm(hub, spoke, mode, options.seaCircuity)
      let breakdown
      let transitHours: number

      if (mode === 'sea') {
        breakdown = seaFreightCost(
          distance.seaLegKm,
          distance.roadLegKm,
          assumptions,
        )
        transitHours = seaTransitHours(
          distance.seaLegKm,
          distance.roadLegKm,
          assumptions,
          options.seaSpeedKmh,
        )
      } else if (mode === 'air') {
        breakdown = airFreightCost(
          distance.routedKm,
          assumptions.referenceLoadKg,
          assumptions,
        )
        transitHours = airTransitHours(distance.routedKm)
      } else {
        breakdown = passengerCost(distance.routedKm, assumptions)
        transitHours = passengerTransitHours(distance.routedKm)
      }

      const route: RouteResult = {
        id: `${hub.id}-${spoke.id}-${mode}`,
        fromCityId: hub.id,
        toCityId: spoke.id,
        mode,
        straightLineKm: distance.straightLineKm,
        routedKm: distance.routedKm,
        seaLegKm: distance.seaLegKm,
        roadLegKm: distance.roadLegKm,
        isSeaPlusRoad: distance.isSeaPlusRoad,
        transitHours,
        costEUR: breakdown.totalEUR,
        costPerKm: costPerKm(breakdown.totalEUR, distance.routedKm),
        breakdown,
      }
      assertFinitePositiveCost(route)
      results.push(route)
    }
  }

  return results
}
