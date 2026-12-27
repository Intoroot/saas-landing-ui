import { Menu, X } from 'lucide-react'
import { useRef } from 'react'
import { brand, links, nav } from '../config'
import { ButtonLink } from './ui/Button'
import { Logo } from './ui/Logo'
import { ThemeToggle } from './ui/ThemeToggle'

const Brand = () => (
  <a href="#top" className="flex items-center gap-2.5 rounded-lg text-lg font-semibold tracking-tight">
    <Logo size={24} /> {brand.name}
  </a>
)

export function Header() {
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/85 backdrop-blur-lg">
      <div className="wrap flex h-16 items-center">
        <Brand />
        <nav aria-label="Main" className="ml-10 hidden gap-1 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="rounded-lg px-3 py-2 text-[15px] text-ink-soft transition-colors hover:bg-hover hover:text-ink">
              {item.name}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <a href={links.signIn} className="hidden rounded-lg px-3 py-2 text-[15px] text-ink-soft transition-colors hover:text-ink sm:block">Sign in</a>
          <ButtonLink href={links.signUp} className="ml-1 h-10! px-4!">Start free</ButtonLink>
          <button type="button" onClick={() => menu.current?.showModal()} aria-label="Open menu" className="grid size-11 place-items-center rounded-xl hover:bg-hover lg:hidden">
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* A native dialog traps focus and closes with Escape. */}
      <dialog ref={menu} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none bg-canvas text-ink open:animate-rise">
        <div className="flex min-h-full flex-col">
          <div className="wrap flex h-16 shrink-0 items-center justify-between border-b border-line" onClick={(event) => (event.target as Element).closest('a') && close()}>
            <Brand />
            <button type="button" onClick={close} aria-label="Close menu" className="grid size-11 place-items-center rounded-xl hover:bg-hover">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Menu" className="wrap py-4">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={close} className="block border-b border-line py-4 text-2xl font-medium tracking-tight">
                {item.name}
              </a>
            ))}
          </nav>
          <div className="wrap mt-auto grid gap-3 py-6 sm:grid-cols-2">
            <ButtonLink href={links.signUp} onClick={close}>Start free</ButtonLink>
            <ButtonLink href={links.signIn} variant="outline" onClick={close}>Sign in</ButtonLink>
          </div>
        </div>
      </dialog>
    </header>
  )
}
