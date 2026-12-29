import { contactLinks } from '../content/site'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <h2 className="visually-hidden">Elsewhere</h2>
      <ul className="site-footer__links">
        {contactLinks.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
