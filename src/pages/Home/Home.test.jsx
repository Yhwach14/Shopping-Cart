import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from './Home'

describe('Home page', () => {
  it('renders the hero and a link to the shop', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { level: 1, name: /everyday essentials/i })
    ).toBeInTheDocument()

    const cta = screen.getByRole('link', { name: /shop now/i })
    expect(cta).toHaveAttribute('href', '/shop')
  })
})