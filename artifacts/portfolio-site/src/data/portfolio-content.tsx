import type { ComponentType, ReactNode } from 'react';
import {
  SiCloudflare,
  SiFastapi,
  SiGo,
  SiJavascript,
  SiLeetcode,
  SiNeon,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPeerlist,
  SiPostgresql,
  SiPydantic,
  SiPython,
  SiReact,
  SiRender,
  SiScikitlearn,
  SiSqlalchemy,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si';
import { FaBrain, FaCode, FaDev, FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { MatplotlibIcon, SeabornIcon } from '@/components/BrandIcons';

/* Project screenshots: lossless WebP builds of the supplied attached_assets
   PNGs (pixel-identical, full 1901px width, ~2.6x smaller) that Vite
   fingerprints and bundles. */
import lumenShot1 from '@assets/lumen-screenshot-1.webp';
import lumenShot2 from '@assets/lumen-screenshot-2.webp';
import lumenShot3 from '@assets/lumen-screenshot-3.webp';
import lumenShot4 from '@assets/lumen-screenshot-4.webp';
import lumenShot5 from '@assets/lumen-screenshot-5.webp';
import manabiShot1 from '@assets/manabi-screenshot-1.webp';
import manabiShot2 from '@assets/manabi-screenshot-2.webp';
import manabiShot3 from '@assets/manabi-screenshot-3.webp';
import manabiShot4 from '@assets/manabi-screenshot-4.webp';
import astroShot1 from '@assets/astro-screenshot-1.webp';
import astroShot2 from '@assets/astro-screenshot-2.webp';
import astroShot3 from '@assets/astro-screenshot-3.webp';
import astroShot4 from '@assets/astro-screenshot-4.webp';
import daybookShot1 from '@assets/daybook-screenshot-1.webp';
import daybookShot2 from '@assets/daybook-screenshot-2.webp';
import daybookShot3 from '@assets/daybook-screenshot-3.webp';
import daybookShot4 from '@assets/daybook-screenshot-4.webp';

/**
 * All static portfolio content lives here; the section components in
 * src/App.tsx only render it. Icon components are referenced (not string
 * names) so the data stays tree-shakeable and type-safe.
 */

export interface SocialLink {
  label: string;
  href: string;
  Icon: ComponentType<{ size?: number }>;
  testId: string;
  color: string;
  /** Shown again in the contact section's "Elsewhere" list. */
  contact?: boolean;
}

export interface Project {
  number: string;
  name: string;
  badge?: string;
  description: string;
  stack: string[];
  accent: string;
  url: string;
  github: string;
  details: string[];
  capabilities: string[];
  images: string[];
}

export interface SkillGroup {
  title: string;
  items: Array<{ name: string; Icon: ComponentType<{ size?: number; className?: string }> }>;
}

export interface ExperienceEntry {
  date: string;
  role: string;
  description: ReactNode;
}

export interface Achievement {
  key: string;
  title: ReactNode;
  detail: ReactNode;
}

export const CONTACT_INBOX = 'piyush.intech@gmail.com';

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/PIYUSH-NEXTGEN', Icon: FaGithub, testId: 'link-nav-github', color: '#24292e' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/piyush-baraskar-994ab6337', Icon: FaLinkedin, testId: 'link-nav-linkedin', color: '#0077b5', contact: true },
  { label: 'X (Twitter)', href: 'https://x.com/Piyush_NextGen', Icon: FaXTwitter, testId: 'link-nav-x', color: '#000000', contact: true },
  { label: 'Peerlist', href: 'https://peerlist.io/piyush_nextgen', Icon: SiPeerlist, testId: 'link-nav-peerlist', color: '#00aa45' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Piyush_NextGen/', Icon: SiLeetcode, testId: 'link-nav-leetcode', color: '#ffa116' },
  { label: 'dev.to', href: 'https://dev.to/piyushnextgen', Icon: FaDev, testId: 'link-nav-devto', color: '#000000' },
];

export const projects: Project[] = [
  {
    number: '01',
    name: 'MANABI',
    badge: '3000+ users',
    description: 'A platform that helps developers find their next project.',
    stack: ['Python 68.1%', 'TypeScript 30.2%', 'CSS 1.2%', 'JavaScript 0.4%', 'HTML 0.1%'],
    accent: 'coral',
    url: 'https://manabi.is-a.software/',
    github: 'https://github.com/PIYUSH-NEXTGEN/Manabi',
    details: [
      'Cut the time googling and asking ai for projects ideas',
      'It helps you find good quality project ideas for hackathons/learning/resume and you can even submit your repo and show your work to everyone',
      'Open for sponsorships and collaborations DM if interested',
    ],
    capabilities: [],
    images: [manabiShot1, manabiShot2, manabiShot3, manabiShot4],
  },
  {
    number: '02',
    name: 'ASTRO CHRONOSCOPE',
    badge: 'NASA HACKATHON SOFTWARE',
    description: 'A time-domain astronomical investigation platform for SPHEREx observations retrieved through NASA/IPAC IRSA.',
    stack: ['Python 55.7%', 'TypeScript 31.5%', 'Jupyter Notebook 12.6%'],
    accent: 'gold',
    url: 'https://astrochronoscope.pages.dev/',
    github: 'https://github.com/PIYUSH-NEXTGEN/AstroChronoscope',
    details: [
      '**AstroChronoscope** is a time-domain astronomical investigation platform for **SPHEREx** observations retrieved through **NASA/IPAC IRSA**. It queries multi-epoch archive observations, retrieves FITS cutouts, validates astrometric WCS solutions, performs differential image subtraction, extracts light curves, analyzes spectra, and cross-matches with **Gaia DR3**.',
    ],
    capabilities: [
      '**Observation Discovery:** Query SPHEREx observations via IRSA SIA2 cone search with metadata mapping and multi-epoch timeline generation.',
      '**FITS Processing:** Retrieve cutouts, extract celestial WCS solutions, and inspect HDU statistics, data flags, and PSF metrics.',
      '**Differential Image Analysis:** Re-project multi-epoch images onto a common sky grid and compute difference images with variance propagation.',
      '**Time-Domain Analysis:** Source detection, circular aperture photometry, and multi-epoch light curve generation.',
      '**Spectrophotometry:** 1D spectral cube extraction and cross-epoch spectral comparison with correlation and residual analysis.',
      '**Gaia DR3 Integration:** Cone search and astrometric cross-matching with proper motion propagation.',
      "**Benchmark Target Presets:** One-click configuration for NASA benchmark targets: Barnard's Star, Epsilon Indi B, WISE 0855-0714, RW Aurigae, and R Draconis.",
      '**Synchronous Operation Monitor:** Real-time lifecycle tracking of backend API requests with duration measurement and failure diagnostics.',
    ],
    images: [astroShot1, astroShot2, astroShot3, astroShot4],
  },
  {
    number: '03',
    name: 'DAYBOOK',
    description: 'A private AI journal that learns your habits, finds patterns, and helps you improve, powered by a local LLM with your data staying on-device.',
    stack: ['TypeScript 98.5%', 'CSS 1.2%'],
    accent: 'blue',
    url: 'https://daybook-bioo.onrender.com/',
    github: 'https://github.com/PIYUSH-NEXTGEN/Daybook',
    details: [
      '**DayBook** is built around a few simple habits that turn into something useful over time.',
      '**Write a page a day.** Each date has one journal entry with a topic, a mood, weather, a location, and free-form writing in a rich text editor.',
      '**Set goals next to your writing.** Goals belong to a specific date, so you can look back and see what you actually meant to do, next to what you ended up writing about.',
      '**Get a real reflection, not a guess.** Ask DayBook a question in plain language. It reads your recent entries, goals, and profile, then answers using only what is actually in your journal.',
      '**Let DayBook remember things.** The AI can suggest a memory worth keeping, such as the fact that you sleep badly before exam weeks. You approve or dismiss every suggestion, so nothing is remembered without your say so.',
      '**Watch your streak.** A streak counts consecutive days with an entry, ending today. It resets honestly instead of being generous with the dates.',
      '**Keep one image per entry.** Each journal page can hold a single photo. You can upload one or paste one from your clipboard. It is stored as a real file on your disk, and it comes back when you reopen that date.',
      '**Read back your quotes.** Every entry gets a quote. Save the ones that land and find them later in your Library.',
    ],
    capabilities: [],
    images: [daybookShot1, daybookShot2, daybookShot3, daybookShot4],
  },
  {
    number: '04',
    name: 'LUMEN',
    description: 'A command-line and API-based image analysis tool for quality metrics, channel statistics, dominant colours, and exact-hash duplicate detection.',
    stack: ['Python', 'NumPy', 'Pandas', 'Pillow', 'Pydantic', 'Typer', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'React + Vite', 'pytest'],
    accent: 'blue',
    url: 'https://lumen-image-analyzer.vercel.app/',
    github: 'https://github.com/PIYUSH-NEXTGEN/LUMEN',
    details: [
      '**LUMEN** is a full-stack image analysis platform that processes images through a unified Python pipeline to extract **quality, statistical, color, exposure, and duplicate-detection insights**. It evolved from a CLI tool into a complete system with a **FastAPI REST API, PostgreSQL persistence, and React dashboard** for interactive analysis and history.',
    ],
    capabilities: [
      'Performs brightness, contrast, sharpness, colorfulness, entropy, exposure, dominant-color, channel statistics, and histogram analysis, with **SHA-256 exact duplicate detection**.',
      'Supports searchable image history, detailed reports, side-by-side comparisons, **CSV/JSON exports**, and parallel folder processing using multiple CPU processes.',
      'Includes **API authentication, validation, rate limiting, automated testing**, and a modular architecture separating processing, API, database, and frontend layers.',
    ],
    images: [lumenShot1, lumenShot2, lumenShot3, lumenShot4, lumenShot5],
  },
];

/* Reserved card slots — kept in the grid but empty until the next project ships. */
export const emptyProjectSlots = 0;

export const skills: SkillGroup[] = [
  {
    title: 'Programming Languages',
    items: [
      { name: 'Python', Icon: SiPython },
      { name: 'Go', Icon: SiGo },
      { name: 'JavaScript', Icon: SiJavascript },
      { name: 'TypeScript', Icon: SiTypescript },
      { name: 'SQL', Icon: FaCode },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React', Icon: SiReact },
      { name: 'Vite', Icon: SiVite },
      { name: 'Tailwind CSS', Icon: SiTailwindcss },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'FastAPI', Icon: SiFastapi },
      { name: 'Node.js', Icon: SiNodedotjs },
      { name: 'Pydantic', Icon: SiPydantic },
    ],
  },
  {
    title: 'Databases & ORM',
    items: [
      { name: 'PostgreSQL', Icon: SiPostgresql },
      { name: 'SQLite', Icon: SiSqlite },
      { name: 'SQLAlchemy', Icon: SiSqlalchemy },
    ],
  },
  {
    title: 'AI / ML',
    items: [
      { name: 'scikit-learn', Icon: SiScikitlearn },
      { name: 'TensorFlow', Icon: SiTensorflow },
      { name: 'Supervised & Unsupervised Learning', Icon: FaBrain },
      { name: 'NumPy', Icon: SiNumpy },
      { name: 'Pandas', Icon: SiPandas },
      { name: 'Matplotlib', Icon: MatplotlibIcon },
      { name: 'Seaborn', Icon: SeabornIcon },
    ],
  },
  {
    title: 'DevOps & Deployment',
    items: [
      { name: 'Render', Icon: SiRender },
      { name: 'Vercel', Icon: SiVercel },
      { name: 'Neon DB', Icon: SiNeon },
      { name: 'Supabase', Icon: SiSupabase },
      { name: 'Cloudflare', Icon: SiCloudflare },
    ],
  },
];

export const education: ExperienceEntry[] = [
  {
    date: '2025 — 2029',
    role: 'B.Tech in Computer Science',
    description: <>Technocrats Institute of Technology</>,
  },
];

export const experience: ExperienceEntry[] = [
  {
    date: '2025 — Present',
    role: 'Independent Developer',
    description: <>Building at the intersection of machine learning, backend engineering, and UI/UX design. Shipping end-to-end full stack software across ML, APIs, databases, and beautiful user interfaces.</>,
  },
  {
    date: '2025 — Present',
    role: 'Founder & Lead, Nextgen Programmers',
    description: <>Built and lead a worldwide programming community of <strong className="font-semibold">700+ active members</strong>, creating a space for developers to learn, collaborate, and grow together.</>,
  },
];

export const achievements: Achievement[] = [
  { key: 'community-lead', title: 'Community Lead', detail: <>Founded and lead a programming community where curious builders learn, collaborate, and build together.</> },
  {
    key: 'hackathon-finalist',
    title: <><span className="font-sans">3×</span> Hackathon Finalist</>,
    detail: <>Reached the finals in three hackathons, building and presenting technical solutions under competitive constraints.</>,
  },
  {
    key: 'gssoc-2026',
    title: <>Top <span className="font-sans">4%</span> · GSSOC <span className="font-sans">2026</span></>,
    detail: <>Ranked <strong className="font-semibold">2,525th among 47,951 participants</strong>, placing in the top 4% of contributors.</>,
  },
];

/* Friends' portfolios — a small circle each, shown just above the contact
   band. `image` is a file name in public/; without one the circle shows a
   monogram (`initial`) so a new friend needs no artwork. */
export type FriendEntry = {
  name: string;
  site: string;
  href: string;
  image?: string;
  /** Shown instead of a monogram when the friend has no artwork file. */
  icon?: 'github' | 'code';
  initial: string;
  accent: string;
};

export const friends: FriendEntry[] = [
  {
    name: '0xna',
    site: '0xna.is-a.dev',
    href: 'https://0xna.is-a.dev/',
    image: 'friend-0xna.png',
    initial: '0',
    accent: '#c84d3d',
  },
  {
    name: 'Animesh',
    site: 'animesh.pages.dev',
    href: 'https://animesh.pages.dev/',
    initial: 'A',
    accent: '#3f6f7d',
  },
  {
    name: 'Ranveer',
    site: '@ranveerminhas0',
    href: 'https://github.com/ranveerminhas0',
    image: 'friend3.jpg',
    initial: 'R',
    accent: '#4c6b8a',
  },
  {
    name: 'Mokshon',
    site: '@MokshonWork',
    href: 'https://github.com/MokshonWork',
    image: 'friend4.jpg',
    initial: 'M',
    accent: '#7c6a58',
  },
  {
    name: 'Divyansh',
    site: 'divyansh.dev.gohack.xyz',
    href: 'https://divyansh.dev.gohack.xyz/',
    image: 'friend8.jpg',
    initial: 'D',
    accent: '#8a6f4e',
  },
  {
    name: 'Harshith',
    site: '@Harshith1702',
    href: 'https://github.com/Harshith1702',
    image: 'friend6.jpg',
    initial: 'H',
    accent: '#3a3f47',
  },
  {
    name: 'Kamal',
    site: 'kamalncodrpf.vercel.app',
    href: 'https://kamalncodrpf.vercel.app/',
    image: 'friend7.jpg',
    initial: 'K',
    accent: '#4a4f57',
  },
];
