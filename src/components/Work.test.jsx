import { render, screen } from '@testing-library/react'
import Work from './Work'
import { projects } from '../data'

test('work shows all projects with tags, status and eagerly loaded sized images', () => {
  const { container } = render(<Work />)
  expect(container.querySelectorAll('article')).toHaveLength(3)
  expect(screen.getByRole('heading', { name: 'Hardware POS' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /view code on github/i })).toHaveAttribute('href', 'https://github.com/Powtatow/tibay-hardware-pos')
  expect(screen.getByRole('heading', { name: 'Tagum Rentals' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Meat Shop' })).toBeInTheDocument()
  for (const p of projects) for (const t of p.tags) expect(screen.getAllByText(t).length).toBeGreaterThan(0)
  expect(screen.getAllByText('Not online yet · demo on request')).toHaveLength(2)
  const imgs = container.querySelectorAll('img')
  expect(imgs.length).toBe(7)
  imgs.forEach((img) => {
    expect(img).not.toHaveAttribute('loading', 'lazy') // lazy + clip-path reveal never loads offscreen-revealed shots
    expect(img).toHaveAttribute('decoding', 'async')
    expect(img).toHaveAttribute('width')
    expect(img).toHaveAttribute('height')
  })
})
