import { ArrowUp } from 'lucide-react'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container mono">
        <span>© 2026 {profile.name}</span>
        <span>Tagum City, Philippines</span>
        <a className="btn-ghost back-top" href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}
