import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Footer from './Footer'

describe('Footer', () => {
  it('shows the pixel story as a decorative image above the footer', () => {
    const { container } = render(<Footer />)
    const img = container.querySelector('.pixel-story img')
    expect(img.getAttribute('src')).toMatch(/assets\/pixel-story\.svg$/)
    expect(img.getAttribute('alt')).toBe('')
    expect(container.querySelector('.pixel-story + footer')).not.toBeNull()
  })
})
