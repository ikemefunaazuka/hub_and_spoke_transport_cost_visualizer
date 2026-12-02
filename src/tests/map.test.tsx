import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ModeSelector } from '../components/ModeSelector'
import { TransportMap } from '../components/TransportMap'
import { CITIES } from '../data/cities'
import { defaultAssumptions } from '../data/costModels'
import { calculateAllRoutes } from '../lib/routes'
import { MODE_COLOURS, routePathStyle } from '../lib/mapStyle'
import type { TransportMode } from '../types'

const routes = calculateAllRoutes(defaultAssumptions)

function MapHarness() {
  const [mode, setMode] = useState<TransportMode>('sea')
  return (
    <TransportMap
      routes={routes}
      mode={mode}
      onModeChange={setMode}
      selectedCityId="stockholm"
      onSelectCity={() => {}}
    />
  )
}

describe('routePathStyle', () => {
  it('uses mode colours and dashes sea + road only', () => {
    expect(routePathStyle('sea', false).color).toBe(MODE_COLOURS.sea)
    expect(routePathStyle('air', false).color).toBe(MODE_COLOURS.air)
    expect(routePathStyle('passenger', false).color).toBe(MODE_COLOURS.passenger)
    expect(routePathStyle('sea', false).dashArray).toBeUndefined()
    expect(routePathStyle('sea', true).dashArray).toBe('8 10')
  })
})

describe('TransportMap', () => {
  it('renders a marker for all 16 cities and shows attribution', () => {
    render(<MapHarness />)
    expect(screen.getAllByTestId('map-marker')).toHaveLength(CITIES.length)
    expect(screen.getByTestId('map-attribution')).toHaveTextContent(/openstreetmap/i)
    expect(screen.getByLabelText('Map legend')).toHaveTextContent(/hub/i)
  })

  it('updates route colour when the mode changes', async () => {
    const user = userEvent.setup()
    render(<MapHarness />)
    expect(screen.getAllByTestId('route-line')[0]).toHaveAttribute('data-color', MODE_COLOURS.sea)
    await user.click(screen.getByRole('button', { name: /air freight/i }))
    expect(screen.getAllByTestId('route-line')[0]).toHaveAttribute('data-color', MODE_COLOURS.air)
  })
})

describe('ModeSelector', () => {
  it('exposes aria-pressed on the selected mode', async () => {
    const user = userEvent.setup()
    const modes: TransportMode[] = []
    render(<ModeSelector value="sea" onChange={(mode) => modes.push(mode)} />)
    expect(screen.getByRole('button', { name: /sea freight/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await user.click(screen.getByRole('button', { name: /passenger air/i }))
    expect(modes).toEqual(['passenger'])
  })
})
