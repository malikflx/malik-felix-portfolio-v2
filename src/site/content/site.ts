// Site-wide content: the site sections, the ticker and the links.

export type Section = {
  title: string
  path: string
  dek: string
}

// The site's sections, in order. Drives the header nav, the contents list on
// the cover and the placeholder pages.
export const sections: Section[] = [
  {
    title: 'Features',
    path: '/features',
    dek: 'Personifi, Out of Cycle, and the communities I help run.',
  },
  { title: 'The Edit', path: '/about', dek: 'My path, out of order, then in order.' },
  {
    title: 'Talks & Topics',
    path: '/talks',
    dek: 'Three talks, and how to book one.',
  },
  { title: 'Credits', path: '/credits', dek: 'The organizations that shaped me.' },
  { title: 'Contact', path: '/contact', dek: 'Email, LinkedIn, and the rest.' },
]

export const tickerItems = [
  'Software engineer at Greenhouse',
  'Writing Out of Cycle',
  'Building Personifi',
  'Co-leading /dev/color Chicago',
  '/dev/color membership council',
  'Grassroots Chicago founding team',
]

export const outOfCycle = {
  home: 'https://outofcycle.substack.com',
  subscribe: 'https://outofcycle.substack.com/subscribe',
}

export const email = 'malikfelix50@gmail.com'

export const contactLinks = [
  { label: 'Email', href: `mailto:${email}` },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/malikfelix/' },
  { label: 'GitHub', href: 'https://github.com/malikflx' },
  { label: 'Substack', href: outOfCycle.home },
  { label: 'Instagram', href: 'https://www.instagram.com/_malikfelix/' },
]
