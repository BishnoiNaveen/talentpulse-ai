import React from 'react';
import { Printer, Database, RefreshCw } from 'lucide-react';
import type { CandidateProfile } from '../../types';

interface HeaderProps {
  profile: CandidateProfile;
  activeTab: string;
  onPrintResume?: () => void;
  dbStatus?: 'local' | 'github-connected' | 'syncing';
  onOpenDbSettings?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  activeTab,
  onPrintResume,
  dbStatus = 'local',
  onOpenDbSettings
}) => {
  const getTabTitle = (tab: string) => {
    switch (tab) {
      case 'resume': return 'ATS-Engineered Resume Architect (WP:AISIGNS De-AI Standard)';
      case 'tailor': return 'Job Description Keyword Alignment & Real-Time ATS Match Scorer';
      case 'outreach': return 'Multi-Channel Recruiter Outreach Engine (Cold Email, InMail, WhatsApp)';
      case 'interview': return 'AI STAR Method Technical & Behavioral Interview Coach';
      case 'tracker': return 'Application Pipeline CRM & Recruiter Touchpoint Tracker';
      case 'recruiter': return 'Enterprise Recruiter Candidate Screener & Ranker';
      case 'settings': return 'GitHub Private DB, Gemini API & Offline Configuration';
      default: return 'TalentPulse AI Career Suite';
    }
  };

  return (
    <header className="h-16 bg-[#080B12]/80 backdrop-blur-md border-b border-white/5 px-6 flex items-center justify-between shrink-0 no-print">
      <div className="flex items-center gap-3">
        <div className="h-2 w-2 rounded-full bg-emerald-400"></div>
        <h2 className="text-sm font-semibold text-white tracking-wide">
          {getTabTitle(activeTab)}
        </h2>
      </div>

      <div className="flex items-center gap-3">
        {activeTab === 'resume' && onPrintResume && (
          <button
            onClick={onPrintResume}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-medium transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Export / Print ATS PDF</span>
          </button>
        )}

        {onOpenDbSettings && (
          <button
            onClick={onOpenDbSettings}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-mono transition-all ${
              dbStatus === 'github-connected'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20'
                : dbStatus === 'syncing'
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
            }`}
            title="Configure Private GitHub Repo Database"
          >
            {dbStatus === 'syncing' ? (
              <RefreshCw className="w-3 h-3 animate-spin" />
            ) : (
              <Database className="w-3 h-3" />
            )}
            <span>
              {dbStatus === 'github-connected'
                ? 'DB: GitHub Private'
                : dbStatus === 'syncing'
                ? 'DB: Syncing...'
                : 'DB: Local-First'}
            </span>
          </button>
        )}

        <div className="h-5 w-[1px] bg-white/10 mx-1"></div>

        <div className="flex items-center gap-2.5 bg-white/[0.03] border border-white/5 px-3 py-1.5 rounded-full text-xs text-slate-300">
          <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px]">
            {profile.fullName.charAt(0)}
          </div>
          <span className="font-medium text-slate-200">{profile.fullName}</span>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">KRONE Eng</span>
        </div>
      </div>
    </header>
  );
};
