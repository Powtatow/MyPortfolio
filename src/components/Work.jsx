import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { asset, projects } from '../data'
import Reveal from './Reveal'
import AdPlayer from './AdPlayer'
import GithubIcon from './GithubIcon'

const EASE = [0.77, 0, 0.175, 1]

// Screenshot that wipes in from the top once it enters the viewport.
// The wrapper is what gets observed: a fully clipped <img> counts as invisible,
// so observing the image itself would never trigger (and lazy-load would never fire).
function Shot({ img, phone = false, delay = 0 }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const hidden = { clipPath: 'inset(0 0 100% 0)' }
  const shown = { clipPath: 'inset(0 0 0% 0)' }
  return (
    <div ref={ref} className={`shot-wrap${phone ? ' shot-wrap--phone' : ''}`}>
      <motion.img
        className={`shot${phone ? ' shot--phone' : ''}`}
        src={asset(img.src)}
        alt={img.alt}
        width={img.w}
        height={img.h}
        decoding="async"
        initial={reduce ? false : hidden}
        animate={reduce ? undefined : inView ? shown : hidden}
        transition={{ duration: 0.9, delay, ease: EASE }}
      />
    </div>
  )
}

function ProjectText({ p }) {
  return (
    <Reveal className="work-text">
      <span className="work-kicker mono">{p.kicker}</span>
      <h3 className="work-name">{p.name}</h3>
      <p>{p.text}</p>
      <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
      <span className="status mono">{p.status}</span>
      {p.repo && (
        <a className="btn-ghost" href={p.repo} target="_blank" rel="noopener noreferrer">
          <GithubIcon size={16} />View code on GitHub
        </a>
      )}
    </Reveal>
  )
}

export default function Work() {
  const [tagum, meat, pos] = projects
  return (
    <section id="work" className="section section--alt">
      <div className="container">
        <p className="label">// 04 Work</p>
        <h2 className="h-display">Selected work</h2>

        <div className="work-list">
          <AdPlayer />

          <article className="work-row">
            <div className="shots-tagum">
              <Shot img={tagum.images[0]} />
              <Shot img={tagum.images[1]} phone delay={0.2} />
            </div>
            <ProjectText p={tagum} />
          </article>

          <article className="work-row work-row--flip">
            <ProjectText p={meat} />
            <div className="shots-meat">
              <div className="stack">
                <Shot img={meat.images[0]} />
                <Shot img={meat.images[1]} delay={0.12} />
              </div>
              <Shot img={meat.images[2]} delay={0.2} />
            </div>
          </article>

          <article className="work-row">
            <div className="shots-tagum">
              <Shot img={pos.images[0]} />
              <Shot img={pos.images[1]} phone delay={0.2} />
            </div>
            <ProjectText p={pos} />
          </article>
        </div>
      </div>
    </section>
  )
}
