/* eslint-env node */
// Reads the Out of Cycle RSS feed at build time and exposes the newest posts
// as `virtual:out-of-cycle` (see src/site/virtual.d.ts). The page ships the
// posts as plain HTML; visitors' browsers never call Substack.
//
// If the feed can't be reached, the build still succeeds: the module exports
// an empty list and the cover falls back to a plain link to Out of Cycle.
// New posts show up on the next deploy.

const FEED_URL = 'https://outofcycle.substack.com/feed'
const MODULE_ID = 'virtual:out-of-cycle'
const RESOLVED_ID = '\0' + MODULE_ID
const MAX_POSTS = 3

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

function decode(text) {
  return text
    .replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, '$1')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
      if (code[0] === '#') {
        const n = code[1] === 'x' || code[1] === 'X' ? parseInt(code.slice(2), 16) : Number(code.slice(1))
        return String.fromCodePoint(n)
      }
      return ENTITIES[code.toLowerCase()] ?? match
    })
    .trim()
}

function tag(item, name) {
  const match = item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))
  return match ? decode(match[1]) : ''
}

export function parseFeed(xml) {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? []
  return items
    .map((item) => {
      const published = new Date(tag(item, 'pubDate'))
      return {
        title: tag(item, 'title'),
        excerpt: tag(item, 'description'),
        url: tag(item, 'link'),
        date: published.toISOString().slice(0, 10),
        dateLabel: published.toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          timeZone: 'UTC',
        }),
      }
    })
    .filter((post) => post.title && post.url.startsWith('https://'))
    .slice(0, MAX_POSTS)
}

async function fetchPosts(warn) {
  try {
    const response = await fetch(FEED_URL, { signal: AbortSignal.timeout(10_000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return parseFeed(await response.text())
  } catch (error) {
    warn(`Out of Cycle feed unavailable (${error.message}); building without the latest post.`)
    return []
  }
}

export default function outOfCycleFeed(enabled) {
  let posts
  return {
    name: 'out-of-cycle-feed',
    resolveId(id) {
      if (id === MODULE_ID) return RESOLVED_ID
    },
    async load(id) {
      if (id !== RESOLVED_ID) return
      // The client and server builds share one fetch.
      posts ??= enabled ? fetchPosts((message) => this.warn(message)) : Promise.resolve([])
      return `export const posts = ${JSON.stringify(await posts)}`
    },
  }
}
