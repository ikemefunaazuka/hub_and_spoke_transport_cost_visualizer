import { useMemo, useState } from 'react'
import { defaultAssumptions } from '../data/costModels'
import { calculateAllRoutes } from '../lib/routes'
import type { CostAssumptions } from '../types'

export function useAssumptions(initial: CostAssumptions = defaultAssumptions) {
  const [assumptions, setAssumptions] = useState<CostAssumptions>(initial)
  const routes = useMemo(() => calculateAllRoutes(assumptions), [assumptions])

  function reset() {
    setAssumptions(initial)
  }

  function patch(partial: Partial<CostAssumptions>) {
    setAssumptions((current) => ({ ...current, ...partial }))
  }

  return { assumptions, setAssumptions, patch, reset, routes }
}
