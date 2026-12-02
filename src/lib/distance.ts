import { getSeaportById } from '../data/seaports'
import type { City, RoutedDistance, TransportMode } from '../types'

/** Mean Earth radius used by the haversine formula, in kilometres. */
export const EARTH_RADIUS_KM = 6371

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180
}

/**
 * Great-circle distance in kilometres. Inputs are decimal degrees.
 */
export function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const dLat = toRadians(lat2 - lat1)
  const dLon = toRadians(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a))
}

/**
 * Circuity turns a great-circle distance into a planning routed distance.
 * Sea 1.35: lanes follow coasts and traffic-separation schemes (A-01).
 * Air 1.08: flight paths sit close to the great circle (A-02).
 * Passenger 1.08: the time model is air, so passenger uses air circuity (D-01, A-03).
 */
export const SEA_CIRCUITY = 1.35
export const AIR_CIRCUITY = 1.08

export function circuityFactor(mode: TransportMode, seaCircuity = SEA_CIRCUITY): number {
  if (mode === 'sea') return seaCircuity
  return AIR_CIRCUITY
}

function emptyDistance(): RoutedDistance {
  return {
    straightLineKm: 0,
    routedKm: 0,
    seaLegKm: 0,
    roadLegKm: 0,
    isSeaPlusRoad: false,
  }
}

/**
 * Straight-line (haversine) and routed distances for a hub-to-spoke pair.
 * Sea to an inland city is Helsinki → nearest seaport by sea, then road (D-02).
 */
export function routedDistanceKm(
  from: City,
  to: City,
  mode: TransportMode,
  seaCircuity = SEA_CIRCUITY,
): RoutedDistance {
  const straightLineKm = haversineKm(
    from.latitude,
    from.longitude,
    to.latitude,
    to.longitude,
  )

  if (straightLineKm === 0 || from.id === to.id) {
    return emptyDistance()
  }

  if (mode !== 'sea') {
    const routedKm = straightLineKm * circuityFactor(mode, seaCircuity)
    return {
      straightLineKm,
      routedKm,
      seaLegKm: 0,
      roadLegKm: 0,
      isSeaPlusRoad: false,
    }
  }

  const isSeaPlusRoad = !to.isPort && to.seaportId !== null && to.roadToSeaportKm > 0
  if (!isSeaPlusRoad) {
    const routedKm = straightLineKm * circuityFactor('sea', seaCircuity)
    return {
      straightLineKm,
      routedKm,
      seaLegKm: routedKm,
      roadLegKm: 0,
      isSeaPlusRoad: false,
    }
  }

  const seaport = getSeaportById(to.seaportId as string)
  if (!seaport) {
    throw new Error(`Unknown seaport id: ${to.seaportId}`)
  }

  const seaLegKm =
    haversineKm(from.latitude, from.longitude, seaport.latitude, seaport.longitude) *
    circuityFactor('sea', seaCircuity)
  const roadLegKm = to.roadToSeaportKm
  return {
    straightLineKm,
    routedKm: seaLegKm + roadLegKm,
    seaLegKm,
    roadLegKm,
    isSeaPlusRoad: true,
  }
}
