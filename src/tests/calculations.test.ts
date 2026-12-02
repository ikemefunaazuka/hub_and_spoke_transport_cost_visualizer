import { getCityById, getHub } from '../data/cities'
import { defaultAssumptions } from '../data/costModels'
import { airTransitHours, passengerTransitHours, seaTransitHours } from '../lib/time'
import { haversineKm, routedDistanceKm } from '../lib/distance'
import { calculateAllRoutes } from '../lib/routes'
import { airFreightCost, costPerKm, passengerBand, passengerCost, seaFreightCost } from '../lib/cost'
import { describe, expect, it } from 'vitest'

const hub = getHub()
const stockholm = getCityById('stockholm')
const tallinn = getCityById('tallinn')
const berlin = getCityById('berlin')

if (!stockholm || !tallinn || !berlin) {
  throw new Error('Required cities missing from the dataset')
}

function partsSumToTotal(
  breakdown: ReturnType<typeof seaFreightCost>,
): void {
  const parts =
    breakdown.baseEUR +
    breakdown.surchargeEUR +
    breakdown.handlingEUR +
    breakdown.roadLegEUR
  expect(parts).toBeCloseTo(breakdown.totalEUR, 10)
}

describe('haversineKm', () => {
  it('places Helsinki–Stockholm within 5% of 400 km', () => {
    const km = haversineKm(
      hub.latitude,
      hub.longitude,
      stockholm.latitude,
      stockholm.longitude,
    )
    expect(km).toBeGreaterThanOrEqual(380)
    expect(km).toBeLessThanOrEqual(420)
  })

  it('places Helsinki–Tallinn within 5% of 80 km', () => {
    const km = haversineKm(
      hub.latitude,
      hub.longitude,
      tallinn.latitude,
      tallinn.longitude,
    )
    expect(km).toBeGreaterThanOrEqual(76)
    expect(km).toBeLessThanOrEqual(84)
  })

  it('returns 0 for the same point without throwing', () => {
    expect(haversineKm(hub.latitude, hub.longitude, hub.latitude, hub.longitude)).toBe(0)
    expect(routedDistanceKm(hub, hub, 'air').routedKm).toBe(0)
  })
})

describe('cost functions', () => {
  it('returns positive parts that sum to the total, with surcharge = base × fuel%/100', () => {
    const sea = seaFreightCost(500, 100, defaultAssumptions)
    const air = airFreightCost(500, 1000, defaultAssumptions)
    const passenger = passengerCost(500, defaultAssumptions)

    for (const result of [sea, air, passenger]) {
      expect(result.baseEUR).toBeGreaterThan(0)
      expect(result.surchargeEUR).toBeGreaterThan(0)
      expect(result.totalEUR).toBeGreaterThan(0)
      partsSumToTotal(result)
      expect(result.surchargeEUR).toBeCloseTo(
        result.baseEUR * (defaultAssumptions.fuelSurchargePct / 100),
        10,
      )
    }

    expect(sea.roadLegEUR).toBeGreaterThan(0)
    expect(air.handlingEUR).toBeGreaterThan(0)
    expect(passenger.handlingEUR).toBe(0)
  })

  it('doubles air freight cost when weight doubles', () => {
    const light = airFreightCost(800, 500, defaultAssumptions)
    const heavy = airFreightCost(800, 1000, defaultAssumptions)
    expect(heavy.totalEUR).toBeCloseTo(light.totalEUR * 2, 8)
  })

  it('assigns passenger bands on routed-distance boundaries', () => {
    expect(passengerBand(999)).toBe('short')
    expect(passengerBand(1000)).toBe('medium')
    expect(passengerBand(2500)).toBe('medium')
    expect(passengerBand(2501)).toBe('long')
  })
})

describe('transit time', () => {
  it('makes sea slower than air on the same spoke', () => {
    const sea = routedDistanceKm(hub, stockholm, 'sea')
    const air = routedDistanceKm(hub, stockholm, 'air')
    const seaHours = seaTransitHours(sea.seaLegKm, sea.roadLegKm, defaultAssumptions)
    const airHours = airTransitHours(air.routedKm)
    expect(seaHours).toBeGreaterThan(airHours)
    expect(seaHours).toBeGreaterThan(0)
    expect(airHours).toBeGreaterThan(0)
  })
})

describe('calculateAllRoutes', () => {
  const routes = calculateAllRoutes(defaultAssumptions)

  it('returns 45 unique ids with finite positive costs and no NaN', () => {
    expect(routes).toHaveLength(45)
    const ids = routes.map((route) => route.id)
    expect(new Set(ids).size).toBe(45)
    for (const route of routes) {
      expect(Number.isNaN(route.costEUR)).toBe(false)
      expect(Number.isNaN(route.transitHours)).toBe(false)
      expect(route.costEUR).toBeGreaterThan(0)
      expect(route.fromCityId).toBe('helsinki')
      expect(route.toCityId).not.toBe('helsinki')
      partsSumToTotal(route.breakdown)
    }
  })

  it('marks inland sea routes as sea + road with a positive road leg', () => {
    const berlinSea = routes.find((route) => route.id === 'helsinki-berlin-sea')
    expect(berlinSea).toBeDefined()
    expect(berlinSea?.isSeaPlusRoad).toBe(true)
    expect(berlinSea?.roadLegKm).toBe(berlin.roadToSeaportKm)
    expect(berlinSea?.roadLegKm).toBeGreaterThan(0)
  })

  it('keeps every transit time positive and costPerKm = total / routed km', () => {
    for (const route of routes) {
      expect(route.transitHours).toBeGreaterThan(0)
      expect(route.costPerKm).toBeCloseTo(costPerKm(route.costEUR, route.routedKm), 10)
    }
  })
})

describe('zero and negative guards', () => {
  it('returns a zero cost breakdown for zero distance', () => {
    const sea = seaFreightCost(0, 0, defaultAssumptions)
    const air = airFreightCost(0, 1000, defaultAssumptions)
    const passenger = passengerCost(0, defaultAssumptions)
    expect(sea.totalEUR).toBe(0)
    expect(air.totalEUR).toBe(0)
    expect(passenger.totalEUR).toBe(0)
    expect(costPerKm(100, 0)).toBe(0)
  })

  it('throws on negative distance', () => {
    expect(() => seaFreightCost(-1, 0, defaultAssumptions)).toThrow()
    expect(() => airFreightCost(-1, 1, defaultAssumptions)).toThrow()
    expect(() => passengerCost(-1, defaultAssumptions)).toThrow()
    expect(() => seaTransitHours(-1, 0, defaultAssumptions)).toThrow()
    expect(() => airTransitHours(-1)).toThrow()
    expect(() => passengerTransitHours(-1)).toThrow()
  })
})
