import { useState } from 'react'
import heroUrl from './assets/hero.png'
import { AssumptionsPanel } from './components/AssumptionsPanel'
import { ComparisonTable } from './components/ComparisonTable'
import { CostChart } from './components/CostChart'
import { CostPerKmChart } from './components/CostPerKmChart'
import { Footer } from './components/Footer'
import { GlassPanel, SectionPanel } from './components/GlassPanel'
import { Header } from './components/Header'
import { ModeComparison } from './components/ModeComparison'
import { RouteDetail } from './components/RouteDetail'
import { ScrollToTop } from './components/ScrollToTop'
import { SensitivityTable } from './components/SensitivityTable'
import { TransportMap } from './components/TransportMap'
import { CITIES } from './data/cities'
import { useAssumptions } from './hooks/useAssumptions'
import { useSelection } from './hooks/useSelection'
import { useTheme } from './hooks/useTheme'
import type { TransportMode } from './types'

function App() {
  const { theme, toggleTheme } = useTheme()
  const { selectedCityId, setSelectedCityId } = useSelection('stockholm')
  const { assumptions, patch, reset, routes } = useAssumptions()
  const [mode, setMode] = useState<TransportMode>('sea')
  const inlandSea = routes.filter((route) => route.mode === 'sea' && route.isSeaPlusRoad)

  return (
    <div id="top" className="app-shell">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <GlassPanel className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">Helsinki hub · 15 European spokes · three modes</p>
            <h1>Hub and Spoke Transport Cost Visualizer</h1>
            <p>
              Compare sea freight (per TEU), air freight (per kg) and passenger air economy on
              distance, cost, transit time and cost per kilometre. {CITIES.length} cities,{' '}
              {routes.length} calculated routes ({inlandSea.length} labelled sea + road). Costs
              are planning estimates in EUR, not live quotes.
            </p>
          </div>
          <img
            src={heroUrl}
            alt=""
            className="hero-image"
            width={2048}
            height={1152}
          />
        </GlassPanel>

        <SectionPanel id="map" title="Interactive map">
          <p>
            Click a spoke or a route line for distance, cost and transit time. Mode colours: sea
            blue, air orange, passenger green. Inland sea routes are dashed (sea + road). The
            navy hub marker with orange spokes is Helsinki.
          </p>
          <TransportMap
            routes={routes}
            mode={mode}
            onModeChange={setMode}
            selectedCityId={selectedCityId}
            onSelectCity={setSelectedCityId}
          />
        </SectionPanel>

        <SectionPanel id="compare" title="Comparison table">
          <p>
            Freight ranking uses EUR per tonne at a 10 t reference load. Passenger fares are
            shown but excluded from the cheapest-freight label. Scroll or swipe the table
            sideways when columns do not fit.
          </p>
          <ComparisonTable
            routes={routes}
            assumptions={assumptions}
            selectedCityId={selectedCityId}
            onSelectCity={setSelectedCityId}
          />
        </SectionPanel>

        <SectionPanel id="charts" title="Charts">
          <CostChart routes={routes} />
          <CostPerKmChart routes={routes} assumptions={assumptions} />
        </SectionPanel>

        <div id="route-detail" className="split-panels">
          <SectionPanel title="Route detail">
            <RouteDetail routes={routes} cityId={selectedCityId} assumptions={assumptions} />
          </SectionPanel>
          <SectionPanel title="Mode comparison">
            <ModeComparison routes={routes} cityId={selectedCityId} assumptions={assumptions} />
          </SectionPanel>
        </div>

        <SectionPanel id="what-if" title="What-if and sensitivity">
          <AssumptionsPanel
            assumptions={assumptions}
            onPatch={patch}
            onReset={reset}
            routes={routes}
            cityId={selectedCityId}
            mapMode={mode}
          />
          <SensitivityTable
            assumptions={assumptions}
            selectedCityId={selectedCityId}
            onSelectCity={setSelectedCityId}
          />
        </SectionPanel>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
