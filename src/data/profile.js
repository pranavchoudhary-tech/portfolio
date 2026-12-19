// Empty strings are hidden on the live site (and flagged in dev).
export const profile = {
  name: 'Pranav Choudhary',
  initials: 'PC',
  role: 'Full-stack developer',
  location: 'Bangalore, India',

  // '' hides the badge
  availability: 'Taking on new projects',

  // square photo in /public, e.g. '/pranav.jpg' (initials until then)
  photo: '', // TODO

  education: {
    degree: 'B.Tech, Computer Science and Engineering (AI & ML)',
    college: 'Newton School of Technology, Bangalore',
    cgpa: '8.0/10',
    year: 'Second year · 3rd semester',
  },

  about: [
    "I'm a second-year B.Tech CSE (AI & ML) student at Newton School of Technology in Bangalore. Most of my time goes into building for the web: React and Next.js on the front end; Node.js, Express and FastAPI on the back end.",
    "A lot of that happens in open source. My pull requests have been reviewed and merged by the maintainers of CPython, pandas and openSUSE's Open Build Service, and in 2026 I spoke at the openSUSE Conference in Nuremberg. I also work as a Quantitative Research Consultant with WorldQuant.",
    'Now I bring the same care to websites for local businesses: restaurants, cafes, shops and hotels that want to look sharp online and hear from more customers.',
  ],

  interests: ['Open source', 'Hackathons', 'Competitive programming', 'Robotics'],

  contact: {
    email: 'pranav.nstblr@gmail.com',
    // digits only, with country code
    whatsapp: '919900511200',
    linkedin: 'https://www.linkedin.com/in/pranav-choudhary5112/',
    github: 'https://github.com/pranavchoudhary-tech',
  },
}
