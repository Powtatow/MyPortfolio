import { ArrowUp } from 'lucide-react'
import { profile, asset, resume } from '../data'

export default function Footer() {
  return (
    <>
      <div className="pixel-story">
        <div className="pixel-story-stage">
          <img src={asset('pixel-story.svg')} alt="" width="1440" height="160" loading="lazy" decoding="async" />
          {/* sits over the dropped resume and its "MY RESUME" sign in the SVG */}
          {resume.pdf && (
            <a className="pixel-story-resume" href={asset(resume.pdf)} download aria-label="Download my resume (PDF)" />
          )}
        </div>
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
