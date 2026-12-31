import { Head } from 'vite-react-ssg'
import { Link } from 'react-router-dom'
import { credits } from '../content/credits'

// Credits: the organizations that shaped Malik, set like the end of a film.
export default function Credits() {
  return (
    <main className="page credits">
      <Head>
        <title>Credits · Malik Felix</title>
        <meta
          name="description"
          content="The organizations that shaped Malik Felix: Year Up, StreetWise Partners, NPower, /dev/color and Grassroots Chicago."
        />
      </Head>

      <header className="credits__header">
        <h1>Credits</h1>
        <p>Nonprofits made me, so I have a soft spot for them. These are the groups I owe a thank-you.</p>
      </header>

      <ul className="credits__roll">
        {credits.map((credit) => (
          <li key={credit.name}>
            <p className="kicker">{credit.role}</p>
            <h2>{credit.url ? <a href={credit.url}>{credit.name}</a> : credit.name}</h2>
            <p className="credits__thanks">{credit.thanks}</p>
          </li>
        ))}
      </ul>

      <p className="credits__end">
        See where each one fits in <Link to="/about">The Edit</Link>, or{' '}
        <Link to="/contact">write to me</Link> if you’re starting something like them.
      </p>
    </main>
  )
}
