import { describe, expect, it } from 'vitest'
import { defaultAssumptions } from '../data/costModels'
import { calculateAllRoutes } from '../lib/routes'
import {
  bestBalanceFreight,
  recommendAll,
  recommendForDestination,
} from '../lib/recommend'
import { cheapestModeSummary, runSensitivity } from '../lib/sensitivity'
import { getCityById } from '../data/cities'
import type { CostBreakdown, RouteResult } from '../types'

function breakdown(totalEUR: number): CostBreakdown {
  return {
    baseEUR: totalEUR,
    surchargeEUR: 0,
    handlingEUR: 0,
    roadLegEUR: 0,
    totalEUR,
  }
}

function fixture(
  cityId: string,
  mode: RouteResult['mode'],
  costEUR: number,
  transitHours: number,
): RouteResult {
  return {
    id: `helsinki-${cityId}-${mode}`,
    fromCityId: 'helsinki',
    toCityId: cityId,
    mode,
    straightLineKm: 100,
    routedKm: 110,
    seaLegKm: mode === 'sea' ? 110 : 0,
    roadLegKm: 0,
    isSeaPlusRoad: false,
    transitHours,
    costEUR,
    costPerKm: costEUR / 110,
    breakdown: breakdown(costEUR),
  }
}

describe('bestBalanceFreight (D-09)', () => {
  it('picks the cheaper mode when min-max scores tie', () => {
    // Two modes: sea cheaper and slower, air dearer and faster.
    // Each axis min-max is 0 vs 1, so scores are both 0.5. Tie → lower cost → sea.
    expect(bestBalanceFreight(20, 500, 60, 8)).toBe('sea')
  })

  it('picks air when air is cheaper and faster', () => {
    expect(bestBalanceFreight(800, 100, 80, 10)).toBe('air')
  })
})

describe('recommendForDestination from fixtures', () => {
  const routes = [
    fixture('demo', 'sea', 200, 70),
    fixture('demo', 'air', 5000, 9),
    fixture('demo', 'passenger', 80, 5),
  ]

  it('uses EUR per tonne and excludes passenger from freight picks', () => {
    const rec = recommendForDestination(routes, 'demo', 10_000)
    expect(rec.seaEURPerTonne).toBeCloseTo(20, 8)
    expect(rec.airEURPerTonne).toBeCloseTo(500, 8)
    expect(rec.cheapestFreight).toBe('sea')
    expect(rec.fastestFreight).toBe('air')
    expect(rec.fastestMode).toBe('passenger')
    expect(rec.bestBalance).toBe('sea')
    expect(rec.passengerEUR).toBe(80)
  })
})

describe('engine recommendations for three destinations', () => {
  const routes = calculateAllRoutes(defaultAssumptions)
  const load = defaultAssumptions.referenceLoadKg

  it('matches hand-derived ranking for Tallinn, Berlin and London', () => {
    const tallinn = recommendForDestination(routes, 'tallinn', load)
    const berlin = recommendForDestination(routes, 'berlin', load)
    const london = recommendForDestination(routes, 'london', load)

    const tSea = routes.find((r) => r.id === 'helsinki-tallinn-sea')
    const tAir = routes.find((r) => r.id === 'helsinki-tallinn-air')
    const bSea = routes.find((r) => r.id === 'helsinki-berlin-sea')
    const bAir = routes.find((r) => r.id === 'helsinki-berlin-air')
    const lSea = routes.find((r) => r.id === 'helsinki-london-sea')
    const lAir = routes.find((r) => r.id === 'helsinki-london-air')
    if (!tSea || !tAir || !bSea || !bAir || !lSea || !lAir) {
      throw new Error('Expected routes missing')
    }

    // Hand rule: cheapest freight is the lower of costEUR / 10 t.
    expect(tSea.costEUR / 10).toBeLessThan(tAir.costEUR / 10)
    expect(tallinn.cheapestFreight).toBe('sea')
    expect(bSea.costEUR / 10).toBeLessThan(bAir.costEUR / 10)
    expect(berlin.cheapestFreight).toBe('sea')
    expect(lSea.costEUR / 10).toBeLessThan(lAir.costEUR / 10)
    expect(london.cheapestFreight).toBe('sea')

    // Hand rule: air is always faster on the same spoke (M2 acceptance).
    expect(tAir.transitHours).toBeLessThan(tSea.transitHours)
    expect(tallinn.fastestFreight).toBe('air')
    expect(berlin.fastestFreight).toBe('air')
    expect(london.fastestFreight).toBe('air')
  })
})

describe('sensitivity and cheapest summary', () => {
  it('matches the calculation engine for all 15 spokes', () => {
    const routes = calculateAllRoutes(defaultAssumptions)
    const fromEngine = recommendAll(routes, defaultAssumptions)
    const summary = cheapestModeSummary(defaultAssumptions)
    expect(summary).toHaveLength(15)
    for (const row of summary) {
      const rec = fromEngine.find((item) => item.cityId === row.cityId)
      expect(rec?.cheapestFreight).toBe(row.cheapestFreight)
      expect(row.marginEURPerTonne).toBeCloseTo(rec?.marginEURPerTonne ?? -1, 8)
      expect(getCityById(row.cityId)?.isHub).toBe(false)
    }
  })

  it('reports whether cheapest freight flips at ±20% for one destination', () => {
    const tables = runSensitivity(defaultAssumptions)
    const seaRate = tables.find((table) => table.param === 'seaPerTEUPerKm')
    const passengerFare = tables.find((table) => table.param === 'passengerBaseFareEUR')
    const seaSpeed = tables.find((table) => table.param === 'seaSpeedKmh')
    if (!seaRate || !passengerFare || !seaSpeed) throw new Error('Missing tables')

    const tallinnPassenger = passengerFare.rows.find((row) => row.cityId === 'tallinn')
    expect(tallinnPassenger?.changed).toBe(false)

    const tallinnSpeed = seaSpeed.rows.find((row) => row.cityId === 'tallinn')
    expect(tallinnSpeed?.changed).toBe(false)

    expect(seaRate.rows.find((row) => row.cityId === 'tallinn')).toBeTruthy()
  })
})
