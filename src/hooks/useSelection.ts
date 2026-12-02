import { useState } from 'react'

export function useSelection(initialCityId = 'stockholm') {
  const [selectedCityId, setSelectedCityId] = useState(initialCityId)
  return { selectedCityId, setSelectedCityId }
}
