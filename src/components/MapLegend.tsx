import { ModeIcon } from './ModeIcon'

export function MapLegend() {
  return (
    <ul className="map-legend" aria-label="Map legend">
      <li>
        <span className="legend-hub-icon" aria-hidden="true" />
        Hub (Helsinki)
      </li>
      <li>
        <span className="legend-swatch spoke-dot" />
        Spoke city
      </li>
      <li>
        <ModeIcon mode="sea" size={18} className="legend-icon" />
        Sea freight
      </li>
      <li>
        <ModeIcon mode="air" size={18} className="legend-icon" />
        Air freight
      </li>
      <li>
        <ModeIcon mode="passenger" size={18} className="legend-icon" />
        Passenger air
      </li>
      <li>
        <span className="legend-line dashed" />
        Sea + road (inland gateway)
      </li>
    </ul>
  )
}
