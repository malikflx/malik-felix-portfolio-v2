// Copy for the Talks & Topics page.

export const podcast = 'https://www.youtube.com/watch?v=pxdYYQgqpew'

export type Topic = {
  title: string
  aside?: string // set in italics after the title
  body: string
  essay?: { title: string; url: string }
}

export const topics: Topic[] = [
  {
    title: 'The Well-Placed No',
    body: 'Most of the time, you have about half the capacity you think you do. I think a lot about the yeses that should have been a no, how to catch them sooner, and what a good no makes room for. If your first answer is always “Absolutely,” we should talk.',
    essay: {
      title: 'The Well-Placed No',
      url: 'https://outofcycle.substack.com/p/the-well-placed-no',
    },
  },
  {
    title: 'Support to Engineer',
    aside: '(the long way)',
    body: 'Years of IT support, a bootcamp, one more support job than I’d planned on, then software engineer. The computer science degree came last. I can tell you what each stop taught me, and how to talk about a winding résumé without apologizing for it.',
    essay: {
      title: 'The Detours were the Job',
      url: 'https://outofcycle.substack.com/p/the-detours-were-the-job',
    },
  },
  {
    title: 'Building Community from Nothing',
    body: 'It starts with a few people who want the same thing you do. With /dev/color, that was a few of us who believed in an in-person community in Chicago, putting on events people would want to show up for. I like talking about how you find those people, and what you do once you have them.',
  },
]

export type Credit = {
  role: string
  body: string
  link?: { label: string; url: string }
}

export const speakingCredits: Credit[] = [
  {
    role: 'Podcast guest',
    body: 'Tech Journey with The Warthens, recorded just after I graduated: 40 minutes on becoming a software engineer before I had the degree, plus AI and family life.',
    link: { label: 'Watch the episode', url: podcast },
  },
  {
    role: 'Moderator',
    body: '“Career Storytelling & Interviewing in the AI Era,” a virtual /dev/color session. It was part two of AI & The Future of Black Engineers.',
  },
  {
    role: 'Speaker',
    body: 'Engineering talks for my colleagues.',
  },
  {
    role: 'Organizer',
    body: 'Grassroots Chicago’s monthly meetups, and /dev/color TechChicago 2026: Fore the Culture, part of Chicago Tech Week.',
  },
]
