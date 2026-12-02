const gb = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 })

export function formatNumber(value: number, digits = 1): string {
  return value.toLocaleString('en-GB', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
    useGrouping: true,
  })
}

export function formatEUR(value: number, digits = 2): string {
  return `€${formatNumber(value, digits)}`
}

export function formatKg(value: number, digits = 1): string {
  return `${formatNumber(value, digits)} kg`
}

export function formatHours(hours: number): string {
  const hoursLabel = `${formatNumber(hours, 1)} h`
  if (hours < 48) return hoursLabel
  return `${hoursLabel} (${formatNumber(hours / 24, 1)} d)`
}

export function formatCompact(value: number): string {
  return gb.format(value)
}

export function modeLabel(mode: string): string {
  if (mode === 'sea') return 'Sea freight'
  if (mode === 'air') return 'Air freight'
  return 'Passenger air'
}
