import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { getCityById } from '../data/cities'
import { formatEUR, formatNumber } from '../lib/format'
import { MODE_COLOURS } from '../lib/mapStyle'
import type { RouteResult } from '../types'

interface CostChartProps {
  routes: RouteResult[]
}

export function CostChart({ routes }: CostChartProps) {
  const data = [...new Set(routes.map((route) => route.toCityId))]
    .map((cityId) => {
      const city = getCityById(cityId)
      const sea = routes.find((route) => route.toCityId === cityId && route.mode === 'sea')
      const air = routes.find((route) => route.toCityId === cityId && route.mode === 'air')
      const passenger = routes.find(
        (route) => route.toCityId === cityId && route.mode === 'passenger',
      )
      return {
        destination: city?.name ?? cityId,
        sea: sea?.costEUR ?? 0,
        air: air?.costEUR ?? 0,
        passenger: passenger?.costEUR ?? 0,
      }
    })
    .sort((a, b) => a.destination.localeCompare(b.destination))

  return (
    <div className="chart-frame">
      <h3 className="chart-title">Cost at 10 t reference load (EUR)</h3>
      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={data} margin={{ top: 8, right: 12, left: 8, bottom: 48 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.15} />
          <XAxis dataKey="destination" angle={-35} textAnchor="end" interval={0} height={70} />
          <YAxis
            width={72}
            tickFormatter={(value) => formatNumber(Number(value), 0)}
          />
          <Tooltip
            formatter={(value, name) => {
              const n = typeof value === 'number' ? value : Number(value)
              return [formatEUR(n), String(name)]
            }}
            contentStyle={{ borderRadius: 12, border: '1px solid var(--glass-border)' }}
          />
          <Legend />
          <Bar dataKey="sea" name="Sea freight (EUR / TEU)" fill={MODE_COLOURS.sea} radius={[4, 4, 0, 0]} />
          <Bar dataKey="air" name="Air freight (EUR / 10 t)" fill={MODE_COLOURS.air} radius={[4, 4, 0, 0]} />
          <Bar
            dataKey="passenger"
            name="Passenger (per passenger)"
            fill={MODE_COLOURS.passenger}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
