import { profile } from './portfolio';

// The resume exactly as written, with only the portfolio link changed
// to the current site.
export const resumeDoc = {
  name: 'KARTIK PALAN',
  location: 'Mumbai, Maharashtra',
  phone: '+91 7304290868',
  email: 'kartikpalan1022@gmail.com',
  linkedin: 'linkedin.com/in/kartik-palan',
  github: 'github.com/kartikpalan1022-reaper',
  portfolio: profile.portfolio.replace('https://', ''),
  summary:
    'Electronics & Telecommunication Engineering student specializing in full-stack web development (React, TypeScript, Node.js, Express.js, MongoDB). Built and deployed three full-stack applications covering AI-powered content generation, SEO analysis, and restaurant reservations, with hands-on experience in REST API development, JWT/OAuth authentication, and third-party integrations.',
  skills: [
    ['Languages', 'JavaScript, TypeScript, Python, Java, C++'],
    ['Frontend', 'React.js, Vite, Tailwind CSS, React Router, responsive web development'],
    ['Backend', 'Node.js, Express.js, REST APIs, API integration, asynchronous programming'],
    [
      'Databases',
      'MongoDB, Mongoose, PostgreSQL fundamentals, MySQL fundamentals, database modeling, indexing',
    ],
    ['Authentication & APIs', 'JWT, OAuth, Google Gemini API, Stripe API'],
    [
      'AI & Automation',
      'Generative AI API integration, AI content generation, image-generation workflows, Playwright, Browserbase, node-cron',
    ],
    ['Tools & Deployment', 'Git, GitHub, Postman, Vercel, Cloudinary, Docker'],
  ],
  projects: [
    {
      name: 'Social Scheduler — AI-Powered Social Media Scheduling Platform',
      period: 'Jul 2026 – Aug 2026',
      stack:
        'React, TypeScript, Node.js, Express.js, MongoDB, JWT, Google Gemini API, Zernio (OAuth)',
      demo: 'social-scheduler-two-snowy.vercel.app',
      demoUrl: 'https://social-scheduler-two-snowy.vercel.app/',
      bullets: [
        'Engineered an AI Composer combining Google Gemini for post copy across 5 tone presets with an image-generation pipeline for visuals, cutting content creation to a single guided flow',
        "Integrated Zernio's OAuth aggregation platform to connect and sync accounts across 4 social platforms (Twitter, LinkedIn, Facebook, Instagram), configuring a post scheduler that blocks submission until required accounts are linked — eliminating failed or duplicate scheduled posts",
        'Architected a MERN + TypeScript stack across 13 REST API endpoints, 5 MongoDB models, and 6 frontend routes, structuring the app into 4 independently maintainable modules (auth, accounts, AI generation, scheduling), validated via Postman-based manual testing and deployed through a Git-integrated CI/CD pipeline on Vercel',
      ],
    },
    {
      name: 'Rank Pilot — AI-Powered SEO Analyzer & Rank Tracker',
      period: 'Jul 2026',
      stack:
        'React, TypeScript, Node.js, Express.js, MongoDB, Google Gemini API, Playwright, Browserbase, node-cron',
      demo: 'seo-rank-tracker-front.vercel.app',
      demoUrl: 'https://seo-rank-tracker-front.vercel.app/',
      bullets: [
        'Directed the end-to-end design and delivery of an AI-driven audit engine (Google Gemini API) scoring sites across 4 categories against 11 built-in SEO checks, generating 5–15 prioritized issues per scan through 13 REST API endpoints',
        'Automated 2 independent Playwright + Browserbase workflows — on-page SEO scraping and Google rank tracking — scanning up to 5 result pages and capturing up to 10 competitor domains per keyword, refreshed daily via a scheduled node-cron job',
        'Designed a MongoDB data layer across 3 models with indexed, time-series-style schemas and a compound unique index per user/keyword/domain, backed by JWT-secured authentication and verified via Postman testing for isolated, per-user analysis history',
      ],
    },
    {
      name: 'QuickDine — Full-Stack Restaurant Reservation Platform',
      period: 'Jun 2026 – Jul 2026',
      stack: 'React, TypeScript, Node.js, Express.js, MongoDB, JWT, Cloudinary',
      demo: 'quick-dine-tan.vercel.app',
      demoUrl: 'https://quick-dine-tan.vercel.app/',
      bullets: [
        'Designed and implemented a 3-tier role-based access control system (customer, restaurant owner, admin) with JWT authentication across 18 REST API endpoints and 3 MongoDB models, ensuring each role only accesses its own authorized data',
        'Built an image upload pipeline (Multer + Cloudinary) and a 4-step reservation workflow — slot selection, booking, cancellation, history — validated against live seat-capacity checks across 6 seeded restaurant listings, preventing overbooking',
        'Developed 2 dedicated dashboards (owner, admin) for reservation approval and platform-wide booking oversight, letting operators manage capacity without engineering support',
      ],
    },
  ],
  achievements: [
    'Solved 100+ problems on LeetCode across data structures and algorithms — leetcode.com/u/Kartik_Palan',
    'Competed in the Amazon ML Challenge, ranking 862nd with a model score of 0.98215',
  ],
  education: {
    school: 'International Institute of Information Technology, Bhubaneswar',
    degree:
      'Bachelor of Technology in Electronics and Telecommunication Engineering | Aug 2023 – Aug 2027 (Expected) | CGPA: 8.18/10',
    coursework:
      'Relevant Coursework: Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems',
  },
};
