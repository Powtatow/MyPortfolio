import { render, screen } from '@testing-library/react'
import Hero from './Hero'

test('hero shows name, big word, photo, buttons and status', () => {
  render(<Hero />)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Rj Kenneth Sinsano')
  expect(document.querySelector('.hero-word')).toHaveAttribute('aria-hidden', 'true') // decorative, not a heading
  const img = screen.getByAltText('Rj Kenneth Sinsano')
  expect(img).toHaveAttribute('width')
  expect(img).toHaveAttribute('height')
  expect(screen.getByRole('link', { name: /hire me/i })).toHaveAttribute('href', '#contact')
  expect(screen.getByRole('link', { name: /see my work/i })).toHaveAttribute('href', '#work')
  expect(screen.getByText(/Available for projects & work/i)).toBeInTheDocument()
})
