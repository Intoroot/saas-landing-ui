import { Moon, Sun } from 'lucide-react'

function toggleTheme() {
  const root = document.documentElement
  const next = root.dataset.theme === 'light' ? 'dark' : 'light'
  root.dataset.theme = next
  try {
    localStorage.setItem('saas-landing:theme', next)
  } catch {
    // Private browsing can block storage. The theme still changes until reload.
  }
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between dark and light theme"
      className="grid size-11 place-items-center rounded-xl text-ink-mute transition-colors hover:bg-hover hover:text-ink"
    >
      <Sun size={18} className="light:hidden" aria-hidden="true" />
      <Moon size={18} className="hidden light:block" aria-hidden="true" />
    </button>
  )
}
