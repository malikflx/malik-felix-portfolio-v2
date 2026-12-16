// Picks the build by the rebrand flag (see vite.config.js).
//   VITE_REBRAND=true -> vite-react-ssg build: the new site, one pre-rendered
//                        HTML file per route.
//   otherwise         -> vite build: the current site, unchanged.
// Extra arguments are passed through to the chosen CLI. Note that
// vite-react-ssg ignores --outDir; it always writes to dist/.
import { spawnSync } from 'node:child_process'
import { loadEnv } from 'vite'

const env = loadEnv('production', process.cwd(), '')
const rebrand = env.VITE_REBRAND === 'true'
const bin = rebrand ? 'vite-react-ssg' : 'vite'

console.log(`[build] VITE_REBRAND=${rebrand} -> ${bin} build`)
const result = spawnSync(
  `node_modules/.bin/${bin}`,
  ['build', ...process.argv.slice(2)],
  { stdio: 'inherit' },
)
process.exit(result.status ?? 1)
