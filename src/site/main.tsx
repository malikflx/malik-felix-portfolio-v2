// Entry for the rebranded site. Only built when VITE_REBRAND=true.
import React from 'react'
import ReactDOM from 'react-dom/client'
import './site.css'

function Placeholder() {
  return (
    <main className="placeholder">
      <p className="kicker">№ 01 · Relaunch in progress</p>
      <h1>Malik Felix</h1>
      <p className="note">
        This is the rebrand preview. It's only built when the rebrand flag is on.
      </p>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Placeholder />
  </React.StrictMode>,
)
