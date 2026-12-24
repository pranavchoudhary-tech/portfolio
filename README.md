# Portfolio

My personal site. It covers my projects, my open source work, and the websites I build for local businesses. It's a single page built with React, Vite, Tailwind CSS v4 and Framer Motion.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Where things are

The content is all in `src/data/`, so most updates don't touch the components:

- `profile.js`: intro, education, contact links
- `projects.js`: featured and smaller projects
- `openSource.js`: merged PR counts and the PRs in the feed
- `experience.js`, `achievements.js`, `skills.js`
- `services.js`, `process.js`, `pricing.js`, `faq.js`

Sections are in `src/sections/` in page order, and shared pieces are in `src/components/`. Colours and fonts are at the top of `src/index.css`. Each section gets a tone (`tone-green`, `tone-sage`, `tone-pale` or plain white), and the cards, text and buttons inside pick up the right colours from it.

Anything left empty in the data files is hidden on the live site. In dev it shows up as a dashed TODO note instead.

## Notes

- The contact form has no backend. It puts the message together and opens WhatsApp (or email) with it. The pricing buttons preselect a package with `?package=<id>`.
- Screenshots are in `public/work/` as 16:10 AVIF files with a JPEG fallback. On a Mac:

  ```bash
  sips -s format avif -s formatOptions 62 shot.png --out public/work/name.avif
  sips -s format jpeg -s formatOptions 80 shot.png --out public/work/name.jpg
  ```

- Photos in `public/photos/` are from Unsplash and free to use: [cafe](https://unsplash.com/photos/m5D5dHWHfSk), [dosa](https://unsplash.com/photos/5oF7d_hPJG4), [coffee](https://unsplash.com/photos/g-zMHMFV79c), [paneer](https://unsplash.com/photos/vgTntT8PmIM), [shop](https://unsplash.com/photos/XftaE9DAJqE), [table](https://unsplash.com/photos/5JwBbnyZzfc), [bakery](https://unsplash.com/photos/go3DT3PpIw4).
- `public/preview.jpg` (1200x630) is the picture people see when the link is shared. Its tag in `index.html` has the full address, so change that if the site gets its own domain.
- `public/play/shadow-descent.html` is a copy of the game from the [Campfire-Hackathon](https://github.com/pranavchoudhary-tech/Campfire-Hackathon) repo. Copy it over again if the game changes.
- Netlify's free plan puts a badge in the bottom right corner. The footer, mobile menu and WhatsApp button leave room for it.
- Animations respect the reduced motion setting, and the PR feed can be paused.
- The build copies `index.html` to `dist/404.html`, so unknown URLs get a real 404 with the site's own page.

## Deploying

Netlify's free plan works, but Vercel's Hobby plan is for non-commercial use only. Use build command `npm run build` and publish directory `dist`.

## TODO

- [ ] Prices
- [ ] Photo
- [ ] Mini Drone: add it to `projects.js` once there is a repo, photo or video to link to
- [ ] WorldQuant summary
- [ ] openSUSE talk title
- [ ] A sitemap once there's a domain
