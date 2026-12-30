import { Head } from 'vite-react-ssg'
import { email } from '../content/site'
import { speakingCredits, talks } from '../content/talks'

const bookingLink = `mailto:${email}?subject=${encodeURIComponent('Booking a talk')}`

// Talks & Topics: the three talks, the speaking done so far, and how to book one.
export default function Talks() {
  return (
    <main className="talks">
      <Head>
        <title>Talks &amp; Topics · Malik Felix</title>
        <meta
          name="description"
          content="Book Malik Felix to speak: The Well-Placed No, Support to Engineer (the long way), and Building Community from Nothing."
        />
      </Head>

      <header className="talks__header">
        <h1>Talks &amp; Topics</h1>
        <div className="talks__intro">
          <p>Three talks I can bring to your event. I learned all of them the slow way.</p>
          <p className="talks__jump">
            <a href="#book">Book a talk</a>
          </p>
        </div>
      </header>

      <section aria-labelledby="talks-title">
        <h2 id="talks-title" className="kicker">
          The talks
        </h2>
        {talks.map((talk) => (
          <article key={talk.title} className="talk">
            <h3 className="talk__title">
              {talk.title}
              {talk.aside && (
                <>
                  {' '}
                  <em>{talk.aside}</em>
                </>
              )}
            </h3>
            <div className="talk__body">
              <p>{talk.body}</p>
              {talk.essay && (
                <p className="talk__essay">
                  From Out of Cycle: <a href={talk.essay.url}>{talk.essay.title}</a>
                </p>
              )}
            </div>
          </article>
        ))}
      </section>

      <section aria-labelledby="credits-title">
        <h2 id="credits-title" className="kicker">
          So far
        </h2>
        <dl className="talks__credits">
          {speakingCredits.map((credit) => (
            <div key={credit.role}>
              <dt>{credit.role}</dt>
              <dd>{credit.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="book" className="talks__book" aria-labelledby="book-title">
        <h2 id="book-title">Book a talk</h2>
        <div>
          <p>Email me the date, the place, which talk you’d like and who’ll be in the room.</p>
          <p className="talks__email">
            <a href={bookingLink}>{email}</a>
          </p>
        </div>
      </section>
    </main>
  )
}
