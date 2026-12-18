import { Mail } from 'lucide-react'
import { profile } from '../data/profile.js'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from '../components/BrandIcons.jsx'
import Container from '../components/Container.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Placeholder from '../components/Placeholder.jsx'
import Reveal from '../components/Reveal.jsx'
import { whatsappLink } from '../lib/contact.js'

// '919876543210' -> '+91 98765 43210'
const prettyPhone = (n) => {
  const d = String(n).replace(/\D/g, '')
  return d.length === 12 ? `+${d.slice(0, 2)} ${d.slice(2, 7)} ${d.slice(7)}` : `+${d}`
}

// 'https://www.linkedin.com/in/name/' -> 'linkedin.com/in/name'
const prettyUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export default function Contact() {
  const { email, whatsapp, linkedin, github } = profile.contact

  // empty ones are skipped (dev shows a placeholder)
  const methods = [
    { key: 'email', label: 'Email', Icon: Mail, value: email, href: email && `mailto:${email}`, text: email },
    { key: 'whatsapp', label: 'WhatsApp', Icon: WhatsAppIcon, value: whatsapp, href: whatsapp && whatsappLink(whatsapp), text: whatsapp && prettyPhone(whatsapp) },
    { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon, value: linkedin, href: linkedin, text: linkedin && prettyUrl(linkedin) },
    { key: 'github', label: 'GitHub', Icon: GitHubIcon, value: github, href: github, text: github && prettyUrl(github) },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t-2 border-ink bg-brand py-20 text-ink sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Reveal>
          <h2 id="contact-title" className="text-4xl font-extrabold sm:text-5xl">
            Let's work together
          </h2>
          <p className="mt-5 text-lg">
            <strong>Business owners:</strong> tell me about your business and I'll suggest the website that fits.
          </p>
          <p className="mt-3 text-lg">
            <strong>Recruiters and developers:</strong> I'd love to hear about roles, internships and open-source
            collaborations.
          </p>

          <ul className="mt-8 space-y-3">
            {methods.map(({ key, label, Icon, value, href, text }) =>
              value ? (
                <li key={key}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border-2 border-ink bg-paper p-3 pr-5 transition-colors hover:bg-ink hover:text-paper"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-paper group-hover:bg-brand group-hover:text-ink">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold opacity-70">{label}</span>
                      <span className="block truncate font-bold">{text}</span>
                    </span>
                  </a>
                </li>
              ) : (
                <li key={key}>
                  <Placeholder>TODO: {label} (data/profile.js)</Placeholder>
                </li>
              ),
            )}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </Container>
    </section>
  )
}
