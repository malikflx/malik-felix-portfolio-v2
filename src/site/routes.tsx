import type { RouteRecord } from 'vite-react-ssg'
import Layout from './Layout'
import Contact from './pages/Contact'
import Credits from './pages/Credits'
import Features from './pages/Features'
import Home from './pages/Home'
import Talks from './pages/Talks'
import TheEdit from './pages/TheEdit'
import { sections } from './content/site'

// One entry per page. Each route here becomes its own pre-rendered HTML file.
const pages: Record<string, Pick<RouteRecord, 'element' | 'entry'>> = {
  '/about': { element: <TheEdit />, entry: 'src/site/pages/TheEdit.tsx' },
  '/contact': { element: <Contact />, entry: 'src/site/pages/Contact.tsx' },
  '/credits': { element: <Credits />, entry: 'src/site/pages/Credits.tsx' },
  '/features': { element: <Features />, entry: 'src/site/pages/Features.tsx' },
  '/talks': { element: <Talks />, entry: 'src/site/pages/Talks.tsx' },
}

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    entry: 'src/site/Layout.tsx',
    children: [
      { index: true, element: <Home />, entry: 'src/site/pages/Home.tsx' },
      ...sections.map((section) => ({
        path: section.path.slice(1),
        ...pages[section.path],
      })),
    ],
  },
]
