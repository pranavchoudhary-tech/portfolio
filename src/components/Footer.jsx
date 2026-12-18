import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { profile } from '../data/profile.js'
import { navLinks } from '../data/navigation.js'
import { GitHubIcon, LinkedInIcon } from './BrandIcons.jsx'
import Container from './Container.jsx'

export default function Footer() {
  const { github, linkedin, email } = profile.contact
  const socials = [
    github && { label: 'GitHub', href: github, Icon: GitHubIcon },
    linkedin && { label: 'LinkedIn', href: linkedin, Icon: LinkedInIcon },
    email && { label: 'Email', href: `mailto:${email}`, Icon: Mail },
  ].filter(Boolean)

  return (
    <footer className="bg-night text-paper">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 text-lg font-extrabold">
            <span className="grid size-9 place-items-center rounded-lg bg-brand text-sm text-ink">PC</span>
            {profile.name}
          </p>
          <p className="mt-4 max-w-sm text-night-muted">
            Developer, freelancer and open source contributor in {profile.location.split(',')[0]}. Websites for
            restaurants, cafes, shops and hotels.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-bold">On this page</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link to={`/#${link.id}`} className="inline-flex min-h-10 items-center text-night-muted hover:text-paper">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-bold">Find me online</h2>
          <ul className="mt-3 space-y-1">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2.5 text-night-muted hover:text-paper"
                >
                  <Icon className="size-5" aria-hidden="true" /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-night-line">
        <Container className="flex flex-wrap justify-between gap-2 py-5 text-sm text-night-muted">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Built with React, Vite and Tailwind CSS</p>
        </Container>
      </div>
    </footer>
  )
}
