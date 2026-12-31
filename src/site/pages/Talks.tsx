import { Head } from 'vite-react-ssg'
import { email } from '../content/site'
import { invitation } from '../content/contact'
import { podcast, speakingCredits, topics } from '../content/talks'

// Talks & Topics: what Malik talks about, where he's done it, and how to invite him.
export default function Talks() {
  return (
    <main className="page talks">
      <Head>
        <title>Talks &amp; Topics · Malik Felix</title>
        <meta
          name="description"
          content="What Malik Felix talks about: saying no well, going from IT support to software engineer, and building community from nothing."
        />
      </Head>

      <header className="page__header">
        <h1>Talks &amp; Topics</h1>
        <div className="page__intro">
          <p>Three things I keep coming back to, on the page and in conversation. I learned all of them the slow way.</p>
          <p className="page__jump">
            <a href="#invite">Invite me</a>
            <a href={podcast}>Watch me on a podcast</a>
          </p>
        </div>
      </header>

      <section aria-labelledby="topics-title">
        <h2 id="topics-title" className="kicker">
          The topics
        </h2>
        {topics.map((topic) => (
          <article key={topic.title} className="talk">
            <h3 className="talk__title">
              {topic.title}
              {topic.aside && (
                <>
                  {' '}
                  <em>{topic.aside}</em>
                </>
              )}
            </h3>
            <div className="talk__body">
              <p>{topic.body}</p>
              {topic.essay && (
                <p className="talk__essay">
                  From Out of Cycle: <a href={topic.essay.url}>{topic.essay.title}</a>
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
              <dd>
                {credit.body}
                {credit.link && (
                  <>
                    {' '}
                    <a href={credit.link.url}>{credit.link.label}</a>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="invite" className="talks__invite" aria-labelledby="invite-title">
        <h2 id="invite-title">Invite me</h2>
        <div>
          <p>
            A podcast, a panel, a meetup, or a room that wants one of these topics. Tell me what it is,
            when and where, and who’ll be listening.
          </p>
          <p className="talks__email">
            <a href={invitation}>{email}</a>
          </p>
        </div>
      </section>
    </main>
  )
}
