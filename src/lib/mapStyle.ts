import type { TransportMode } from '../types'

export const MODE_COLOURS: Record<TransportMode, string> = {
  sea: '#1e6fd9',
  air: '#f97316',
  passenger: '#16a34a',
}

export const HUB_COLOUR = '#0b2a4a'
export const SPOKE_COLOUR = '#7fb3e8'

export interface RoutePathStyle {
  color: string
  weight: number
  opacity: number
  dashArray: string | undefined
}

/**
 * Colour by mode. Dashed stroke marks sea + road so the difference is not colour alone (M3.3).
 */
export function routePathStyle(
  mode: TransportMode,
  isSeaPlusRoad: boolean,
  selected = false,
): RoutePathStyle {
  return {
    color: MODE_COLOURS[mode],
    weight: selected ? 5 : 3,
    opacity: selected ? 1 : 0.85,
    dashArray: isSeaPlusRoad ? '8 10' : undefined,
  }
}

export function cityBounds(
  cities: readonly { latitude: number; longitude: number }[],
): [[number, number], [number, number]] {
  const lats = cities.map((city) => city.latitude)
  const lons = cities.map((city) => city.longitude)
  return [
    [Math.min(...lats), Math.min(...lons)],
    [Math.max(...lats), Math.max(...lons)],
  ]
}
