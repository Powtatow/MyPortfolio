import { Mail, MessageCircle, Phone } from 'lucide-react'
import { contacts } from '../data'
import Reveal from './Reveal'
import GithubIcon from './GithubIcon'

const ICONS = { messenger: MessageCircle, email: Mail, phone: Phone, github: ({ size }) => <GithubIcon size={size} /> }
const DELAYS = [0, 0.07, 0.12, 0.16]

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <p className="label">// 08 Contact</p>
        <h2 className="contact-title">Let's build<br /><span>something.</span></h2>
        <p className="lead" style={{ marginBottom: 48, fontSize: 18 }}>
          Need an app for your store, or looking to hire? Message me. I usually reply within the day.
        </p>
        <div className="grid-contact">
          {contacts.map((c, i) => {
            const Icon = ICONS[c.id]
            const external = c.href.startsWith('http')
            return (
              <Reveal key={c.id} delay={DELAYS[i]}>
                <a
                  className="contact-card"
                  href={c.href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className={`contact-icon${c.id === 'messenger' ? ' is-primary' : ''}`}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="contact-meta">
                    <small className="mono">{c.label}</small>
                    <strong>{c.value}</strong>
                  </span>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
