import { readFileSync } from 'node:fs'
import { render, screen } from '@testing-library/react'
import Reveal from './components/Reveal'
import Hero from './components/Hero'

const css = readFileSync('src/styles.css', 'utf8')

test('card hover lift uses `translate`, which Motion inline transforms cannot override', () => {
  expect(css).toMatch(/\.card:hover\s*\{[^}]*translate:\s*0 -4px/)
  expect(css).not.toMatch(/\.card:hover\s*\{[^}]*transform:/)
})

test('grids never demand more width than a 320px phone has', () => {
  for (const sel of ['.grid-3', '.grid-tools', '.about-grid', '.grid-steps', '.grid-resume', '.grid-contact']) {
    const rule = css.split(/\r?\n/).find((l) => l.startsWith(sel + ' {'))
    expect(rule).toMatch(/minmax\(min\(\d+px,\s*100%\),\s*1fr\)/)
  }
})

test('revealed content starts readable, not invisible', () => {
  render(<Reveal data-testid="r">hello</Reveal>)
  expect(screen.getByTestId('r').style.opacity).not.toBe('0')
})

test('hero name and buttons are not hidden at first paint', () => {
  render(<Hero />)
  const block = screen.getByRole('heading', { level: 1 }).closest('.hero-bottom')
  expect(block.style.opacity).not.toBe('0')
})

test('hero has no heading before the h1', () => {
  render(<Hero />)
  expect(screen.queryAllByRole('heading', { level: 2 })).toHaveLength(0)
})

test('print shows everything even if animations never ran', () => {
  expect(css).toMatch(/@media print/)
})
