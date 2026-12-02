import { getCityById } from '../data/cities'
import type { ComparisonRow, CostAssumptions, RouteResult, SortDirection } from '../types'
import { recommendForDestination } from './recommend'

export type ComparisonSortKey =
  | 'destination'
  | 'straightLineKm'
  | 'routedKm'
  | 'seaEUR'
  | 'airPerKgEUR'
  | 'passengerEUR'
  | 'cheapestFreight'
  | 'fastestMode'

export interface ComparisonFilters {
  maxRoutedKm: number | null
  maxFreightEURPerTonne: number | null
}

export function buildComparisonRows(
  routes: RouteResult[],
  assumptions: CostAssumptions,
): ComparisonRow[] {
  const cityIds = [...new Set(routes.map((route) => route.toCityId))]
  return cityIds.map((cityId) => {
    const city = getCityById(cityId)
    const sea = routes.find((route) => route.toCityId === cityId && route.mode === 'sea')
    const air = routes.find((route) => route.toCityId === cityId && route.mode === 'air')
    const passenger = routes.find(
      (route) => route.toCityId === cityId && route.mode === 'passenger',
    )
    if (!city || !sea || !air || !passenger) {
      throw new Error(`Incomplete routes for ${cityId}`)
    }
    const rec = recommendForDestination(routes, cityId, assumptions.referenceLoadKg)
    return {
      cityId,
      destination: city.name,
      country: city.country,
      straightLineKm: air.straightLineKm,
      routedKm: air.routedKm,
      seaEUR: sea.costEUR,
      seaIsPlusRoad: sea.isSeaPlusRoad,
      airPerKgEUR: air.costEUR / assumptions.referenceLoadKg,
      passengerEUR: passenger.costEUR,
      cheapestFreight: rec.cheapestFreight,
      fastestMode: rec.fastestMode,
      seaEURPerTonne: rec.seaEURPerTonne,
      airEURPerTonne: rec.airEURPerTonne,
    }
  })
}

export function filterComparisonRows(
  rows: ComparisonRow[],
  filters: ComparisonFilters,
): ComparisonRow[] {
  return rows.filter((row) => {
    if (filters.maxRoutedKm !== null && row.routedKm > filters.maxRoutedKm) {
      return false
    }
    if (filters.maxFreightEURPerTonne !== null) {
      const cheapest = Math.min(row.seaEURPerTonne, row.airEURPerTonne)
      if (cheapest > filters.maxFreightEURPerTonne) return false
    }
    return true
  })
}

function compareValues(a: string | number, b: string | number): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b
  return String(a).localeCompare(String(b), 'en')
}

export function sortComparisonRows(
  rows: ComparisonRow[],
  key: ComparisonSortKey,
  direction: SortDirection,
): ComparisonRow[] {
  const sorted = [...rows].sort((left, right) => compareValues(left[key], right[key]))
  return direction === 'desc' ? sorted.reverse() : sorted
}

export function nextSort(
  currentKey: ComparisonSortKey,
  currentDirection: SortDirection,
  nextKey: ComparisonSortKey,
): { key: ComparisonSortKey; direction: SortDirection } {
  if (currentKey === nextKey) {
    return { key: nextKey, direction: currentDirection === 'asc' ? 'desc' : 'asc' }
  }
  return { key: nextKey, direction: 'asc' }
}
