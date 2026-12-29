import { Head } from 'vite-react-ssg'
import wordmark from '../assets/logo/wordmark-cream.svg'

// Placeholder until the cover page is built (Phase 3).
export default function Home() {
  return (
    <main className="placeholder">
      <Head>
        <title>Malik Felix</title>
        <meta
          name="description"
          content="Malik Felix: software engineer, writer of Out of Cycle, and builder of Personifi."
        />
      </Head>
      <p className="kicker">
        <span className="issue-no">№</span> 01 · Relaunch in progress
      </p>
      <h1>
        <img className="wordmark" src={wordmark} alt="Malik Felix" width={9145} height={2100} />
      </h1>
      <p className="note">
        This is the rebrand preview. It's only built when the rebrand flag is on.
      </p>
    </main>
  )
}
