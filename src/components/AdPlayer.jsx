import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { ads, asset } from '../data'

// Shows one app commercial at a time. Videos load only when played (preload="none").
export default function AdPlayer() {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const video = useRef(null)
  const ad = ads[current]

  const pick = (i) => {
    setCurrent(i)
    setPlaying(false)
  }

  return (
    <div className="ad">
      <div className="ad-frame">
        <video
          key={ad.id}
          ref={video}
          className="ad-video"
          src={asset(ad.video)}
          poster={asset(ad.poster)}
          preload="none"
          playsInline
          controls={playing}
          onPlay={() => setPlaying(true)}
          onEnded={() => setPlaying(false)}
          aria-label={`${ad.name} commercial`}
        />
        {!playing && (
          <div className="ad-cover">
            <span className="ad-tag mono">App commercial</span>
            <button type="button" className="ad-play" aria-label={`Play the ${ad.name} ad`} onClick={() => video.current?.play()}>
              <Play size={34} fill="currentColor" aria-hidden="true" />
            </button>
            <h3 className="ad-name">{ad.name}</h3>
            <p className="ad-line">{ad.line}</p>
          </div>
        )}
      </div>
      <div className="ad-picker" role="group" aria-label="Choose an ad">
        <span className="mono">Watch</span>
        {ads.map((a, i) => (
          <button key={a.id} type="button" className="btn-ghost" aria-pressed={i === current} onClick={() => pick(i)}>
            <Play size={14} fill="currentColor" aria-hidden="true" />{a.name}
          </button>
        ))}
      </div>
    </div>
  )
}
