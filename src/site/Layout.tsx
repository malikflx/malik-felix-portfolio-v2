import { Outlet } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import ScrollOnNavigate from './components/ScrollOnNavigate'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'

// Shared shell for every page. Site-wide head tags live here; each page sets
// its own title and description with <Head>.
// Icons and the manifest are in src/site/public/, served from the site root.
export default function Layout() {
  return (
    <>
      <Head>
        <html lang="en" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#070b14" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#f2ece1" media="(prefers-color-scheme: light)" />
      </Head>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <div id="main">
        <Outlet />
      </div>
      <SiteFooter />
      <ScrollOnNavigate />
    </>
  )
}
