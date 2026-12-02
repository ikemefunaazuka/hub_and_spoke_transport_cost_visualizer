import type {
  CostAssumptions,
  DestinationRecommendation,
  FreightMode,
  RouteResult,
  TransportMode,
} from '../types'

export function tonnesFromReference(referenceLoadKg: number): number {
  return referenceLoadKg / 1000
}

export function eurPerTonne(costEUR: number, referenceLoadKg: number): number {
  const tonnes = tonnesFromReference(referenceLoadKg)
  if (tonnes <= 0) return 0
  return costEUR / tonnes
}

function requireMode(
  routes: RouteResult[],
  cityId: string,
  mode: TransportMode,
): RouteResult {
  const match = routes.find((route) => route.toCityId === cityId && route.mode === mode)
  if (!match) {
    throw new Error(`Missing ${mode} route for ${cityId}`)
  }
  return match
}

function minMaxNorm(value: number, min: number, max: number): number {
  if (max === min) return 0
  return (value - min) / (max - min)
}

/**
 * Best balance = lowest equal-weight average of min-max normalised cost and time (D-09).
 * Freight only. Ties go to the lower EUR per tonne.
 */
export function bestBalanceFreight(
  seaEURPerTonne: number,
  airEURPerTonne: number,
  seaHours: number,
  airHours: number,
): FreightMode {
  const minCost = Math.min(seaEURPerTonne, airEURPerTonne)
  const maxCost = Math.max(seaEURPerTonne, airEURPerTonne)
  const minTime = Math.min(seaHours, airHours)
  const maxTime = Math.max(seaHours, airHours)

  const seaScore =
    0.5 * minMaxNorm(seaEURPerTonne, minCost, maxCost) +
    0.5 * minMaxNorm(seaHours, minTime, maxTime)
  const airScore =
    0.5 * minMaxNorm(airEURPerTonne, minCost, maxCost) +
    0.5 * minMaxNorm(airHours, minTime, maxTime)

  if (airScore < seaScore) return 'air'
  if (seaScore < airScore) return 'sea'
  return seaEURPerTonne <= airEURPerTonne ? 'sea' : 'air'
}

export function recommendForDestination(
  routes: RouteResult[],
  cityId: string,
  referenceLoadKg: number,
): DestinationRecommendation {
  const sea = requireMode(routes, cityId, 'sea')
  const air = requireMode(routes, cityId, 'air')
  const passenger = requireMode(routes, cityId, 'passenger')

  const seaEURPerTonne = eurPerTonne(sea.costEUR, referenceLoadKg)
  const airEURPerTonne = eurPerTonne(air.costEUR, referenceLoadKg)
  const cheapestFreight: FreightMode = seaEURPerTonne <= airEURPerTonne ? 'sea' : 'air'
  const fastestFreight: FreightMode = sea.transitHours <= air.transitHours ? 'sea' : 'air'

  const fastestMode = [sea, air, passenger].reduce((best, route) =>
    route.transitHours < best.transitHours ? route : best,
  ).mode

  return {
    cityId,
    cheapestFreight,
    seaEURPerTonne,
    airEURPerTonne,
    marginEURPerTonne: Math.abs(seaEURPerTonne - airEURPerTonne),
    fastestFreight,
    fastestMode,
    bestBalance: bestBalanceFreight(
      seaEURPerTonne,
      airEURPerTonne,
      sea.transitHours,
      air.transitHours,
    ),
    passengerEUR: passenger.costEUR,
  }
}

export function recommendAll(
  routes: RouteResult[],
  assumptions: CostAssumptions,
): DestinationRecommendation[] {
  const cityIds = [...new Set(routes.map((route) => route.toCityId))]
  return cityIds.map((cityId) =>
    recommendForDestination(routes, cityId, assumptions.referenceLoadKg),
  )
}
