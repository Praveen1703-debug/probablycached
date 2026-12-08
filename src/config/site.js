// ─────────────────────────────────────────────────────────────
//  SITE CONFIGURATION — edit this file to update contact details.
//  Anything marked PLACEHOLDER must be replaced before launch.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: 'ProbablyCached',
  tagline: 'Probably cached. Definitely cared for.',
  productionUrl: '',
  founder: 'Praveen Kumar S',
  founderRole: 'Founder & student developer',
  founderPhoto: '/founder.jpg',

  email: 'probablycached@gmail.com',

  whatsappNumber: '919962737947',

  // Optional — leave empty ('') to hide. Only real URLs should be added.
  github: 'https://github.com/Praveen1703-debug',
  linkedin: '',

  emailSubject: 'New website project enquiry',
  whatsappGreeting: "Hi ProbablyCached, I'd like to talk about a website project.",
}

export const isPlaceholderContact =
  site.email.endsWith('@example.com') || site.whatsappNumber === '910000000000'

export const mailtoUrl = (subject = site.emailSubject, body = '') =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

export const whatsappUrl = (text = site.whatsappGreeting) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`
