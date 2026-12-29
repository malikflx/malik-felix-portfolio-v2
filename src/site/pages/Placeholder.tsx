import { Head } from 'vite-react-ssg'
import { Link } from 'react-router-dom'
import type { Section } from '../content/site'

// Stand-in for each section until its page is built (Phase 4), so the links
// on the cover lead somewhere.
export default function Placeholder({ section }: { section: Section }) {
  return (
    <main className="placeholder-page">
      <Head>
        <title>{`${section.title} · Malik Felix`}</title>
        <meta name="description" content={section.dek} />
      </Head>
      <h1>{section.title}</h1>
      <p className="placeholder-page__dek">{section.dek}</p>
      <p className="placeholder-page__note">
        This page is being written. <Link to="/">Back to the cover</Link>
      </p>
    </main>
  )
}
