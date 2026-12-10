import { ArrowUp } from 'lucide-react'
import { profile, asset } from '../data'

export default function Footer() {
  return (
    <>
      <div className="pixel-story">
        <img src={asset('pixel-story.svg')} alt="" width="1440" height="160" loading="lazy" decoding="async" />
      </div>
      <footer className="footer">
        <div className="container mono">
          <span>© 2026 {profile.name}</span>
          <span>Tagum City, Philippines</span>
          <a className="btn-ghost back-top" href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  )
}
