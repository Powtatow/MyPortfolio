import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { asset, profile } from '../data'

const EASE = [0.23, 1, 0.32, 1]
const LETTERS = 'SINSANO'.split('')
const DELAYS = [0, 0.06, 0.11, 0.15, 0.2, 0.24, 0.29] // non-uniform stagger

const ReactLogo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#61dafb" strokeWidth="1.6" aria-hidden="true">
    <ellipse cx="12" cy="12" rx="10" ry="4" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="1.6" fill="#61dafb" />
  </svg>
)
const FlutterLogo = () => (
  <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
    <path d="M9 0 0 9l2.6 2.6L14 0z" fill="#54c5f8" />
    <path d="M9 7.4 4.6 11.8 9 16h5l-4.4-4.2L14 7.4z" fill="#01579b" />
  </svg>
)
const SupabaseLogo = () => (
  <svg width="14" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 3 14h8l-1 8 10-12h-8z" fill="#3ecf8e" /></svg>
)
const FirebaseLogo = () => (
  <svg width="14" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19 7 3l4 7 2-4 7 13-8 4z" fill="#ffca28" /></svg>
)

const LaravelLogo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff2d20" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 6.5 8 4l5 2.5v6L18 10l3 1.5v6L16 20l-5-2.5-8-4z" /><path d="M8 4v9l5 2.5" />
  </svg>
)

const CHIPS = [
  { name: 'React', Logo: ReactLogo, style: { left: '22%', top: 300 }, delay: '0s' },
  { name: 'Flutter', Logo: FlutterLogo, style: { right: '21%', top: 380 }, delay: '1.2s' },
  { name: 'Supabase', Logo: SupabaseLogo, style: { left: '27%', top: 520 }, delay: '2.1s' },
  { name: 'Firebase', Logo: FirebaseLogo, style: { right: '25%', top: 220 }, delay: '3s' },
  { name: 'Laravel', Logo: LaravelLogo, style: { right: '24%', top: 540 }, delay: '1.6s' },
]

export default function Hero() {
  const reduce = useReducedMotion()
  // Decorative letters may start hidden; real content starts readable.
  const rise = (delay, from = '40%', start = 0) =>
    reduce
      ? { initial: false }
      : { initial: { opacity: start, y: from }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: EASE } }

  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <motion.div className="hero-top" {...rise(0.25, 12, 0.35)}>
          <span className="hero-tag mono">Dev/Portfolio — 2026 · Tagum, PH</span>
          <span className="hero-status mono"><i aria-hidden="true" />Available for projects &amp; work</span>
        </motion.div>

        <div className="hero-echo" aria-hidden="true">SINSANO</div>

        <div className="hero-word" aria-hidden="true">
          {LETTERS.map((ch, i) => (
            <motion.span key={i} {...rise(DELAYS[i])}>{ch}</motion.span>
          ))}
        </div>

        <motion.img
          className="hero-photo"
          src={asset('rj-photo.jpg')}
          alt={profile.name}
          width="750"
          height="1125"
          fetchPriority="high"
          {...(reduce
            ? { initial: false }
            : { initial: { opacity: 0, y: '6%', scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { duration: 1.1, delay: 0.35, ease: EASE } })}
        />

        {CHIPS.map(({ name, Logo, style, delay }) => (
          <span key={name} className="chip mono" style={{ ...style, animationDelay: delay }} aria-hidden="true">
            <Logo />{name}
          </span>
        ))}

        <div className="badge" aria-hidden="true">
          <svg className="ring" width="132" height="132" viewBox="0 0 132 132">
            <defs><path id="badge-ring" d="M66 66m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" /></defs>
            <text fontFamily="JetBrains Mono, monospace" fontSize="10.5" letterSpacing="3.2" fill="var(--accent-soft)">
              <textPath href="#badge-ring">OPEN FOR WORK • BASED IN TAGUM • OPEN FOR WORK •</textPath>
            </text>
          </svg>
          <span className="badge-core"><ArrowUpRight size={22} /></span>
        </div>

        <motion.div className="hero-bottom" {...rise(0.25, 12, 0.35)}>
          <div>
            <p className="hero-hello mono">// Hello, I'm</p>
            <h1 className="hero-name">{profile.first}{' '}<br />{profile.last}</h1>
            <p className="hero-title mono">{profile.title}</p>
            <p className="hero-tagline">I build <span>{profile.tagline}</span></p>
          </div>
          <div className="hero-pitch">
            <div className="btn-row">
              <a className="btn" href="#contact">Hire me <ArrowUpRight size={16} aria-hidden="true" /></a>
              <a className="btn-ghost" href="#work">See my work</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
