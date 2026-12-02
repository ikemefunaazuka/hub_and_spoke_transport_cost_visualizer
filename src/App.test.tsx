import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the tool heading', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /hub and spoke transport cost visualizer/i }),
    ).toBeInTheDocument()
  })
})
