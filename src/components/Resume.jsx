import { Download } from 'lucide-react'
import { asset, resume } from '../data'
import Reveal from './Reveal'

const DELAYS = [0, 0.06, 0.11, 0.15, 0.19, 0.22]

function Card({ label, delay, children }) {
  return (
    <Reveal className="card card-glow resume-card" delay={delay}>
      <span className="group-label mono">{label}</span>
      {children}
    </Reveal>
  )
}

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="resume-head">
          <div>
            <p className="label">// 07 Resume</p>
            <h2 className="h-display" style={{ marginBottom: 20 }}>My resume</h2>
            <p className="about-text">{resume.summary}</p>
          </div>
          {resume.pdf && (
            <a className="btn" href={asset(resume.pdf)} download>
              Download resume (PDF) <Download size={16} aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="grid-resume">
          <Card label="Education" delay={DELAYS[0]}>
            {resume.education.map((e) => (
              <div key={e.title}><h3>{e.title}</h3><p>{e.place}<br />{e.when}</p></div>
            ))}
          </Card>
          <Card label="School projects" delay={DELAYS[1]}>
            {resume.schoolProjects.map((s) => (
              <div key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
            ))}
          </Card>
          <Card label="Training & seminars · 2025" delay={DELAYS[2]}>
            <ul className="resume-list">{resume.training.map((t) => <li key={t}>{t}</li>)}</ul>
          </Card>
          <Card label="Technical skills" delay={DELAYS[3]}>
            <div className="tags">{resume.skills.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          </Card>
          <Card label="Strengths" delay={DELAYS[4]}>
            <div className="tags">{resume.strengths.map((t) => <span key={t} className="tag">{t}</span>)}</div>
          </Card>
          <Card label="Languages & references" delay={DELAYS[5]}>
            <p>{resume.languages.map((l) => <span key={l.name}><b>{l.name}</b> · {l.level}<br /></span>)}</p>
            <p>References available on request.</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
