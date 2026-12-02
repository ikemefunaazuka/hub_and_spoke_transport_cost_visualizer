import logoUrl from '../assets/logo.svg'
import { ThemeToggle } from './ThemeToggle'
import type { Theme } from '../hooks/useTheme'

const NAV = [
  { href: '#map', label: 'Map' },
  { href: '#compare', label: 'Compare' },
  { href: '#charts', label: 'Charts' },
  { href: '#route-detail', label: 'Detail' },
  { href: '#what-if', label: 'What-if' },
]

interface HeaderProps {
  theme: Theme
  onToggleTheme: () => void
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <a href="#top" className="brand">
          <img src={logoUrl} alt="" width={220} height={35} />
          <span className="sr-only">Hub and Spoke Transport Cost Visualizer</span>
        </a>
        <nav aria-label="Page sections" className="header-nav">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  )
}
