// Screenshots go in public/work as .avif + .jpg (16:10, e.g. 1440x900). Empty links are hidden.
export const featuredProjects = [
  {
    id: 'spendlens',
    title: 'SpendLens',
    category: 'AI spend audit tool',
    context: 'Solo project · internship assignment for Credex',
    summary:
      "Startup teams list the AI tools they pay for and get an instant breakdown of where they're overspending, with a plan to cut costs. The audit runs on clear rules; AI only writes the summary.",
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
