import airFreightUrl from '../assets/air-freight.svg'
import passengerAirUrl from '../assets/passenger-air.svg'
import seaFreightUrl from '../assets/sea-freight.svg'
import seaRoadUrl from '../assets/sea-road.svg'
import type { TransportMode } from '../types'

interface ModeIconProps {
  mode: TransportMode
  seaPlusRoad?: boolean
  size?: number
  className?: string
}

const SRC: Record<TransportMode, string> = {
  sea: seaFreightUrl,
  air: airFreightUrl,
  passenger: passengerAirUrl,
}

export function ModeIcon({ mode, seaPlusRoad = false, size = 22, className }: ModeIconProps) {
  const src = mode === 'sea' && seaPlusRoad ? seaRoadUrl : SRC[mode]
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      className={className ? `mode-icon ${className}` : 'mode-icon'}
    />
  )
}
