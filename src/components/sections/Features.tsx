import { Eye, MessageCircle, SquareKanban } from 'lucide-react'
import { Heading } from '../ui/Heading'

const features = [
  { icon: SquareKanban, title: 'One clear board', text: 'See what is next, what is moving and what is done, without asking around.' },
  { icon: MessageCircle, title: 'Talk where the work is', text: 'Comments and files stay on the task, so decisions are easy to find later.' },
  { icon: Eye, title: 'Share only what you choose', text: 'Clients join as guests and see the pages you pick for them.' },
]

export function Features() {
  return (
    <section id="features" className="wrap pt-28 sm:pt-40">
      <Heading title="Less chasing, more finishing" />
      <ul className="mx-auto mt-14 grid max-w-5xl gap-x-12 gap-y-10 md:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <Icon size={24} strokeWidth={1.75} aria-hidden="true" className="text-accent-text" />
            <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
