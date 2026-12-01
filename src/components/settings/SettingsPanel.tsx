import React, { useState } from 'react';
import {
  Key,
  Sliders,
  CheckCircle2,
  Database,
  Lock,
  UploadCloud,
  DownloadCloud,
  RefreshCw,
  AlertTriangle,
  Trash2,
  ShieldCheck,
  Zap,
  Sparkles
} from 'lucide-react';
import type { CandidateProfile, JobTarget, CandidateApplication } from '../../types';
import {
  GitHubDatabaseAdapter,
  type GitHubDbConfig,
  type GitHubRepoVerification,
  type GitHubSyncReceipt
} from '../../lib/githubDatabase';
import { testGeminiConnection, GEMINI_MODELS } from '../../lib/geminiClient';
import { getCacheStats, clearAllAiCache, type CacheStats } from '../../lib/aiCache';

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
  openSecurityModal: () => void;
  onCacheCleared?: () => void;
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
  setLastSyncedAt,
  openSecurityModal,
  onCacheCleared
}) => {
  const [busyAction, setBusyAction] = useState<'verify' | 'push' | 'pull' | 'gemini' | null>(null);
  const [verification, setVerification] = useState<GitHubRepoVerification | null>(null);
  const [syncReceipt, setSyncReceipt] = useState<GitHubSyncReceipt | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [geminiStatus, setGeminiStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [selectedModel, setSelectedModel] = useState<string>(GEMINI_MODELS[0]);
  const [cacheStats, setCacheStats] = useState<CacheStats>(() => getCacheStats());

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

  const handleTestGemini = async () => {
    setBusyAction('gemini');
    setGeminiStatus(null);
    const res = await testGeminiConnection(geminiKey, selectedModel);
    setGeminiStatus({ ok: res.ok, message: res.message });
    setBusyAction(null);
  };

  const handleClearCache = () => {
    clearAllAiCache();
    setCacheStats(getCacheStats());
    onCacheCleared?.();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* 1. Private GitHub Repository Database Card */}
      <div className="bg-white border border-[#e3e7e7] rounded-2xl p-6 space-y-5 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-[#eef1f1]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#e3f6ec] flex items-center justify-center">
              <Database className="w-5 h-5 text-[#047857]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1a3338] flex items-center gap-2">
                <span>Private GitHub Repository Database</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#d3f3df] text-[#14532d]">
                  ZERO COST
                </span>
              </h3>
              <p className="text-xs text-[#5b6b70]">
                Persist your resume profile, job targets, and applications directly in a private GitHub repo as JSON collections.
              </p>
            </div>
          </div>

          {lastSyncedAt && (
            <div className="text-right font-mono text-[10px] text-[#047857]">
              <div>LAST SYNCED</div>
              <div className="text-[#5b6b70]">{new Date(lastSyncedAt).toLocaleTimeString()}</div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="text-[#5b6b70] mb-1 block font-medium">GitHub Owner</label>
            <input
              type="text"
              value={githubConfig.owner}
              onChange={(e) => setGithubConfig({ ...githubConfig, owner: e.target.value })}
              placeholder="BishnoiNaveen"
              className="w-full bg-[#f4f6f6]/50 border border-[#e3e7e7] rounded-lg px-3 py-2 text-[#0a1217] font-mono focus:outline-none focus:border-[#1a3338]"
            />
          </div>

          <div>
            <label className="text-[#5b6b70] mb-1 block font-medium">Private DB Repository</label>
            <input
              type="text"
              value={githubConfig.repo}
              onChange={(e) => setGithubConfig({ ...githubConfig, repo: e.target.value })}
              placeholder="talentpulse-db"
              className="w-full bg-[#f4f6f6]/50 border border-[#e3e7e7] rounded-lg px-3 py-2 text-[#0a1217] font-mono focus:outline-none focus:border-[#1a3338]"
            />
          </div>

          <div>
            <label className="text-[#5b6b70] mb-1 block font-medium">Branch</label>
            <input
              type="text"
              value={githubConfig.branch}
              onChange={(e) => setGithubConfig({ ...githubConfig, branch: e.target.value })}
              placeholder="main"
              className="w-full bg-[#f4f6f6]/50 border border-[#e3e7e7] rounded-lg px-3 py-2 text-[#0a1217] font-mono focus:outline-none focus:border-[#1a3338]"
            />
          </div>
        </div>

        <div className="text-xs space-y-2">
          <div className="text-[#5b6b70] flex items-center justify-between font-medium">
            <label htmlFor="github-pat-input" className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#047857]" />
              GitHub Personal Access Token (Stored strictly in your browser)
            </label>
            {githubPat && (
              <button
                type="button"
                onClick={handleDisconnectPat}
                className="text-[11px] text-[#b42318] hover:underline flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                Clear Token
              </button>
            )}
          </div>
          <input
            id="github-pat-input"
            type="password"
            autoComplete="off"
            value={githubPat}
            onChange={(e) => setGithubPat(e.target.value)}
            placeholder="github_pat_... or gho_... (repo scope)"
            className="w-full bg-[#f4f6f6]/50 border border-[#e3e7e7] rounded-lg px-3 py-2 text-[#0a1217] font-mono focus:outline-none focus:border-[#1a3338]"
          />
          <p className="text-[11px] text-[#5b6b70]">
            Zero tokens exist in source code. Requests go directly over HTTPS to api.github.com.
          </p>
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 text-xs text-[#3c4d52] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={githubConfig.autoSync}
              onChange={(e) => setGithubConfig({ ...githubConfig, autoSync: e.target.checked })}
              className="rounded border-[#e3e7e7] text-[#1a3338] focus:ring-0"
            />
            <span>Auto-push updates to private GitHub DB on CRM edits</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleTestConnection}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#f4f6f6] hover:bg-[#eaeded] border border-[#e3e7e7] text-[#1a3338] text-xs font-medium transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${busyAction === 'verify' ? 'animate-spin' : ''}`} />
            <span>Test Private Repo Connection</span>
          </button>

          <button
            type="button"
            disabled={busyAction !== null || !githubPat}
            onClick={handlePushToGitHubDb}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a3338] hover:bg-[#244148] text-white text-xs font-medium transition-colors disabled:opacity-40"
          >
            <UploadCloud className="w-3.5 h-3.5 text-[#0fddcc]" />
            <span>{busyAction === 'push' ? 'Pushing...' : 'Push State to GitHub DB'}</span>
          </button>

          <button
            type="button"
            disabled={busyAction !== null || !githubPat}
            onClick={handlePullFromGitHubDb}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#e3f6ec] hover:bg-[#d3f3df] text-[#14532d] text-xs font-medium transition-colors disabled:opacity-40"
          >
            <DownloadCloud className="w-3.5 h-3.5" />
            <span>{busyAction === 'pull' ? 'Pulling...' : 'Pull State from GitHub DB'}</span>
          </button>
        </div>

        {statusMessage && (
          <div
            className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
              statusMessage.type === 'success'
                ? 'bg-[#e3f6ec] border-[#d3f3df] text-[#14532d]'
                : 'bg-[#fcdcd8] border-[#fcdcd8] text-[#8a1c13]'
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
          <div className="p-3.5 rounded-xl bg-[#f4f6f6] border border-[#e3e7e7] text-[11px] font-mono text-[#3c4d52] grid grid-cols-2 md:grid-cols-4 gap-2">
            <div>
              <span className="text-[#8a979b] block">REPO</span>
              <span className="text-[#0a1217]">{verification.fullName}</span>
            </div>
            <div>
              <span className="text-[#8a979b] block">VISIBILITY</span>
              <span className={verification.isPrivate ? 'text-[#14532d] font-bold' : 'text-[#6b4309] font-bold'}>
                {verification.isPrivate ? 'PRIVATE' : 'PUBLIC'}
              </span>
            </div>
            <div>
              <span className="text-[#8a979b] block">WRITE ACCESS</span>
              <span className="text-[#14532d] font-bold">{verification.canPush ? 'GRANTED' : 'READ-ONLY'}</span>
            </div>
            <div>
              <span className="text-[#8a979b] block">LATENCY</span>
              <span className="text-[#0a1217]">{verification.latencyMs}ms</span>
            </div>
          </div>
        )}

        {syncReceipt && syncReceipt.ok && (
          <div className="p-3.5 rounded-xl bg-[#f4f6f6] border border-[#d3f3df] text-[11px] font-mono space-y-1">
            <div className="text-[#14532d] font-semibold">GITHUB COMMIT RECEIPTS</div>
            {syncReceipt.results.map((r) => (
              <div key={r.path} className="flex items-center justify-between text-[#3c4d52]">
                <span>{r.path}</span>
                <span className="text-[#8a979b]">sha:{r.commitSha?.slice(0, 7) || 'ok'}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. Google Gemini API Settings Card */}
      <div className="bg-white border border-[#e3e7e7] rounded-2xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-[#eef1f1]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#dce8fb] flex items-center justify-center">
              <Sliders className="w-5 h-5 text-[#1e4f8a]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1a3338]">Google Gemini API Engine</h3>
              <p className="text-xs text-[#5b6b70]">
                Powers LinkedIn/Naukri profile rewrites, Cover Letters, Interview grading, and Outreach agents.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="md:col-span-2">
            <label htmlFor="gemini-key-input" className="text-[#5b6b70] mb-1.5 block font-medium">
              Google Gemini API Key
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-[#8a979b] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="gemini-key-input"
                type="password"
                autoComplete="off"
                placeholder="AIzaSy..."
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="w-full bg-[#f4f6f6]/50 border border-[#e3e7e7] rounded-lg pl-9 pr-3 py-2 text-[#0a1217] font-mono focus:outline-none focus:border-[#1a3338]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="gemini-model-select" className="text-[#5b6b70] mb-1.5 block font-medium">
              Active Model
            </label>
            <select
              id="gemini-model-select"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full bg-[#f4f6f6]/50 border border-[#e3e7e7] rounded-lg px-3 py-2 text-[#0a1217] font-mono"
            >
              {GEMINI_MODELS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-[11px] text-[#5b6b70]">
          Free tier keys available at{' '}
          <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" className="text-[#0f766e] font-medium hover:underline">
            Google AI Studio
          </a>
          . If left blank, deterministic local engines handle scoring, job sync, and templates cleanly.
        </p>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onSaveApiKey}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1a3338] hover:bg-[#244148] text-white text-xs font-medium transition-colors"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0fddcc]" />
            <span>{keySaved ? 'Saved to Local Vault!' : 'Save Key'}</span>
          </button>

          <button
            type="button"
            disabled={busyAction !== null || !geminiKey.trim()}
            onClick={handleTestGemini}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#eef3fb] hover:bg-[#dce8fb] text-[#1e4f8a] text-xs font-medium transition-colors disabled:opacity-40"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{busyAction === 'gemini' ? 'Testing Gemini...' : 'Test Gemini Connection'}</span>
          </button>
        </div>

        {geminiStatus && (
          <div
            className={`p-3 rounded-xl text-xs ${
              geminiStatus.ok ? 'bg-[#e3f6ec] text-[#14532d]' : 'bg-[#fcdcd8] text-[#8a1c13]'
            }`}
          >
            {geminiStatus.message}
          </div>
        )}
      </div>

      {/* 3. Response Cache & Security Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-[#e3e7e7] rounded-2xl p-5 space-y-3 shadow-sm text-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1a3338] flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#0f766e]" />
              Response Cache Metrics
            </h3>
            <button
              type="button"
              onClick={handleClearCache}
              className="text-[11px] text-[#8a1c13] hover:underline"
            >
              Clear Cache
            </button>
          </div>
          <p className="text-[#5b6b70]">
            Repeated prompts & job syncs hit deterministic cache first so AI tokens are never wasted.
          </p>
          <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-center">
            <div className="p-2.5 rounded-xl bg-[#f4f6f6]">
              <div className="text-[#8a979b] text-[10px]">CACHED</div>
              <div className="text-sm font-bold text-[#1a3338]">{cacheStats.entryCount}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#e3f6ec]">
              <div className="text-[#14532d] text-[10px]">HITS</div>
              <div className="text-sm font-bold text-[#14532d]">{cacheStats.hits}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#eef3fb]">
              <div className="text-[#1e4f8a] text-[10px]">SAVED CALLS</div>
              <div className="text-sm font-bold text-[#1e4f8a]">{cacheStats.savedApiCalls}</div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#e3e7e7] rounded-2xl p-5 space-y-3 shadow-sm text-xs flex flex-col justify-between">
          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-[#1a3338] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#047857]" />
              OWASP Security Testing Gate
            </h3>
            <p className="text-[#5b6b70]">
              Audited against OWASP WSTG v4 & Top 10:2025: zero hardcoded tokens, zero raw innerHTML/XSS sinks, zero unconsented tracking.
            </p>
          </div>
          <button
            type="button"
            onClick={openSecurityModal}
            className="w-full py-2 rounded-full bg-[#e3f6ec] hover:bg-[#d3f3df] text-[#14532d] font-semibold transition-colors"
          >
            Inspect Live OWASP Security Report
          </button>
        </div>
      </div>
    </div>
  );
};
