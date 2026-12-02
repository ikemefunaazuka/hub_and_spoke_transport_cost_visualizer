import { defaultAssumptions } from '../data/costModels'
import { SEA_CIRCUITY } from './distance'
import { calculateAllRoutes } from './routes'
import { SEA_SPEED_KMH } from './time'
import type { CostAssumptions, FreightMode, RouteCalcOptions } from '../types'
import { recommendAll } from './recommend'

export type SensitivityParam =
  | 'seaPerTEUPerKm'
  | 'airPerKgPerKm'
  | 'passengerBaseFareEUR'
  | 'fuelSurchargePct'
  | 'seaSpeedKmh'
  | 'seaCircuity'

export interface SensitivityCell {
  cityId: string
  baseline: FreightMode
  plus20: FreightMode
  minus20: FreightMode
  changed: boolean
}

export interface SensitivityTable {
  param: SensitivityParam
  label: string
  rows: SensitivityCell[]
  sensitiveCityIds: string[]
}

const PARAMS: { param: SensitivityParam; label: string }[] = [
  { param: 'seaPerTEUPerKm', label: 'Sea rate (EUR/TEU/km)' },
  { param: 'airPerKgPerKm', label: 'Air rate (EUR/kg/km)' },
  { param: 'passengerBaseFareEUR', label: 'Passenger base fare (EUR)' },
  { param: 'fuelSurchargePct', label: 'Fuel surcharge (%)' },
  { param: 'seaSpeedKmh', label: 'Sea speed (km/h)' },
  { param: 'seaCircuity', label: 'Sea circuity' },
]

function scaledAssumptions(
  base: CostAssumptions,
  param: SensitivityParam,
  factor: number,
): { assumptions: CostAssumptions; options: RouteCalcOptions } {
  const assumptions = { ...base, passengerPerKm: { ...base.passengerPerKm } }
  const options: RouteCalcOptions = {}

  if (param === 'seaPerTEUPerKm') assumptions.seaPerTEUPerKm = base.seaPerTEUPerKm * factor
  if (param === 'airPerKgPerKm') assumptions.airPerKgPerKm = base.airPerKgPerKm * factor
  if (param === 'passengerBaseFareEUR') {
    assumptions.passengerBaseFareEUR = base.passengerBaseFareEUR * factor
  }
  if (param === 'fuelSurchargePct') assumptions.fuelSurchargePct = base.fuelSurchargePct * factor
  if (param === 'seaSpeedKmh') options.seaSpeedKmh = SEA_SPEED_KMH * factor
  if (param === 'seaCircuity') options.seaCircuity = SEA_CIRCUITY * factor

  return { assumptions, options }
}

export function runSensitivity(
  base: CostAssumptions = defaultAssumptions,
  delta = 0.2,
): SensitivityTable[] {
  const baselineRecs = recommendAll(calculateAllRoutes(base), base)

  return PARAMS.map(({ param, label }) => {
    const plus = scaledAssumptions(base, param, 1 + delta)
    const minus = scaledAssumptions(base, param, 1 - delta)
    const plusRecs = recommendAll(calculateAllRoutes(plus.assumptions, undefined, plus.options), plus.assumptions)
    const minusRecs = recommendAll(
      calculateAllRoutes(minus.assumptions, undefined, minus.options),
      minus.assumptions,
    )
    const plusMap = new Map(plusRecs.map((row) => [row.cityId, row.cheapestFreight]))
    const minusMap = new Map(minusRecs.map((row) => [row.cityId, row.cheapestFreight]))

    const rows: SensitivityCell[] = baselineRecs.map((row) => {
      const plus20 = plusMap.get(row.cityId) ?? row.cheapestFreight
      const minus20 = minusMap.get(row.cityId) ?? row.cheapestFreight
      return {
        cityId: row.cityId,
        baseline: row.cheapestFreight,
        plus20,
        minus20,
        changed: plus20 !== row.cheapestFreight || minus20 !== row.cheapestFreight,
      }
    })

    return {
      param,
      label,
      rows,
      sensitiveCityIds: rows.filter((row) => row.changed).map((row) => row.cityId),
    }
  })
}

export function cheapestModeSummary(base: CostAssumptions = defaultAssumptions) {
  return recommendAll(calculateAllRoutes(base), base).map((row) => ({
    cityId: row.cityId,
    cheapestFreight: row.cheapestFreight,
    marginEURPerTonne: row.marginEURPerTonne,
  }))
}
