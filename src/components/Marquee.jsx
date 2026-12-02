import { Fragment } from 'react'
import { marquee } from '../data'

const Star = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="#000" aria-hidden="true">
    <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
  </svg>
)

const Track = () => (
  <div className="marquee-track">
    {marquee.map((m) => (
      <Fragment key={m}><span>{m}</span><Star /></Fragment>
    ))}
  </div>
)

export default function Marquee() {
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee"><Track /><Track /></div>
    </div>
  )
}
