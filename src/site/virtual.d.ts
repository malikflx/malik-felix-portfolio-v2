// Built by vite-plugins/out-of-cycle-feed.js from the RSS feed at build time.
declare module 'virtual:out-of-cycle' {
  export type Post = {
    title: string
    excerpt: string
    url: string
    /** YYYY-MM-DD */
    date: string
    /** e.g. "December 8, 2026" */
    dateLabel: string
  }
  export const posts: Post[]
}
