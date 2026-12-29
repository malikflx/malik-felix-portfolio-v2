import { Link, NavLink } from 'react-router-dom'
import { sections } from '../content/site'
import monogram from '../assets/logo/monogram-cream.svg?raw'

// Thin strip across the top of every page: the MF monogram on the left (home),
// the contents on the right. On phones the links collapse to one "Contents" link
// that jumps to the contents list on the cover.
export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link to="/" className="site-header__logo">
        {/* The kit's MF monogram, cropped; inlined so it needs no request */}
        <span role="img" aria-label="Malik Felix, home" dangerouslySetInnerHTML={{ __html: monogram }} />
      </Link>
      <nav aria-label="Main" className="site-header__nav">
        <ul>
          {sections.map((section) => (
            <li key={section.path}>
              <NavLink to={section.path}>{section.title}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <a href="/#contents" className="site-header__contents">
        Contents
      </a>
    </header>
  )
}
