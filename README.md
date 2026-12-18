# Portfolio

My personal portfolio, plus a page about the websites I build for local businesses in Bangalore. It's built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

It also has three demo sites, for a restaurant, a shop and a hotel, to show what a small business site could look like. The businesses are made up, and each demo says so.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Where things are

- `src/data/`: all the content (profile, skills, experience, projects, services, demos, pricing)
- `src/sections/`: home page sections, in page order
- `src/components/`: shared pieces (Button, Section, Navbar, ContactForm, ...)
- `src/demos/`: the three demo sites, lazy-loaded so the home page stays small

Anything left empty in the data files is hidden on the live site. In dev it shows up as a dashed TODO note instead.

## Notes

- The contact form has no backend. It builds the message and opens WhatsApp or email with it.
- The demo pages are `noindex`. Their WhatsApp buttons show a preview of the message instead of sending it.
- `vercel.json` rewrites every path to `index.html`, so links like `/demos/restaurant` still work after a refresh.

## TODO

- [ ] Prices
- [ ] Project links
- [ ] WorldQuant summary
- [ ] openSUSE talk title
- [ ] Real screenshots instead of the drawn project art
