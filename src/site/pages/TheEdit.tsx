import { Head } from 'vite-react-ssg'
import { Link } from 'react-router-dom'
import { inOrder, onPaper, outOfOrder } from '../content/path'

function Missing({ what }: { what: string }) {
  return <span className="todo">Placeholder: {what}</span>
}

// The Edit (about): who Malik is, his path out of order, then in order, then the résumé.
export default function TheEdit() {
  return (
    <main className="page edit">
      <Head>
        <title>The Edit: About Malik Felix</title>
        <meta
          name="description"
          content="Malik Felix is a software engineer at Greenhouse. His path ran through IT support, a bootcamp and a degree that came last."
        />
      </Head>

      <header className="page__header">
        <h1>The Edit</h1>
        <div className="page__intro">
          <p>
            I’m a software engineer at Greenhouse. I’m from Brooklyn, and I live in the Chicago area
            with my wife and our two kids. I got here through help desks and a bootcamp, and the
            degree came last.
          </p>
          <p className="page__jump">
            <a href="#in-order">Read it in order</a>
            <a href="#on-paper">Just the résumé</a>
          </p>
        </div>
      </header>

      <section aria-labelledby="out-of-order-title">
        <h2 id="out-of-order-title" className="kicker">
          Out of order
        </h2>
        <ul className="edit__scenes">
          {outOfOrder.map((stop) => (
            <li key={stop.name}>
              <p className="edit__year">{stop.year ?? <Missing what="year" />}</p>
              <h3>{stop.name}</h3>
              <p>{stop.detail ?? <Missing what="one short detail" />}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="edit__line">The story only makes sense in the edit.</p>

      <section id="in-order" aria-labelledby="in-order-title">
        <h2 id="in-order-title" className="kicker">
          In order
        </h2>
        <ol className="edit__ledger">
          {inOrder.map((stop) => (
            <li key={stop.name}>
              <span className="edit__year">{stop.year ?? <Missing what="year" />}</span>
              <span className="edit__stop">{stop.name}</span>
              <span className="edit__role">{stop.role}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="on-paper" aria-labelledby="on-paper-title">
        <h2 id="on-paper-title" className="kicker">
          On paper
        </h2>
        <dl className="edit__paper">
          {onPaper.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              {item.lines.map((line) => (
                <dd key={line}>{line}</dd>
              ))}
            </div>
          ))}
        </dl>
        <p className="edit__more">
          I wrote about some of this in{' '}
          <a href="https://outofcycle.substack.com/p/the-detours-were-the-job">
            The Detours were the Job
          </a>
          . If you’d like to talk, <Link to="/contact">here’s how to reach me</Link>.
        </p>
      </section>
    </main>
  )
}
