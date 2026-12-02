import { contacts, projects, toolGroups, journey } from './data'

test('contact links are exact', () => {
  const by = Object.fromEntries(contacts.map((c) => [c.id, c.href]))
  expect(by.email).toMatch(/^mailto:[^@\s]+@gmail\.com$/)
  expect(by.messenger).toBe('https://m.me/rjkenneth.sinsano')
  expect(by.phone).toBe('tel:+639763857977')
})

test('only the two approved projects', () => {
  expect(projects.map((p) => p.name)).toEqual(['Tagum Rentals', 'Meat Shop'])
  expect(JSON.stringify(projects)).not.toMatch(/dujali leave/i)
})

test('every image has alt and size', () => {
  for (const p of projects) for (const i of p.images) {
    expect(i.alt).toBeTruthy()
    expect(i.w).toBeGreaterThan(0)
    expect(i.h).toBeGreaterThan(0)
  }
})

test('tool groups and journey match the design', () => {
  expect(toolGroups.map((g) => g.label)).toEqual(['Frontend', 'Mobile & desktop', 'Backend & data', 'Extras'])
  expect(journey.at(-1)).toMatchObject({ title: 'OJT trainee at LGU Dujali', now: true })
  expect(journey[0].title).toBe('BSIT student at UM Tagum')
})
