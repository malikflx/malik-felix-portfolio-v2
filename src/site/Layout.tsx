import { Outlet } from 'react-router-dom'
import { Head } from 'vite-react-ssg'

// Shared shell for every page. Site-wide head tags live here; each page sets
// its own title and description with <Head>.
export default function Layout() {
  return (
    <>
      <Head>
        <html lang="en" />
      </Head>
      <Outlet />
    </>
  )
}
