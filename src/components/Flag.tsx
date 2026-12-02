import { countryIso } from '../lib/flags'

interface FlagProps {
  country: string
  className?: string
}

/**
 * Flags are <img> data-URIs, not emoji (Windows shows regional-indicator
 * letters instead of flags) and not a CDN.
 */
const FLAG_SVG: Record<string, string> = {
  FI: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="16" fill="#fff"/><rect x="6" y="0" width="4" height="16" fill="#003580"/><rect x="0" y="6" width="22" height="4" fill="#003580"/></svg>',
  SE: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="16" fill="#006AA7"/><rect x="6" y="0" width="4" height="16" fill="#FECC00"/><rect x="0" y="6" width="22" height="4" fill="#FECC00"/></svg>',
  NO: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="16" fill="#BA0C2F"/><rect x="6" y="0" width="4" height="16" fill="#fff"/><rect x="0" y="6" width="22" height="4" fill="#fff"/><rect x="7" y="0" width="2" height="16" fill="#00205B"/><rect x="0" y="7" width="22" height="2" fill="#00205B"/></svg>',
  DK: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="16" fill="#C8102E"/><rect x="6" y="0" width="3" height="16" fill="#fff"/><rect x="0" y="6.5" width="22" height="3" fill="#fff"/></svg>',
  EE: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="5.34" fill="#0072CE"/><rect y="5.34" width="22" height="5.32" fill="#000"/><rect y="10.66" width="22" height="5.34" fill="#fff"/></svg>',
  LV: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="16" fill="#9E3039"/><rect y="6.5" width="22" height="3" fill="#fff"/></svg>',
  LT: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="5.34" fill="#FDB913"/><rect y="5.34" width="22" height="5.32" fill="#006A44"/><rect y="10.66" width="22" height="5.34" fill="#C1272D"/></svg>',
  DE: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="5.34" fill="#000"/><rect y="5.34" width="22" height="5.32" fill="#DD0000"/><rect y="10.66" width="22" height="5.34" fill="#FFCE00"/></svg>',
  NL: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="5.34" fill="#AE1C28"/><rect y="5.34" width="22" height="5.32" fill="#fff"/><rect y="10.66" width="22" height="5.34" fill="#21468B"/></svg>',
  GB: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="16" fill="#012169"/><path d="M0 0 L22 16 M22 0 L0 16" stroke="#fff" stroke-width="3.2"/><path d="M0 0 L22 16 M22 0 L0 16" stroke="#C8102E" stroke-width="1.4"/><rect x="9" y="0" width="4" height="16" fill="#fff"/><rect x="0" y="6" width="22" height="4" fill="#fff"/><rect x="10" y="0" width="2" height="16" fill="#C8102E"/><rect x="0" y="7" width="22" height="2" fill="#C8102E"/></svg>',
  FR: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="7.34" height="16" fill="#002395"/><rect x="7.34" width="7.32" height="16" fill="#fff"/><rect x="14.66" width="7.34" height="16" fill="#ED2939"/></svg>',
  PL: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="8" fill="#fff"/><rect y="8" width="22" height="8" fill="#DC143C"/></svg>',
  CZ: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="8" fill="#fff"/><rect y="8" width="22" height="8" fill="#D7141A"/><path d="M0 0 L11 8 L0 16 Z" fill="#11457E"/></svg>',
  AT: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 16"><rect width="22" height="5.34" fill="#ED2939"/><rect y="5.34" width="22" height="5.32" fill="#fff"/><rect y="10.66" width="22" height="5.34" fill="#ED2939"/></svg>',
}

function flagSrc(iso: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(FLAG_SVG[iso] ?? '')}`
}

export function Flag({ country, className }: FlagProps) {
  const iso = countryIso(country)
  if (!iso || !FLAG_SVG[iso]) return null
  return (
    <span
      className={className ? `flag-wrap ${className}` : 'flag-wrap'}
      title={country}
      aria-hidden="true"
    >
      <img src={flagSrc(iso)} alt="" width={22} height={16} />
    </span>
  )
}
