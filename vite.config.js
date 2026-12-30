/* eslint-env node */
import { rmSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import outOfCycleFeed from './vite-plugins/out-of-cycle-feed.js'

// Rebrand feature flag. VITE_REBRAND=true builds the new site from
// src/site/; anything else builds the current site untouched.
// Netlify turns it on for deploy previews and branch deploys (netlify.toml).
// Production stays off until it's set in the Netlify UI. See rebrand/plan.md.
const rebrandEntry = (enabled) => ({
  name: 'rebrand-entry',
  // 'pre' so the entry is swapped before Vite resolves the script tag.
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      if (!enabled) return html
      return html
        .replace('/src/main.jsx', '/src/site/main.tsx')
        .replace(/<link rel="icon"[^>]*>\s*/, '')
        // each page sets its own <title> with <Head>
        .replace(/<title>[^<]*<\/title>\s*/, '')
    },
  },
})

// SITE_NOINDEX=true asks search engines to skip the whole site. Set only on
// the dev site (editorial-malikfelix), never on production. It adds a robots
// meta tag to the page and an X-Robots-Tag header for every path (Netlify
// _headers), so files like images and PDFs are covered too.
const noindex = (enabled) => ({
  name: 'site-noindex',
  transformIndexHtml(html) {
    if (!enabled) return html
    return html.replace(
      '</head>',
      '  <meta name="robots" content="noindex, nofollow" />\n</head>',
    )
  },
  generateBundle() {
    if (!enabled) return
    this.emitFile({
      type: 'asset',
      fileName: '_headers',
      source: '/*\n  X-Robots-Tag: noindex, nofollow\n',
    })
  },
})

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const rebrand = env.VITE_REBRAND === 'true'
  return {
    // The new site has its own static files (favicons, manifest). The old
    // site's public/ (catch-all redirect, resume PDF) stays with the old site.
    publicDir: rebrand ? 'src/site/public' : 'public',
    plugins: [
      react(),
      rebrandEntry(rebrand),
      outOfCycleFeed(rebrand),
      noindex(env.SITE_NOINDEX === 'true'),
    ],
    // Used only by `vite-react-ssg build` (the rebrand build; see scripts/build.mjs).
    ssgOptions: {
      entry: 'src/site/main.tsx',
      // /about -> /about/index.html, which Netlify serves at /about
      dirStyle: 'nested',
      formatting: 'none',
      // vite-react-ssg preloads every font and image on every page (images
      // with a crossorigin flag the <img> doesn't have, so they'd download
      // twice). Keep only the body font and Anton, used at the top of nearly
      // every page; the rest load when a page uses them.
      onPageRendered(_route, html) {
        return html
          .replace(
            /<link rel="preload" as="font"[^>]*href="(?![^"]*(?:dm-sans-latin-opsz-normal|anton-latin))[^"]*"[^>]*>/g,
            '',
          )
          .replace(/<link rel="preload" as="image"[^>]*>/g, '')
      },
      // build-time manifests; don't publish them
      onFinished(dir) {
        rmSync(join(dir, '.vite'), { recursive: true, force: true })
      },
    },
  }
})
