export type TransportMode = 'sea' | 'air' | 'passenger'

export interface City {
  id: string
  name: string
  country: string
  latitude: number
  longitude: number
  isHub: boolean
  isPort: boolean
  hasAirport: boolean
  /** Null for port cities. Otherwise the id of the nearest seaport. */
  seaportId: string | null
  /** Zero for port cities. Road haul to the assigned seaport, in km. */
  roadToSeaportKm: number
}

export interface Seaport {
  id: string
  name: string
  country: string
  latitude: number
  longitude: number
}

/** Invariant: baseEUR + surchargeEUR + handlingEUR + roadLegEUR === totalEUR. */
export interface CostBreakdown {
  baseEUR: number
  surchargeEUR: number
  handlingEUR: number
  roadLegEUR: number
  totalEUR: number
}

export interface RouteResult {
  id: string
  fromCityId: string
  toCityId: string
  mode: TransportMode
  straightLineKm: number
  /** Total physical distance, including any road leg. */
  routedKm: number
  seaLegKm: number
  roadLegKm: number
  isSeaPlusRoad: boolean
  transitHours: number
  costEUR: number
  costPerKm: number
  breakdown: CostBreakdown
}

export interface CostAssumptions {
  seaPerTEUPerKm: number
  seaPortHandlingEUR: number
  roadPerTEUPerKm: number
  roadSpeedKmh: number
  airPerKgPerKm: number
  airHandlingPerKgEUR: number
  passengerBaseFareEUR: number
  passengerPerKm: {
    short: number
    medium: number
    long: number
  }
  /** Percent of the base charge, 0–100. Surcharge = baseEUR × (fuelSurchargePct / 100) (D-12). */
  fuelSurchargePct: number
  referenceLoadKg: number
  teuPayloadKg: number
}

export interface RoutedDistance {
  straightLineKm: number
  routedKm: number
  seaLegKm: number
  roadLegKm: number
  isSeaPlusRoad: boolean
}

export type PassengerBand = 'short' | 'medium' | 'long'

export type FreightMode = 'sea' | 'air'
export type SortDirection = 'asc' | 'desc'

/** Optional overrides used by the what-if sensitivity sweep (M5.6). */
export interface RouteCalcOptions {
  seaCircuity?: number
  seaSpeedKmh?: number
}

export interface Co2Factors {
  seaKgPerTonneKm: number
  airKgPerTonneKm: number
  passengerKgPerPassengerKm: number
  source: string
  year: number
}

export interface DestinationRecommendation {
  cityId: string
  cheapestFreight: FreightMode
  seaEURPerTonne: number
  airEURPerTonne: number
  marginEURPerTonne: number
  fastestFreight: FreightMode
  fastestMode: TransportMode
  bestBalance: FreightMode
  passengerEUR: number
}

export interface ComparisonRow {
  cityId: string
  destination: string
  country: string
  straightLineKm: number
  routedKm: number
  seaEUR: number
  seaIsPlusRoad: boolean
  airPerKgEUR: number
  passengerEUR: number
  cheapestFreight: FreightMode
  fastestMode: TransportMode
  seaEURPerTonne: number
  airEURPerTonne: number
}
