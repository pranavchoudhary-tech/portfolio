import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/navigation.js'
import { profile } from '../data/profile.js'
import { greeting, whatsappLink } from '../lib/contact.js'
import useActiveSection from '../hooks/useActiveSection.js'
import { WhatsAppIcon } from './BrandIcons.jsx'
import Button from './Button.jsx'

// all section ids, including ones without a nav link, so nothing stays highlighted there
const sectionIds = ['services', 'work', 'process', 'pricing', 'faq', 'open-source', 'about', 'contact']

export function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2.5 rounded-full pr-2 font-semibold tracking-tight whitespace-nowrap">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-on-accent">
        {profile.initials}
      </span>
      {/* no room for the name next to the buttons on very narrow phones */}
      <span className="max-[359px]:sr-only">{profile.name}</span>
    </Link>
  )
}

export default function Navbar() {
  const { whatsapp } = profile.contact
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock page scroll and close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)
  const solid = scrolled || open

  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 text-main sm:px-5 sm:pt-4 ${solid ? 'tone-white' : 'tone-green'}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>

      <nav
        aria-label="Main"
        className={`mx-auto flex h-14 max-w-[1240px] items-center gap-3 rounded-full border px-2 transition-[background-color,border-color,box-shadow] duration-300 ${
          solid
            ? 'border-main/10 bg-page shadow-[0_12px_32px_-16px_rgb(10_42_32/0.35)]'
            : 'border-transparent'
        }`}
      >
        <Logo onClick={close} />

        <ul className="mx-auto hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                to={`/#${link.id}`}
                aria-current={active === link.id ? 'location' : undefined}
                className={`relative isolate block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active === link.id ? 'text-main' : 'text-soft hover:text-main'
                }`}
              >
                {/* active pill, animated between links with layoutId */}
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-main/[0.09]"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          {/* "hidden" on Button loses to its inline-flex, so hide a wrapper instead */}
          <div className="hidden sm:block">
            <Button to="/#contact" size="sm">
              Let's talk
            </Button>
          </div>
          {/* phones get WhatsApp here, the floating button would cover the text */}
          {whatsapp && (
            <a
              href={whatsappLink(whatsapp, greeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-11 place-items-center rounded-full bg-[#25d366] text-ink sm:hidden"
            >
              <WhatsAppIcon className="size-5" />
              <span className="sr-only">Chat on WhatsApp (opens in a new tab)</span>
            </a>
          )}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full border border-main/15 text-main transition-colors hover:bg-main/10 lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>{open && <MobileMenu onNavigate={close} />}</AnimatePresence>
    </header>
  )
}

function MobileMenu({ onNavigate }) {
  const { whatsapp } = profile.contact
  const firstLink = useRef(null)

  // focus the first link when the menu opens
  useEffect(() => firstLink.current?.focus(), [])

  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="tone-white fixed inset-0 -z-10 overflow-y-auto bg-page text-main lg:hidden"
    >
      {/* pb-20 keeps the buttons clear of the Netlify badge */}
      <div className="flex min-h-full flex-col justify-between px-6 pt-24 pb-20">
        <ul>
          {[...navLinks, { id: 'contact', label: 'Contact' }].map((link, i) => (
            <motion.li
              key={link.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                ref={i === 0 ? firstLink : undefined}
                to={`/#${link.id}`}
                onClick={onNavigate}
                className="flex items-baseline gap-4 border-b border-main/[0.07] py-4 text-3xl font-semibold tracking-tight"
              >
                <span className="font-mono text-xs text-soft">0{i + 1}</span>
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {whatsapp && (
            <Button href={whatsappLink(whatsapp, greeting)}>
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </Button>
          )}
          <Button to="/#contact" onClick={onNavigate} variant={whatsapp ? 'outline' : 'primary'} arrow>
            Send a message
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
