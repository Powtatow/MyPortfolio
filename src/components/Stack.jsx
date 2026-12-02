import { toolGroups } from '../data'
import Reveal from './Reveal'

const DELAYS = [0, 0.06, 0.11, 0.15]

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="container">
        <p className="label">// 04 Stack</p>
        <h2 className="h-display">Tools I use</h2>
        <p className="lead" style={{ margin: '16px 0 48px' }}>
          Everything here was used in a real project I built, not just a tutorial.
        </p>
        <div className="grid-tools">
          {toolGroups.map((g, i) => (
            <Reveal key={g.id} className="card card-glow" delay={DELAYS[i]} style={{ gap: 18 }}>
              <span className="group-label mono">{g.label}</span>
              <h3>{g.title}</h3>
              <div className="tools">
                {g.tools.map((t) => (
                  <span key={t.name} className="tool"><i style={{ background: t.color }} aria-hidden="true" />{t.name}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
