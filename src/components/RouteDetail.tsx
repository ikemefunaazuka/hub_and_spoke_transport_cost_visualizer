import type { CSSProperties } from 'react'
import { getCityById } from '../data/cities'
import { formatEUR, formatHours, formatNumber, modeLabel } from '../lib/format'
import { MODE_COLOURS } from '../lib/mapStyle'
import { recommendForDestination } from '../lib/recommend'
import type { CostAssumptions, RouteResult, TransportMode } from '../types'
import { Flag } from './Flag'
import { HintTip } from './HintTip'
import { ModeIcon } from './ModeIcon'

interface RouteDetailProps {
  routes: RouteResult[]
  cityId: string
  assumptions: CostAssumptions
}

const MODES: TransportMode[] = ['sea', 'air', 'passenger']

export function RouteDetail({ routes, cityId, assumptions }: RouteDetailProps) {
  const city = getCityById(cityId)
  const rec = recommendForDestination(routes, cityId, assumptions.referenceLoadKg)

  if (!city) return <p>Unknown city.</p>

  return (
    <div className="route-detail">
      <h3>
        <Flag country={city.country} /> {city.name}, {city.country}
      </h3>
      <div className="rec-pills">
        <HintTip text="Lower EUR per tonne at the 10 t reference load, sea versus air">
          <span className="chip is-cheap">
            <ModeIcon mode={rec.cheapestFreight} size={16} />
            Cheapest freight: {modeLabel(rec.cheapestFreight)} ·{' '}
            {formatEUR(
              rec.cheapestFreight === 'sea' ? rec.seaEURPerTonne : rec.airEURPerTonne,
            )}{' '}
            / t
          </span>
        </HintTip>
        <HintTip text="Shorter transit time of the two freight modes">
          <span className="chip is-fast">
            <ModeIcon mode={rec.fastestFreight} size={16} />
            Fastest freight: {modeLabel(rec.fastestFreight)}
          </span>
        </HintTip>
        <HintTip text="Equal-weight average of min-max normalised cost and time (D-09)">
          <span className="chip">
            <ModeIcon mode={rec.bestBalance} size={16} />
            Best balance: {modeLabel(rec.bestBalance)}
          </span>
        </HintTip>
        <span className="chip is-passenger">
          Passenger {formatEUR(rec.passengerEUR)} · not a freight option
        </span>
      </div>
      <div className="detail-grid">
        {MODES.map((mode) => {
          const route = routes.find((item) => item.toCityId === cityId && item.mode === mode)
          if (!route) return null
          const freight = mode !== 'passenger'
          return (
            <article
              key={mode}
              className="breakdown-card"
              style={{ '--mode-color': MODE_COLOURS[mode] } as CSSProperties}
            >
              <h4>
                <ModeIcon mode={mode} seaPlusRoad={route.isSeaPlusRoad} />
                {modeLabel(mode)}
              </h4>
              {mode === 'passenger' ? (
                <p className="chip is-passenger">Per passenger</p>
              ) : null}
              {route.isSeaPlusRoad ? (
                <p className="chip">
                  <ModeIcon mode="sea" seaPlusRoad size={14} /> Sea + road
                </p>
              ) : null}
              <dl>
                <div>
                  <dt>Straight-line</dt>
                  <dd>{formatNumber(route.straightLineKm, 0)} km</dd>
                </div>
                <div>
                  <dt>Routed</dt>
                  <dd>{formatNumber(route.routedKm, 0)} km</dd>
                </div>
                <div>
                  <dt>Transit</dt>
                  <dd>{formatHours(route.transitHours)}</dd>
                </div>
                <div>
                  <dt>Base</dt>
                  <dd>{formatEUR(route.breakdown.baseEUR)}</dd>
                </div>
                <div>
                  <dt>Fuel surcharge</dt>
                  <dd>{formatEUR(route.breakdown.surchargeEUR)}</dd>
                </div>
                <div>
                  <dt>Handling</dt>
                  <dd>{formatEUR(route.breakdown.handlingEUR)}</dd>
                </div>
                <div>
                  <dt>Road leg</dt>
                  <dd>{formatEUR(route.breakdown.roadLegEUR)}</dd>
                </div>
                <div>
                  <dt>Total</dt>
                  <dd>{formatEUR(route.breakdown.totalEUR)}</dd>
                </div>
              </dl>
              <div className="card-tags">
                {freight && rec.cheapestFreight === mode ? (
                  <p className="chip is-cheap">Cheapest freight</p>
                ) : null}
                {freight && rec.fastestFreight === mode ? (
                  <p className="chip is-fast">Fastest freight</p>
                ) : null}
                {freight && rec.bestBalance === mode ? <p className="chip">Best balance</p> : null}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
