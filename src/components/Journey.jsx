import { about, journey } from '../data'
import Reveal from './Reveal'

export default function Journey() {
  return (
    <section id="about" className="section section--alt">
      <div className="container about-grid">
        <Reveal>
          <p className="label">// 05 Journey</p>
          <h2 className="h-display" style={{ marginBottom: 24 }}>About me</h2>
          <p className="about-text">{about}</p>
        </Reveal>
        <Reveal as="ol" className="card card-glow timeline" delay={0.1}>
          {journey.map((s) => (
            <li key={s.title} className={`step${s.now ? ' is-now' : ''}`}>
              <span className="step-label mono">{s.label}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
