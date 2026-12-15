/* eslint-env node */
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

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
    },
  },
})

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), rebrandEntry(env.VITE_REBRAND === 'true')],
  }
})
