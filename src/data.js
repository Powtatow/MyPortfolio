// All site copy, links and lists live here. Edit this file to change the text on the page.

export const asset = (path) => `${import.meta.env.BASE_URL}assets/${path}`

// Replace with your real email address (the one in the design doc).
const EMAIL = 'sinsanorjkenneth@gmail.com'

export const profile = {
  name: 'Rj Kenneth Sinsano',
  first: 'Rj Kenneth',
  last: 'Sinsano',
  title: 'Web Developer · App Builder',
  location: 'Tagum City, PH',
  tagline: 'POS, booking & business apps.',
  github: 'https://github.com/Powtatow',
}

export const contacts = [
  { id: 'messenger', label: 'Messenger', value: 'Message me on Messenger', href: 'https://m.me/rjkenneth.sinsano' },
  { id: 'email', label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { id: 'phone', label: 'Call or text', value: '0976 385 7977', href: 'tel:+639763857977' },
  { id: 'github', label: 'GitHub', value: 'github.com/Powtatow', href: 'https://github.com/Powtatow' },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Journey', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export const marquee = ['Shop apps', 'Booking systems', 'Websites', 'Mobile apps', 'Made in Tagum']

export const services = [
  {
    id: 'shop',
    title: 'Shop & counter apps',
    text: 'Sell faster at the counter, take cash or GCash, track stock and utang, and see daily sales on your phone.',
    proof: 'Proof → Meat Shop, Hardware POS',
  },
  {
    id: 'booking',
    title: 'Booking & rental apps',
    text: 'Let customers browse, book, and pay online, while you manage every booking from one simple owner app.',
    proof: 'Proof → Tagum Rentals',
  },
  {
    id: 'web',
    title: 'Business websites',
    text: 'A fast, modern site that shows what you sell, your hours, and how to reach you, built to look great on phones.',
    proof: 'Proof → this website',
  },
]

export const process = [
  { n: '01', title: 'Talk', text: 'Message me. Tell me what your business needs and your budget.' },
  { n: '02', title: 'Design', text: 'I show you how the app will look first, before building anything.' },
  { n: '03', title: 'Build', text: 'I build and test it. You try it along the way and tell me what to change.' },
  { n: '04', title: 'Launch', text: 'Your app goes live, and I show you and your staff how to use it.' },
]

// 30-40 second app commercials shown in the Work section.
export const ads = [
  { id: 'pos', name: 'Tibay Hardware POS', line: 'Sell faster. Track every branch. Know your cash.', video: 'ad-hardware-pos.mp4', poster: 'ad-hardware-pos.jpg' },
  { id: 'rentals', name: 'Tagum Rentals', line: 'Book a car or motorcycle in Tagum, in minutes.', video: 'ad-tagum-rentals.mp4', poster: 'ad-tagum-rentals.jpg' },
  { id: 'meat', name: 'Meat Shop', line: 'From whole animal to every cut, tracked.', video: 'ad-meat-shop.mp4', poster: 'ad-meat-shop.jpg' },
]

export const projects = [
  {
    id: 'tagum',
    kicker: '01 / Rental platform',
    name: 'Tagum Rentals',
    text: 'Rent a car or motorcycle in Tagum City. Customers browse vehicles on a map and book online, even as an installable phone app; the owner handles bookings from a separate Flutter app.',
    tags: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'Leaflet maps', 'PWA', 'Flutter', 'Vitest'],
    status: 'Not online yet · demo on request',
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
    status: 'Not online yet · demo on request',
    images: [
      { src: 'meat-sell.jpg', alt: 'Meat Shop selling screen', w: 800, h: 506 },
      { src: 'meat-report.jpg', alt: 'Meat Shop sales report chart', w: 800, h: 506 },
      { src: 'meat-phone.jpg', alt: 'Meat Shop owner view on a phone', w: 450, h: 974 },
    ],
  },
  {
    id: 'pos',
    kicker: '03 / Store system',
    name: 'Hardware POS',
    text: 'A point-of-sale system for a hardware store with branches in Tagum and Panabo. Cashiers sell with cash or GCash; owners track stock in every branch, approve returns and cash outs, move stock between branches, and export reports to Excel.',
    tags: ['React', 'Laravel', 'Inertia', 'PHP', 'PHPUnit', 'Excel reports'],
    status: 'Open source on GitHub · demo on request',
    repo: 'https://github.com/Powtatow/tibay-hardware-pos',
    images: [
      { src: 'pos-dashboard.png', alt: 'Tibay Hardware POS owner dashboard', w: 2880, h: 1800 },
      { src: 'pos-phone.png', alt: 'Tibay Hardware POS return approval on a phone', w: 780, h: 1688 },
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
      { name: 'Laravel', color: '#ff2d20' },
      { name: 'PHP', color: '#777bb4' },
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
  { label: '2022 · School', title: 'ICT graduate at CARD-MRI', text: 'Finished Information and Communications Technology in Tagum.' },
  { label: 'College', title: 'BSIT student at UM Tagum', text: 'Built Grind and Brew POS and an RFID parking system; graduating April 2027.' },
  { label: 'Project', title: 'Built Tagum Rentals', text: 'A full rental platform with a web app and a Flutter owner app.' },
  { label: 'Project', title: 'Built Meat Shop', text: 'A counter app for a real kind of store, with Telegram reports.' },
  { label: 'Project', title: 'Built Tibay Hardware POS', text: 'A multi-branch store system with React and Laravel, open source on GitHub.' },
  { label: 'Now', title: 'OJT trainee at LGU Dujali', text: 'Working on real government office work, and open for projects.', now: true },
]

// Web-safe resume: no home address, no reference contact details.
export const resume = {
  pdf: null, // put a web-safe PDF in public/assets and set its file name here to show the download button
  summary:
    'Information Technology student and OJT trainee at LGU Dujali, with hands-on experience troubleshooting computers and software, setting up systems, and building apps with programming and databases. Skilled in organizing files, preparing reports and presentations, and working well with a team.',
  education: [
    { title: 'BS Information Technology', place: 'University of Mindanao – Tagum College', when: 'Expected graduation: April 2027' },
    { title: 'Information and Communications Technology', place: 'CARD-MRI Development Institute – Tagum', when: 'Graduated 2022' },
  ],
  schoolProjects: [
    { title: 'Grind and Brew POS', text: 'A point-of-sale system for a coffee shop.' },
    { title: 'RFID Automatic Parking', text: 'Arduino system that automates vehicle entry and parking access.' },
  ],
  training: ['Smart Communications, Inc.', 'Dynata Philippines, Inc.', 'UP Cebu Business Incubator for IT', 'JPMorgan Chase & Co.', 'Rivan IT Cebu'],
  skills: ['Web development', 'UI/UX design', 'Canva & presentations', 'Microsoft Office', 'Google Workspace', 'File management'],
  strengths: ['Positive attitude', 'Adaptability', 'Teamwork', 'Troubleshooting', 'Time management', 'Admin support'],
  languages: [
    { name: 'English', level: 'professional working proficiency' },
    { name: 'Filipino', level: 'native' },
  ],
}
