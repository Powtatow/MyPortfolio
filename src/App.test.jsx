import { render, screen } from '@testing-library/react'
import App from './App'
import { contacts } from './data'

test('page has every section, working anchors, contacts and one h1', () => {
  const { container } = render(<App />)
  for (const id of ['home', 'services', 'process', 'work', 'stack', 'about', 'resume', 'contact']) {
    expect(container.querySelector(`section#${id}`)).not.toBeNull()
  }
  container.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href').slice(1)
    expect(container.querySelector(`#${id}`)).not.toBeNull()
  })
  const contactSection = container.querySelector('#contact')
  for (const c of contacts) {
    expect(contactSection.querySelector(`a[href="${c.href}"]`)).not.toBeNull()
  }
  expect(screen.getByText('BSIT student at UM Tagum')).toBeInTheDocument()
  expect(container.querySelectorAll('h1')).toHaveLength(1)
})
