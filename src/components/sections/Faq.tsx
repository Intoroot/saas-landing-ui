import { Plus } from 'lucide-react'
import { questions } from '../../data/questions'
import { Heading } from '../ui/Heading'

export function Faq() {
  return (
    <section id="faq" className="wrap pt-28 sm:pt-40">
      <Heading title="Questions" />
      <div className="mx-auto mt-10 max-w-2xl">
        {questions.map(({ q, a }) => (
          // The shared name keeps one answer open at a time.
          <details key={q} name="faq" className="group border-b border-line">
            <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-lg font-medium tracking-tight [&::-webkit-details-marker]:hidden">
              {q}
              <Plus size={20} aria-hidden="true" className="shrink-0 text-ink-mute transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="animate-rise pb-6 leading-relaxed text-ink-soft">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
