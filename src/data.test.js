import { contacts, projects, toolGroups, journey, resume, ads } from './data'

test('contact links are exact', () => {
  const by = Object.fromEntries(contacts.map((c) => [c.id, c.href]))
  expect(by.email).toMatch(/^mailto:[^@\s]+@gmail\.com$/)
  expect(by.messenger).toBe('https://m.me/rjkenneth.sinsano')
  expect(by.phone).toBe('tel:+639763857977')
})

test('only the approved projects', () => {
  expect(projects.map((p) => p.name)).toEqual(['Tagum Rentals', 'Meat Shop', 'Hardware POS'])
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
  expect(journey[0].title).toBe('ICT graduate at CARD-MRI')
})

test('public resume leaves out home address and reference contacts', () => {
  const text = JSON.stringify(resume)
  expect(text).not.toMatch(/magsanoc|mankilam|mahinay|umindanao\.edu|963/i)
  expect(text).not.toMatch(/@/)
})

test('every ad has a video and a poster', () => {
  expect(ads.map((a) => a.id)).toEqual(['pos', 'rentals', 'meat'])
  for (const a of ads) {
    expect(a.video).toMatch(/\.mp4$/)
    expect(a.poster).toMatch(/\.jpg$/)
  }
})
