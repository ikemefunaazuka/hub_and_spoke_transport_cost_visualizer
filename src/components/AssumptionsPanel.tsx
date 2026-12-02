import { defaultAssumptions } from '../data/costModels'
import { getCityById } from '../data/cities'
import { formatEUR, formatNumber, modeLabel } from '../lib/format'
import type { CostAssumptions, RouteResult, TransportMode } from '../types'
import { Flag } from './Flag'
import { HintTip } from './HintTip'
import { ModeIcon } from './ModeIcon'

interface AssumptionsPanelProps {
  assumptions: CostAssumptions
  onPatch: (partial: Partial<CostAssumptions>) => void
  onReset: () => void
  routes: RouteResult[]
  cityId: string
  mapMode: TransportMode
}

function changed(current: number, original: number): boolean {
  return Math.abs(current - original) > 1e-12
}

export function AssumptionsPanel({
  assumptions,
  onPatch,
  onReset,
  routes,
  cityId,
  mapMode,
}: AssumptionsPanelProps) {
  const city = getCityById(cityId)
  const dirty =
    changed(assumptions.seaPerTEUPerKm, defaultAssumptions.seaPerTEUPerKm) ||
    changed(assumptions.airPerKgPerKm, defaultAssumptions.airPerKgPerKm) ||
    changed(assumptions.passengerBaseFareEUR, defaultAssumptions.passengerBaseFareEUR) ||
    changed(assumptions.fuelSurchargePct, defaultAssumptions.fuelSurchargePct)

  const live = city
    ? {
        sea: routes.find((route) => route.toCityId === cityId && route.mode === 'sea'),
        air: routes.find((route) => route.toCityId === cityId && route.mode === 'air'),
        passenger: routes.find((route) => route.toCityId === cityId && route.mode === 'passenger'),
      }
    : null

  return (
    <form className="assumptions assumptions-block" onSubmit={(event) => event.preventDefault()}>
      <fieldset>
        <legend>What-if assumptions</legend>
        {dirty ? (
          <p className="live-change-banner" role="status">
            Assumptions differ from the sourced defaults. Map, table, charts, route detail and
            sensitivity update immediately. Reset restores costModels.ts.
          </p>
        ) : (
          <p className="chart-note">
            Edit a rate to recalculate all 45 routes. The live strip below uses the spoke selected
            on the map or table.
          </p>
        )}
        {city && live ? (
          <div className="live-cost-strip" aria-live="polite" data-testid="live-cost-strip">
            <p className="live-cost-title">
              <Flag country={city.country} /> Live costs · {city.name}
            </p>
            <p className="chart-note map-mode-note">
              <ModeIcon mode={mapMode} size={16} /> Map is showing {modeLabel(mapMode)}. Changing
              the map mode or spoke updates this strip and the sensitivity card below.
            </p>
            <ul>
              <li className={mapMode === 'sea' ? 'is-live-mode' : undefined}>
                Sea {live.sea ? formatEUR(live.sea.costEUR) : '—'}
              </li>
              <li className={mapMode === 'air' ? 'is-live-mode' : undefined}>
                Air {live.air ? formatEUR(live.air.costEUR) : '—'}
              </li>
              <li className={mapMode === 'passenger' ? 'is-live-mode' : undefined}>
                Passenger {live.passenger ? formatEUR(live.passenger.costEUR) : '—'}
              </li>
            </ul>
          </div>
        ) : null}
        <label className={changed(assumptions.seaPerTEUPerKm, defaultAssumptions.seaPerTEUPerKm) ? 'is-changed' : undefined}>
          Sea rate (EUR per TEU per km)
          <input
            type="number"
            step="0.0001"
            min={0}
            value={assumptions.seaPerTEUPerKm}
            onChange={(event) => onPatch({ seaPerTEUPerKm: Number(event.target.value) })}
          />
          <span className="source-note">
            A-08 · UNCTAD Review of Maritime Transport 2024, Europe–Europe 2023, converted at ECB
            2023. Default {formatNumber(defaultAssumptions.seaPerTEUPerKm, 5)}.
          </span>
        </label>
        <label className={changed(assumptions.airPerKgPerKm, defaultAssumptions.airPerKgPerKm) ? 'is-changed' : undefined}>
          Air rate (EUR per kg per km)
          <input
            type="number"
            step="0.000001"
            min={0}
            value={assumptions.airPerKgPerKm}
            onChange={(event) => onPatch({ airPerKgPerKm: Number(event.target.value) })}
          />
          <span className="source-note">
            A-11 · IATA Air Cargo Market Analysis, November 2025, ECB 2025. Default{' '}
            {formatNumber(defaultAssumptions.airPerKgPerKm, 7)}.
          </span>
        </label>
        <label
          className={
            changed(assumptions.passengerBaseFareEUR, defaultAssumptions.passengerBaseFareEUR)
              ? 'is-changed'
              : undefined
          }
        >
          Passenger base fare (EUR)
          <input
            type="number"
            step="0.5"
            min={0}
            value={assumptions.passengerBaseFareEUR}
            onChange={(event) => onPatch({ passengerBaseFareEUR: Number(event.target.value) })}
          />
          <span className="source-note">
            A-14 · Finnair.com Economy Light intercept, accessed 2 Dec 2026. Default{' '}
            {formatNumber(defaultAssumptions.passengerBaseFareEUR, 0)}.
          </span>
        </label>
        <label className={changed(assumptions.fuelSurchargePct, defaultAssumptions.fuelSurchargePct) ? 'is-changed' : undefined}>
          Fuel surcharge (%)
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={assumptions.fuelSurchargePct}
            onChange={(event) => onPatch({ fuelSurchargePct: Number(event.target.value) })}
          />
          <span>{formatNumber(assumptions.fuelSurchargePct, 0)}%</span>
          <span className="source-note">
            A-16 · FreightAmigo typical moderate-oil BAF 10–15%, accessed 2 Dec 2026. Default{' '}
            {formatNumber(defaultAssumptions.fuelSurchargePct, 0)}%.
          </span>
        </label>
        <div className="reset-row">
          <HintTip text="Restore the sourced defaults from costModels.ts" placement="above">
            <button type="button" className="ghost-btn" onClick={onReset}>
              Reset to defaults
            </button>
          </HintTip>
        </div>
      </fieldset>
    </form>
  )
}
