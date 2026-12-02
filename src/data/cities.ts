/**
 * City-centre coordinates.
 * Primary source: GeoNames, accessed 2 December 2026 (A-18).
 * Second source: Wikipedia city infoboxes, accessed 2 December 2026.
 * Road distances (A-20): OpenStreetMap-based driving figures as cited per inland city.
 */
import type { City } from '../types'

export const HUB_ID = 'helsinki'

export const CITIES: City[] = [
  {
    id: 'helsinki',
    name: 'Helsinki',
    country: 'Finland',
    latitude: 60.16952,
    longitude: 24.93545,
    isHub: true,
    isPort: true,
    hasAirport: true,
    seaportId: null,
    roadToSeaportKm: 0,
  },
  {
    id: 'stockholm',
    name: 'Stockholm',
    country: 'Sweden',
    latitude: 59.32938,
    longitude: 18.06871,
    isHub: false,
    isPort: true,
    hasAirport: true,
    seaportId: null,
    roadToSeaportKm: 0,
  },
  {
    id: 'oslo',
    name: 'Oslo',
    country: 'Norway',
    latitude: 59.91273,
    longitude: 10.74609,
    isHub: false,
    isPort: true,
    hasAirport: true,
    seaportId: null,
    roadToSeaportKm: 0,
  },
  {
    id: 'copenhagen',
    name: 'Copenhagen',
    country: 'Denmark',
    latitude: 55.67594,
    longitude: 12.56553,
    isHub: false,
    isPort: true,
    hasAirport: true,
    seaportId: null,
    roadToSeaportKm: 0,
  },
  {
    id: 'tallinn',
    name: 'Tallinn',
    country: 'Estonia',
    latitude: 59.43696,
    longitude: 24.75353,
    isHub: false,
    isPort: true,
    hasAirport: true,
    seaportId: null,
    roadToSeaportKm: 0,
  },
  {
    id: 'riga',
    name: 'Riga',
    country: 'Latvia',
    latitude: 56.946,
    longitude: 24.10589,
    isHub: false,
    isPort: true,
    hasAirport: true,
    seaportId: null,
    roadToSeaportKm: 0,
  },
  {
    id: 'vilnius',
    name: 'Vilnius',
    country: 'Lithuania',
    latitude: 54.68916,
    longitude: 25.2798,
    isHub: false,
    isPort: false,
    hasAirport: true,
    seaportId: 'klaipeda',
    // 123Baltic.com main distances, Vilnius–Klaipėda 330 km, accessed 2 Dec 2026.
    roadToSeaportKm: 330,
  },
  {
    id: 'berlin',
    name: 'Berlin',
    country: 'Germany',
    latitude: 52.52437,
    longitude: 13.41053,
    isHub: false,
    isPort: false,
    hasAirport: true,
    seaportId: 'hamburg',
    // avstanden.com OSM driving table, Berlin–Hamburg 289 km, accessed 2 Dec 2026.
    roadToSeaportKm: 289,
  },
  {
    id: 'hamburg',
    name: 'Hamburg',
    country: 'Germany',
    latitude: 53.55073,
    longitude: 9.99302,
    isHub: false,
    isPort: true,
    hasAirport: true,
    seaportId: null,
    roadToSeaportKm: 0,
  },
  {
    id: 'rotterdam',
    name: 'Rotterdam',
    country: 'Netherlands',
    latitude: 51.9225,
    longitude: 4.47917,
    isHub: false,
    isPort: true,
    hasAirport: true,
    seaportId: null,
    roadToSeaportKm: 0,
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    latitude: 51.50853,
    longitude: -0.12574,
    isHub: false,
    isPort: true,
    hasAirport: true,
    seaportId: null,
    roadToSeaportKm: 0,
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    latitude: 48.85341,
    longitude: 2.3488,
    isHub: false,
    isPort: false,
    hasAirport: true,
    seaportId: 'le-havre',
    // UAB driving-distance matrix, Paris–Le Havre 211 km, accessed 2 Dec 2026.
    roadToSeaportKm: 211,
  },
  {
    id: 'warsaw',
    name: 'Warsaw',
    country: 'Poland',
    latitude: 52.22977,
    longitude: 21.01178,
    isHub: false,
    isPort: false,
    hasAirport: true,
    seaportId: 'gdansk',
    // 123Baltic.com, Warsaw–Gdańsk 340 km, accessed 2 Dec 2026.
    roadToSeaportKm: 340,
  },
  {
    id: 'prague',
    name: 'Prague',
    country: 'Czechia',
    latitude: 50.08804,
    longitude: 14.42076,
    isHub: false,
    isPort: false,
    hasAirport: true,
    seaportId: 'hamburg',
    // avstanden.com OSM driving table, Prague–Hamburg 641 km vs a longer Koper haul; Hamburg kept (D-02).
    roadToSeaportKm: 641,
  },
  {
    id: 'vienna',
    name: 'Vienna',
    country: 'Austria',
    latitude: 48.20849,
    longitude: 16.37208,
    isHub: false,
    isPort: false,
    hasAirport: true,
    seaportId: 'koper',
    // SloveniaVillas / OSRM on OSM, Vienna–Koper 484 km, measured 10 Oct 2026, accessed 2 Dec 2026.
    // Trieste is about 1 minute shorter by the same source; Koper is the named Adriatic gateway.
    roadToSeaportKm: 484,
  },
  {
    id: 'amsterdam',
    name: 'Amsterdam',
    country: 'Netherlands',
    latitude: 52.37403,
    longitude: 4.88969,
    isHub: false,
    isPort: true,
    hasAirport: true,
    seaportId: null,
    roadToSeaportKm: 0,
  },
]

export function getHub(): City {
  const hub = CITIES.find((city) => city.isHub)
  if (!hub) {
    throw new Error('Dataset has no hub city')
  }
  return hub
}

export function getSpokes(): City[] {
  return CITIES.filter((city) => !city.isHub)
}

export function getCityById(id: string): City | undefined {
  return CITIES.find((city) => city.id === id)
}
