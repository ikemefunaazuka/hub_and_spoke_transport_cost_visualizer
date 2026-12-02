import { useMemo, useState } from 'react'
import {
  buildComparisonRows,
  filterComparisonRows,
  nextSort,
  sortComparisonRows,
  type ComparisonSortKey,
} from '../lib/comparison'
import { formatEUR, formatNumber, modeLabel } from '../lib/format'
import type { CostAssumptions, RouteResult, SortDirection } from '../types'
import { Flag } from './Flag'
import { HintTip } from './HintTip'
import { ModeIcon } from './ModeIcon'

interface ComparisonTableProps {
  routes: RouteResult[]
  assumptions: CostAssumptions
  selectedCityId: string
  onSelectCity: (cityId: string) => void
}

const COLUMNS: { key: ComparisonSortKey; label: string; hint: string }[] = [
  { key: 'destination', label: 'Destination', hint: 'Sort by city name' },
  { key: 'straightLineKm', label: 'Straight-line km', hint: 'Great-circle distance from Helsinki' },
  { key: 'routedKm', label: 'Routed km', hint: 'Distance used for cost and time (D-08)' },
  { key: 'seaEUR', label: 'Sea freight (EUR/TEU)', hint: 'One TEU, including sea + road where marked' },
  { key: 'airPerKgEUR', label: 'Air freight (EUR/kg)', hint: 'At the 10 t reference load' },
  { key: 'passengerEUR', label: 'Passenger (EUR)', hint: 'Economy air fare estimate, not freight' },
  { key: 'cheapestFreight', label: 'Cheapest freight', hint: 'Lower EUR per tonne of sea vs air (D-03)' },
  { key: 'fastestMode', label: 'Fastest mode', hint: 'Shortest transit time, including passenger' },
]

function scrollToDetail() {
  document.getElementById('route-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function ComparisonTable({
  routes,
  assumptions,
  selectedCityId,
  onSelectCity,
}: ComparisonTableProps) {
  const [sortKey, setSortKey] = useState<ComparisonSortKey>('destination')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [maxRoutedKm, setMaxRoutedKm] = useState('')
  const [maxFreight, setMaxFreight] = useState('')

  const rows = useMemo(() => {
    const built = buildComparisonRows(routes, assumptions)
    const filtered = filterComparisonRows(built, {
      maxRoutedKm: maxRoutedKm === '' ? null : Number(maxRoutedKm),
      maxFreightEURPerTonne: maxFreight === '' ? null : Number(maxFreight),
    })
    return sortComparisonRows(filtered, sortKey, sortDirection)
  }, [routes, assumptions, maxRoutedKm, maxFreight, sortKey, sortDirection])

  function onSort(key: ComparisonSortKey) {
    const next = nextSort(sortKey, sortDirection, key)
    setSortKey(next.key)
    setSortDirection(next.direction)
  }

  function clearFilters() {
    setMaxRoutedKm('')
    setMaxFreight('')
  }

  function selectCity(cityId: string) {
    onSelectCity(cityId)
    scrollToDetail()
  }

  return (
    <div>
      <div className="filter-bar">
        <label>
          Maximum routed distance (km)
          <input
            type="number"
            min={0}
            inputMode="decimal"
            placeholder="e.g. 1,500"
            value={maxRoutedKm}
            onChange={(event) => setMaxRoutedKm(event.target.value)}
          />
        </label>
        <label>
          Maximum freight cost (EUR per tonne)
          <input
            type="number"
            min={0}
            inputMode="decimal"
            placeholder="e.g. 80"
            value={maxFreight}
            onChange={(event) => setMaxFreight(event.target.value)}
          />
        </label>
        <HintTip text="Clear both filters and show all 15 spokes">
          <button type="button" className="ghost-btn" onClick={clearFilters}>
            Clear filters
          </button>
        </HintTip>
      </div>
      <p className="chart-note">
        Click a destination to update the map highlight and jump to route detail and mode
        comparison. Scroll the table sideways to see every column.
      </p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Comparison table">
        <table className="compare-table compare-table-wide">
          <thead>
            <tr>
              {COLUMNS.map((column) => {
                const ariaSort =
                  sortKey === column.key
                    ? sortDirection === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'
                return (
                  <th key={column.key} aria-sort={ariaSort}>
                    <HintTip text={column.hint}>
                      <button type="button" onClick={() => onSort(column.key)}>
                        {column.label}
                        {sortKey === column.key ? (
                          <span className="sort-mark" aria-hidden="true">
                            {sortDirection === 'asc' ? ' ▲' : ' ▼'}
                          </span>
                        ) : null}
                      </button>
                    </HintTip>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.cityId}
                className={row.cityId === selectedCityId ? 'is-selected' : undefined}
                onClick={() => selectCity(row.cityId)}
              >
                <td>
                  <HintTip text="Opens route detail and mode comparison for this spoke">
                    <button
                      type="button"
                      className="row-link"
                      onClick={(event) => {
                        event.stopPropagation()
                        selectCity(row.cityId)
                      }}
                    >
                      <Flag country={row.country} /> {row.destination}
                    </button>
                  </HintTip>
                </td>
                <td>{formatNumber(row.straightLineKm, 0)}</td>
                <td>{formatNumber(row.routedKm, 0)}</td>
                <td>
                  <div className="sea-cell">
                    <span className="sea-figure">{formatEUR(row.seaEUR)}</span>
                    {row.seaIsPlusRoad ? (
                      <span className="chip">
                        <ModeIcon mode="sea" seaPlusRoad size={14} /> sea + road
                      </span>
                    ) : null}
                  </div>
                </td>
                <td>{formatEUR(row.airPerKgEUR, 4)}</td>
                <td>{formatEUR(row.passengerEUR)}</td>
                <td>
                  <span className="chip is-cheap">
                    <ModeIcon mode={row.cheapestFreight} size={14} />
                    {modeLabel(row.cheapestFreight)}
                  </span>
                </td>
                <td>
                  <span className={`chip ${row.fastestMode === 'passenger' ? 'is-passenger' : 'is-fast'}`}>
                    <ModeIcon mode={row.fastestMode} size={14} />
                    {modeLabel(row.fastestMode)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 ? <p>No destinations match the current filters.</p> : null}
    </div>
  )
}
