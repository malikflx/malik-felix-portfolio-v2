import { posts } from 'virtual:out-of-cycle'
import { outOfCycle } from '../content/site'

// The newest Out of Cycle post, read from the RSS feed at build time.
export default function LatestPost() {
  const latest = posts[0]

  return (
    <section className="latest" aria-labelledby="latest-title">
      <p className="kicker" id="latest-title">
        The writing · Latest from Out of Cycle
      </p>
      {latest ? (
        <article className="latest__post">
          <h2 className="latest__title">
            <a href={latest.url}>{latest.title}</a>
          </h2>
          <p className="latest__meta">
            <time dateTime={latest.date}>{latest.dateLabel}</time>
          </p>
          {latest.excerpt && <p className="latest__excerpt">{latest.excerpt}</p>}
        </article>
      ) : (
        <p className="latest__excerpt">
          Late to finish school, late to software, and honestly late with this newsletter too.
        </p>
      )}
      <p className="latest__links">
        <a href={latest ? latest.url : outOfCycle.home}>Read on Substack</a>
        <a href={outOfCycle.subscribe}>Subscribe</a>
      </p>
    </section>
  )
}
