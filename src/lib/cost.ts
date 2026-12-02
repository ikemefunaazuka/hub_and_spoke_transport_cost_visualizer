import type { CostAssumptions, CostBreakdown, PassengerBand } from '../types'

/** fuelSurchargePct is 0–100, not a fraction (D-12). */
function surchargeOf(baseEUR: number, fuelSurchargePct: number): number {
  return baseEUR * (fuelSurchargePct / 100)
}

function breakdown(
  baseEUR: number,
  surchargeEUR: number,
  handlingEUR: number,
  roadLegEUR: number,
): CostBreakdown {
  return {
    baseEUR,
    surchargeEUR,
    handlingEUR,
    roadLegEUR,
    totalEUR: baseEUR + surchargeEUR + handlingEUR + roadLegEUR,
  }
}

const zeroBreakdown = breakdown(0, 0, 0, 0)

/**
 * Sea freight for one or more TEU. Fuel surcharge is a percentage of the sea base (G-07, D-12).
 */
export function seaFreightCost(
  seaLegKm: number,
  roadLegKm: number,
  assumptions: CostAssumptions,
  teuCount = 1,
): CostBreakdown {
  if (seaLegKm < 0 || roadLegKm < 0) {
    throw new Error('Distance must be zero or positive')
  }
  if (seaLegKm === 0 && roadLegKm === 0) {
    return zeroBreakdown
  }

  const baseEUR = assumptions.seaPerTEUPerKm * seaLegKm * teuCount
  const surchargeEUR = surchargeOf(baseEUR, assumptions.fuelSurchargePct)
  const handlingEUR = assumptions.seaPortHandlingEUR * teuCount
  const roadLegEUR = assumptions.roadPerTEUPerKm * roadLegKm * teuCount
  return breakdown(baseEUR, surchargeEUR, handlingEUR, roadLegEUR)
}

/**
 * Air freight for a given chargeable weight. Handling is per kg, not distance-based.
 */
export function airFreightCost(
  routedKm: number,
  weightKg: number,
  assumptions: CostAssumptions,
): CostBreakdown {
  if (routedKm < 0 || weightKg < 0) {
    throw new Error('Distance and weight must be zero or positive')
  }
  if (routedKm === 0) {
    return zeroBreakdown
  }

  const baseEUR = assumptions.airPerKgPerKm * weightKg * routedKm
  const surchargeEUR = surchargeOf(baseEUR, assumptions.fuelSurchargePct)
  const handlingEUR = assumptions.airHandlingPerKgEUR * weightKg
  return breakdown(baseEUR, surchargeEUR, handlingEUR, 0)
}

/** Bands use routed distance (D-08). Short < 1000; medium 1000–2500 inclusive; long > 2500. */
export function passengerBand(routedKm: number): PassengerBand {
  if (routedKm < 1000) return 'short'
  if (routedKm <= 2500) return 'medium'
  return 'long'
}

/**
 * Passenger economy. Handling is 0: airport charges sit inside the published fare (A-14).
 */
export function passengerCost(
  routedKm: number,
  assumptions: CostAssumptions,
): CostBreakdown {
  if (routedKm < 0) {
    throw new Error('Distance must be zero or positive')
  }
  if (routedKm === 0) {
    return zeroBreakdown
  }

  const band = passengerBand(routedKm)
  const baseEUR =
    assumptions.passengerBaseFareEUR + assumptions.passengerPerKm[band] * routedKm
  const surchargeEUR = surchargeOf(baseEUR, assumptions.fuelSurchargePct)
  return breakdown(baseEUR, surchargeEUR, 0, 0)
}

/** Cost per km = total cost / total routed distance (D-07). */
export function costPerKm(totalEUR: number, routedKm: number): number {
  if (routedKm <= 0) return 0
  return totalEUR / routedKm
}
