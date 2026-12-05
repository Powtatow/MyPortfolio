import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AdPlayer from './AdPlayer'

test('ad player loads nothing until played and switches between ads', async () => {
  const user = userEvent.setup()
  const { container } = render(<AdPlayer />)
  const video = () => container.querySelector('video')
  expect(video()).toHaveAttribute('preload', 'none')
  expect(video().getAttribute('src')).toMatch(/ad-hardware-pos\.mp4$/)
  expect(screen.getByRole('button', { name: 'Play the Tibay Hardware POS ad' })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Meat Shop' }))
  expect(video().getAttribute('src')).toMatch(/ad-meat-shop\.mp4$/)
  expect(video().getAttribute('poster')).toMatch(/ad-meat-shop\.jpg$/)
  expect(screen.getByRole('button', { name: 'Meat Shop' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('heading', { name: 'Meat Shop' })).toBeInTheDocument()
})
