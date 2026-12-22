import { ArrowUpRight, Mail } from 'lucide-react'
import { profile } from '../data/profile.js'
import { greeting, whatsappLink } from '../lib/contact.js'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from '../components/BrandIcons.jsx'
import Button from '../components/Button.jsx'
import Container from '../components/Container.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Placeholder from '../components/Placeholder.jsx'
import Reveal from '../components/Reveal.jsx'
import { Eyebrow } from '../components/Section.jsx'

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
    { key: 'whatsapp', label: 'WhatsApp', Icon: WhatsAppIcon, value: whatsapp, href: whatsapp && whatsappLink(whatsapp, greeting), text: whatsapp && prettyPhone(whatsapp) },
    { key: 'email', label: 'Email', Icon: Mail, value: email, href: email && `mailto:${email}`, text: email },
    { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon, value: linkedin, href: linkedin, text: linkedin && prettyUrl(linkedin) },
    { key: 'github', label: 'GitHub', Icon: GitHubIcon, value: github, href: github, text: github && prettyUrl(github) },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="grain relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -bottom-56 left-1/2 h-[520px] w-[min(1000px,140vw)] -translate-x-1/2 rounded-full bg-lime/[0.1] blur-[140px]" />
        <div className="absolute -top-40 -left-40 size-[420px] rounded-full bg-violet/[0.1] blur-[130px]" />
      </div>

      <Container className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h2 id="contact-title" className="mt-5 text-[clamp(2.5rem,6vw,4.75rem)] font-bold">
            Have a project in mind? <em className="text-lime">Let's talk.</em>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-fog">
            <span className="font-medium text-snow">Business owners:</span> tell me about your business and I'll suggest
            the website that fits.
          </p>
          <p className="mt-3 max-w-lg text-lg text-fog">
            <span className="font-medium text-snow">Recruiters and developers:</span> I'd love to hear about roles,
            internships and open-source work.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            {whatsapp && (
              <Button href={whatsappLink(whatsapp, greeting)} arrow>
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </Button>
            )}
            {email && (
              <Button href={`mailto:${email}`} variant="ghost">
                <Mail className="size-5" aria-hidden="true" /> Email me
              </Button>
            )}
          </div>

          <ul className="mt-10 border-t border-white/[0.07]">
            {methods.map(({ key, label, Icon, value, href, text }) =>
              value ? (
                <li key={key} className="border-b border-white/[0.07]">
                  <a
                    href={href}
                    {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group flex items-center gap-4 py-4"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 text-fog transition-colors group-hover:border-lime/50 group-hover:text-lime">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-fog">{label}</span>
                      <span className="block truncate font-medium">{text}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-fog transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                    />
                    {href.startsWith('http') && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ) : (
                <li key={key} className="border-b border-white/[0.07] py-4">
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
