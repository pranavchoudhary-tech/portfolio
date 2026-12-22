// wa.me and mailto links with a prefilled message

export const greeting = "Hi Pranav, I found your website and I'd like to talk about a project."

// number: digits only, with country code
export function whatsappLink(number, text = '') {
  const digits = String(number).replace(/\D/g, '')
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

export function mailtoLink(email, subject = '', body = '') {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
