export interface CandidateProfile {
  fullName: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  summary: string;
  skills: {
    languages: string[];
    frameworks: string[];
    databases: string[];
    tools: string[];
    cloud: string[];
  };
  experience: WorkExperience[];
  education: Education[];
  certifications: string[];
  projects: ProjectItem[];
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationDate: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface AtsScoreBreakdown {
  overallScore: number;
  formattingScore: number;
  keywordScore: number;
  quantificationScore: number;
  readabilityScore: number;
  deAiScore: number;
  tier1Matched: string[];
  tier1Missing: string[];
  tier2Matched: string[];
  tier2Missing: string[];
  deAiFlaggedPhrases: Array<{
    phrase: string;
    suggestion: string;
    rule: string;
  }>;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

export interface JobTarget {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url?: string;
  salary?: string;
  contactName?: string;
  contactEmail?: string;
  contactRole?: string;
  channel: 'LinkedIn Easy Apply' | 'Company Portal' | 'Email Outreach' | 'WhatsApp Recruiter';
  status: 'Identified' | 'Tailored' | 'Applied' | 'Outreach Sent' | 'Interviewing' | 'Offered' | 'Archived';
  dateAdded: string;
  dateUpdated: string;
  notes?: string;
}

export interface OutreachDraft {
  id: string;
  type: 'Cold Email' | 'LinkedIn Note' | 'LinkedIn InMail' | 'WhatsApp DM';
  subject?: string;
  body: string;
  targetCompany: string;
  targetRole: string;
  recipientName: string;
  recipientDesignation: string;
  charCount: number;
  framework: string;
}

export interface StarInterviewQuestion {
  id: string;
  category: 'Behavioral' | 'Technical' | 'System Design' | 'Leadership';
  question: string;
  idealSituation: string;
  idealTask: string;
  idealAction: string;
  idealResult: string;
  keySkillsEvaluated: string[];
  commonPitfalls: string;
}

export interface CandidateApplication {
  id: string;
  candidateName: string;
  targetRole: string;
  atsScore: number;
  submissionDate: string;
  email: string;
  status: 'New' | 'Under Review' | 'Shortlisted' | 'Interview' | 'Rejected' | 'Hired';
  skillsMatched: string[];
  resumeText: string;
}
