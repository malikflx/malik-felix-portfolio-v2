import type { RouteRecord } from 'vite-react-ssg'
import Layout from './Layout'
import Home from './pages/Home'
import Placeholder from './pages/Placeholder'
import TypeSpecimen from './pages/TypeSpecimen'
import { sections } from './content/site'

// One entry per page. Each route here becomes its own pre-rendered HTML file.
// The section pages are placeholders until Phase 4 builds them.
export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    entry: 'src/site/Layout.tsx',
    children: [
      { index: true, element: <Home />, entry: 'src/site/pages/Home.tsx' },
      ...sections.map((section) => ({
        path: section.path.slice(1),
        element: <Placeholder section={section} />,
        entry: 'src/site/pages/Placeholder.tsx',
      })),
      // Headline font test (Georgia vs Bodoni Moda). Remove before launch.
      { path: 'type', element: <TypeSpecimen />, entry: 'src/site/pages/TypeSpecimen.tsx' },
    ],
  },
]
