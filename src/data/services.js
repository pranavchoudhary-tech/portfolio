// Business section content. icon: a Lucide name from components/Icon.jsx

// "Sound familiar?" cards
export const problems = [
  { icon: 'MapPinOff', text: "People find you on Google Maps, then can't see your menu, prices or opening hours." },
  { icon: 'MessagesSquare', text: 'Orders and bookings get lost between WhatsApp chats and phone calls.' },
  { icon: 'Smartphone', text: "Your website is slow or hard to use on a phone, or you don't have one yet." },
  { icon: 'Camera', text: "Your Instagram looks great, but there's nowhere to send people who want to know more." },
]

// art: illustration from ServiceArt.jsx, wide: spans two columns on desktop
export const services = [
  {
    id: 'website',
    title: 'Business websites',
    icon: 'Globe',
    text: 'A fast, mobile-first site that tells customers who you are, what you offer and how to reach you.',
    art: 'site',
    wide: true,
  },
  {
    id: 'menu',
    title: 'Menus & catalogues',
    icon: 'UtensilsCrossed',
    text: 'Menus and product lists that are easy to read on a phone, with prices you can keep up to date.',
    art: 'menu',
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp ordering',
    icon: 'MessageCircle',
    text: 'Order, booking and enquiry buttons that open WhatsApp with the message already written.',
    art: 'chat',
  },
  {
    id: 'maps',
    title: 'Google Maps & search',
    icon: 'MapPin',
    text: 'Your location and directions, plus the page details search engines read, set up properly.',
    art: 'map',
  },
  {
    id: 'forms',
    title: 'Booking & enquiry forms',
    icon: 'CalendarCheck',
    text: 'Simple forms for tables, rooms and appointments that reach you straight away.',
    art: 'form',
  },
  {
    id: 'apps',
    title: 'Web apps & dashboards',
    icon: 'LayoutDashboard',
    text: 'Custom tools for startups and teams, built with React, Next.js and FastAPI.',
    art: 'dash',
    wide: true,
  },
  {
    id: 'care',
    title: 'Care & updates',
    icon: 'Wrench',
    text: 'Menu, price and photo changes, fixes and regular checks after launch.',
    art: 'care',
  },
]

// "Why work with me"
export const reasons = [
  {
    icon: 'UserRound',
    title: 'You work with me directly',
    text: 'No account managers or hand-offs. The person you talk to is the person building your site.',
  },
  {
    icon: 'GitMerge',
    title: 'Engineering that passes review',
    text: 'The maintainers of CPython, pandas and openSUSE have reviewed and merged my code. Your site gets the same care.',
  },
  {
    icon: 'Zap',
    title: 'Fast on every phone',
    text: 'Built mobile-first and kept light, so pages open quickly even on a patchy connection.',
  },
  {
    icon: 'KeyRound',
    title: 'Yours to keep',
    text: "Your domain and hosting are in your name, so you're never locked in.",
  },
]
