import React, { useState } from 'react';
import {
  Key,
  Sliders,
  CheckCircle,
  Database,
  Lock,
  UploadCloud,
  DownloadCloud,
  RefreshCw,
  AlertTriangle,
  Trash2,
  ShieldCheck
} from 'lucide-react';
import type { CandidateProfile, JobTarget, CandidateApplication } from '../../types';
import {
  GitHubDatabaseAdapter,
  type GitHubDbConfig,
  type GitHubRepoVerification,
  type GitHubSyncReceipt
} from '../../lib/githubDatabase';

interface SettingsPanelProps {
  geminiKey: string;
  setGeminiKey: (key: string) => void;
  onSaveApiKey: () => void;
  keySaved: boolean;
  githubConfig: GitHubDbConfig;
  setGithubConfig: (cfg: GitHubDbConfig) => void;
  githubPat: string;
  setGithubPat: (pat: string) => void;
  profile: CandidateProfile;
  jobs: JobTarget[];
  applications: CandidateApplication[];
  onHydrateFromDb: (bundle: {
    profile: CandidateProfile;
    jobs: JobTarget[];
    applications: CandidateApplication[];
  }) => void;
  lastSyncedAt: string | null;
  setLastSyncedAt: (ts: string | null) => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  geminiKey,
  setGeminiKey,
  onSaveApiKey,
  keySaved,
  githubConfig,
  setGithubConfig,
  githubPat,
  setGithubPat,
  profile,
  jobs,
  applications,
  onHydrateFromDb,
  lastSyncedAt,
  setLastSyncedAt
}) => {
  const [busyAction, setBusyAction] = useState<'verify' | 'push' | 'pull' | null>(null);
  const [verification, setVerification] = useState<GitHubRepoVerification | null>(null);
  const [syncReceipt, setSyncReceipt] = useState<GitHubSyncReceipt | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const createAdapter = () => new GitHubDatabaseAdapter(githubConfig, githubPat);

  const handleTestConnection = async () => {
    setBusyAction('verify');
    setStatusMessage(null);
    const adapter = createAdapter();
    const res = await adapter.verifyConnection();
    setVerification(res);
    setBusyAction(null);

    if (res.ok) {
      setStatusMessage({
        type: 'success',
        text: `Connected to ${res.fullName} (${res.isPrivate ? 'PRIVATE REPO' : 'PUBLIC REPO'}) in ${res.latencyMs}ms.`
      });
    } else {
      setStatusMessage({ type: 'error', text: res.error || 'Connection failed.' });
    }
  };

  const handlePushToGitHubDb = async () => {
    setBusyAction('push');
    setStatusMessage(null);
    const adapter = createAdapter();
    const receipt = await adapter.pushFullSnapshot({
      profile,
      jobs,
      applications
    });
    setSyncReceipt(receipt);
    setBusyAction(null);

    if (receipt.ok) {
      setLastSyncedAt(receipt.timestamp);
      setStatusMessage({
        type: 'success',
        text: `Pushed 4 JSON collections (profile, ${jobs.length} jobs, ${applications.length} apps, metadata) to ${githubConfig.owner}/${githubConfig.repo} in ${receipt.latencyMs}ms.`
      });
    } else {
      setStatusMessage({ type: 'error', text: receipt.error || 'Failed to push database snapshot.' });
    }
  };

  const handlePullFromGitHubDb = async () => {
    setBusyAction('pull');
    setStatusMessage(null);
    const adapter = createAdapter();
    const res = await adapter.pullFullSnapshot();
    setBusyAction(null);

    if (res.ok && res.bundle) {
      onHydrateFromDb({
        profile: res.bundle.profile,
        jobs: res.bundle.jobs,
        applications: res.bundle.applications
      });
      const synced = res.bundle.metadata?.lastSyncedAt || new Date().toISOString();
      setLastSyncedAt(synced);
      setStatusMessage({
        type: 'success',
        text: `Pulled live data from ${githubConfig.owner}/${githubConfig.repo} (${res.bundle.jobs.length} jobs, ${res.bundle.applications.length} apps) in ${res.latencyMs}ms.`
      });
    } else {
      setStatusMessage({ type: 'error', text: res.error || 'Failed to pull from GitHub DB.' });
    }
  };

  const handleDisconnectPat = () => {
    setGithubPat('');
    setVerification(null);
    setSyncReceipt(null);
    setStatusMessage({ type: 'success', text: 'Cleared GitHub PAT from local browser vault.' });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* GitHub Private Repository Database Card */}
      <div className="bg-[#0B0F19] border border-white/5 rounded-xl p-6 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Database className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>Private GitHub Repository Database</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  ZERO COST
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Persist your resume profile, job targets, and applications directly in a private GitHub repo as JSON collections.
              </p>
            </div>
          </div>

          {lastSyncedAt && (
            <div className="text-right font-mono text-[10px] text-emerald-400">
              <div>LAST SYNCED</div>
              <div className="text-slate-400">{new Date(lastSyncedAt).toLocaleTimeString()}</div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="text-slate-400 mb-1 block font-medium">GitHub Owner</label>
            <input
              type="text"
              value={githubConfig.owner}
              onChange={(e) => setGithubConfig({ ...githubConfig, owner: e.target.value })}
              placeholder="BishnoiNaveen"
              className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500/50"
            />
          </div>

          <div>
            <label className="text-slate-400 mb-1 block font-medium">Private DB Repository</label>
            <input
              type="text"
              value={githubConfig.repo}
              onChange={(e) => setGithubConfig({ ...githubConfig, repo: e.target.value })}
              placeholder="talentpulse-db"
              className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500/50"
            />
          </div>

          <div>
            <label className="text-slate-400 mb-1 block font-medium">Branch</label>
            <input
              type="text"
              value={githubConfig.branch}
              onChange={(e) => setGithubConfig({ ...githubConfig, branch: e.target.value })}
              placeholder="main"
              className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500/50"
            />
          </div>
        </div>

        <div className="text-xs space-y-2">
          <label className="text-slate-400 flex items-center justify-between font-medium">
            <span className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              GitHub Personal Access Token (Stored strictly in your browser)
            </span>
            {githubPat && (
              <button
                type="button"
                onClick={handleDisconnectPat}
                className="text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                Clear Token
              </button>
            )}
          </label>
          <input
            type="password"
            autoComplete="off"
            value={githubPat}
            onChange={(e) => setGithubPat(e.target.value)}
            placeholder="github_pat_... or gho_... (repo scope)"
            className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500/50"
          />
          <p className="text-[11px] text-slate-500">
            Zero tokens are ever committed to source code. Requests go directly over HTTPS to api.github.com.
          </p>
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={githubConfig.autoSync}
              onChange={(e) => setGithubConfig({ ...githubConfig, autoSync: e.target.checked })}
              className="rounded border-white/20 bg-[#07090E] text-emerald-500 focus:ring-0"
            />
            <span>Auto-push updates to private GitHub DB on CRM edits</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleTestConnection}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-medium transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${busyAction === 'verify' ? 'animate-spin' : ''}`} />
            <span>Test Private Repo Connection</span>
          </button>

          <button
            type="button"
            disabled={busyAction !== null || !githubPat}
            onClick={handlePushToGitHubDb}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-semibold transition-all disabled:opacity-40"
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>{busyAction === 'push' ? 'Pushing...' : 'Push State to GitHub DB'}</span>
          </button>

          <button
            type="button"
            disabled={busyAction !== null || !githubPat}
            onClick={handlePullFromGitHubDb}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/30 text-teal-300 text-xs font-semibold transition-all disabled:opacity-40"
          >
            <DownloadCloud className="w-3.5 h-3.5" />
            <span>{busyAction === 'pull' ? 'Pulling...' : 'Pull State from GitHub DB'}</span>
          </button>
        </div>

        {statusMessage && (
          <div
            className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${
              statusMessage.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {verification?.ok && (
          <div className="p-3 rounded-lg bg-[#07090E] border border-white/10 text-[11px] font-mono text-slate-300 grid grid-cols-2 md:grid-cols-4 gap-2">
            <div>
              <span className="text-slate-500 block">REPO</span>
              <span>{verification.fullName}</span>
            </div>
            <div>
              <span className="text-slate-500 block">VISIBILITY</span>
              <span className={verification.isPrivate ? 'text-emerald-400' : 'text-amber-400'}>
                {verification.isPrivate ? 'PRIVATE' : 'PUBLIC'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">WRITE ACCESS</span>
              <span className="text-emerald-400">{verification.canPush ? 'GRANTED' : 'READ-ONLY'}</span>
            </div>
            <div>
              <span className="text-slate-500 block">LATENCY</span>
              <span>{verification.latencyMs}ms</span>
            </div>
          </div>
        )}

        {syncReceipt && syncReceipt.ok && (
          <div className="p-3 rounded-lg bg-[#07090E] border border-emerald-500/20 text-[11px] font-mono space-y-1">
            <div className="text-emerald-400 font-semibold">GITHUB COMMIT RECEIPTS</div>
            {syncReceipt.results.map((r) => (
              <div key={r.path} className="flex items-center justify-between text-slate-300">
                <span>{r.path}</span>
                <span className="text-slate-500">sha:{r.commitSha?.slice(0, 7) || 'ok'}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Gemini API Key Settings Card */}
      <div className="bg-[#0B0F19] border border-white/5 rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-3 pb-4 border-b border-white/5">
          <Sliders className="w-5 h-5 text-emerald-400" />
          <div>
            <h3 className="text-sm font-bold text-white">Gemini API & AI Engine Settings</h3>
            <p className="text-xs text-slate-400">Configure your Google Gemini API key or utilize the local deterministic engine.</p>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="text-slate-400 mb-1.5 block font-medium">Google Gemini API Key (@[plugin:gemini-api])</label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                autoComplete="off"
                placeholder="AIzaSy..."
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="w-full bg-[#07090E] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-500/50"
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Free tier keys available at <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">Google AI Studio</a>. If blank, TalentPulse operates in 100% offline local inference mode.
            </p>
          </div>

          <button
            type="button"
            onClick={onSaveApiKey}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold transition-all"
          >
            <CheckCircle className="w-4 h-4" />
            <span>{keySaved ? 'Saved to Local Vault!' : 'Save Key'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
