import { process } from '../data'
import Reveal from './Reveal'

const DELAYS = [0, 0.06, 0.11, 0.15]

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <p className="label">// 03 How I work</p>
        <h2 className="h-display">From idea to launch</h2>
        <p className="lead" style={{ margin: '16px 0 56px' }}>
          Four simple steps. You see your app before I build it, and you can try it as I go.
        </p>
        <ol className="grid-steps">
          {process.map((s, i) => (
            <Reveal as="li" key={s.n} className="card" delay={DELAYS[i]} style={{ gap: 12 }}>
              <span className="step-num" aria-hidden="true">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
