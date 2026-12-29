import { Outlet } from 'react-router-dom'
import { Head } from 'vite-react-ssg'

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
        <meta name="theme-color" content="#070b14" />
      </Head>
      <Outlet />
    </>
  )
}
