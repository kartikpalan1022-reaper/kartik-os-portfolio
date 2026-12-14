// All portfolio content lives here. Edit this file to make the desktop yours.

export const profile = {
  name: 'Kartik Palan',
  role: 'Full-Stack Developer',
  handle: 'kartikpalan1022-reaper',
  company: 'Open to work',
  location: 'Mumbai, Maharashtra, India',
  phone: '+91 7304290868',
  email: 'kartikpalan1022@gmail.com',
  github: 'https://github.com/kartikpalan1022-reaper',
  linkedin: 'https://www.linkedin.com/in/kartik-palan',
  leetcode: 'https://leetcode.com/u/Kartik_Palan',
  portfolio: 'https://kartik-portfolio-green.vercel.app',
  photo: '/kartik-palan.webp',
  headline: 'I build full-stack web apps with React, TypeScript and Node.',
  summary:
    'Electronics and Telecommunication Engineering student. I build full-stack web apps with React, TypeScript, Node.js, Express and MongoDB. I have built and deployed full-stack apps for AI content generation, SEO analysis and restaurant reservations.',
  about: [
    'I am a final-year Electronics and Telecommunication Engineering student at IIIT Bhubaneswar. I work as a full-stack web developer with React, TypeScript, Node.js, Express and MongoDB.',
    'I built and deployed full-stack apps: an AI social media scheduler, an AI SEO analyser and a restaurant reservation platform. I wrote the REST APIs, the JWT and OAuth authentication, the database models and the React front ends.',
    'I also work with browser automation and AI APIs. Rank Pilot uses Playwright and Browserbase to read search results, and Google Gemini to score a site. I like work where the API and the interface must match.',
  ],
  stats: [
    { label: 'Live apps', value: '6' },
    { label: 'LeetCode problems', value: '100+' },
    { label: 'CGPA', value: '8.18' },
    { label: 'REST endpoints', value: '40+' },
  ],
  highlights: [
    { title: 'Full-stack ownership', detail: 'Data model, REST API, auth and the React front end, from one hand.' },
    { title: 'AI in the product', detail: 'Google Gemini for content and audits, wired to real user flows.' },
    { title: 'Shipped and live', detail: 'Each project is deployed on Vercel, with a live demo link.' },
  ],
};

export const education = [
  {
    school: 'International Institute of Information Technology, Bhubaneswar',
    degree: 'B.Tech, Electronics and Telecommunication Engineering',
    period: 'Aug 2023 — Aug 2027 (expected)',
    detail:
      'CGPA 8.18 / 10. Coursework: Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems.',
  },
  {
    school: 'Achievements',
    degree: 'LeetCode 100+ · Amazon ML Challenge 862nd',
    period: '2025 — 2026',
    detail:
      'Solved more than 100 problems on LeetCode across data structures and algorithms. Ranked 862nd in the Amazon ML Challenge with a model score of 0.98215.',
  },
];

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'code',
    blurb: 'The languages I write code in.',
    items: [
      { name: 'JavaScript', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'Python', level: 80 },
      { name: 'Java', level: 72 },
      { name: 'C++', level: 68 },
    ],
  },
  {
    id: 'frontend',
    title: 'Front end',
    icon: 'layout',
    blurb: 'Interfaces, routing and responsive layout.',
    items: [
      { name: 'React.js', level: 92 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Vite', level: 88 },
      { name: 'React Router', level: 86 },
      { name: 'Responsive web design', level: 88 },
    ],
  },
  {
    id: 'backend',
    title: 'Back end',
    icon: 'server',
    blurb: 'APIs, auth and async work.',
    items: [
      { name: 'Node.js + Express', level: 90 },
      { name: 'REST APIs', level: 88 },
      { name: 'API integration', level: 86 },
      { name: 'Asynchronous programming', level: 84 },
      { name: 'JWT / OAuth', level: 82 },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    blurb: 'Modelling, indexes and queries.',
    items: [
      { name: 'MongoDB', level: 88 },
      { name: 'Mongoose', level: 88 },
      { name: 'Database modelling', level: 84 },
      { name: 'Indexing', level: 78 },
      { name: 'PostgreSQL', level: 70 },
      { name: 'MySQL', level: 68 },
    ],
  },
  {
    id: 'ai',
    title: 'AI & automation',
    icon: 'sparkles',
    blurb: 'Models, browsers and scheduled jobs.',
    items: [
      { name: 'Google Gemini API', level: 86 },
      { name: 'Generative AI integration', level: 84 },
      { name: 'AI content generation', level: 84 },
      { name: 'Playwright', level: 78 },
      { name: 'Browserbase', level: 76 },
      { name: 'node-cron', level: 80 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & deployment',
    icon: 'wrench',
    blurb: 'Ship, test and debug.',
    items: [
      { name: 'Git + GitHub', level: 90 },
      { name: 'Vercel', level: 88 },
      { name: 'Postman', level: 88 },
      { name: 'Cloudinary', level: 80 },
      { name: 'Docker', level: 70 },
      { name: 'Stripe API', level: 72 },
    ],
  },
];

export const technologies = [
  'JavaScript', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'React Router',
  'Node.js', 'Express', 'REST APIs', 'MongoDB', 'Mongoose', 'PostgreSQL', 'MySQL',
  'JWT', 'OAuth', 'Google Gemini API', 'Stripe API', 'Playwright', 'Browserbase',
  'node-cron', 'Cloudinary', 'Docker', 'Git', 'Vercel', 'Postman', 'Python', 'Java', 'C++',
];

// priority 1 = shown first. These are the projects on the resume.
export const projects = [
  {
    id: 'social-scheduler',
    name: 'Social Scheduler',
    tagline: 'AI-powered social media scheduling platform',
    description:
      'A platform that writes post copy with Google Gemini, makes the images, connects social accounts and publishes the posts on a schedule.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Google Gemini API', 'Zernio'],
    year: '2026',
    period: 'Jul 2026 — Aug 2026',
    priority: 1,
    featured: true,
    github: 'https://github.com/kartikpalan1022-reaper/Social-Schedular',
    demo: 'https://social-scheduler-two-snowy.vercel.app/',
    features: [
      'AI Composer with Google Gemini across 5 tone presets and an image pipeline',
      'Zernio OAuth sync for Twitter, LinkedIn, Facebook and Instagram',
      'Scheduler that blocks a post until the needed accounts are linked',
      '13 REST endpoints, 5 MongoDB models, 6 frontend routes on a MERN + TypeScript stack',
    ],
  },
  {
    id: 'rank-pilot',
    name: 'Rank Pilot',
    tagline: 'AI-powered SEO analyser and rank tracker',
    description:
      'An audit engine that scores a site with Google Gemini, and browser automation that finds the rank of a keyword and the competitors on the page.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Google Gemini API', 'Playwright', 'Browserbase'],
    year: '2026',
    period: 'Jul 2026',
    priority: 2,
    featured: true,
    github: 'https://github.com/kartikpalan1022-reaper/SEO-Rank-Tracker',
    demo: 'https://seo-rank-tracker-front.vercel.app/',
    features: [
      'Scores a site in 4 categories against 11 SEO checks',
      '5 to 15 prioritised issues per scan, from 13 REST endpoints',
      'Playwright + Browserbase scans 5 result pages and 10 competitor domains',
      'Indexed MongoDB models with a compound unique index per user and keyword',
    ],
  },
  {
    id: 'quickdine',
    name: 'QuickDine',
    tagline: 'Full-stack restaurant reservation platform',
    description:
      'Customers book a table, owners approve it and admins watch the whole platform. Three roles, each with its own dashboard and its own data.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Cloudinary', 'Multer'],
    year: '2026',
    period: 'Jun 2026 — Jul 2026',
    priority: 3,
    featured: true,
    github: 'https://github.com/kartikpalan1022-reaper/QuickDine',
    demo: 'https://quick-dine-tan.vercel.app/',
    features: [
      '3-tier role access (customer, owner, admin) over 18 REST endpoints',
      '4-step booking flow: slot, booking, cancel, history',
      'Seat capacity check on every booking, so no table is sold twice',
      'Image upload pipeline with Multer and Cloudinary',
    ],
  },
  {
    id: 'food-del',
    name: 'Food Del',
    tagline: 'Food delivery app with Stripe checkout',
    description:
      'A MERN food delivery app. Users browse the menu, keep a cart, pay with Stripe and see their order history. Admins add food and move orders along.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Stripe', 'Multer'],
    year: '2026',
    period: '2026',
    priority: 4,
    featured: false,
    github: 'https://github.com/kartikpalan1022-reaper/Food-del',
    demo: 'https://food-del-sigma-nine.vercel.app/',
    features: [
      'JWT login, cart and order flows',
      'Stripe payment step at checkout',
      'Admin dashboard for food items and order status',
      'Image upload with Multer',
    ],
  },
  {
    id: 'wanderlust',
    name: 'WanderLust',
    tagline: 'Travel listing app (Airbnb style)',
    description:
      'Users list travel stays, add photos and leave reviews. It runs on Express with server-side templates, so each page comes from the server.',
    stack: ['Node.js', 'Express', 'MongoDB', 'EJS', 'Passport', 'Cloudinary'],
    year: '2025',
    period: '2025',
    priority: 5,
    featured: false,
    github: 'https://github.com/kartikpalan1022-reaper/WanderLust',
    demo: null,
    features: [
      'Create, edit and remove listings',
      'Session login with Passport',
      'Photo upload with Cloudinary',
      'Reviews with owner checks',
    ],
  },
  {
    id: 'puzzle',
    name: 'Sliding Puzzle',
    tagline: 'Browser puzzle game',
    description:
      'A small puzzle game in plain JavaScript. It shuffles the board, counts the moves and keeps a best score in the browser.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    year: '2026',
    period: '2026',
    priority: 6,
    featured: false,
    github: 'https://github.com/kartikpalan1022-reaper/Puzzle-main',
    demo: 'https://puzzle-main-rose.vercel.app/',
    features: ['Shuffle and solved check', 'Move counter and timer', 'Best score saved in the browser'],
  },
  {
    id: 'travel-planner',
    name: 'AI Travel Planner',
    tagline: 'Itinerary planner with an LLM and live search',
    description:
      'A Streamlit app that researches a destination and builds a day-by-day plan. It runs on GPT-4o or a local Llama model and can export the plan to a calendar file.',
    stack: ['Python', 'Streamlit', 'OpenAI API', 'SerpAPI', 'Ollama'],
    year: '2026',
    period: '2026',
    priority: 7,
    featured: false,
    github: null,
    demo: null,
    features: [
      'Plan by destination, days, style and budget',
      'Live travel data from SerpAPI',
      'Local model option with Ollama',
      'Itinerary export to an .ics calendar file',
    ],
  },
  {
    id: 'gas-iot',
    name: 'Gas Leak Detector',
    tagline: 'IoT gas monitor with a live dashboard',
    description:
      'An ESP8266 with an MQ2 gas sensor sends readings over MQTT. A Node server stores them in Firebase and the dashboard shows live values, a chart and alerts.',
    stack: ['Node.js', 'Express', 'MQTT', 'Firebase', 'ESP8266', 'C++'],
    year: '2026',
    period: '2026',
    priority: 8,
    featured: false,
    github: null,
    demo: null,
    features: [
      'ESP8266 + MQ2 sensor over MQTT',
      'Firebase Realtime Database listeners',
      'Live chart and alert threshold',
      'Email and password login on the dashboard',
    ],
  },
];

export const repos = [
  { name: 'Social-Schedular', description: 'AI social media scheduling platform.', language: 'TypeScript', languageColor: '#3178c6', link: 'https://github.com/kartikpalan1022-reaper/Social-Schedular' },
  { name: 'SEO-Rank-Tracker', description: 'AI SEO analyser and keyword rank tracker.', language: 'TypeScript', languageColor: '#3178c6', link: 'https://github.com/kartikpalan1022-reaper/SEO-Rank-Tracker' },
  { name: 'QuickDine', description: 'Restaurant reservations with three roles.', language: 'TypeScript', languageColor: '#3178c6', link: 'https://github.com/kartikpalan1022-reaper/QuickDine' },
  { name: 'Food-del', description: 'MERN food delivery app with Stripe.', language: 'JavaScript', languageColor: '#f1e05a', link: 'https://github.com/kartikpalan1022-reaper/Food-del' },
  { name: 'WanderLust', description: 'Travel listing app, Express and EJS.', language: 'EJS', languageColor: '#a91e50', link: 'https://github.com/kartikpalan1022-reaper/WanderLust' },
  { name: 'Puzzle-main', description: 'Browser sliding puzzle game.', language: 'JavaScript', languageColor: '#f1e05a', link: 'https://github.com/kartikpalan1022-reaper/Puzzle-main' },
];

export const resume = {
  file: 'Kartik-Palan-Resume.txt',
  summary:
    'Electronics and Telecommunication Engineering student specializing in full-stack web development (React, TypeScript, Node.js, Express.js, MongoDB). Built and deployed three full-stack applications covering AI-powered content generation, SEO analysis and restaurant reservations, with hands-on experience in REST API development, JWT/OAuth authentication and third-party integrations.',
  skills: [
    'Languages: JavaScript, TypeScript, Python, Java, C++',
    'Frontend: React.js, Vite, Tailwind CSS, React Router, responsive web development',
    'Backend: Node.js, Express.js, REST APIs, API integration, asynchronous programming',
    'Databases: MongoDB, Mongoose, PostgreSQL fundamentals, MySQL fundamentals, database modelling, indexing',
    'Auth and APIs: JWT, OAuth, Google Gemini API, Stripe API',
    'AI and automation: Generative AI integration, AI content generation, image generation, Playwright, Browserbase, node-cron',
    'Tools: Git, GitHub, Postman, Vercel, Cloudinary, Docker',
  ],
  achievements: [
    'Solved 100+ problems on LeetCode across data structures and algorithms — leetcode.com/u/Kartik_Palan',
    'Competed in the Amazon ML Challenge, ranked 862nd with a model score of 0.98215',
  ],
  education:
    'B.Tech in Electronics and Telecommunication Engineering, International Institute of Information Technology, Bhubaneswar, Aug 2023 — Aug 2027 (expected). CGPA 8.18 / 10. Coursework: Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems.',
};

export const wallpapers = [
  {
    id: 'bloom',
    name: 'Bloom',
    css:
      'radial-gradient(65% 65% at 78% 24%, rgba(56,189,248,0.55) 0%, rgba(56,189,248,0) 70%),' +
      'radial-gradient(55% 55% at 20% 78%, rgba(167,84,255,0.48) 0%, rgba(167,84,255,0) 72%),' +
      'radial-gradient(45% 45% at 52% 48%, rgba(59,130,246,0.4) 0%, rgba(59,130,246,0) 72%),' +
      'linear-gradient(140deg, #04101f 0%, #0a1930 52%, #12163a 100%)',
    swatch: 'linear-gradient(135deg, #0a1930, #2f8fd8 60%, #a754ff)',
  },
  {
    id: 'aurora',
    name: 'Aurora',
    css:
      'radial-gradient(60% 50% at 15% 20%, rgba(45,212,191,0.45) 0%, rgba(45,212,191,0) 70%),' +
      'radial-gradient(55% 60% at 85% 30%, rgba(96,165,250,0.42) 0%, rgba(96,165,250,0) 70%),' +
      'radial-gradient(60% 60% at 50% 100%, rgba(129,140,248,0.4) 0%, rgba(129,140,248,0) 72%),' +
      'linear-gradient(160deg, #061a1b 0%, #0a1f2c 55%, #101a33 100%)',
    swatch: 'linear-gradient(135deg, #061a1b, #2dd4bf 55%, #818cf8)',
  },
  {
    id: 'dusk',
    name: 'Dusk',
    css:
      'radial-gradient(60% 55% at 80% 78%, rgba(251,146,60,0.42) 0%, rgba(251,146,60,0) 70%),' +
      'radial-gradient(65% 65% at 25% 22%, rgba(190,24,93,0.44) 0%, rgba(190,24,93,0) 72%),' +
      'radial-gradient(50% 50% at 50% 55%, rgba(124,58,237,0.35) 0%, rgba(124,58,237,0) 70%),' +
      'linear-gradient(150deg, #1a0b1f 0%, #2a1030 50%, #3a1424 100%)',
    swatch: 'linear-gradient(135deg, #1a0b1f, #be185d 55%, #fb923c)',
  },
  {
    id: 'slate',
    name: 'Slate',
    css:
      'radial-gradient(70% 60% at 70% 20%, rgba(148,163,184,0.22) 0%, rgba(148,163,184,0) 70%),' +
      'radial-gradient(60% 60% at 20% 80%, rgba(148,163,184,0.16) 0%, rgba(148,163,184,0) 72%),' +
      'linear-gradient(160deg, #0c0f14 0%, #141922 55%, #0e1218 100%)',
    swatch: 'linear-gradient(135deg, #0c0f14, #334155 60%, #94a3b8)',
  },
];
