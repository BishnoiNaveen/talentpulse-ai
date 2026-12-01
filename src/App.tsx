import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ResumePreview } from './components/resume/ResumePreview';
import { ResumeBuilder } from './components/resume/ResumeBuilder';
import { AtsScoreCard } from './components/resume/AtsScoreCard';
import { DeAiAuditor } from './components/resume/DeAiAuditor';
import { ColdEmailGenerator } from './components/outreach/ColdEmailGenerator';
import { MockInterviewCoach } from './components/interview/MockInterviewCoach';
import { ApplicationCrm } from './components/tracker/ApplicationCrm';
import { RecruiterPortal } from './components/recruiter/RecruiterPortal';
import { SecurityAuditModal } from './components/security/SecurityAuditModal';
import { SettingsPanel } from './components/settings/SettingsPanel';

import {
  loadProfile,
  saveProfile,
  loadJobs,
  saveJobs,
  loadApplications,
  saveApplications,
  loadApiKey,
  saveApiKey,
  loadGitHubDbConfig,
  saveGitHubDbConfig,
  loadGitHubPat,
  saveGitHubPat
} from './lib/storage';
import { calculateAtsScore } from './lib/atsEngine';
import { GitHubDatabaseAdapter, type GitHubDbConfig } from './lib/githubDatabase';
import type { CandidateProfile, JobTarget, CandidateApplication } from './types';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [profile, setProfile] = useState<CandidateProfile>(loadProfile);
  const [jobs, setJobs] = useState<JobTarget[]>(loadJobs);
  const [applications, setApplications] = useState<CandidateApplication[]>(loadApplications);
  const [activeTab, setActiveTab] = useState<string>('resume');
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);

  // Job Description for Live Tailoring
  const [targetJd, setTargetJd] = useState<string>(
    'Seeking Data Analyst / Python Automation Engineer. Requires hands-on experience with Python, SQL (PostgreSQL), REST APIs, telematics data pipelines, and analytics reporting. Experience with Cloudflare Workers or cloud automation is a plus.'
  );

  const [geminiKey, setGeminiKey] = useState<string>(loadApiKey);
  const [keySaved, setKeySaved] = useState(false);

  const [githubConfig, setGithubConfig] = useState<GitHubDbConfig>(loadGitHubDbConfig);
  const [githubPat, setGithubPat] = useState<string>(loadGitHubPat);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [isAutoSyncing, setIsAutoSyncing] = useState(false);
  const isFirstRender = useRef(true);

  // Auto-save changes to localStorage
  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    saveJobs(jobs);
  }, [jobs]);

  useEffect(() => {
    saveApplications(applications);
  }, [applications]);

  useEffect(() => {
    saveGitHubDbConfig(githubConfig);
  }, [githubConfig]);

  useEffect(() => {
    saveGitHubPat(githubPat);
  }, [githubPat]);

  // Debounced auto-sync to Private GitHub Repo when enabled
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!githubConfig.autoSync || !githubPat || !githubConfig.owner || !githubConfig.repo) {
      return;
    }

    const timer = setTimeout(async () => {
      setIsAutoSyncing(true);
      const adapter = new GitHubDatabaseAdapter(githubConfig, githubPat);
      const receipt = await adapter.pushFullSnapshot({ profile, jobs, applications });
      if (receipt.ok) {
        setLastSyncedAt(receipt.timestamp);
      }
      setIsAutoSyncing(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [profile, jobs, applications, githubConfig, githubPat]);

  // Compute live ATS score
  const atsScore = calculateAtsScore(profile, targetJd);

  const handlePrintResume = () => {
    window.print();
  };

  const handleAutoFixDeAi = (phrase: string, replacement: string) => {
    const regex = new RegExp(`\\b${phrase}\\b`, 'gi');
    setProfile(prev => ({
      ...prev,
      summary: prev.summary.replace(regex, replacement),
      experience: prev.experience.map(e => ({
        ...e,
        bullets: e.bullets.map(b => b.replace(regex, replacement))
      }))
    }));
  };

  const handleSaveApiKey = () => {
    saveApiKey(geminiKey);
    setKeySaved(true);
    setTimeout(() => setKeySaved(false), 2000);
  };

  const handleHydrateFromDb = (bundle: {
    profile: CandidateProfile;
    jobs: JobTarget[];
    applications: CandidateApplication[];
  }) => {
    setProfile(bundle.profile);
    setJobs(bundle.jobs);
    setApplications(bundle.applications);
  };

  const dbStatus = isAutoSyncing
    ? 'syncing'
    : githubPat && githubConfig.owner && githubConfig.repo
    ? 'github-connected'
    : 'local';

  return (
    <div className="flex h-screen overflow-hidden bg-[#07090E] text-slate-100 font-sans">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openSecurityModal={() => setIsSecurityModalOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header
          profile={profile}
          activeTab={activeTab}
          onPrintResume={handlePrintResume}
          dbStatus={dbStatus}
          onOpenDbSettings={() => setActiveTab('settings')}
        />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: ATS Resume Architect */}
          {activeTab === 'resume' && (
            <div className="space-y-6">
              <div className="no-print">
                <AtsScoreCard score={atsScore} />
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                <div className="xl:col-span-5 no-print space-y-6">
                  <ResumeBuilder profile={profile} setProfile={setProfile} />
                  <DeAiAuditor score={atsScore} onAutoFix={handleAutoFixDeAi} />
                </div>

                <div className="xl:col-span-7">
                  <div className="flex items-center justify-between mb-3 no-print">
                    <span className="text-xs font-semibold text-white">Live 100% Single-Column ATS Document</span>
                    <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                      Zero Multi-Column Fluff
                    </span>
                  </div>
                  <ResumePreview profile={profile} />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: JD Match & ATS Scorer */}
          {activeTab === 'tailor' && (
            <div className="space-y-6">
              <div className="bg-[#0B0F19] border border-white/5 rounded-xl p-5 space-y-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Target Job Description Ingestion</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Paste the exact Job Description from LinkedIn, Naukri, or corporate portals to compute real-time keyword alignment.
                </p>
                <textarea
                  rows={4}
                  value={targetJd}
                  onChange={(e) => setTargetJd(e.target.value)}
                  placeholder="Paste Job Description here..."
                  className="w-full bg-[#07090E] border border-white/10 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-emerald-500/50 leading-relaxed font-sans"
                />
              </div>

              <AtsScoreCard score={atsScore} />
              <DeAiAuditor score={atsScore} onAutoFix={handleAutoFixDeAi} />
            </div>
          )}

          {/* TAB 3: Recruiter Outreach */}
          {activeTab === 'outreach' && <ColdEmailGenerator profile={profile} />}

          {/* TAB 4: STAR Interview Coach */}
          {activeTab === 'interview' && <MockInterviewCoach />}

          {/* TAB 5: Job Pipeline CRM */}
          {activeTab === 'tracker' && <ApplicationCrm jobs={jobs} setJobs={setJobs} />}

          {/* TAB 6: Recruiter Screening Portal */}
          {activeTab === 'recruiter' && (
            <RecruiterPortal applications={applications} setApplications={setApplications} />
          )}

          {/* TAB 7: AI Engine & Private GitHub DB Settings */}
          {activeTab === 'settings' && (
            <SettingsPanel
              geminiKey={geminiKey}
              setGeminiKey={setGeminiKey}
              onSaveApiKey={handleSaveApiKey}
              keySaved={keySaved}
              githubConfig={githubConfig}
              setGithubConfig={setGithubConfig}
              githubPat={githubPat}
              setGithubPat={setGithubPat}
              profile={profile}
              jobs={jobs}
              applications={applications}
              onHydrateFromDb={handleHydrateFromDb}
              lastSyncedAt={lastSyncedAt}
              setLastSyncedAt={setLastSyncedAt}
            />
          )}
        </main>
      </div>

      {/* Security Audit Modal */}
      <SecurityAuditModal
        isOpen={isSecurityModalOpen}
        onClose={() => setIsSecurityModalOpen(false)}
      />
    </div>
  );
}
