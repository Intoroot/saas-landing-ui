/** Your product. Edit these first. The page title is in index.html. */
export const brand = {
  name: 'Intoroot',
  headline: 'Keep every project on course',
  subline: 'The plan, the files and the conversation in one place, so your team always knows what comes next.',
  email: 'hello@intoroot.example',
}

/**
 * Where buttons and links go. The sign-in and sign-up pages can be the
 * Auth & Onboarding UI template: https://github.com/Intoroot/auth-onboarding-ui
 */
export const links = {
  signUp: '#start',
  signIn: 'https://auth-onboarding-ui.demo-intoroot.workers.dev',
}

export const nav = [
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Questions', href: '#faq' },
]

/** Point these at your own pages. */
export const footer = [
  { name: 'Terms', href: '#' },
  { name: 'Privacy', href: '#' },
  { name: 'Contact', href: `mailto:${brand.email}` },
]

/** Tells visitors the form is a demo. Set it to '' once your form works. */
export const formNote = 'Demo form. Nothing is sent.'
