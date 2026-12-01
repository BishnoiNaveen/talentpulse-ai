import React, { useState, useEffect } from 'react';
import {
  User,
  Download,
  CheckCircle2,
  Award,
  MapPin,
  Mail,
  Phone,
  Link2,
  GitBranch,
  ExternalLink,
  RefreshCw,
  FolderGit2
} from 'lucide-react';
import type { CandidateProfile } from '../../types';
import { getCachedResult, setCachedResult } from '../../lib/aiCache';

interface ProfilePageProps {
  profile: CandidateProfile;
  setProfile: React.Dispatch<React.SetStateAction<CandidateProfile>>;
  onNavigate: (tab: string) => void;
}

interface GitHubSummary {
  login: string;
  name?: string;
  publicRepos: number;
  followers: number;
  avatarUrl?: string;
  repos: Array<{ name: string; htmlUrl: string; language?: string; description?: string }>;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ profile, setProfile, onNavigate }) => {
  const [savedNotice, setSavedNotice] = useState(false);
  const [ghSummary, setGhSummary] = useState<GitHubSummary | null>(null);
  const [ghLoading, setGhLoading] = useState(false);

  const extractGitHubUsername = (urlOrHandle: string) => {
    const cleaned = urlOrHandle.trim().replace(/\/+$/, '');
    const parts = cleaned.split('/');
    return parts[parts.length - 1] || 'BishnoiNaveen';
  };

  const fetchGitHubProfile = async (forceRefresh = false) => {
    const username = extractGitHubUsername(profile.github);
    if (!username) return;

    if (!forceRefresh) {
      const cached = getCachedResult<GitHubSummary>('github_profile_card', username);
      if (cached) {
        setGhSummary(cached);
        return;
      }
    }

    setGhLoading(true);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=4`)
      ]);

      if (userRes.ok && reposRes.ok) {
        const u = (await userRes.json()) as {
          login: string;
          name?: string;
          public_repos: number;
          followers: number;
          avatar_url?: string;
        };
        const r = (await reposRes.json()) as Array<{
          name: string;
          html_url: string;
          language?: string;
          description?: string;
        }>;
        const summary: GitHubSummary = {
          login: u.login,
          name: u.name,
          publicRepos: u.public_repos,
          followers: u.followers,
          avatarUrl: u.avatar_url,
          repos: r.slice(0, 4).map((repo) => ({
            name: repo.name,
            htmlUrl: repo.html_url,
            language: repo.language,
            description: repo.description
          }))
        };
        setCachedResult('github_profile_card', username, summary, 30 * 60 * 1000);
        setGhSummary(summary);
      }
    } catch {
      // ignore offline error cleanly
    } finally {
      setGhLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHubProfile(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile.github]);

  const exportProfileJson = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.fullName.replace(/\s+/g, '_')}_TalentPulse_Profile.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const triggerSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <section className="nh-hero-gradient rounded-[28px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#e3e7e7]/60">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#1a3338] text-white font-bold text-xl flex items-center justify-center shrink-0">
            {profile.fullName.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-[#1a3338]">{profile.fullName}</h1>
            <p className="text-xs text-[#5b6b70] mt-0.5">{profile.headline}</p>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-[#3c4d52]">
              <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {profile.location}</span>
              <span className="inline-flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {profile.email}</span>
              <span className="inline-flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {profile.phone}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportProfileJson}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#e3e7e7] text-xs font-medium text-[#1a3338] hover:bg-[#f4f6f6]"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => onNavigate('resume')}
            className="px-4 py-2 rounded-full bg-[#1a3338] text-white text-xs font-medium hover:bg-[#244148]"
          >
            Open Resume Builder
          </button>
        </div>
      </section>

      {/* Core Candidate Data Card */}
      <div className="bg-white rounded-2xl border border-[#e3e7e7] p-6 space-y-5 text-xs shadow-sm">
        <div className="flex items-center justify-between border-b border-[#eef1f1] pb-3">
          <h2 className="text-sm font-semibold text-[#1a3338] flex items-center gap-2">
            <User className="w-4 h-4 text-[#0f766e]" />
            Master Profile Details (Synced to Resume Builder & GitHub DB)
          </h2>
          {savedNotice && (
            <span className="inline-flex items-center gap-1 text-[#14532d] bg-[#d3f3df] px-2.5 py-0.5 rounded-full font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" /> Saved
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[#5b6b70] font-medium block mb-1">Full Name</label>
            <input
              type="text"
              value={profile.fullName}
              onChange={(e) => {
                setProfile({ ...profile, fullName: e.target.value });
                triggerSave();
              }}
              className="w-full rounded-lg border border-[#e3e7e7] bg-[#f4f6f6]/50 px-3 py-2 text-[#0a1217]"
            />
          </div>
          <div>
            <label className="text-[#5b6b70] font-medium block mb-1">Professional Headline</label>
            <input
              type="text"
              value={profile.headline}
              onChange={(e) => {
                setProfile({ ...profile, headline: e.target.value });
                triggerSave();
              }}
              className="w-full rounded-lg border border-[#e3e7e7] bg-[#f4f6f6]/50 px-3 py-2 text-[#0a1217]"
            />
          </div>
          <div>
            <label className="text-[#5b6b70] font-medium block mb-1 flex items-center gap-1"><Link2 className="w-3 h-3" /> LinkedIn URL</label>
            <input
              type="url"
              value={profile.linkedin}
              onChange={(e) => {
                setProfile({ ...profile, linkedin: e.target.value });
                triggerSave();
              }}
              className="w-full rounded-lg border border-[#e3e7e7] bg-[#f4f6f6]/50 px-3 py-2 text-[#0a1217]"
            />
          </div>
          <div>
            <label className="text-[#5b6b70] font-medium block mb-1 flex items-center gap-1"><GitBranch className="w-3 h-3" /> GitHub URL</label>
            <input
              type="url"
              value={profile.github}
              onChange={(e) => {
                setProfile({ ...profile, github: e.target.value });
                triggerSave();
              }}
              className="w-full rounded-lg border border-[#e3e7e7] bg-[#f4f6f6]/50 px-3 py-2 text-[#0a1217]"
            />
          </div>
        </div>

        <div>
          <label className="text-[#5b6b70] font-medium block mb-1">Executive Summary</label>
          <textarea
            rows={3}
            value={profile.summary}
            onChange={(e) => {
              setProfile({ ...profile, summary: e.target.value });
              triggerSave();
            }}
            className="w-full rounded-lg border border-[#e3e7e7] bg-[#f4f6f6]/50 p-3 text-[#0a1217] leading-relaxed"
          />
        </div>

        {/* Verified Certifications */}
        <div className="pt-2 space-y-2">
          <div className="font-semibold text-[#1a3338] flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#0f766e]" />
            Verified Credentials
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {profile.certifications.map((cert) => (
              <div key={cert} className="rounded-xl bg-[#f4f6f6] border border-[#e3e7e7] p-3 text-[#0a1217] font-medium">
                {cert}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Connected GitHub Profile & Live Repositories Card */}
      <div className="bg-white rounded-2xl border border-[#e3e7e7] p-6 space-y-4 text-xs shadow-sm">
        <div className="flex items-center justify-between border-b border-[#eef1f1] pb-3">
          <h2 className="text-sm font-semibold text-[#1a3338] flex items-center gap-2">
            <FolderGit2 className="w-4 h-4 text-[#1e4f8a]" />
            Connected GitHub Profile ({extractGitHubUsername(profile.github)})
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fetchGitHubProfile(true)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#f4f6f6] hover:bg-[#eaeded] text-[#1a3338] font-medium"
            >
              <RefreshCw className={`w-3 h-3 ${ghLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#1a3338] text-white font-medium"
            >
              Open GitHub <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {ghSummary ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              {ghSummary.avatarUrl && (
                <img src={ghSummary.avatarUrl} alt={ghSummary.login} className="w-9 h-9 rounded-full border border-[#e3e7e7]" />
              )}
              <div>
                <div className="font-semibold text-[#1a3338]">{ghSummary.name || ghSummary.login}</div>
                <div className="text-[#5b6b70] font-mono">
                  @{ghSummary.login} · {ghSummary.publicRepos} Public Repos · {ghSummary.followers} Followers
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ghSummary.repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#f4f6f6]/70 border border-[#e3e7e7] hover:border-[#1a3338]/40 transition-colors block space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1a3338]">{repo.name}</span>
                    {repo.language && (
                      <span className="px-2 py-0.5 rounded-full bg-[#eef3fb] text-[#1e4f8a] text-[10px]">
                        {repo.language}
                      </span>
                    )}
                  </div>
                  {repo.description && (
                    <p className="text-[#5b6b70] line-clamp-2">{repo.description}</p>
                  )}
                </a>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-[#5b6b70]">Loading public repository list from GitHub...</p>
        )}
      </div>
    </div>
  );
};
