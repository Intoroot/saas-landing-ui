/** Prices are per person, per month. */
export const plans = [
  {
    name: 'Free',
    summary: 'For trying it on a real project.',
    monthly: 0,
    yearly: 0,
    action: 'Start free',
    featured: false,
    points: ['Up to 3 people', '2 projects', '1 GB of files'],
  },
  {
    name: 'Team',
    summary: 'For teams with several projects.',
    monthly: 12,
    yearly: 10,
    action: 'Try Team for 14 days',
    featured: true,
    points: ['No limit on people or projects', 'Guest access for clients', '100 GB of files'],
  },
  {
    name: 'Business',
    summary: 'For companies with rules to follow.',
    monthly: 24,
    yearly: 20,
    action: 'Try Business for 14 days',
    featured: false,
    points: ['Everything in Team', 'Single sign-on', '1 TB of files'],
  },
]
