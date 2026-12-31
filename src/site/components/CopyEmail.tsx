import { useState } from 'react'
import { email } from '../content/site'

// The address as a link, plus a copy button for people without a mail app.
export default function CopyEmail() {
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied')
    } catch {
      setStatus('Couldn’t copy. Select the address instead.')
    }
  }

  return (
    <p className="copy-email">
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" onClick={copy}>
        Copy address
      </button>
      <span role="status">{status}</span>
    </p>
  )
}
