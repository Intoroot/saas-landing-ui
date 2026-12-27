import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Faq } from './components/sections/Faq'
import { Features } from './components/sections/Features'
import { Hero } from './components/sections/Hero'
import { Pricing } from './components/sections/Pricing'
import { SignUp } from './components/sections/SignUp'

/** Reorder or remove sections here. */
export default function App() {
  return (
    <div id="top">
      <a href="#main" className="sr-only z-30 rounded-lg bg-solid px-4 py-3 text-on-solid focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Features />
        <Pricing />
        <Faq />
        <SignUp />
      </main>
      <Footer />
    </div>
  )
}
