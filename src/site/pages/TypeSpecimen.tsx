import { Head } from 'vite-react-ssg'
import './TypeSpecimen.css'

// Headline font test: the same editorial set in Georgia and in Bodoni Moda
// (both at automatic optical size and at the logo's settings),
// plus the palette with contrast ratios. For deciding only. Remove before launch.

type Face = { id: string; name: string; note: string }

const faces: Face[] = [
  { id: 'georgia', name: 'Georgia', note: 'System font. Nothing to download.' },
  { id: 'bodoni', name: 'Bodoni Moda', note: 'Self-hosted. Optical size follows the text size.' },
  { id: 'bodoni-logo', name: 'Bodoni Moda, logo cut', note: 'Optical size 20, weight 500, as in the logo. Chosen.' },
]

// Ratios are against --color-bg (#070B14). AA: 4.5 body text, 3 large text and UI.
const swatches = [
  { token: '--color-bg', hex: '#070B14', ratio: '', use: 'Page background' },
  { token: '--color-text', hex: '#F2ECE1', ratio: '16.7:1', use: 'Text and logo' },
  { token: '--color-text-muted', hex: '#B9B2A6', ratio: '9.4:1', use: 'Secondary text' },
  { token: '--color-text-subtle', hex: '#958E83', ratio: '6.1:1', use: 'Captions, kickers' },
  { token: '--color-rule-strong', hex: '#6E685E', ratio: '3.6:1', use: 'Borders that must be seen' },
  { token: '--color-rule', hex: '#3A3833', ratio: '1.7:1', use: 'Decorative rules only' },
]

function Specimen({ face }: { face: Face }) {
  return (
    <section className={`specimen specimen--${face.id}`} aria-labelledby={`face-${face.id}`}>
      <header className="specimen__label">
        <h2 id={`face-${face.id}`} className="kicker">
          {face.name}
        </h2>
        <p className="specimen__note">{face.note}</p>
      </header>

      <p className="specimen__display">Building from nothing.</p>

      <p className="kicker">
        <span className="issue-no">№</span> 02 · The Edit
      </p>
      <h3 className="specimen__headline">The story only makes sense in the edit.</h3>
      <p className="specimen__lede">
        Software engineer, writer, and builder. Most of what I've made started as nothing.
      </p>
      <p className="specimen__body">
        I'm a software engineer at Greenhouse. I write <em>Out of Cycle</em>, and I'm building
        Personifi. None of it followed a straight line, and while I was living it, very little of
        it made sense. It does now. This site is the edit.
      </p>

      <blockquote className="specimen__quote">
        <p>“You only see the throughline when you look back.”</p>
      </blockquote>

      <h3 className="specimen__section">
        <span className="specimen__num">03</span> Talks &amp; Topics
      </h3>
      <p className="specimen__italic">
        <em>Italic: an aside, a title, a word that needs weight.</em>
      </p>
      <p className="specimen__figures">0123456789 · № · &amp; · “Quotes” · 2027</p>
    </section>
  )
}

export default function TypeSpecimen() {
  return (
    <main className="type-test">
      <Head>
        <title>Type test · Malik Felix</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <header className="type-test__head">
        <p className="kicker">Type test · Remove before launch</p>
        <h1 className="type-test__title">Georgia or Bodoni Moda?</h1>
        <p className="type-test__intro">
          The same headlines in each face. Body text and kickers are DM Sans in all three.
        </p>
      </header>

      <div className="type-test__compare">
        {faces.map((face) => (
          <Specimen key={face.id} face={face} />
        ))}
      </div>

      <section className="palette" aria-labelledby="palette-title">
        <h2 id="palette-title" className="kicker">
          Palette and contrast
        </h2>
        <ul className="palette__list">
          {swatches.map((s) => (
            <li key={s.token} className="palette__item">
              <span className="palette__chip" style={{ background: `var(${s.token})` }} />
              <span className="palette__sample" style={{ color: `var(${s.token})` }}>
                Aa
              </span>
              <span className="palette__meta">
                <code>{s.token}</code>
                <span>
                  {s.hex}
                  {s.ratio && ` · ${s.ratio}`}
                </span>
                <span>{s.use}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
