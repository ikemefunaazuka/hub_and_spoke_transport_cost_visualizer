import type { CSSProperties } from 'react'
import { defaultCo2Factors } from '../data/costModels'
import { getCityById } from '../data/cities'
import { freightCo2Kg } from '../lib/co2'
import { formatEUR, formatHours, formatKg, formatNumber, modeLabel } from '../lib/format'
import { MODE_COLOURS } from '../lib/mapStyle'
import { recommendForDestination } from '../lib/recommend'
import type { CostAssumptions, RouteResult, TransportMode } from '../types'
import { Flag } from './Flag'
import { HintTip } from './HintTip'
import { ModeIcon } from './ModeIcon'

interface ModeComparisonProps {
  routes: RouteResult[]
  cityId: string
  assumptions: CostAssumptions
}

const MODES: TransportMode[] = ['sea', 'air', 'passenger']

export function ModeComparison({ routes, cityId, assumptions }: ModeComparisonProps) {
  const city = getCityById(cityId)
  const rec = recommendForDestination(routes, cityId, assumptions.referenceLoadKg)
  if (!city) return null

  return (
    <div className="mode-compare">
      <div className="mode-compare-head">
        <h3>
          <Flag country={city.country} /> {city.name}, {city.country}
        </h3>
        <p className="source-note">
          CO2 factors: {defaultCo2Factors.source} ({defaultCo2Factors.year}).
        </p>
      </div>
      <div className="mode-compare-grid">
        {MODES.map((mode) => {
          const route = routes.find((item) => item.toCityId === cityId && item.mode === mode)
          if (!route) return null
          const co2 = freightCo2Kg(route, defaultCo2Factors, assumptions.referenceLoadKg)
          const isCheapest = mode === rec.cheapestFreight
          const isFastest = mode === rec.fastestFreight
          const isBalance = mode === rec.bestBalance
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
              <dl>
                <div>
                  <dt>Routed distance</dt>
                  <dd>{formatNumber(route.routedKm, 0)} km</dd>
                </div>
                <div>
                  <dt>Cost</dt>
                  <dd>{formatEUR(route.costEUR)}</dd>
                </div>
                <div>
                  <dt>Transit</dt>
                  <dd>{formatHours(route.transitHours)}</dd>
                </div>
                <div>
                  <dt>Cost per km</dt>
                  <dd>{formatEUR(route.costPerKm, 4)}</dd>
                </div>
                <div>
                  <dt>CO2e</dt>
                  <dd>{formatKg(co2, 0)}</dd>
                </div>
              </dl>
              <div className="card-tags">
                {mode !== 'passenger' && isCheapest ? (
                  <span className="chip is-cheap">Cheapest freight</span>
                ) : null}
                {mode !== 'passenger' && isFastest ? (
                  <span className="chip is-fast">Fastest freight</span>
                ) : null}
                {mode !== 'passenger' && isBalance ? <span className="chip">Best balance</span> : null}
                {mode === 'passenger' ? (
                  <span className="chip is-passenger">Per passenger</span>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>
      <ul className="rec-summary" aria-label="Recommendations">
        <li>
          <HintTip text="EUR per tonne at the 10 t reference load, sea versus air">
            <div className="rec-pill is-cheap" data-tip-anchor>
              <span className="rec-pill-kicker">Cheapest freight</span>
              <span className="rec-pill-value">
                <ModeIcon mode={rec.cheapestFreight} size={18} />
                {modeLabel(rec.cheapestFreight)}
              </span>
            </div>
          </HintTip>
        </li>
        <li>
          <HintTip text="Shorter transit time of the two freight modes">
            <div className="rec-pill is-fast" data-tip-anchor>
              <span className="rec-pill-kicker">Fastest freight</span>
              <span className="rec-pill-value">
                <ModeIcon mode={rec.fastestFreight} size={18} />
                {modeLabel(rec.fastestFreight)}
              </span>
            </div>
          </HintTip>
        </li>
        <li>
          <HintTip text="Equal-weight average of min-max normalised cost and time (D-09)">
            <div className="rec-pill is-balance" data-tip-anchor>
              <span className="rec-pill-kicker">Best balance</span>
              <span className="rec-pill-value">
                <ModeIcon mode={rec.bestBalance} size={18} />
                {modeLabel(rec.bestBalance)}
              </span>
            </div>
          </HintTip>
        </li>
        <li>
          <div className="rec-pill is-passenger" data-tip-anchor>
            <span className="rec-pill-kicker">Passenger</span>
            <span className="rec-pill-value">
              {formatEUR(rec.passengerEUR)} / person · not freight
            </span>
          </div>
        </li>
      </ul>
    </div>
  )
}
