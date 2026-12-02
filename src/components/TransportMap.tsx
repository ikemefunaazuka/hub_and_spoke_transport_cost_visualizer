import { useEffect, useMemo } from 'react'
import {
  AttributionControl,
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { CITIES, getHub } from '../data/cities'
import { getSeaportById } from '../data/seaports'
import { formatEUR, formatHours, formatNumber, modeLabel } from '../lib/format'
import { cityBounds, routePathStyle } from '../lib/mapStyle'
import { hubIcon, selectedSpokeIcon, spokeIcon } from '../lib/mapIcons'
import type { RouteResult, TransportMode } from '../types'
import { Flag } from './Flag'
import { MapLegend } from './MapLegend'
import { ModeSelector } from './ModeSelector'

interface TransportMapProps {
  routes: RouteResult[]
  mode: TransportMode
  onModeChange: (mode: TransportMode) => void
  selectedCityId: string
  onSelectCity: (cityId: string) => void
}

function FitCityBounds() {
  const map = useMap()
  useEffect(() => {
    const bounds = cityBounds(CITIES)
    map.fitBounds(bounds, { padding: [36, 36] })
  }, [map])
  return null
}

function popupBody(route: RouteResult, cityName: string, country: string) {
  return {
    title: `${cityName}, ${country}`,
    straightLine: `${formatNumber(route.straightLineKm, 0)} km`,
    routed: `${formatNumber(route.routedKm, 0)} km`,
    cost: formatEUR(route.costEUR),
    time: formatHours(route.transitHours),
    mode: modeLabel(route.mode),
    seaPlusRoad: route.isSeaPlusRoad,
  }
}

function MapPopup({
  cityName,
  country,
  route,
}: {
  cityName: string
  country: string
  route: RouteResult
}) {
  const body = popupBody(route, cityName, country)
  return (
    <div className="map-popup">
      <strong>
        <Flag country={country} /> {body.title}
      </strong>
      <p>{body.mode}</p>
      <p>Straight-line {body.straightLine}</p>
      <p>Routed {body.routed}</p>
      <p>Cost {body.cost}</p>
      <p>Transit {body.time}</p>
      {body.seaPlusRoad ? <p>Sea + road via nearest seaport</p> : null}
    </div>
  )
}

const OSM_TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const OSM_ATTR =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

export function TransportMap({
  routes,
  mode,
  onModeChange,
  selectedCityId,
  onSelectCity,
}: TransportMapProps) {
  const hub = getHub()
  const modeRoutes = useMemo(
    () => routes.filter((route) => route.mode === mode),
    [routes, mode],
  )

  return (
    <div className="map-shell">
      <div className="map-toolbar">
        <ModeSelector value={mode} onChange={onModeChange} />
        <MapLegend />
      </div>
      <div className="map-light">
        <MapContainer
          className="map-canvas"
          bounds={cityBounds(CITIES)}
          boundsOptions={{ padding: [36, 36] }}
          scrollWheelZoom
          attributionControl={false}
        >
          <FitCityBounds />
          <AttributionControl prefix="Leaflet" position="bottomright" />
          <TileLayer attribution={OSM_ATTR} url={OSM_TILES} />
          <Marker
            position={[hub.latitude, hub.longitude]}
            icon={hubIcon}
            zIndexOffset={800}
            alt="Helsinki hub"
          >
            <Tooltip permanent={false}>
              {hub.name} (hub)
            </Tooltip>
            <Popup>
              <strong>
                <Flag country={hub.country} /> {hub.name}, {hub.country}
              </strong>
              <p>Hub. Routes start here.</p>
            </Popup>
          </Marker>
          {CITIES.filter((city) => !city.isHub).map((city) => {
            const route = modeRoutes.find((item) => item.toCityId === city.id)
            if (!route) return null
            const selected = city.id === selectedCityId
            return (
              <Marker
                key={city.id}
                position={[city.latitude, city.longitude]}
                icon={selected ? selectedSpokeIcon : spokeIcon}
                eventHandlers={{ click: () => onSelectCity(city.id) }}
                zIndexOffset={selected ? 600 : 0}
              >
                <Tooltip>
                  {city.name}
                </Tooltip>
                <Popup>
                  <MapPopup cityName={city.name} country={city.country} route={route} />
                </Popup>
              </Marker>
            )
          })}
          {modeRoutes.map((route) => {
            const city = CITIES.find((item) => item.id === route.toCityId)
            if (!city) return null
            const selected = route.toCityId === selectedCityId
            const style = routePathStyle(mode, route.isSeaPlusRoad, selected)
            const pathOptions = {
              color: style.color,
              weight: style.weight,
              opacity: style.opacity,
              dashArray: style.dashArray,
            }

            const hubLatLng: [number, number] = [hub.latitude, hub.longitude]
            const cityLatLng: [number, number] = [city.latitude, city.longitude]
            const positions: [number, number][] =
              route.isSeaPlusRoad && city.seaportId
                ? (() => {
                    const port = getSeaportById(city.seaportId)
                    if (!port) return [hubLatLng, cityLatLng]
                    return [hubLatLng, [port.latitude, port.longitude], cityLatLng]
                  })()
                : [hubLatLng, cityLatLng]

            return (
              <Polyline
                key={route.id}
                positions={positions}
                pathOptions={pathOptions}
                eventHandlers={{ click: () => onSelectCity(city.id) }}
              >
                <Popup>
                  <MapPopup cityName={city.name} country={city.country} route={route} />
                </Popup>
              </Polyline>
            )
          })}
        </MapContainer>
      </div>
      <p className="chart-note">
        Map tiles stay on the standard OpenStreetMap light basemap in both themes so the map does
        not depend on a dark-theme API key.
      </p>
    </div>
  )
}
