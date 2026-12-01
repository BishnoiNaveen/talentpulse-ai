import React, { useState } from 'react';
import { Users, Search, CheckCircle, XCircle, Award, Filter, Sparkles } from 'lucide-react';
import type { CandidateApplication } from '../../types';

interface RecruiterPortalProps {
  applications: CandidateApplication[];
  setApplications: React.Dispatch<React.SetStateAction<CandidateApplication[]>>;
}

export const RecruiterPortal: React.FC<RecruiterPortalProps> = ({ applications, setApplications }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [minAtsScore, setMinAtsScore] = useState(80);

  const filteredApps = applications.filter(app => {
    const matchesSearch = app.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          app.targetRole.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesScore = app.atsScore >= minAtsScore;
    return matchesSearch && matchesScore;
  });

  const updateAppStatus = (id: string, status: CandidateApplication['status']) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  return (
    <div className="bg-[#0B0F19] border border-white/5 rounded-xl p-5 space-y-5">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-400" />
            <span>Recruiter Candidate Screener & ATS Ranker</span>
          </h3>
          <p className="text-xs text-slate-400">
            Evaluate inbound talent pipelines with deterministic ATS scoring and skill verification.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#07090E] border border-white/10 rounded-lg px-3 py-1.5 text-xs">
            <span className="text-slate-400">Min ATS Score:</span>
            <input
              type="range"
              min="50"
              max="95"
              step="5"
              value={minAtsScore}
              onChange={e => setMinAtsScore(Number(e.target.value))}
              className="accent-emerald-500 w-24"
            />
            <span className="font-mono text-emerald-400 font-bold">{minAtsScore}%</span>
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Filter candidates by name, role, or technical skill..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full bg-[#07090E] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50"
        />
      </div>

      {/* Candidates Table / Grid */}
      <div className="space-y-3">
        {filteredApps.map((app) => (
          <div
            key={app.id}
            className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm">{app.candidateName}</span>
                <span className="text-emerald-400 font-mono text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                  ATS Score: {app.atsScore}%
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                  {app.status}
                </span>
              </div>

              <div className="text-slate-300 font-medium">{app.targetRole}</div>
              <p className="text-slate-400 text-[11.5px]">{app.resumeText}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {app.skillsMatched.map((s, idx) => (
                  <span key={idx} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Recruiter Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => updateAppStatus(app.id, 'Interview')}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold text-xs border border-emerald-500/20 transition-all"
              >
                Advance to Interview
              </button>
              <button
                onClick={() => updateAppStatus(app.id, 'Shortlisted')}
                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 font-medium text-xs transition-all"
              >
                Shortlist
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
