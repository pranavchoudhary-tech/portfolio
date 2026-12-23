// Screenshots go in public/work as .avif + .jpg (16:10, e.g. 1440x900). Empty links are hidden.
export const featuredProjects = [
  {
    id: 'railblock-ai',
    title: 'RailBlock-AI',
    category: 'Railway maintenance planner',
    context: 'Team project · Smart India Hackathon 2026 problem SIH26027',
    summary:
      'Three railway departments book track maintenance separately, so the same line can close several times a day. RailBlock-AI groups their requests into shared maintenance windows and plans them on a live dashboard.',
    contribution: '20 merged pull requests',
    built: [
      'Interactive 24-hour Gantt chart of the joint maintenance blocks',
      'Zoomable track map with a station inspector and live train markers',
      'Simulation clock, approval flow and an audit log',
      'PDF and Excel export, and unit tests for the optimiser and API',
    ],
    stack: ['Python', 'JavaScript', 'Tailwind CSS', 'REST API'],
    image: {
      src: '/work/railblock',
      width: 1440,
      height: 900,
      alt: 'RailBlock-AI dashboard: separate maintenance requests on the left, merged joint maintenance windows on the right.',
    },
    live: 'https://rail-block-ai.vercel.app',
    repo: 'https://github.com/Dotify71/RailBlock-AI',
    glow: '#38bdf8', // glow behind the card
  },
  {
    id: 'krishi-sankalp',
    title: 'Krishi Sankalp',
    category: 'Smart farming assistant',
    context: 'Team project · Smart India Hackathon 2025',
    summary:
      'An installable web app that gives farmers crop recommendations for their land and season, live weather and market prices, and plant disease diagnosis, in several Indian languages.',
    contribution: '41 merged pull requests',
    built: [
      'An AI-powered marketplace where farmers and buyers post offers and demands',
      'Photo posts in the community forum, plus Marathi, Gujarati and Bengali translations',
      'Security fixes: stored XSS, rate limits, and token checks for Google sign-in',
      'Faster statistics with SQL aggregation, and an offline cache that updates properly',
    ],
    stack: ['FastAPI', 'SQLAlchemy', 'JavaScript', 'PWA'],
    image: {
      src: '/work/krishi',
      width: 1120,
      height: 700,
      alt: "Krishi Sankalp sign-in screen, describing it as India's AI-powered farming assistant.",
    },
    live: 'https://krishisankalp.onrender.com/',
    liveNote: 'Free hosting: it can take a minute to wake up, then asks you to sign in with Google.',
    repo: 'https://github.com/Dotify71/KrishiSankalp',
    glow: '#22c55e',
  },
  {
    id: 'spendlens',
    title: 'SpendLens',
    category: 'AI spend audit tool',
    context: 'Solo project · internship assignment for Credex',
    summary:
      "Startup teams list the AI tools they pay for and get an instant breakdown of where they're overspending, with a plan to cut costs. The audit runs on clear rules; AI only writes the summary.",
    contribution: 'Designed and built end to end',
    built: [
      'A rules-based audit engine that is easy to test and explain',
      'A shareable results page with its own link preview for every audit',
      'Email asked for only after the results are shown',
      'Falls back to in-memory storage, so demos work without a database',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Claude API', 'Resend'],
    image: {
      src: '/work/spendlens',
      width: 1440,
      height: 900,
      alt: 'SpendLens landing page with the headline "Stop overpaying for AI tools".',
    },
    live: 'https://spendlens-cyan.vercel.app',
    repo: 'https://github.com/pranavchoudhary-tech/spendlens',
    glow: '#2dd4bf',
  },
]

export const moreProjects = [
  {
    id: 'villagers-hub',
    title: "Villager's Hub",
    category: 'Food delivery website',
    summary: 'The front end of a food delivery site: my first-semester project at Newton School of Technology.',
    stack: ['HTML', 'CSS'],
    image: { src: '/work/villagers', width: 1440, height: 900, alt: "Villager's Hub home page: Enjoy Your Delicious Food." },
    live: 'https://villager-s-hub.vercel.app',
    repo: 'https://github.com/pranavchoudhary-tech/Villager-s-Hub',
  },
  {
    id: 'shadow-descent',
    title: 'Shadow Descent',
    category: 'Browser game',
    summary:
      'Escape across the city, clear an underground arena, then fight your own shadow. Built for a 24-hour hackathon. You need a keyboard to play.',
    stack: ['JavaScript', 'Canvas'],
    image: {
      src: '/work/shadow-descent',
      width: 1152,
      height: 720,
      alt: 'Shadow Descent: the player leaps over a city street past two shadow enemies.',
    },
    live: '/play/shadow-descent.html',
    liveLabel: 'Play the game',
    repo: 'https://github.com/pranavchoudhary-tech/Campfire-Hackathon',
  },
  {
    id: 'ai-tutor',
    title: 'AI Tutor',
    category: 'AI study assistant',
    summary:
      'Upload a chapter as a PDF, ask a question, and get a short answer with page references and a matching diagram. It runs on your own computer, with no paid APIs.',
    stack: ['Python', 'FastAPI', 'Ollama'],
    image: {
      src: '/work/ai-tutor',
      width: 800,
      height: 500,
      alt: 'AI Tutor answering "How do we produce human voice?" with a vocal cords diagram and page sources.',
    },
    live: '/work/ai-tutor-demo.mp4',
    liveLabel: 'Watch the demo',
    repo: 'https://github.com/pranavchoudhary-tech/ai-tutor-rag',
  },
]
