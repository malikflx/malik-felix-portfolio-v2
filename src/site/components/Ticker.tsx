import { useState } from 'react'
import { tickerItems } from '../content/site'

// Slow marquee along the bottom of the cover. It pauses on hover, on keyboard
// focus and with the button (anything moving for over 5 seconds needs a way
// to stop it). With reduced motion it stands still and wraps instead.
export default function Ticker() {
  const [paused, setPaused] = useState(false)

  return (
    <section className={`ticker${paused ? ' is-paused' : ''}`} aria-label="At a glance">
      <div className="ticker__window">
        <div className="ticker__track">
          <ul className="ticker__list">
            {tickerItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {/* Second copy makes the loop seamless; screen readers skip it. */}
          <ul className="ticker__list" aria-hidden="true">
            {tickerItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <button
        type="button"
        className="ticker__toggle"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? 'Play' : 'Pause'}
        <span className="visually-hidden"> the ticker</span>
      </button>
    </section>
  )
}
