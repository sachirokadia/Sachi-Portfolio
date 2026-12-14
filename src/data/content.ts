/**
 * Portfolio content: types + bundled fallback copy.
 *
 * The live site fetches the editable copy from public/content.json in the
 * GitHub repo (edited through the admin portal at #/admin) and swaps it in
 * when it loads. If that fetch ever fails or returns something invalid,
 * the bundled fallback below is used — the site can never go blank.
 */

export const CONTENT_URL =
  'https://raw.githubusercontent.com/sachirokadia/Sachi-Portfolio/main/public/content.json';

/* ---------- types ---------- */
export interface Contact {
  githubUsername: string;
  email: string;
  linkedinUrl: string;
}

export interface Profile {
  name: string;
  location: string;
  education: string;
  tagline: string;
  lookingFor: string;
  about: string;
}

/* skills: one character per category */
export interface SkillCategory {
  id: string;
  name: string;
  character: 'wizard' | 'artist' | 'engineer' | 'librarian' | 'robot';
  blurb: string;
  skills: string[];
}

/* projects = levels (level number comes from position in the list) */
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

export interface Achievement {
  title: string;
  org: string;
  year: string;
  text: string;
  icon: 'trophy' | 'medal' | 'mushroom';
}

export interface Certification {
  title: string;
  org: string;
  year: string;
}

export interface JourneyEntry {
  year: string;
  text: string;
}

export interface ContentData {
  contact: Contact;
  profile: Profile;
  skillCategories: SkillCategory[];
  rules: string[];
  projects: Omit<Project, 'level'>[];
  achievements: Achievement[];
  certifications: Certification[];
  journey: JourneyEntry[];
}

/** Shape check so a bad edit can never break the live site. */
export function isContentData(x: unknown): x is ContentData {
  if (!x || typeof x !== 'object') return false;
  const d = x as Record<string, unknown>;
  const isObj = (v: unknown) => !!v && typeof v === 'object' && !Array.isArray(v);
  if (!isObj(d.contact) || !isObj(d.profile)) return false;
  const arrays = ['skillCategories', 'rules', 'projects', 'achievements', 'certifications', 'journey'];
  for (const k of arrays) if (!Array.isArray(d[k])) return false;
  const projects = d.projects as unknown[];
  if (projects.length === 0) return false;
  return projects.every(
    (p) => isObj(p) && typeof (p as Record<string, unknown>).title === 'string',
  );
}

/* ---------- bundled fallback (mirrors public/content.json) ---------- */
export const fallbackContent: ContentData = {
  contact: {
    githubUsername: 'sachirokadia',
    email: 'sachi.rokadia23@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/sachi-rokadia-9348b8320/',
  },
  profile: {
    name: 'Sachi Rokadia',
    location: 'Vadodara, Gujarat, India',
    education:
      'B.Tech in Computer Science and Engineering, ITM (SLS) Baroda University, 2024-2028',
    tagline: 'B.Tech CSE Student | Full-Stack & AI Application Developer',
    lookingFor:
      'software development internships (full-stack, web developer, AI application developer roles)',
    about:
      "Hi, I'm Sachi, a B.Tech CSE student at ITM (SLS) Baroda University in Vadodara. I build full-stack web apps and AI-powered applications, often in hackathons, spanning civic tech, society management and web development. I'm looking for software development internships.",
  },
  skillCategories: [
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
  ],
  rules: [
    'Ship working demos, not slideware.',
    'AI-assisted development, human-reviewed.',
    'Claims I make, I can explain.',
  ],
  projects: [
    {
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
      title: 'StudyGen-AI',
      tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Neon Postgres', 'Groq AI'],
      bullets: [
        'AI study companion combining flashcards, quizzes, summaries, PDF import, focus timer and AI-generated learning paths — MERN stack with Neon Postgres and Groq-powered generation.',
        'Renders live mermaid diagrams in explanations; shipped as a signed Android APK via Capacitor; live on Vercel.',
      ],
      github: 'https://github.com/sachirokadia/studygen-ai',
      demo: 'https://studygen-ai-sachirokadia23-3354s-projects.vercel.app',
    },
    {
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
      title: 'SocioTrack',
      tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
      bullets: [
        'Residential society management system (complaints, technician assignment, notices and alerts) replacing WhatsApp coordination.',
        'JWT auth with bcrypt and role-based access for residents, administrators and technicians; built in a two-person team.',
      ],
    },
    {
      title: 'BookVault',
      tech: ['Laravel 10', 'PHP', 'MySQL', 'Bootstrap', 'jQuery'],
      bullets: [
        'Library management system built as a capstone project for ITM (SLS) Baroda University.',
        'Handles books, categories, members and book issues/returns, with a dashboard and login; Bootstrap/jQuery front end with an "Emerald & Parchment" theme.',
      ],
      github: 'https://github.com/sachirokadia/BookVault',
    },
  ],
  achievements: [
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
  ],
  certifications: [
    { title: 'Database Foundations', org: 'Oracle Academy', year: '2024' },
    { title: 'Java Fundamentals', org: 'Oracle Academy', year: '' },
  ],
  journey: [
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
  ],
};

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
