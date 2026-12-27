import { brand, links } from '../../config'
import { ProductPreview } from '../product/ProductPreview'
import { ButtonLink } from '../ui/Button'

export function Hero() {
  return (
    <section className="wrap pt-16 sm:pt-28">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.045em] sm:text-7xl">{brand.headline}</h1>
        <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-ink-soft">{brand.subline}</p>
        <ButtonLink href={links.signUp} className="mt-8 h-12! px-7!">Start free</ButtonLink>
      </div>
      <div className="mx-auto mt-14 max-w-5xl animate-window sm:mt-20"><ProductPreview /></div>
    </section>
  )
}
