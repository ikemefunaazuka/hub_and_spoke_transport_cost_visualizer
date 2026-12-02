import L from 'leaflet'
import markerHubUrl from '../assets/marker-hub.svg'
import markerSpokeUrl from '../assets/marker-spoke.svg'

function markerHtml(kind: 'hub' | 'spoke' | 'spoke-selected', label: string): string {
  const imgStyle = 'width:100%;height:100%;display:block;border-radius:50%'
  if (kind === 'hub') {
    return `<img src="${markerHubUrl}" alt="${label}" style="${imgStyle}">`
  }
  const selected = kind === 'spoke-selected'
  return `<img src="${markerSpokeUrl}" alt="${label}" title="${label}" style="${imgStyle}${selected ? ';border:3px solid #f97316;box-sizing:border-box' : ''}">`
}

export const hubIcon = L.divIcon({
  className: 'leaflet-hub-icon',
  html: markerHtml('hub', 'Helsinki hub'),
  iconSize: [40, 40],
  iconAnchor: [20, 39],
  popupAnchor: [0, -30],
})

export const spokeIcon = L.divIcon({
  className: 'leaflet-spoke-icon',
  html: markerHtml('spoke', 'Spoke city'),
  iconSize: [28, 40],
  iconAnchor: [14, 39],
  popupAnchor: [0, -36],
})

export const selectedSpokeIcon = L.divIcon({
  className: 'leaflet-spoke-icon',
  html: markerHtml('spoke-selected', 'Selected spoke'),
  iconSize: [34, 48],
  iconAnchor: [17, 47],
  popupAnchor: [0, -44],
})
