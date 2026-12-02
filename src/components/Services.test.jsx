import { render, screen } from '@testing-library/react'
import Services from './Services'
import { services } from '../data'

test('services lists the three offers with proof', () => {
  render(<Services />)
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/What I can build\s*for your business/i)
  const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
  expect(titles).toEqual(['Shop & counter apps', 'Booking & rental apps', 'Business websites'])
  for (const s of services) expect(screen.getByText(s.proof)).toBeInTheDocument()
})
