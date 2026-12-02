import { useMemo } from 'react'
import { getCityById } from '../data/cities'
import { cheapestModeSummary, runSensitivity } from '../lib/sensitivity'
import { formatEUR, formatNumber, modeLabel } from '../lib/format'
import type { CostAssumptions } from '../types'
import { Flag } from './Flag'
import { HintTip } from './HintTip'
import { ModeIcon } from './ModeIcon'

interface SensitivityTableProps {
  assumptions: CostAssumptions
  selectedCityId: string
  onSelectCity: (cityId: string) => void
}

export function SensitivityTable({
  assumptions,
  selectedCityId,
  onSelectCity,
}: SensitivityTableProps) {
  const tables = useMemo(() => runSensitivity(assumptions), [assumptions])
  const summary = useMemo(() => cheapestModeSummary(assumptions), [assumptions])
  const anySensitive = tables.some((table) => table.sensitiveCityIds.length > 0)
  const selectedCity = getCityById(selectedCityId)
  const selectedSummary = summary.find((row) => row.cityId === selectedCityId)

  function selectCity(cityId: string) {
    onSelectCity(cityId)
    document.getElementById('route-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function orderedRows<T extends { cityId: string }>(rows: T[]): T[] {
    return [...rows].sort((a, b) => {
      if (a.cityId === selectedCityId) return -1
      if (b.cityId === selectedCityId) return 1
      return 0
    })
  }

  return (
    <div className="sensitivity">
      <div className="spoke-summary">
        <h3>Cheapest freight by spoke</h3>
        <p className="chart-note">
          Ranking uses EUR per tonne at the 10 t reference load. The margin is how much cheaper
          that mode is than the other freight option. Selecting a spoke here, in the table, or on
          the map highlights the same destination in this section.
        </p>
        {selectedCity && selectedSummary ? (
          <p className="sensitivity-selected" data-testid="sensitivity-selected" key={selectedCityId}>
            <Flag country={selectedCity.country} />
            <strong>{selectedCity.name}</strong> is selected from the map or table. Cheapest
            freight is {modeLabel(selectedSummary.cheapestFreight)} by{' '}
            {formatEUR(selectedSummary.marginEURPerTonne)} / t.
          </p>
        ) : null}
        <ul className="spoke-card-grid">
          {[...summary]
            .sort((a, b) => {
              if (a.cityId === selectedCityId) return -1
              if (b.cityId === selectedCityId) return 1
              return 0
            })
            .map((row) => {
            const city = getCityById(row.cityId)
            if (!city) return null
            const selected = row.cityId === selectedCityId
            return (
              <li key={row.cityId}>
                <button
                  type="button"
                  className={selected ? 'spoke-card is-selected' : 'spoke-card'}
                  onClick={() => selectCity(row.cityId)}
                  aria-pressed={selected}
                >
                  <p className="spoke-card-title">
                    <Flag country={city.country} /> {city.name}
                  </p>
                  <p className="spoke-card-mode">
                    <ModeIcon mode={row.cheapestFreight} size={20} />
                    {modeLabel(row.cheapestFreight)}
                  </p>
                  <p className="spoke-card-meta">Margin {formatEUR(row.marginEURPerTonne)} / t</p>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="sensitivity-block-list">
        <h3>Sensitivity (±20%)</h3>
        <p className="chart-note">
          Each key assumption is moved by plus or minus 20%. A destination is sensitive if the
          cheapest freight mode changes. The selected map destination is always listed first.
          Expand a parameter to see every spoke. The chevron shows that the block can collapse.
        </p>
        {selectedCity ? (
          <div className="selected-sensitivity-card" data-testid="selected-sensitivity">
            <h4>
              <Flag country={selectedCity.country} /> Selected spoke · {selectedCity.name}
            </h4>
            <p className="chart-note">
              This card follows the city selected on the interactive map. Map mode colour does not
              change freight ranking (D-03).
            </p>
            <div className="table-scroll" tabIndex={0} role="region" aria-label="Selected spoke sensitivity">
              <table className="compare-table compact-table">
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Baseline</th>
                    <th>−20%</th>
                    <th>+20%</th>
                    <th>Changed</th>
                  </tr>
                </thead>
                <tbody>
                  {tables.map((table) => {
                    const row = table.rows.find((item) => item.cityId === selectedCityId)
                    if (!row) return null
                    return (
                      <tr key={table.param} className={row.changed ? 'is-sensitive' : undefined}>
                        <td>{table.label}</td>
                        <td>{modeLabel(row.baseline)}</td>
                        <td>{modeLabel(row.minus20)}</td>
                        <td>{modeLabel(row.plus20)}</td>
                        <td>{row.changed ? 'Yes' : 'No'}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
        {!anySensitive ? (
          <p className="sensitivity-banner">
            No destination switches cheapest freight at ±20% with the current rates. Sea stays
            cheaper because the EUR-per-tonne gap is large relative to a 20% shock. Passenger fare
            and sea speed do not enter the freight ranking (D-03).
          </p>
        ) : null}
        <div className="sensitivity-grid">
          {tables.map((table) => {
            const selectedRow = table.rows.find((row) => row.cityId === selectedCityId)
            return (
              <details key={table.param} className="sensitivity-block">
                <summary>
                  <span className="fold-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18">
                      <path
                        d="M6 9l6 6 6-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <HintTip text="Expand or collapse to see baseline, −20% and +20% cheapest freight for every spoke">
                    <span>{table.label}</span>
                  </HintTip>
                  <span className="fold-label">
                    <span className="when-open">Collapse</span>
                    <span className="when-closed">Expand</span>
                  </span>
                  <span
                    className={
                      table.sensitiveCityIds.length ? 'chip is-fast' : 'chip is-stable'
                    }
                  >
                    {formatNumber(table.sensitiveCityIds.length, 0)} sensitive
                  </span>
                </summary>
                {selectedCity && selectedRow ? (
                  <p className="sensitivity-selected compact">
                    <Flag country={selectedCity.country} /> {selectedCity.name}: baseline{' '}
                    {modeLabel(selectedRow.baseline)}, −20% {modeLabel(selectedRow.minus20)}, +20%{' '}
                    {modeLabel(selectedRow.plus20)}
                    {selectedRow.changed ? ' · ranking changes' : ' · ranking holds'}
                  </p>
                ) : null}
                <div className="table-scroll" tabIndex={0} role="region" aria-label={`${table.label} sensitivity`}>
                  <table className="compare-table compact-table">
                    <thead>
                      <tr>
                        <th>Destination</th>
                        <th>Baseline</th>
                        <th>−20%</th>
                        <th>+20%</th>
                        <th>Changed</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orderedRows(table.rows).map((row) => {
                        const city = getCityById(row.cityId)
                        return (
                          <tr
                            key={row.cityId}
                            className={row.cityId === selectedCityId ? 'is-selected' : undefined}
                          >
                            <td>
                              {city ? <Flag country={city.country} /> : null} {city?.name}
                            </td>
                            <td>{modeLabel(row.baseline)}</td>
                            <td>{modeLabel(row.minus20)}</td>
                            <td>{modeLabel(row.plus20)}</td>
                            <td>{row.changed ? 'Yes' : 'No'}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </details>
            )
          })}
        </div>
      </div>
    </div>
  )
}
