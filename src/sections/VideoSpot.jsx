import { useState } from 'react'
import { SITE } from '../lib/site.js'
import '../styles/sections/VideoSpot.css'

// Accepts the usual YouTube URL shapes and returns the video id.
function youtubeId(url) {
  const m = String(url).match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
  )
  return m ? m[1] : null
}

// Video section — hidden until a URL is set in src/lib/site.js (videoUrl).
// Loads as a lightweight poster first; the iframe (and YouTube's scripts)
// only load after the visitor presses play, which keeps page load fast.
export default function VideoSpot() {
  const [playing, setPlaying] = useState(false)
  const id = youtubeId(SITE.videoUrl)

  if (!id) return null

  return (
    <section className="section video-spot" id="video" aria-labelledby="video-title">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker reveal">Have a look around</p>
          <h2 id="video-title" className="reveal d1">
            See the shop <em>in motion.</em>
          </h2>
        </div>

        <div className="video-frame reveal">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
              title="Pet Garden — video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="video-poster"
              onClick={() => setPlaying(true)}
              aria-label="Play video"
            >
              <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
              />
              <span className="video-play" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
