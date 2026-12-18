import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { profile } from '../data/profile.js'
import { packages } from '../data/pricing.js'
import { mailtoLink, whatsappLink } from '../lib/contact.js'
import { WhatsAppIcon } from './BrandIcons.jsx'
import Button from './Button.jsx'
import Placeholder from './Placeholder.jsx'

const visitorTypes = [
  'Restaurant or cafe',
  'Retail shop',
  'Hotel or guest house',
  'Salon',
  'Other small business',
  'Recruiter or developer',
]

const emptyForm = { name: '', business: '', type: '', pkg: '', message: '' }
const isPackage = (id) => packages.some((p) => p.id === id)

// No backend: builds a prefilled WhatsApp (or email) message and opens it
export default function ContactForm() {
  const { whatsapp, email } = profile.contact
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  // pricing cards link here with ?package=<id>
  const packageFromLink = searchParams.get('package')
  useEffect(() => {
    if (isPackage(packageFromLink)) setForm((f) => ({ ...f, pkg: packageFromLink }))
  }, [packageFromLink])

  // nowhere to send without a number or email
  if (!whatsapp && !email && !import.meta.env.DEV) return null

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Please add your name.'
    if (form.message.trim().length < 10) next.message = 'Please write a short message (at least 10 characters).'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function buildMessage() {
    const lines = [`Hi Pranav, I'm ${form.name.trim()}.`]
    if (form.business.trim()) lines.push(`Business: ${form.business.trim()}`)
    if (form.type) lines.push(`I am a: ${form.type}`)
    const pkg = packages.find((p) => p.id === form.pkg)
    if (pkg) lines.push(`Interested in: ${pkg.name} package`)
    lines.push('', form.message.trim())
    return lines.join('\n')
  }

  function send(channel) {
    if (!validate()) return
    const text = buildMessage()
    if (channel === 'whatsapp') {
      window.open(whatsappLink(whatsapp, text), '_blank', 'noopener')
      setStatus('WhatsApp opened in a new tab with your message. Press send there to reach me.')
    } else {
      window.location.href = mailtoLink(email, `Website enquiry from ${form.name.trim()}`, text)
      setStatus('Your email app opened with your message. Press send there to reach me.')
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!whatsapp && !email) return // nothing to send to yet
    send(whatsapp ? 'whatsapp' : 'email')
  }

  const field =
    'mt-1.5 w-full rounded-xl border-2 border-ink bg-paper px-4 py-3 text-base outline-none transition-shadow focus:shadow-[0_0_0_3px_var(--color-brand)]'
  const label = 'block font-semibold'
  const error = 'mt-1.5 text-sm font-medium text-red-700'

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border-2 border-ink bg-paper p-6 text-ink sm:p-8">
      <h3 className="text-2xl font-bold">Send me a message</h3>
      <p className="mt-1 text-muted">Takes a minute. Your message opens in WhatsApp or email, ready to send.</p>

      {!whatsapp && !email && (
        <Placeholder className="mt-4">TODO: WhatsApp number or email (data/profile.js), the form has nowhere to send</Placeholder>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={label}>
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={update}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={field}
          />
          {errors.name && (
            <p id="contact-name-error" className={error}>
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="contact-business" className={label}>
            Business <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="contact-business"
            name="business"
            autoComplete="organization"
            value={form.business}
            onChange={update}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="contact-type" className={label}>
            I am a
          </label>
          <select id="contact-type" name="type" value={form.type} onChange={update} className={field}>
            <option value="">Choose one</option>
            {visitorTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="contact-package" className={label}>
            Package
          </label>
          <select id="contact-package" name="pkg" value={form.pkg} onChange={update} className={field}>
            <option value="">Not sure yet</option>
            {packages.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={label}>
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={form.message}
            onChange={update}
            placeholder="Tell me about your business or the role, and what you need."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`${field} resize-y`}
          />
          {errors.message && (
            <p id="contact-message-error" className={error}>
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {(whatsapp || !email) && (
          <Button type="submit" disabled={!whatsapp}>
            <WhatsAppIcon className="size-5" /> Send on WhatsApp
          </Button>
        )}
        {(email || !whatsapp) && (
          <Button
            type={whatsapp ? 'button' : 'submit'}
            variant={whatsapp ? 'secondary' : 'primary'}
            onClick={whatsapp ? () => send('email') : undefined}
            disabled={!email}
          >
            <Mail className="size-5" aria-hidden="true" /> Send by email
          </Button>
        )}
      </div>

      <p role="status" className="mt-4 min-h-6 font-medium text-brand-dark">
        {status}
      </p>
    </form>
  )
}
