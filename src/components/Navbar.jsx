import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/navigation.js'
import useActiveSection from '../hooks/useActiveSection.js'
import Button from './Button.jsx'

// all section ids, including ones without a nav link, so nothing stays highlighted there
const sectionIds = ['about', 'skills', 'experience', 'projects', 'achievements', 'services', 'demos', 'pricing', 'contact']

function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2.5 text-lg font-extrabold whitespace-nowrap">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg border-2 border-ink bg-brand text-sm text-ink">PC</span>
      Pranav Choudhary
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)

  // Show the bottom border once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 bg-paper/95 backdrop-blur transition-colors ${
        scrolled || open ? 'border-ink' : 'border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 sm:px-8">
        <div className="mr-auto">
          <Logo onClick={close} />
        </div>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={`/#${link.id}`}
                aria-current={active === link.id ? 'location' : undefined}
                className={`rounded-lg px-2.5 py-2 font-medium whitespace-nowrap transition-colors hover:text-brand-dark ${
                  active === link.id ? 'text-brand-dark' : ''
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* "hidden" on Button loses to its inline-flex, so hide a wrapper instead */}
        <div className="hidden shrink-0 sm:block">
          <Button to="/#contact" className="min-h-10 px-4 whitespace-nowrap">
            Hire me
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-11 place-items-center rounded-lg border-2 border-ink lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t-2 border-ink lg:hidden"
          >
            <ul className="mx-auto max-w-6xl px-5 py-2 sm:px-8">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={`/#${link.id}`}
                    onClick={close}
                    className="flex min-h-12 items-center border-b border-ink/10 text-lg font-semibold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="py-4 sm:hidden">
                <Button to="/#contact" onClick={close} className="w-full">
                  Hire me
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
