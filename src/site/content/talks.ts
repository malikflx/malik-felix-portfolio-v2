// Copy for the Talks & Topics page.

export type Talk = {
  title: string
  aside?: string // set in italics after the title
  body: string
  essay?: { title: string; url: string }
}

export const talks: Talk[] = [
  {
    title: 'The Well-Placed No',
    body: 'Most of the time, you have about half the capacity you think you do. This talk is about the yeses that should have been a no, how to catch them sooner, and what a good no makes room for. It’s for anyone whose first answer is always “Absolutely.”',
    essay: {
      title: 'The Well-Placed No',
      url: 'https://outofcycle.substack.com/p/the-well-placed-no',
    },
  },
  {
    title: 'Support to Engineer',
    aside: '(the long way)',
    body: 'Years of IT support, a bootcamp, one more support job than I’d planned on, then software engineer. The computer science degree came last. I’ll go through what each stop taught me, and how to talk about a winding résumé without apologizing for it.',
    essay: {
      title: 'The Detours were the Job',
      url: 'https://outofcycle.substack.com/p/the-detours-were-the-job',
    },
  },
  {
    title: 'Building Community from Nothing',
    body: 'It starts with a few people who want the same thing you do. With /dev/color, that was a few of us who believed in an in-person community in Chicago, putting on events people would want to show up for. I’ll cover how to find those people and what to do once you have.',
  },
]

export type Credit = {
  role: string
  body: string
}

export const speakingCredits: Credit[] = [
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
