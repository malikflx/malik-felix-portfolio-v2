// Copy for the Features page. Lines marked GUESS are filler until Malik
// replaces them.

export const personifi = {
  // GUESS: what it does, beyond "creator analytics and content intelligence"
  what: 'Personifi is going to be a creator analytics and content intelligence product. If you publish online, it should help you see what’s working and why.',
  // GUESS: why he's building it
  why: 'I’m building it because I publish too. I can see how many people opened an essay, but I can’t tell you what made them finish it.',
  stage: 'It’s still in the making. The MVP isn’t ready yet, so there’s nothing to sign up for. I work on it after the kids are asleep, which means it moves at the speed of bedtime.',
}

export type Community = {
  name: string
  url: string
  role: string
  body: string
}

export const communities: Community[] = [
  {
    name: '/dev/color',
    url: 'https://devcolor.org',
    role: 'Chicago efforts, former membership council',
    body: 'A community of Black software engineers and technologists. I’ve been a member since 2022. I spent a year on its membership council and helped lead its efforts in Chicago, including TechChicago 2026: Fore the Culture, part of Chicago Tech Week.',
  },
  {
    name: 'Grassroots Chicago',
    url: 'https://luma.com/grassrootstech',
    role: 'Founding team',
    body: 'An in-person tech meetup I helped get off the ground. It’s become one of the fastest-growing in Chicago, and we meet every month, so come say hi.',
  },
]
