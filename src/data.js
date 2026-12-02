// All site copy, links and lists live here. Edit this file to change the text on the page.

export const asset = (path) => `${import.meta.env.BASE_URL}assets/${path}`

// Replace with your real email address (the one in the design doc).
const EMAIL = 'sinsanorjkenneth@gmail.com'

export const profile = {
  name: 'Rj Kenneth Sinsano',
  first: 'Rj Kenneth',
  last: 'Sinsano',
  title: 'Web Developer Â· App Builder',
  location: 'Tagum City, PH',
  pitch:
    'I build web and mobile apps for small businesses: shop counters, booking systems, and clean websites. From idea to working app, made in Tagum City.',
}

export const contacts = [
  { id: 'messenger', label: 'Messenger', value: 'Message me on Messenger', href: 'https://m.me/rjkenneth.sinsano' },
  { id: 'email', label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { id: 'phone', label: 'Call or text', value: '0976 385 7977', href: 'tel:+639763857977' },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Journey', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const marquee = ['Shop apps', 'Booking systems', 'Websites', 'Mobile apps', 'Made in Tagum']

export const services = [
  {
    id: 'shop',
    title: 'Shop & counter apps',
    text: 'Sell faster at the counter, take cash or GCash, track stock and utang, and see daily sales on your phone.',
    proof: 'Proof â†’ Meat Shop',
  },
  {
    id: 'booking',
    title: 'Booking & rental apps',
    text: 'Let customers browse, book, and pay online, while you manage every booking from one simple owner app.',
    proof: 'Proof â†’ Tagum Rentals',
  },
  {
    id: 'web',
    title: 'Business websites',
    text: 'A fast, modern site that shows what you sell, your hours, and how to reach you, built to look great on phones.',
    proof: 'Proof â†’ this website',
  },
]

export const projects = [
  {
    id: 'tagum',
    kicker: '01 / Rental platform',
    name: 'Tagum Rentals',
    text: 'Rent a car or motorcycle in Tagum City. Customers browse vehicles on a map and book online, even as an installable phone app; the owner handles bookings from a separate Flutter app.',
    tags: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'Leaflet maps', 'PWA', 'Flutter', 'Vitest'],
    status: 'Not online yet Â· demo on request',
    images: [
      { src: 'tagum-desktop.png', alt: 'Tagum Rentals website on desktop', w: 1440, h: 900 },
      { src: 'tagum-phone.png', alt: 'Tagum Rentals on a phone', w: 390, h: 844 },
    ],
  },
  {
    id: 'meat',
    kicker: '02 / Counter app',
    name: 'Meat Shop',
    text: "A counter app for a meat shop that buys whole animals. Sell by cut, take cash or GCash, track utang and stock, and get sales reports on the owner's phone through Telegram.",
    tags: ['Python', 'Flask', 'SQLite', 'pywebview', 'Telegram bot', 'PyInstaller'],
    status: 'Not online yet Â· demo on request',
    images: [
      { src: 'meat-sell.jpg', alt: 'Meat Shop selling screen', w: 800, h: 506 },
      { src: 'meat-report.jpg', alt: 'Meat Shop sales report chart', w: 800, h: 506 },
      { src: 'meat-phone.jpg', alt: 'Meat Shop owner view on a phone', w: 450, h: 974 },
    ],
  },
]

export const toolGroups = [
  {
    id: 'frontend',
    label: 'Frontend',
    title: 'Websites & web apps',
    tools: [
      { name: 'HTML', color: '#e44d26' },
      { name: 'CSS', color: '#2965f1' },
      { name: 'JavaScript', color: '#f7df1e' },
      { name: 'TypeScript', color: '#3178c6' },
      { name: 'React', color: '#61dafb' },
      { name: 'Vite', color: '#a855f7' },
      { name: 'PWA', color: '#5a0fc8' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile & desktop',
    title: 'Apps on phones & PCs',
    tools: [
      { name: 'Flutter', color: '#54c5f8' },
      { name: 'Dart', color: '#0175c2' },
      { name: 'pywebview', color: '#9ca3af' },
      { name: 'PyInstaller', color: '#ffd43b' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & data',
    title: 'Servers, databases, logins',
    tools: [
      { name: 'Supabase', color: '#3ecf8e' },
      { name: 'PostgreSQL', color: '#336791' },
      { name: 'Firebase', color: '#ffca28' },
      { name: 'Python', color: '#3776ab' },
      { name: 'Flask', color: '#ffffff' },
      { name: 'SQLite', color: '#0f80cc' },
    ],
  },
  {
    id: 'extras',
    label: 'Extras',
    title: 'Maps, bots, testing',
    tools: [
      { name: 'Leaflet maps', color: '#199900' },
      { name: 'Telegram bot', color: '#26a5e4' },
      { name: 'Vitest', color: '#6e9f18' },
      { name: 'Git', color: '#f05032' },
    ],
  },
]

export const about =
  "I'm a 4th-year student at UM Tagum and an OJT trainee at LGU Dujali. I like building apps that real people use every day: the shop owner at the counter, the customer booking a ride. I care about apps that are simple, fast, and look good."

export const journey = [
  { label: 'School', title: 'BSIT student at UM Tagum', text: 'Learned web and app development; now in 4th year.' },
  { label: 'Project', title: 'Built Tagum Rentals', text: 'A full rental platform with a web app and a Flutter owner app.' },
  { label: 'Project', title: 'Built Meat Shop', text: 'A counter app for a real kind of store, with Telegram reports.' },
  { label: 'Now', title: 'OJT trainee at LGU Dujali', text: 'Working on real government office work, and open for projects.', now: true },
]
