// Copy for the Credits page. Lines marked GUESS are filler until Malik swaps in
// his own memories.

export type Credit = {
  role: string // small label above the name
  name: string
  url?: string
  thanks: string
}

export const credits: Credit[] = [
  {
    role: 'Job training, 2012–2013',
    name: 'Year Up',
    url: 'https://www.yearupunited.org',
    thanks: 'For six months of QA training, and the internship where I got my first look at programming.',
  },
  {
    role: 'Career mentoring',
    name: 'StreetWise Partners',
    url: 'https://www.streetwisepartners.org',
    // GUESS: the feeling, not the program
    thanks: 'For the mentoring, back when I had no idea what was coming next.',
  },
  {
    role: 'Job training, former Alumni Council',
    name: 'NPower',
    url: 'https://www.npower.org',
    thanks: 'For the training, and for having me back. I returned as a volunteer mentor in 2015, and later joined the Alumni Council.',
  },
  {
    role: 'Chicago efforts, former membership council',
    name: '/dev/color',
    url: 'https://devcolor.org',
    // GUESS: the reason for the thanks
    thanks: 'For a year on the membership council, and for the few people who believed in a Chicago community before there was much to believe in.',
  },
  {
    role: 'Founding team',
    name: 'Grassroots Chicago',
    url: 'https://luma.com/grassrootstech',
    // GUESS: the reason for the thanks
    thanks: 'For letting me help get it off the ground, and for everyone who keeps showing up every month.',
  },
]
