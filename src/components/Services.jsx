import { CalendarCheck, Globe, Store } from 'lucide-react'
import { services } from '../data'
import Reveal from './Reveal'

const ICONS = { shop: Store, booking: CalendarCheck, web: Globe }
// Non-uniform stagger so the cards don't land like a metronome.
const DELAYS = [0, 0.07, 0.12]

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <p className="label">// 02 Services</p>
        <h2 className="h-display">What I can build<br /> for your business</h2>
        <p className="lead" style={{ margin: '16px 0 56px' }}>
          Own a store or run a service? Here is what I can make for you, and the real app that shows I've done it before.
        </p>
        <div className="grid-3">
          {services.map((s, i) => {
            const Icon = ICONS[s.id]
            return (
              <Reveal key={s.id} className="card" delay={DELAYS[i]}>
                <span className="icon-tile"><Icon size={24} aria-hidden="true" /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="proof mono">{s.proof}</span>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
