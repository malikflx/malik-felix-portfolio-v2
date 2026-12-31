// Malik's path, for The Edit. One list of stops drives both versions on the
// page: `inOrder` is the real sequence, `outOfOrder` is shuffled on purpose.

export type Stop = {
  name: string
  role: string // the plain fact, shown in the version in order
  year?: string // missing: shown as a marked placeholder
  detail?: string // one human detail; missing: shown as a marked placeholder
}

const stops = {
  yearUp: {
    name: 'Year Up',
    role: 'Job training program, software quality assurance',
    year: '2012–2013',
    detail:
      'Six months of QA training. The instructor wouldn’t let us look at a door like normal people. Why is the handle there? Why does this one push and that one pull? I still can’t shake it.',
  },
  internship: {
    name: 'The internship',
    role: 'Second half of Year Up',
    year: '2013',
    detail: 'I’d trained in QA, so naturally I didn’t do any. I got introduced to programming instead.',
  },
  ey: {
    name: 'EY',
    role: 'IT support',
    year: '2015–2016', // GUESS
    detail: 'The next IT support job after Legg Mason. If you’ve ever been locked out of your own laptop, we would have met.', // GUESS
  },
  leggMason: {
    name: 'Legg Mason',
    role: 'IT support internship',
    year: '2014–2015',
    detail: 'My end date was “indefinite,” which is a funny thing to put on an internship.',
  },
  npower: {
    name: 'NPower',
    role: 'Job training program',
    year: 'About 2014', // GUESS
    detail: 'I came back in 2015 as a volunteer mentor, and later joined the Alumni Council.',
  },
  streetwise: {
    name: 'StreetWise Partners',
    role: 'Career mentoring program',
    year: 'About 2014',
    detail:
      'I did this right before Legg Mason, or maybe during it. I can’t remember which, and that feels about right for this page.',
  },
  married: {
    name: 'Married at 22',
    role: 'Family',
    year: '2016', // GUESS
    detail: 'The one thing on this page I did early.',
  },
  pepsico: {
    name: 'PepsiCo',
    role: 'Infrastructure Operations Assistant Analyst',
    year: '2016–2017',
    detail: 'Headquarters, with about 2,500 people. If it had a plug, it was probably my problem.',
  },
  deutscheBank: {
    name: 'Deutsche Bank',
    role: 'Service Management Analyst',
    year: '2017–2019',
  },
  sard: {
    name: 'Sard Verbinnen',
    role: 'IT Specialist',
    year: '2019–2021',
    detail:
      'Some mornings I got to the office super early because it was my turn to push the button that starts the company-wide meeting. The rest of the time, I was studying to become an engineer.',
  },
  bootcamp: {
    name: 'The bootcamp',
    role: 'Technical diploma, software engineering',
    year: '2021',
    detail: 'I learned to build software while I was still working the help desk.',
  },
  supportEngineer: {
    name: 'Support engineer',
    role: 'Greenhouse',
    year: '2021–2023',
    detail:
      'I’d sworn off support roles. My wife works in talent acquisition and told me about this one, and I was dismissive before she could even finish. She got me to take the call anyway.',
  },
  engineer: {
    name: 'Software engineer',
    role: 'Greenhouse',
    year: '2024–now',
    detail:
      'The job I was studying for the whole time I was on the help desk.',
  },
  degree: {
    name: 'The degree',
    role: 'BS, computer science',
    year: '2025',
    detail:
      'I dropped out of college four times, and twice from the same school. I finished after I’d already been doing the job.',
  },
  personifi: {
    name: 'Personifi',
    role: 'Building it from scratch',
    year: 'Now',
    detail: 'My own product. It’s still in the making, and I mostly work on it after the kids are asleep.',
  },
} satisfies Record<string, Stop>

export const outOfOrder: Stop[] = [
  stops.degree,
  stops.yearUp,
  stops.supportEngineer,
  stops.married,
  stops.internship,
  stops.sard,
  stops.engineer,
  stops.pepsico,
  stops.npower,
  stops.bootcamp,
  stops.ey,
  stops.personifi,
  stops.streetwise,
  stops.leggMason,
]

// GUESS: where NPower and the wedding fall, until Malik confirms the years.
export const inOrder: Stop[] = [
  stops.yearUp,
  stops.internship,
  stops.npower,
  stops.streetwise,
  stops.leggMason,
  stops.ey,
  stops.married,
  stops.pepsico,
  stops.deutscheBank,
  stops.sard,
  stops.bootcamp,
  stops.supportEngineer,
  stops.engineer,
  stops.degree,
  stops.personifi,
]

// The résumé, in general terms: no Greenhouse feature specifics.
export const onPaper: { label: string; lines: string[] }[] = [
  {
    label: 'The work',
    lines: [
      'I’m a full stack engineer on scheduling products for recruiters and coordinators. The problems tend to be calendars, availability, performance and authentication.',
      'Before that I went through three levels of support engineering, writing production code along the way. It keeps me close to what customers run into.',
    ],
  },
  {
    label: 'Languages and frameworks',
    lines: ['TypeScript, JavaScript, React, Ruby on Rails, Node.js, HTML, CSS'],
  },
  { label: 'Data and search', lines: ['PostgreSQL, Solr, Snowflake'] },
  {
    label: 'Cloud and tools',
    lines: ['AWS, Docker, CircleCI, GitHub, Datadog, Sumo Logic, Rollbar'],
  },
  {
    label: 'Education',
    lines: [
      'BS, Computer Science (Software Engineering), Southern New Hampshire University, 2025',
      'Technical Diploma, Software Engineering, Southern Careers Institute, powered by Woz U, 2021',
    ],
  },
  {
    label: 'Community',
    lines: [
      '/dev/color: member since 2022, helped lead its Chicago efforts, one year on the membership council',
      'Grassroots Chicago: founding team',
      'NPower: former Alumni Council',
    ],
  },
]
