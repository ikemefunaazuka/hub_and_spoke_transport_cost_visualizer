import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { getCityById } from '../data/cities'
import { costPerTonneKm } from '../lib/co2'
import { formatEUR, formatNumber } from '../lib/format'
import { MODE_COLOURS } from '../lib/mapStyle'
import type { CostAssumptions, RouteResult } from '../types'

interface CostPerKmChartProps {
  routes: RouteResult[]
  assumptions: CostAssumptions
}

export function CostPerKmChart({ routes, assumptions }: CostPerKmChartProps) {
  const data = [...new Set(routes.map((route) => route.toCityId))]
    .map((cityId) => {
      const city = getCityById(cityId)
      const sea = routes.find((route) => route.toCityId === cityId && route.mode === 'sea')
      const air = routes.find((route) => route.toCityId === cityId && route.mode === 'air')
      const sortKm = air?.routedKm ?? 0
      return {
        destination: city?.name ?? cityId,
        sortKm,
        sea: sea
          ? costPerTonneKm(sea.costEUR, sea.routedKm, assumptions.referenceLoadKg)
          : 0,
        air: air
          ? costPerTonneKm(air.costEUR, air.routedKm, assumptions.referenceLoadKg)
          : 0,
      }
    })
    .sort((a, b) => a.sortKm - b.sortKm)

  return (
    <div className="chart-frame">
      <h3 className="chart-title">Freight cost per tonne-kilometre (EUR / t-km)</h3>
      <p className="chart-note">
        Freight only. Passenger is excluded because it uses EUR per passenger-km (D-10).
        Destinations are sorted by air routed distance.
      </p>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data} margin={{ top: 8, right: 12, left: 8, bottom: 48 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.15} />
          <XAxis dataKey="destination" angle={-35} textAnchor="end" interval={0} height={70} />
          <YAxis
            width={72}
            tickFormatter={(value) => formatNumber(Number(value), 2)}
          />
          <Tooltip
            formatter={(value, name) => {
              const n = typeof value === 'number' ? value : Number(value)
              return [`${formatEUR(n, 4)} / t-km`, String(name)]
            }}
            contentStyle={{ borderRadius: 12, border: '1px solid var(--glass-border)' }}
          />
          <Legend />
          <Line type="monotone" dataKey="sea" name="Sea freight" stroke={MODE_COLOURS.sea} strokeWidth={2} dot />
          <Line type="monotone" dataKey="air" name="Air freight" stroke={MODE_COLOURS.air} strokeWidth={2} dot />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
