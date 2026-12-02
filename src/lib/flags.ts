export const COUNTRY_ISO: Record<string, string> = {
  Finland: 'FI',
  Sweden: 'SE',
  Norway: 'NO',
  Denmark: 'DK',
  Estonia: 'EE',
  Latvia: 'LV',
  Lithuania: 'LT',
  Germany: 'DE',
  Netherlands: 'NL',
  'United Kingdom': 'GB',
  UK: 'GB',
  France: 'FR',
  Poland: 'PL',
  Czechia: 'CZ',
  'Czech Republic': 'CZ',
  Austria: 'AT',
}

export function countryIso(country: string): string | null {
  return COUNTRY_ISO[country] ?? COUNTRY_ISO[country.trim()] ?? null
}
