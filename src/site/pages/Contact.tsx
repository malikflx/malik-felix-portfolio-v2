import { Head } from 'vite-react-ssg'
import { Link } from 'react-router-dom'
import CopyEmail from '../components/CopyEmail'
import { quotes, reasons } from '../content/contact'
import { contactLinks, outOfCycle } from '../content/site'

// Contact: reasons to write first, then what people say, a smaller step, then the other links.
export default function Contact() {
  return (
    <main className="page contact">
      <Head>
        <title>Contact · Malik Felix</title>
        <meta
          name="description"
          content="Write to Malik Felix about Out of Cycle, building community in Chicago, a podcast or panel, or engineering."
        />
      </Head>

      <header className="page__header">
        <h1>Contact</h1>
        <div className="page__intro">
          <p>Email gets to me fastest. Everything else gets to me eventually.</p>
          <CopyEmail />
        </div>
      </header>

      <section aria-labelledby="reasons-title">
        <h2 id="reasons-title" className="kicker">
          Write to me about
        </h2>
        <ul className="contact__list">
          {reasons.map((reason) => (
            <li key={reason.title} className="contact__row">
              <h3>{reason.title}</h3>
              <div className="contact__reason">
                <p>{reason.body}</p>
                <p className="contact__actions">
                  <a href={reason.href}>{reason.action}</a>
                  {reason.also && <Link to={reason.also.path}>{reason.also.label}</Link>}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="contact__quotes" aria-labelledby="quotes-title">
        <h2 id="quotes-title" className="kicker">
          What it’s like to work with me
        </h2>
        <ul>
          {quotes.map((quote) => (
            <li key={quote.name}>
              <figure>
                <blockquote>
                  <p>“{quote.text}”</p>
                </blockquote>
                <figcaption>
                  <span>{quote.name}</span> {quote.role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="contact__row contact__read" aria-labelledby="read-title">
        <h2 id="read-title">Not ready to write?</h2>
        <div className="contact__reason">
          <p>Read first. Out of Cycle is about lives and careers that don’t follow the script.</p>
          <p className="contact__actions">
            <a href={outOfCycle.home}>Read Out of Cycle</a>
            <a href={outOfCycle.subscribe}>Subscribe</a>
          </p>
        </div>
      </section>

      <section aria-labelledby="elsewhere-title">
        <h2 id="elsewhere-title" className="kicker">
          Elsewhere
        </h2>
        <ul className="contact__list">
          {contactLinks
            .filter((link) => link.label !== 'Email')
            .map((link) => (
              <li key={link.label}>
                <a href={link.href} className="contact__row contact__link">
                  <span className="contact__label">{link.label}</span>{' '}
                  <span className="contact__handle">{link.handle}</span>
                </a>
              </li>
            ))}
        </ul>
      </section>
    </main>
  )
}
