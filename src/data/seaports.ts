/**
 * Seaport coordinates.
 * Primary source: GeoNames, accessed 2 December 2026.
 * Second source: Wikipedia city/port infoboxes, accessed 2 December 2026 (A-21).
 *
 * Extra (non-spoke) ports used only as inland gateways: Le Havre, Gdańsk, Koper, Klaipėda.
 */
import type { Seaport } from '../types'

export const SEAPORTS: Seaport[] = [
  { id: 'helsinki', name: 'Port of Helsinki', country: 'Finland', latitude: 60.16952, longitude: 24.93545 },
  { id: 'stockholm', name: 'Port of Stockholm', country: 'Sweden', latitude: 59.32938, longitude: 18.06871 },
  { id: 'oslo', name: 'Port of Oslo', country: 'Norway', latitude: 59.91273, longitude: 10.74609 },
  { id: 'copenhagen', name: 'Port of Copenhagen', country: 'Denmark', latitude: 55.67594, longitude: 12.56553 },
  { id: 'tallinn', name: 'Port of Tallinn', country: 'Estonia', latitude: 59.43696, longitude: 24.75353 },
  { id: 'riga', name: 'Port of Riga', country: 'Latvia', latitude: 56.946, longitude: 24.10589 },
  { id: 'hamburg', name: 'Port of Hamburg', country: 'Germany', latitude: 53.55073, longitude: 9.99302 },
  { id: 'rotterdam', name: 'Port of Rotterdam', country: 'Netherlands', latitude: 51.9225, longitude: 4.47917 },
  { id: 'london', name: 'Port of London', country: 'United Kingdom', latitude: 51.50853, longitude: -0.12574 },
  { id: 'amsterdam', name: 'Port of Amsterdam', country: 'Netherlands', latitude: 52.37403, longitude: 4.88969 },
  { id: 'le-havre', name: 'Port of Le Havre', country: 'France', latitude: 49.49346, longitude: 0.10785 },
  { id: 'gdansk', name: 'Port of Gdańsk', country: 'Poland', latitude: 54.35227, longitude: 18.64912 },
  { id: 'koper', name: 'Port of Koper', country: 'Slovenia', latitude: 45.5482, longitude: 13.72963 },
  { id: 'klaipeda', name: 'Port of Klaipėda', country: 'Lithuania', latitude: 55.7068, longitude: 21.13912 },
]

export function getSeaportById(id: string): Seaport | undefined {
  return SEAPORTS.find((port) => port.id === id)
}
