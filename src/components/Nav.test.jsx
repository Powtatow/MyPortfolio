import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Nav from './Nav'
import FloatingMessage from './FloatingMessage'

test('nav has all section links and a working mobile menu', async () => {
  const user = userEvent.setup()
  render(<Nav />)
  expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
  for (const n of ['Home', 'Services', 'Work', 'Stack', 'Journey', 'Resume', 'Contact']) {
    expect(screen.getAllByRole('link', { name: n })[0]).toHaveAttribute('href')
  }
  expect(screen.getByRole('link', { name: 'My GitHub profile' })).toHaveAttribute('href', 'https://github.com/Powtatow')
  const toggle = screen.getByRole('button', { name: /menu/i })
  await user.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await user.keyboard('{Escape}')
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
})

test('floating button opens Messenger', () => {
  render(<FloatingMessage />)
  expect(screen.getByRole('link', { name: 'Message me on Messenger' })).toHaveAttribute('href', 'https://m.me/rjkenneth.sinsano')
})
