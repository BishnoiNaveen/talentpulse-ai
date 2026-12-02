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
  headline: 'AI Systems & Cloud Automation Engineer | Python & SQL Pipelines | BCA 2026',
  location: 'Gurugram, Haryana, India',
  email: '0029bishnoinaveen@gmail.com',
  phone: '+91 9478334329',
  linkedin: 'https://www.linkedin.com/in/naveen-bishnoi-b1695430b/',
  github: 'https://github.com/BishnoiNaveen',
  summary: 'Automation engineer with hands-on production experience designing backend workflows, SQL database pipelines, and telematics systems at KRONE Agriculture India. Proficient in Python, REST APIs, and automated cloud services. Holds IBM Python for Data Science and Deloitte Data Analytics certifications.',
  skills: {
    languages: ['Python', 'SQL', 'C99', 'JavaScript', 'TypeScript'],
    frameworks: ['Pandas', 'NumPy', 'Flask', 'FastAPI', 'Next.js'],
    databases: ['PostgreSQL', 'MySQL', 'Supabase', 'Redis'],
    tools: ['Git', 'Docker', 'Power BI', 'Postman', 'Linux Bash'],
    cloud: ['Cloudflare Workers', 'AWS S3', 'REST APIs', 'SocketCAN']
  },
  experience: [
    {
      id: 'exp-1',
      role: 'AI Systems & Cloud Backend Automation Engineer',
      company: 'KRONE Agriculture India Pvt. Ltd.',
      location: 'Gurugram, India',
      startDate: '07/2026',
      endDate: 'Present',
      current: true,
      bullets: [
        'Engineered automated backend data pipelines in Python and PostgreSQL, processing telemetry records across 320+ distributed assets.',
        'Integrated 199+ Fieldy FSM microservice REST endpoints, eliminating manual operational bottlenecks and accelerating billing reconciliation.',
        'Developed KIN OneHub intranet portal on Cloudflare Workers and Supabase, cutting daily administrative ticket handling time by 40%.',
        'Built automated real-time alerts and GPS asset tracking handlers using SocketCAN telematics protocols.'
      ]
    },
    {
      id: 'exp-2',
      role: 'Software Developer & Technical Systems Associate',
      company: 'Venturea Privus',
      location: 'India',
      startDate: '01/2025',
      endDate: '06/2026',
      current: false,
      bullets: [
        'Designed database schemas and stored procedures in MySQL for customer reporting dashboards.',
        'Wrote automated Python batch scripts to clean and export monthly financial ledgers.',
        'Conducted code audits and performance profiling, improving SQL query response times by 35%.'
      ]
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Panjab University / DAV College Abohar',
      location: 'Punjab, India',
      graduationDate: '2026'
    }
  ],
  certifications: [
    'IBM: Python for Data Science (Cred ID: ea12611d-75c0-4282-8bf5-baaf48aa0cca)',
    'Deloitte: Data Analytics & Forensic Technology (Cred ID: 68b9914a675caa305d2244be)'
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'KRONE Billing & Telematics Engine',
      description: 'Production billing and machine telemetry automation platform operating at billing.kroneindia.com.',
      technologies: ['Python', 'PostgreSQL', 'SocketCAN', 'Cloudflare Workers'],
      link: 'https://billing.kroneindia.com'
    },
    {
      id: 'proj-2',
      name: 'Smart Task & Reminder System',
      description: 'Full-stack task intelligence and reminder engine built with Next.js and Supabase.',
      technologies: ['TypeScript', 'Next.js', 'PostgreSQL', 'Tailwind CSS']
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

export function loadProfile(): CandidateProfile {
  if (typeof window === 'undefined') return INITIAL_CANDIDATE_PROFILE;
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return INITIAL_CANDIDATE_PROFILE;
    const parsed = JSON.parse(raw) as CandidateProfile;
    if (parsed.github === 'https://github.com/0029bishnoinaveen') {
      parsed.github = 'https://github.com/BishnoiNaveen';
      localStorage.setItem(PROFILE_KEY, JSON.stringify(parsed));
    }
    return parsed;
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
