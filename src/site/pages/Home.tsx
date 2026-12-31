import { Head } from 'vite-react-ssg'
import { Link } from 'react-router-dom'
import portrait560 from '../assets/photos/malik-portrait-560.webp'
import portrait1120 from '../assets/photos/malik-portrait-1120.webp'
import wordmark from '../assets/logo/wordmark-cream.svg?raw'
import Ticker from '../components/Ticker'
import LatestPost from '../components/LatestPost'
import Photo from '../components/Photo'
import { sections } from '../content/site'

const description =
  'Software engineer, writer, and builder. Most of what I’ve made started as nothing, and it rarely happened in order.'

// The cover: symmetrical, the name, the core line and the one-liner, then the
// ticker, a portrait beside the contents, and the latest Out of Cycle post.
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

      <section className="contents" aria-labelledby="contents-title">
        <Photo
          className="contents__photo"
          src={portrait1120}
          srcSet={`${portrait560} 560w, ${portrait1120} 1120w`}
          sizes="(min-width: 76rem) 31rem, (min-width: 56rem) 42vw, 92vw"
          width={1120}
          height={1400}
          alt="Malik Felix, smiling, in a dark turtleneck"
        />
        {/* The header's Contents link lands here, past the photo */}
        <div id="contents">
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
        </div>
      </section>

      <LatestPost />
    </main>
  )
}
