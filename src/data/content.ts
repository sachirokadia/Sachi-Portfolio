/**
 * ALL editable content lives here. Change text in this one file and the whole
 * site updates. Nothing else in src/ needs touching for copy changes.
 *
 * Placeholders: projects with `locked: true` render as a "LOCKED LEVEL" card
 * with a padlock instead of showing bracket text. To unlock one, fill in its
 * `tech` + `bullets` and set `locked: false`.
 */

export const GITHUB_USERNAME = 'sachirokadia';
export const EMAIL = 'sachi.rokadia23@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/sachi-rokadia-9348b8320/';

export const profile = {
  name: 'Sachi Rokadia',
  location: 'Vadodara, Gujarat, India',
  education:
    'B.Tech in Computer Science and Engineering, ITM (SLS) Baroda University, 2024-2028',
  tagline: 'B.Tech CSE Student | Full-Stack & AI Application Developer',
  lookingFor:
    'software development internships (full-stack, web developer, AI application developer roles)',
  about:
    "Hi, I'm Sachi, a B.Tech CSE student at ITM (SLS) Baroda University in Vadodara. I build full-stack web apps and AI-powered applications, often in hackathons, spanning civic tech, society management and web development. I'm looking for software development internships.",
};

/* ---------- skills: one character per category ---------- */
export interface SkillCategory {
  id: string;
  name: string;
  character: 'wizard' | 'artist' | 'engineer' | 'librarian' | 'robot';
  blurb: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    name: 'LANGUAGES',
    character: 'wizard',
    blurb: 'The spellbook. Everything I cast code with.',
    skills: ['TypeScript', 'JavaScript', 'PHP', 'Java'],
  },
  {
    id: 'frontend',
    name: 'FRONTEND',
    character: 'artist',
    blurb: 'The paintbox. What players actually see.',
    skills: ['React', 'Next.js'],
  },
  {
    id: 'backend',
    name: 'BACKEND',
    character: 'engineer',
    blurb: 'The engine room. APIs, auth and logic.',
    skills: ['Node.js', 'Express.js', 'Laravel', 'JWT Authentication'],
  },
  {
    id: 'databases',
    name: 'DATABASES',
    character: 'librarian',
    blurb: 'The archives. Every save file lives here.',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQLite', 'Prisma', 'Mongoose'],
  },
  {
    id: 'tools-ai',
    name: 'TOOLS & AI',
    character: 'robot',
    blurb: 'The power-ups. Shipping faster, reviewing like a human.',
    skills: [
      'GitHub',
      'PHPUnit',
      'OpenAI API',
      'Claude API',
      'AI-assisted development (Kiro, Lovable)',
    ],
  },
];

/* ---------- rules: how I work ---------- */
export const rules: string[] = [
  'Ship working demos, not slideware.',
  'AI-assisted development, human-reviewed.',
  'Claims I make, I can explain.',
];

/* ---------- projects = levels ---------- */
export interface Project {
  level: number;
  title: string;
  tech: string[];
  bullets: string[];
  /** full GitHub URL; the button is omitted when absent */
  github?: string;
  /** live demo URL; the button is omitted when absent */
  demo?: string;
  /** true -> rendered as a LOCKED LEVEL with a padlock */
  locked?: boolean;
}

export const projects: Project[] = [
  {
    level: 1,
    title: 'JanMind',
    tech: ['React', 'TypeScript'],
    bullets: [
      'Civic intelligence platform for citizen complaints with AI-powered analysis of government administration.',
      'Glassmorphism UI with an Indian civic visual language. Built for Smart India Hackathon; team cleared the college-level round.',
    ],
    github: 'https://github.com/Maher-Bhatt/Civic-Sathi',
    demo: 'https://janmind-public.vercel.app',
  },
  {
    level: 2,
    title: 'SocioTrack',
    tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    bullets: [
      'Residential society management system (complaints, technician assignment, notices and alerts) replacing WhatsApp coordination.',
      'JWT auth with bcrypt and role-based access for residents, administrators and technicians; built in a two-person team.',
    ],
  },
  {
    level: 3,
    title: 'FinGame',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'SQLite', 'Tailwind CSS'],
    bullets: [
      'Gamified personal finance tracker — turn saving money into an RPG-style quest.',
      'JWT auth, dashboard with daily budget, quest log and recent expenses, quests page with level map and badge hall of fame, weekly spending charts (Recharts); local SQLite database via Prisma.',
    ],
    github: 'https://github.com/sachirokadia/FinGame',
    demo: 'https://fingame-front.onrender.com/',
  },
  {
    level: 4,
    title: 'BookVault',
    tech: ['Laravel 10', 'PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    bullets: [
      'Library management system built as a capstone project for ITM (SLS) Baroda University.',
      'Handles books, categories, members and book issues/returns, with a dashboard and login; Bootstrap/jQuery front end with an "Emerald & Parchment" theme.',
    ],
    github: 'https://github.com/sachirokadia/BookVault',
  },
  {
    level: 5,
    title: 'SignSpeak-AI',
    tech: ['React', 'TypeScript', 'MediaPipe', 'ONNX Runtime'],
    bullets: [
      'Real-time sign-language-to-speech translator with a three-stage pipeline: MediaPipe neural net → custom 230KB ONNX gesture model (88.8% held-out accuracy) → geometric fallback rules, plus an 8-frame stability voting engine.',
      '14 gestures with English + Hindi phrases; self-hosted models, dark/light mode UI, live on Vercel.',
    ],
    github: 'https://github.com/sachirokadia/signspeak-ai',
    demo: 'https://signspeak-ai-sachirokadia23-3354s-projects.vercel.app',
  },
  {
    level: 6,
    title: 'StudyGen-AI',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Neon Postgres', 'Groq AI'],
    bullets: [
      'AI study companion combining flashcards, quizzes, summaries, PDF import, focus timer and AI-generated learning paths — MERN stack with Neon Postgres and Groq-powered generation.',
      'Renders live mermaid diagrams in explanations; shipped as a signed Android APK via Capacitor; live on Vercel.',
    ],
    github: 'https://github.com/sachirokadia/studygen-ai',
    demo: 'https://studygen-m6dbrrz0i-sachirokadia23-3354s-projects.vercel.app',
  },
];

/* ---------- achievements & certifications ---------- */
export interface Achievement {
  title: string;
  org: string;
  year: string;
  text: string;
  icon: 'trophy' | 'medal' | 'mushroom';
}

export const achievements: Achievement[] = [
  {
    title: "Smart India Hackathon '25",
    org: 'Government of India, Ministry of Education',
    year: '2025',
    text: 'Selected to compete in the national-level hackathon; worked in a multidisciplinary team on a real government/industry problem statement in a 36-hour sprint.',
    icon: 'trophy',
  },
  {
    title: "VCET Hackathon '25 \u2014 \u201cRace to the Future\u201d",
    org: 'Vadodara College of Engineering & Technology',
    year: '2025',
    text: 'Built a working prototype for a future-urban-challenges theme in a 24-hour hackathon.',
    icon: 'medal',
  },
  {
    title: "Smart India Hackathon '26",
    org: '',
    year: '2026',
    text: 'Cleared the college-level round with JanMind.',
    icon: 'mushroom',
  },
  {
    title: 'ShipIt Competition — 1st Prize',
    org: 'College-level',
    year: '',
    text: 'Won first prize in a college-level ShipIt competition — a git & GitHub workshop followed by a small build competition.',
    icon: 'trophy',
  },
];

export interface Certification {
  title: string;
  org: string;
  year: string;
}

export const certifications: Certification[] = [
  { title: 'Database Foundations', org: 'Oracle Academy', year: '2024' },
  { title: 'Java Fundamentals', org: 'Oracle Academy', year: '' },
];

/* ---------- quest log: education journey ---------- */
export const journey = [
  {
    year: '2024',
    text: 'Began B.Tech CSE at ITM (SLS) Baroda University; earned Database Foundations & Java Fundamentals (Oracle Academy).',
  },
  {
    year: '2025',
    text: "Competed at Smart India Hackathon '25 (national level) and VCET Hackathon '25 \u201cRace to the Future\u201d.",
  },
  {
    year: '2026',
    text: "Cleared the SIH '26 college-level round with JanMind.",
  },
];

/* ---------- degree XP bar: computed from today's date ---------- */
const DEGREE_START = new Date(2024, 6, 1); // July 2024
const DEGREE_END = new Date(2028, 5, 30); // June 2028

export function degreeProgress(now: Date = new Date()) {
  const total = DEGREE_END.getTime() - DEGREE_START.getTime();
  const done = now.getTime() - DEGREE_START.getTime();
  const pct = Math.round(Math.min(100, Math.max(0, (done / total) * 100)));
  const months =
    (now.getFullYear() - DEGREE_START.getFullYear()) * 12 +
    (now.getMonth() - DEGREE_START.getMonth());
  const year = Math.min(4, Math.max(1, Math.floor(months / 12) + 1));
  const sem = Math.min(8, Math.max(1, Math.floor(months / 6) + 1));
  return { pct, year, sem };
}
