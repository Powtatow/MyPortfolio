import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container mono">
        <span>© 2026 {profile.name}</span>
        <span>Tagum City, Philippines</span>
      </div>
    </footer>
  )
}
