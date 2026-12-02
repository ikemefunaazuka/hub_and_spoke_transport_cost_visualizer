import type { CSSProperties } from 'react'
import type { TransportMode } from '../types'
import { MODE_COLOURS } from '../lib/mapStyle'
import { modeLabel } from '../lib/format'
import { HintTip } from './HintTip'
import { ModeIcon } from './ModeIcon'

const OPTIONS: TransportMode[] = ['sea', 'air', 'passenger']

interface ModeSelectorProps {
  value: TransportMode
  onChange: (mode: TransportMode) => void
}

export function ModeSelector({ value, onChange }: ModeSelectorProps) {
  return (
    <div className="mode-selector" role="group" aria-label="Transport mode">
      {OPTIONS.map((mode) => {
        const pressed = value === mode
        return (
          <HintTip
            key={mode}
            text={`Show ${modeLabel(mode).toLowerCase()} routes on the map`}
          >
            <button
              type="button"
              aria-pressed={pressed}
              className={pressed ? 'mode-btn is-active' : 'mode-btn'}
              style={{ '--mode-color': MODE_COLOURS[mode] } as CSSProperties}
              onClick={() => onChange(mode)}
            >
              <ModeIcon mode={mode} size={20} />
              <span>{modeLabel(mode)}</span>
            </button>
          </HintTip>
        )
      })}
    </div>
  )
}
