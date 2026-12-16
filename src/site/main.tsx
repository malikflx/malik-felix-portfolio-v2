// Entry for the rebranded site. Only built when VITE_REBRAND=true.
// vite-react-ssg renders every route to HTML at build time and hydrates it
// in the browser.
import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes'
import './site.css'

export const createRoot = ViteReactSSG({ routes })
