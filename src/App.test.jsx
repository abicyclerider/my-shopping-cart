import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from './routes'


describe('App routing', () => {
  it('renders home page at root route', () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ['/']
    })
    render(<RouterProvider router={router} />)
    
    expect(screen.getByText(/home page/i)).toBeInTheDocument()
  })
    it('renders shop page at /shop route', () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ['/shop']
    })
    render(<RouterProvider router={router} />)
    
    expect(screen.getByText(/shop page/i)).toBeInTheDocument()
  })
    it('renders cart page at /cart route', () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ['/cart']
    })
    render(<RouterProvider router={router} />)
    
    expect(screen.getByText(/cart page/i)).toBeInTheDocument()
  })
})
