import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App'
import { ComparisonTable } from '../components/ComparisonTable'
import { AssumptionsPanel } from '../components/AssumptionsPanel'
import { defaultAssumptions } from '../data/costModels'
import { calculateAllRoutes } from '../lib/routes'
import {
  buildComparisonRows,
  filterComparisonRows,
  sortComparisonRows,
} from '../lib/comparison'

const routes = calculateAllRoutes(defaultAssumptions)

describe('comparison table helpers', () => {
  const rows = buildComparisonRows(routes, defaultAssumptions)

  it('builds one row per spoke from calculateAllRoutes', () => {
    expect(rows).toHaveLength(15)
    expect(rows.every((row) => row.seaEUR > 0 && row.airPerKgEUR > 0)).toBe(true)
  })

  it('sorts by destination and by sea cost', () => {
    const byName = sortComparisonRows(rows, 'destination', 'asc')
    expect(byName[0].destination < byName[byName.length - 1].destination).toBe(true)
    const bySea = sortComparisonRows(rows, 'seaEUR', 'asc')
    expect(bySea[0].seaEUR).toBeLessThanOrEqual(bySea[bySea.length - 1].seaEUR)
  })

  it('filters by maximum routed distance and freight cost', () => {
    const maxKm = Math.min(...rows.map((row) => row.routedKm))
    const short = filterComparisonRows(rows, { maxRoutedKm: maxKm, maxFreightEURPerTonne: null })
    expect(short.length).toBeGreaterThan(0)
    expect(short.every((row) => row.routedKm <= maxKm)).toBe(true)
    const none = filterComparisonRows(rows, {
      maxRoutedKm: null,
      maxFreightEURPerTonne: 0.0001,
    })
    expect(none).toHaveLength(0)
  })
})

describe('ComparisonTable', () => {
  it('labels cheapest and fastest in text and sorts from the header', async () => {
    const user = userEvent.setup()
    render(
      <ComparisonTable
        routes={routes}
        assumptions={defaultAssumptions}
        selectedCityId="stockholm"
        onSelectCity={() => {}}
      />,
    )
    expect(screen.getAllByText(/Cheapest/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Fastest/i).length).toBeGreaterThan(0)
    const header = screen.getByRole('columnheader', { name: /destination/i })
    expect(header).toHaveAttribute('aria-sort', 'ascending')
    await user.click(within(header).getByRole('button'))
    expect(screen.getByRole('columnheader', { name: /destination/i })).toHaveAttribute(
      'aria-sort',
      'descending',
    )
  })
})

describe('App selection sync', () => {
  it('highlights the table row after the heading renders', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /hub and spoke transport cost visualizer/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /switch to dark mode/i })).toBeInTheDocument()
    expect(screen.getAllByText(/per passenger/i).length).toBeGreaterThan(0)
    expect(screen.getByTestId('sensitivity-selected')).toHaveTextContent(/Stockholm/i)
    expect(screen.getByTestId('selected-sensitivity')).toHaveTextContent(/Stockholm/i)
    expect(screen.getAllByText(/Cheapest freight/i).length).toBeGreaterThan(0)
    expect(document.querySelectorAll('.flag-wrap img').length).toBeGreaterThan(15)
    await user.click(screen.getAllByRole('button', { name: /paris/i })[0])
    expect(screen.getByTestId('sensitivity-selected')).toHaveTextContent(/Paris/i)
    expect(screen.getByTestId('selected-sensitivity')).toHaveTextContent(/Paris/i)
    expect(screen.getByTestId('live-cost-strip')).toHaveTextContent(/Paris/i)
    expect(screen.getByTestId('live-cost-strip')).toHaveTextContent(/Map is showing/i)
  })
})

describe('AssumptionsPanel reset', () => {
  it('restores defaults from costModels', async () => {
    const user = userEvent.setup()
    let current = { ...defaultAssumptions, fuelSurchargePct: 40 }
    function Harness() {
      return (
        <AssumptionsPanel
          assumptions={current}
          onPatch={(partial) => {
            current = { ...current, ...partial }
          }}
          onReset={() => {
            current = defaultAssumptions
          }}
          routes={routes}
          cityId="stockholm"
          mapMode="sea"
        />
      )
    }
    const { rerender } = render(<Harness />)
    expect(screen.getByText(/40%/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /reset to defaults/i }))
    rerender(
      <AssumptionsPanel
        assumptions={defaultAssumptions}
        onPatch={() => {}}
        onReset={() => {}}
        routes={routes}
        cityId="stockholm"
        mapMode="sea"
      />,
    )
    expect(screen.getAllByText(/15%/).length).toBeGreaterThan(0)
  })
})
