import { describe, expect, it } from 'vitest'
import { formatEUR, formatNumber } from '../lib/format'
import { countryIso } from '../lib/flags'

describe('number grouping', () => {
  it('adds thousand separators', () => {
    expect(formatNumber(19206.53, 2)).toBe('19,206.53')
    expect(formatEUR(19206.53)).toBe('€19,206.53')
    expect(formatNumber(1500, 0)).toBe('1,500')
  })
})

describe('country flags', () => {
  it('maps spoke countries to ISO codes', () => {
    expect(countryIso('Finland')).toBe('FI')
    expect(countryIso('United Kingdom')).toBe('GB')
    expect(countryIso('Czechia')).toBe('CZ')
    expect(countryIso('Czech Republic')).toBe('CZ')
  })
})
