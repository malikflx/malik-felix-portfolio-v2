import { email } from './site'

// Reasons to write, for the Contact page. Each opens an email with the subject
// and a few prompts filled in, so nobody starts from a blank page.

export type Reason = {
  title: string
  body: string
  action: string
  href: string
  also?: { label: string; path: string }
}

const mailto = (subject: string, prompts: string[]) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    prompts.map((prompt) => `${prompt}\r\n\r\n`).join(''),
  )}`

export const invitation = mailto('An invitation', [
  'What it is:',
  'When and where:',
  'Who’ll be listening:',
])

export const reasons: Reason[] = [
  {
    title: 'Something I wrote',
    body: 'You read Out of Cycle and have thoughts. Disagreeing counts.',
    action: 'Send me your thoughts',
    href: mailto('About Out of Cycle', ['The piece I read:', 'What I thought:']),
  },
  {
    title: 'Building community',
    body: 'You’re starting a meetup, planning an event, or looking for your people in Chicago.',
    action: 'Tell me what you’re building',
    href: mailto('Building community', ['What I’m building:', 'Where it’s at:', 'How you could help:']),
  },
  {
    title: 'A conversation',
    body: 'You have a podcast, a panel that needs a moderator, or a room that wants one of my topics.',
    action: 'Invite me',
    href: invitation,
    also: { label: 'See the topics', path: '/talks' },
  },
  {
    title: 'Engineering',
    body: 'You have a team or a product you think I should know about, or you want to compare notes on the work.',
    action: 'Introduce yourself',
    href: mailto('Engineering', ['Who I am:', 'What I’m working on:']),
    also: { label: 'Read my résumé', path: '/about#on-paper' },
  },
]

// Word for word from longer testimonials on the first version of this site.
export type Quote = { text: string; name: string; role: string }

export const quotes: Quote[] = [
  {
    text: 'Malik was not only incredibly efficient but also quickly understood my project’s needs without a lot of explanation.',
    name: 'Michael P.',
    role: 'Executive Director at Youth Represent',
  },
  {
    text: 'He addressed all my concerns and updated me on the progression of my project.',
    name: 'Jamie F.',
    role: 'Founder and CEO at Pure Vibez Bartending & Catering',
  },
  {
    text: 'I look forward to working with him moving forward...indefinitely!',
    name: 'D.R. “Solo” Perry',
    role: 'Founder & Director at Ka-Pow!! The Comic Art Academy',
  },
]
