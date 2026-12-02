const ICONS = [
  'icon-sea',
  'icon-air',
  'icon-passenger',
  'icon-hub',
  'icon-pin',
  'icon-road',
  'icon-leaf',
  'icon-clock',
] as const

export type IconName = (typeof ICONS)[number]

interface IconProps {
  name: IconName
  className?: string
  size?: number
}

export function Icon({ name, className, size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} className={className} aria-hidden="true">
      <use href={`/icons.svg#${name}`} />
    </svg>
  )
}
