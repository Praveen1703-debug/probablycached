import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import Button from './Button'
import { useActiveSection } from '../hooks/useActiveSection'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
const ids = links.map((l) => l.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled || open
            ? 'border-forest/10 bg-paper/90 shadow-[0_10px_40px_-18px_rgba(20,32,12,0.35)] backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#home" aria-label="ProbablyCached — home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  active === l.id ? 'bg-pale text-forest' : 'text-forest/70 hover:text-forest'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button href="#contact" variant="dark" className="hidden !py-3 sm:inline-flex">
            Start a Project
          </Button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-forest/15 text-forest transition hover:bg-pale lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl border border-forest/10 bg-paper shadow-xl transition-all duration-500 ease-out-expo lg:hidden ${
          open ? 'max-h-[28rem] opacity-100' : 'pointer-events-none max-h-0 border-transparent opacity-0'
        }`}
        inert={!open}
      >
        <ul className="flex flex-col p-3">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl px-4 py-3.5 text-lg font-bold ${active === l.id ? 'bg-pale' : 'hover:bg-pale/50'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="p-2">
            <Button href="#contact" onClick={() => setOpen(false)} className="w-full justify-center">
              Start a Project
            </Button>
          </li>
        </ul>
      </div>
    </header>
  )
}
