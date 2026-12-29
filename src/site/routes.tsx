import type { RouteRecord } from 'vite-react-ssg'
import Layout from './Layout'
import Home from './pages/Home'
import TypeSpecimen from './pages/TypeSpecimen'

// One entry per page. Each route here becomes its own pre-rendered HTML file.
// Pages are added as they're built (Features, About/The Edit, Talks, ...).
export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    entry: 'src/site/Layout.tsx',
    children: [
      { index: true, element: <Home />, entry: 'src/site/pages/Home.tsx' },
      // Headline font test (Georgia vs Bodoni Moda). Remove before launch.
      { path: 'type', element: <TypeSpecimen />, entry: 'src/site/pages/TypeSpecimen.tsx' },
    ],
  },
]
