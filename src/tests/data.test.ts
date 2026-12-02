import { CITIES, getHub, getSpokes } from '../data/cities'
import { defaultAssumptions } from '../data/costModels'
import { countryIso } from '../lib/flags'
import { SEAPORTS } from '../data/seaports'
import { describe, expect, it } from 'vitest'

const BRIEF_SPOKE_NAMES = [
  'Stockholm',
  'Oslo',
  'Copenhagen',
  'Tallinn',
  'Riga',
  'Vilnius',
  'Berlin',
  'Hamburg',
  'Rotterdam',
  'London',
  'Paris',
  'Warsaw',
  'Prague',
  'Vienna',
  'Amsterdam',
]

describe('city dataset', () => {
  it('has exactly 16 cities, one Helsinki hub, and 15 named spokes', () => {
    expect(CITIES).toHaveLength(16)
    const hubs = CITIES.filter((city) => city.isHub)
    expect(hubs).toHaveLength(1)
    expect(getHub().id).toBe('helsinki')
    expect(getHub().name).toBe('Helsinki')
    expect(getSpokes()).toHaveLength(15)
    const spokeNames = getSpokes().map((city) => city.name).sort()
    expect(spokeNames).toEqual([...BRIEF_SPOKE_NAMES].sort())
  })

  it('keeps every city id unique and coordinates in range', () => {
    const ids = CITIES.map((city) => city.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const city of CITIES) {
      expect(city.id).toBe(city.id.toLowerCase())
      expect(city.latitude).toBeGreaterThanOrEqual(-90)
      expect(city.latitude).toBeLessThanOrEqual(90)
      expect(city.longitude).toBeGreaterThanOrEqual(-180)
      expect(city.longitude).toBeLessThanOrEqual(180)
    }
  })

  it('links inland cities to known seaports and leaves port cities without a road leg', () => {
    const seaportIds = new Set(SEAPORTS.map((port) => port.id))
    expect(seaportIds.size).toBe(SEAPORTS.length)

    for (const city of CITIES) {
      if (city.isPort) {
        expect(city.roadToSeaportKm).toBe(0)
        expect(city.seaportId).toBeNull()
      } else {
        expect(city.seaportId).not.toBeNull()
        expect(seaportIds.has(city.seaportId as string)).toBe(true)
        expect(city.roadToSeaportKm).toBeGreaterThan(0)
      }
    }
  })
})

describe('cost assumptions', () => {
  it('uses positive parameters and a fuel surcharge between 0 and 100', () => {
    const { passengerPerKm, fuelSurchargePct, ...scalars } = defaultAssumptions
    for (const value of Object.values(scalars)) {
      expect(value).toBeGreaterThan(0)
    }
    expect(passengerPerKm.short).toBeGreaterThan(0)
    expect(passengerPerKm.medium).toBeGreaterThan(0)
    expect(passengerPerKm.long).toBeGreaterThan(0)
    expect(fuelSurchargePct).toBeGreaterThanOrEqual(0)
    expect(fuelSurchargePct).toBeLessThanOrEqual(100)
  })
})

describe('country flags', () => {
  it('maps every city country to an ISO code used by the inline flag', () => {
    for (const city of CITIES) {
      expect(countryIso(city.country)).toMatch(/^[A-Z]{2}$/)
    }
  })
})
