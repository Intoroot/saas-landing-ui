import { Check } from 'lucide-react'
import { useState } from 'react'
import { links } from '../../config'
import { plans } from '../../data/plans'
import { ButtonLink } from '../ui/Button'
import { Heading } from '../ui/Heading'

type Period = 'monthly' | 'yearly'

function PeriodSwitch({ value, onChange }: { value: Period; onChange: (value: Period) => void }) {
  return (
    <fieldset className="flex w-fit rounded-xl bg-sunken p-1 text-[15px]">
      <legend className="sr-only">Billing period</legend>
      {(['monthly', 'yearly'] as const).map((period) => (
        <label key={period} className="flex h-10 cursor-pointer items-center gap-2 rounded-lg px-4 text-ink-soft capitalize transition-colors has-checked:bg-raised has-checked:font-medium has-checked:text-ink has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-accent-text">
          <input type="radio" name="period" value={period} checked={value === period} onChange={() => onChange(period)} className="sr-only" />
          {period}
        </label>
      ))}
    </fieldset>
  )
}

export function Pricing() {
  const [period, setPeriod] = useState<Period>('yearly')

  return (
    <section id="pricing" className="wrap pt-28 sm:pt-40">
      <div className="flex flex-col items-center gap-7">
        <Heading title="Simple pricing">Two months free when you pay yearly.</Heading>
        <PeriodSwitch value={period} onChange={setPeriod} />
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.name} className={`flex flex-col rounded-3xl p-6 sm:p-8 ${plan.featured ? 'bg-raised ring-1 ring-accent-text' : 'bg-sunken'}`}>
            <h3 className="flex items-center justify-between text-xl font-semibold tracking-tight">
              {plan.name}
              {plan.featured && <span className="text-sm font-medium tracking-normal text-accent-text">Best for most teams</span>}
            </h3>
            <p className="mt-2 text-ink-soft">{plan.summary}</p>
            <p className="mt-6 flex items-end gap-2">
              <span className="text-5xl font-semibold tracking-[-0.04em] tabular-nums">${plan[period]}</span>
              <span className="pb-1 text-sm leading-tight text-ink-mute">
                {plan.monthly === 0 ? 'for as long as you like' : <>per person a month<br />{period === 'yearly' ? `$${plan.yearly * 12} billed yearly` : 'billed monthly'}</>}
              </span>
            </p>
            <ButtonLink href={links.signUp} variant={plan.featured ? 'solid' : 'outline'} className="mt-6">{plan.action}</ButtonLink>
            <ul className="mt-7 space-y-3 text-[15px]">
              {plan.points.map((point) => (
                <li key={point} className="flex gap-3"><Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-text" /> {point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
