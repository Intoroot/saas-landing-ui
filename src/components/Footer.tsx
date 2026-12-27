import { brand, footer } from '../config'
import { Logo } from './ui/Logo'

export function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-10 text-[15px] text-ink-soft">
      <p className="flex items-center gap-2.5"><Logo size={20} /> © {new Date().getFullYear()} {brand.name}</p>
      <nav aria-label="Footer" className="flex gap-6">
        {footer.map((link) => <a key={link.name} href={link.href} className="py-2 hover:text-ink">{link.name}</a>)}
      </nav>
    </footer>
  )
}
