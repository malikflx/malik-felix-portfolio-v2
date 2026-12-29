import { Head } from 'vite-react-ssg'
import { Link } from 'react-router-dom'
import wordmark from '../assets/logo/wordmark-cream.svg?raw'
import Ticker from '../components/Ticker'
import LatestPost from '../components/LatestPost'
import { sections } from '../content/site'

const description =
  'Software engineer, writer, and builder. Most of what I’ve made started as nothing, and it rarely happened in order.'

// The cover: symmetrical, the name, the core line and the one-liner, then the
// ticker, the contents and the latest Out of Cycle post.
export default function Home() {
  return (
    <main>
      <Head>
        <title>Malik Felix</title>
        <meta name="description" content={`Malik Felix. ${description}`} />
      </Head>

      <div className="cover-screen">
        <section className="cover" aria-labelledby="cover-title">
          {/* The kit's wordmark, cropped and inlined. The monogram is in the header. */}
          <h1 id="cover-title" className="cover__name">
            <span role="img" aria-label="Malik Felix" dangerouslySetInnerHTML={{ __html: wordmark }} />
          </h1>
          <p className="cover__line">The story only makes sense in the edit.</p>
          <p className="cover__dek">{description}</p>
        </section>
        <Ticker />
      </div>

      <section id="contents" className="contents" aria-labelledby="contents-title">
        <h2 id="contents-title" className="kicker">
          Contents
        </h2>
        <ul className="contents__list">
          {sections.map((section) => (
            <li key={section.path}>
              <Link to={section.path} className="contents__item">
                <span className="contents__title">{section.title}</span>
                <span className="contents__dek">{section.dek}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <LatestPost />
    </main>
  )
}
