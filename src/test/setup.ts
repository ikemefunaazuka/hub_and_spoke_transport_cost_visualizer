import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(() => {
  cleanup()
})

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
})

vi.mock('leaflet', () => {
  const icon = (opts: unknown) => opts
  return {
    default: {
      icon,
      divIcon: icon,
      latLngBounds: () => ({ pad: () => ({}) }),
    },
  }
})

vi.mock('react-leaflet', () => {
  const wrap = ({ children }: { children?: React.ReactNode }) =>
    React.createElement('div', null, children)

  return {
    MapContainer: wrap,
    TileLayer: () => React.createElement('div', { 'data-testid': 'map-tiles' }),
    AttributionControl: () =>
      React.createElement(
        'div',
        { 'data-testid': 'map-attribution' },
        'Leaflet OpenStreetMap contributors',
      ),
    Marker: ({
      children,
      eventHandlers,
    }: {
      children?: React.ReactNode
      eventHandlers?: { click?: () => void }
    }) =>
      React.createElement(
        'button',
        { type: 'button', 'data-testid': 'map-marker', onClick: eventHandlers?.click },
        children,
      ),
    Popup: wrap,
    Tooltip: ({ children }: { children?: React.ReactNode }) =>
      React.createElement('span', null, children),
    Polyline: ({
      children,
      pathOptions,
      eventHandlers,
    }: {
      children?: React.ReactNode
      pathOptions?: { color?: string; dashArray?: string }
      eventHandlers?: { click?: () => void }
    }) =>
      React.createElement(
        'div',
        {
          'data-testid': 'route-line',
          'data-color': pathOptions?.color,
          'data-dash': pathOptions?.dashArray ?? '',
          onClick: eventHandlers?.click,
        },
        children,
      ),
    useMap: () => ({ fitBounds: () => {} }),
  }
})
