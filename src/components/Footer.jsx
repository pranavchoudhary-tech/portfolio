import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { navLinks } from '../data/navigation.js'
import { profile } from '../data/profile.js'
import { greeting, whatsappLink } from '../lib/contact.js'
import Container from './Container.jsx'
import { Logo } from './Navbar.jsx'

export default function Footer() {
  const { github, linkedin, email, whatsapp } = profile.contact
  const year = new Date().getFullYear()

  const elsewhere = [
    github && { label: 'GitHub', href: github },
    linkedin && { label: 'LinkedIn', href: linkedin },
    whatsapp && { label: 'WhatsApp', href: whatsappLink(whatsapp, greeting) },
    email && { label: 'Email', href: `mailto:${email}` },
  ].filter(Boolean)

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] pt-16">
      <Container>
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-fog">
              Full-stack developer in {profile.location.split(',')[0]}, building fast, honest websites for businesses.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-xs tracking-[0.18em] text-fog uppercase">Explore</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-6">
              {[...navLinks, { id: 'contact', label: 'Contact' }].map((link) => (
                <li key={link.id}>
                  <Link to={`/#${link.id}`} className="inline-flex min-h-11 items-center text-snow/80 transition-colors hover:text-lime">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-xs tracking-[0.18em] text-fog uppercase">Elsewhere</h2>
            <ul className="mt-2">
              {elsewhere.map((item) => {
                const external = item.href.startsWith('http')
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                      className="inline-flex min-h-11 items-center text-snow/80 transition-colors hover:text-lime"
                    >
                      {item.label}
                      {external && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-white/[0.07] py-6 text-sm text-fog sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. Built with React and Tailwind CSS.
          </p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-snow">
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </Container>

      {/* big faded name, just decoration */}
      <p
        aria-hidden="true"
        className="pointer-events-none -mb-[3.5vw] bg-gradient-to-b from-white/[0.12] to-white/0 bg-clip-text text-center text-[21vw] leading-[0.8] font-bold tracking-[-0.06em] text-transparent select-none"
      >
        {profile.name.split(' ')[0]}
      </p>
    </footer>
  )
}
