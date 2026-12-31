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
    dek: 'What I talk about, and how to invite me.',
  },
  { title: 'Credits', path: '/credits', dek: 'The organizations that shaped me.' },
  { title: 'Contact', path: '/contact', dek: 'A few good reasons to write.' },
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
  { label: 'Email', href: `mailto:${email}`, handle: email },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/malikfelix/', handle: 'in/malikfelix' },
  { label: 'GitHub', href: 'https://github.com/malikflx', handle: 'malikflx' },
  { label: 'Substack', href: outOfCycle.home, handle: 'Out of Cycle' },
  { label: 'Instagram', href: 'https://www.instagram.com/_malikfelix/', handle: '@_malikfelix' },
]
