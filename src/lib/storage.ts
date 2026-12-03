import type {
  CandidateProfile,
  JobTarget,
  CandidateApplication,
  SavedScreeningAnswer,
  UploadedResumeFile
} from '../types';
import { DEFAULT_GITHUB_DB_CONFIG, type GitHubDbConfig } from './githubDatabase';

export const INITIAL_CANDIDATE_PROFILE: CandidateProfile = {
  fullName: 'Naveen Bishnoi',
  headline: 'AI Systems & Cloud Backend Automation Engineer | Python & SQL Pipelines | BCA 2026',
  location: 'Punjab / Delhi NCR, India',
  email: '0029bishnoinaveen@gmail.com',
  phone: '+91 9478334329',
  linkedin: 'https://www.linkedin.com/in/naveen-bishnoi-b1695430b/',
  github: 'https://github.com/BishnoiNaveen',
  summary:
    'AI Systems and Cloud Backend Automation Engineer shipping Python data pipelines, Cloudflare Workers portals, and 3NF PostgreSQL/MySQL schemas across 326+ distributed field assets at KRONE Agriculture India. Holds IBM Python for Data Science and Deloitte Data Analytics credentials.',
  skills: {
    languages: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'C/C++', 'Java', 'PHP', 'Bash'],
    frameworks: ['Next.js', 'React', 'Prisma ORM', 'pandas', 'NumPy', 'Tailwind CSS'],
    databases: ['PostgreSQL', 'MySQL', 'SQLite', 'Supabase', '3NF Schema Normalization', 'ACID Transactions'],
    tools: ['Agentic LLM Workflows', 'Structured JSON Pipelines', 'SocketCAN Telematics', 'Git', 'Postman'],
    cloud: ['Cloudflare Workers (Edge)', 'Node.js', 'Express.js', 'RESTful APIs', 'Supabase Edge']
  },
  experience: [
    {
      id: 'exp-1',
      role: 'AI Systems & Cloud Backend Automation Engineer',
      company: 'KRONE Agriculture India Pvt. Ltd.',
      location: 'Punjab / Gurugram, India',
      startDate: '07/2026',
      endDate: 'Present',
      current: true,
      bullets: [
        'Engineered automated enterprise billing portal (billing.kroneindia.com) for machinery across clients including Reliance Industries and VERBIO, automating tax invoices with HSN 998599, 18% IGST, and cryptographic double-billing prevention.',
        'Built and deployed internal employee portal (KIN OneHub) on Cloudflare Workers edge runtime with Supabase PostgreSQL and automated cloud storage for service dispatch and operational logs.',
        'Integrated Fieldy FSM cloud microservices across 199+ REST endpoints; developed live Telematics View tracking real-time GPS navigation and 50Hz SocketCAN telemetry across 326+ commercial agricultural assets.',
        'Built automated Python (pandas, NumPy) reporting pipeline reconciling 520+ field service jobs and 350+ historical records with 100% financial audit accuracy.',
        'Designed structured JSON data extraction workflows for Hindi/English field service notes, increasing data ingestion throughput.'
      ]
    },
    {
      id: 'exp-2',
      role: 'Software Developer & AI Intern',
      company: 'ITTECHXPERT',
      location: 'Abohar, Punjab',
      startDate: '06/2025',
      endDate: '07/2025',
      current: false,
      bullets: [
        'Developed modular frontend and backend application features using Java, PHP, MySQL, and HTML5/CSS3 for client business systems.',
        'Designed normalized 3NF MySQL database tables and executed optimized SQL queries for customer invoicing and account ledgers.'
      ]
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Bachelor of Computer Applications (BCA) – Final Year (Batch 2026)',
      institution: 'DAV College Abohar (Panjab University)',
      location: 'Abohar, Punjab',
      graduationDate: '2023 – 2026'
    },
    {
      id: 'edu-2',
      degree: 'Senior Secondary (Class XII, PSEB: 81%) & Secondary School (Class X, PSEB: 93% Distinction)',
      institution: 'Punjab School Education Board (PSEB)',
      location: 'Abohar, Punjab',
      graduationDate: '2019 – 2023'
    }
  ],
  certifications: [
    'Python for Data Science – IBM (Credly Badge ID: ea12611d-75c0-4282-8bf5-baaf48aa0cca) 09/2026',
    'Data Analytics Job Simulation – Deloitte / Forage (Verification Code: 68b9914a675caa305d2244be) 07/2026'
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'KRONE Billing & Telematics Engine',
      description: 'Enterprise billing and 50Hz SocketCAN telemetry automation engine at billing.kroneindia.com.',
      technologies: ['Python', 'PostgreSQL', 'SocketCAN', 'Cloudflare Workers'],
      link: 'https://billing.kroneindia.com'
    },
    {
      id: 'proj-2',
      name: 'Smart Task & Reminder System',
      description: 'Full-stack task workflow manager and intelligent reminder engine built with Next.js, JavaScript, and PostgreSQL.',
      technologies: ['TypeScript', 'JavaScript', 'Next.js', 'PostgreSQL', 'Tailwind CSS'],
      link: 'https://github.com/BishnoiNaveen/smart-task-system'
    },
    {
      id: 'proj-3',
      name: 'Gas Agency Management System (GAMS)',
      description: 'C-based and web-deployed Gas Agency Management System managing customers, LPG inventory, delivery, GST billing, CSV reports, and admin dashboard.',
      technologies: ['C', 'JavaScript', 'CSV Reporting', 'HTML5'],
      link: 'https://bishnoinaveen.github.io/gas-agency-management-system/'
    },
    {
      id: 'proj-4',
      name: 'TalentPulse AI Career Platform',
      description: 'Single-column ATS optimizer, De-AI humanizer, job sync, and Gmail OAuth outreach platform.',
      technologies: ['TypeScript', 'React', 'Vite', 'Gemini AI', 'Gmail OAuth'],
      link: 'https://bishnoinaveen.github.io/talentpulse-ai/'
    },
    {
      id: 'proj-5',
      name: 'AgriBridge India Platform',
      description: 'Precision farm machinery and biofuel clean energy B2B portal engineered for Indian agritech operations.',
      technologies: ['HTML5', 'Tailwind CSS', 'JavaScript'],
      link: 'https://github.com/BishnoiNaveen/agribridge-india'
    }
  ]
};

export const INITIAL_JOB_TARGETS: JobTarget[] = [
  {
    id: 'job-1',
    title: 'Data Analyst / Python Automation',
    company: 'Daice Labs',
    location: 'Remote, India',
    description: 'Looking for a Junior Data Analyst proficient in Python, SQL, and data pipelines to automate analytics dashboards.',
    channel: 'LinkedIn Easy Apply',
    status: 'Applied',
    dateAdded: '2026-11-28',
    dateUpdated: '2026-11-28',
    notes: 'Submitted via 5-step Easy Apply. Immediate availability confirmed.'
  },
  {
    id: 'job-2',
    title: 'Senior Reporting Analyst',
    company: 'Korn Ferry',
    location: 'Hybrid, Bangalore',
    description: 'Seeking Reporting Analyst with hands-on Power BI, SQL, and HR analytics experience.',
    contactName: 'Vishal Mahato',
    contactRole: 'Executive Recruiter',
    channel: 'LinkedIn Easy Apply',
    status: 'Outreach Sent',
    dateAdded: '2026-11-29',
    dateUpdated: '2026-11-29',
    notes: 'Easy Apply submitted. Connected with TA Leads Vishal Mahato & Sulabha Dalai.'
  },
  {
    id: 'job-3',
    title: 'Data Analyst (SQL/Python)',
    company: 'TerraTern',
    location: 'Remote, India',
    description: 'Fast-growing team seeking Data Analyst with strong Python and SQL background.',
    contactName: 'Sonali Pattnayak',
    contactRole: 'People & Culture Lead',
    channel: 'LinkedIn Easy Apply',
    status: 'Outreach Sent',
    dateAdded: '2026-11-29',
    dateUpdated: '2026-11-29',
    notes: 'Submitted via PyjamaHR. Followed TA Leads Sonali Pattnayak & Mounika Jalagam.'
  }
];

export const INITIAL_APPLICATIONS: CandidateApplication[] = [
  {
    id: 'app-1',
    candidateName: 'Naveen Bishnoi',
    targetRole: 'Data Analyst / Automation Engineer',
    atsScore: 94,
    submissionDate: '2026-11-29',
    email: '0029bishnoinaveen@gmail.com',
    status: 'Shortlisted',
    skillsMatched: ['Python', 'SQL', 'PostgreSQL', 'REST APIs', 'Cloudflare Workers'],
    resumeText: 'AI Systems & Cloud Automation Engineer with 5 months active tenure at KRONE Agriculture India.'
  }
];

const PROFILE_KEY = 'talentpulse_profile';
const JOBS_KEY = 'talentpulse_jobs';
const APPS_KEY = 'talentpulse_applications';
const API_KEY_STORAGE = 'talentpulse_gemini_key';
const GITHUB_DB_CONFIG_KEY = 'talentpulse_github_db_config';
const GITHUB_DB_PAT_KEY = 'talentpulse_github_db_pat';

export function migrateProfileData(parsed: CandidateProfile): {
  profile: CandidateProfile;
  changed: boolean;
} {
  let changed = false;
  let next: CandidateProfile = { ...parsed };

  if (next.github === 'https://github.com/0029bishnoinaveen') {
    next.github = 'https://github.com/BishnoiNaveen';
    changed = true;
  }

  const hasStaleVenturea = (next.experience || []).some((e) =>
    e.company.toLowerCase().includes('venturea')
  );
  const kroneExp = (next.experience || []).find((e) =>
    e.company.toLowerCase().includes('krone')
  );
  if (hasStaleVenturea || !kroneExp || kroneExp.bullets.length < 5) {
    next.experience = INITIAL_CANDIDATE_PROFILE.experience;
    changed = true;
  }

  if (!next.education || next.education.length < 2) {
    next.education = INITIAL_CANDIDATE_PROFILE.education;
    changed = true;
  }

  const existingProjectNames = new Set(
    (next.projects || []).map((p) => p.name.toLowerCase())
  );
  const missingProjects = INITIAL_CANDIDATE_PROFILE.projects.filter(
    (p) => !existingProjectNames.has(p.name.toLowerCase())
  );
  if (missingProjects.length > 0) {
    next.projects = [...(next.projects || []), ...missingProjects];
    changed = true;
  }

  return { profile: next, changed };
}

export function loadProfile(): CandidateProfile {
  if (typeof window === 'undefined') return INITIAL_CANDIDATE_PROFILE;
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return INITIAL_CANDIDATE_PROFILE;
    const parsed = JSON.parse(raw) as CandidateProfile;
    const { profile, changed } = migrateProfileData(parsed);
    if (changed) {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    }
    return profile;
  } catch {
    return INITIAL_CANDIDATE_PROFILE;
  }
}

export function saveProfile(profile: CandidateProfile): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (err) {
    console.error('Error saving profile to localStorage', err);
  }
}

export function loadJobs(): JobTarget[] {
  if (typeof window === 'undefined') return INITIAL_JOB_TARGETS;
  try {
    const raw = localStorage.getItem(JOBS_KEY);
    return raw ? JSON.parse(raw) : INITIAL_JOB_TARGETS;
  } catch {
    return INITIAL_JOB_TARGETS;
  }
}

export function saveJobs(jobs: JobTarget[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
  } catch (err) {
    console.error('Error saving jobs to localStorage', err);
  }
}

export function loadApplications(): CandidateApplication[] {
  if (typeof window === 'undefined') return INITIAL_APPLICATIONS;
  try {
    const raw = localStorage.getItem(APPS_KEY);
    return raw ? JSON.parse(raw) : INITIAL_APPLICATIONS;
  } catch {
    return INITIAL_APPLICATIONS;
  }
}

export function saveApplications(apps: CandidateApplication[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(APPS_KEY, JSON.stringify(apps));
  } catch (err) {
    console.error('Error saving applications to localStorage', err);
  }
}

export function loadApiKey(): string {
  if (typeof window === 'undefined') return '';
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

export function saveApiKey(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(API_KEY_STORAGE, key);
  } catch (err) {
    console.error('Error saving API key', err);
  }
}

export function loadGitHubDbConfig(): GitHubDbConfig {
  if (typeof window === 'undefined') return DEFAULT_GITHUB_DB_CONFIG;
  try {
    const raw = localStorage.getItem(GITHUB_DB_CONFIG_KEY);
    return raw ? { ...DEFAULT_GITHUB_DB_CONFIG, ...JSON.parse(raw) } : DEFAULT_GITHUB_DB_CONFIG;
  } catch {
    return DEFAULT_GITHUB_DB_CONFIG;
  }
}

export function saveGitHubDbConfig(config: GitHubDbConfig): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(GITHUB_DB_CONFIG_KEY, JSON.stringify(config));
  } catch (err) {
    console.error('Error saving GitHub DB config', err);
  }
}

export function loadGitHubPat(): string {
  if (typeof window === 'undefined') return '';
  try {
    return localStorage.getItem(GITHUB_DB_PAT_KEY) || '';
  } catch {
    return '';
  }
}

export function saveGitHubPat(pat: string): void {
  if (typeof window === 'undefined') return;
  try {
    if (!pat) {
      localStorage.removeItem(GITHUB_DB_PAT_KEY);
    } else {
      localStorage.setItem(GITHUB_DB_PAT_KEY, pat);
    }
  } catch (err) {
    console.error('Error saving GitHub PAT', err);
  }
}

export const INITIAL_SAVED_ANSWERS: SavedScreeningAnswer[] = [
  {
    id: 'sa-1',
    category: 'Notice Period',
    question: 'What is your notice period / availability to join?',
    answer: 'Immediate / 15 days (Currently pursuing final year BCA 2026 & working at KRONE Agriculture India)'
  },
  {
    id: 'sa-2',
    category: 'Links',
    question: 'LinkedIn Profile URL',
    answer: 'https://www.linkedin.com/in/naveen-bishnoi-b1695430b/'
  },
  {
    id: 'sa-3',
    category: 'Links',
    question: 'GitHub Portfolio URL',
    answer: 'https://github.com/BishnoiNaveen'
  },
  {
    id: 'sa-4',
    category: 'Work Authorization',
    question: 'Are you comfortable working in Gurugram / Delhi NCR / Hybrid / Remote?',
    answer: 'Yes — open to Gurugram, Delhi NCR, Bengaluru, Hyderabad, Hybrid, and Remote roles across India.'
  }
];

const SAVED_ANSWERS_KEY = 'talentpulse_saved_answers';

export function loadSavedAnswers(): SavedScreeningAnswer[] {
  if (typeof window === 'undefined') return INITIAL_SAVED_ANSWERS;
  try {
    const raw = localStorage.getItem(SAVED_ANSWERS_KEY);
    return raw ? JSON.parse(raw) : INITIAL_SAVED_ANSWERS;
  } catch {
    return INITIAL_SAVED_ANSWERS;
  }
}

export function saveSavedAnswers(items: SavedScreeningAnswer[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SAVED_ANSWERS_KEY, JSON.stringify(items));
  } catch (err) {
    console.error('Error saving screening answers', err);
  }
}

const UPLOADED_RESUME_KEY = 'talentpulse_uploaded_resume';

export function loadUploadedResume(): UploadedResumeFile | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(UPLOADED_RESUME_KEY);
    return raw ? (JSON.parse(raw) as UploadedResumeFile) : null;
  } catch {
    return null;
  }
}

export function saveUploadedResume(file: UploadedResumeFile | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!file) {
      localStorage.removeItem(UPLOADED_RESUME_KEY);
    } else {
      localStorage.setItem(UPLOADED_RESUME_KEY, JSON.stringify(file));
    }
  } catch (err) {
    console.error('Error saving uploaded resume', err);
  }
}

const APP_PASSWORD_KEY = 'talentpulse_portal_app_password';
const PORTAL_ACCOUNTS_KEY = 'talentpulse_portal_accounts';

export interface PortalAccountState {
  board: string;
  url: string;
  email: string;
  status: 'not-linked' | 'verifying' | 'connected';
  updatedAt?: string;
}

export const INITIAL_PORTAL_ACCOUNTS: PortalAccountState[] = [
  { board: 'Wellfound', url: 'https://wellfound.com/jobs', email: '0029bishnoinaveen@gmail.com', status: 'not-linked' },
  { board: 'LinkedIn', url: 'https://www.linkedin.com/jobs/', email: '0029bishnoinaveen@gmail.com', status: 'not-linked' },
  { board: 'Naukri', url: 'https://www.naukri.com/mnjuser/homepage', email: '0029bishnoinaveen@gmail.com', status: 'not-linked' },
  { board: 'Indeed', url: 'https://in.indeed.com/', email: '0029bishnoinaveen@gmail.com', status: 'not-linked' },
  { board: 'Workday / Greenhouse', url: 'https://boards.greenhouse.io/', email: '0029bishnoinaveen@gmail.com', status: 'not-linked' }
];

export function loadApplicationPassword(): string {
  if (typeof window === 'undefined') return '';
  try {
    return localStorage.getItem(APP_PASSWORD_KEY) || '';
  } catch {
    return '';
  }
}

export function saveApplicationPassword(pwd: string): void {
  if (typeof window === 'undefined') return;
  try {
    if (!pwd) {
      localStorage.removeItem(APP_PASSWORD_KEY);
    } else {
      localStorage.setItem(APP_PASSWORD_KEY, pwd);
    }
  } catch (err) {
    console.error('Error saving application password', err);
  }
}

export function loadPortalAccounts(): PortalAccountState[] {
  if (typeof window === 'undefined') return INITIAL_PORTAL_ACCOUNTS;
  try {
    const raw = localStorage.getItem(PORTAL_ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as PortalAccountState[]) : INITIAL_PORTAL_ACCOUNTS;
  } catch {
    return INITIAL_PORTAL_ACCOUNTS;
  }
}

export function savePortalAccounts(accounts: PortalAccountState[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PORTAL_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch (err) {
    console.error('Error saving portal accounts', err);
  }
}
