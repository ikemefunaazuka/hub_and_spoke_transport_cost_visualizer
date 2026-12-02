import type { Co2Factors, RouteResult } from '../types'
import { tonnesFromReference } from './recommend'

export function freightCo2Kg(
  route: RouteResult,
  factors: Co2Factors,
  referenceLoadKg: number,
): number {
  const tonnes = tonnesFromReference(referenceLoadKg)
  if (route.mode === 'sea') {
    return tonnes * route.routedKm * factors.seaKgPerTonneKm
  }
  if (route.mode === 'air') {
    return tonnes * route.routedKm * factors.airKgPerTonneKm
  }
  return route.routedKm * factors.passengerKgPerPassengerKm
}

export function costPerTonneKm(costEUR: number, routedKm: number, referenceLoadKg: number): number {
  const tonneKm = tonnesFromReference(referenceLoadKg) * routedKm
  if (tonneKm <= 0) return 0
  return costEUR / tonneKm
}
