// price: null shows "Price on request" (the section copy changes once any price is set)
// featured: the dark "Recommended" card
export const packages = [
  {
    id: 'starter',
    name: 'Starter',
    price: null, // TODO: price
    period: 'one time',
    bestFor: 'A business that needs to be found online',
    features: [
      'One-page website',
      'Mobile-friendly design',
      'WhatsApp chat button',
      'Google Maps location',
      'Opening hours and contact details',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    price: null, // TODO: price
    period: 'one time',
    featured: true,
    bestFor: 'Restaurants, cafes and shops that want customers to browse and order',
    features: [
      'Up to 5 pages',
      'Menu or product catalogue',
      'WhatsApp ordering or enquiries',
      'Contact or booking form',
      'Google Maps integration',
      'Page titles and descriptions set up for search',
    ],
  },
  {
    id: 'care',
    name: 'Care plan',
    price: null, // TODO: price
    period: 'per month',
    bestFor: 'Keeping your website fresh after launch',
    features: [
      'Menu, price and photo updates',
      'Small changes and fixes',
      'A monthly check that everything works',
      'Domain and hosting renewal reminders',
    ],
  },
]

// '' hides it
export const pricingNote = 'Domain name and hosting are paid separately, directly to the provider.'
