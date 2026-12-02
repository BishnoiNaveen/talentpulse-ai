import React, { useState, useEffect } from 'react';
import {
  Search,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  BookmarkPlus,
  Zap,
  Copy,
  Check,
  Plus,
  Trash2,
  Send
} from 'lucide-react';
import type { JobTarget, SavedScreeningAnswer, SyncedJobListing } from '../../types';
import {
  syncLiveJobsFeed,
  filterJobsDeterministic,
  INITIAL_VERIFIED_JOBS_FEED,
  type JobSearchFilters
} from '../../lib/jobSyncEngine';

interface AutoApplyPageProps {
  initialQuery?: string;
  jobs: JobTarget[];
  setJobs: React.Dispatch<React.SetStateAction<JobTarget[]>>;
  savedAnswers: SavedScreeningAnswer[];
  setSavedAnswers: React.Dispatch<React.SetStateAction<SavedScreeningAnswer[]>>;
}

export const AutoApplyPage: React.FC<AutoApplyPageProps> = ({
  initialQuery = '',
  jobs,
  setJobs,
  savedAnswers,
  setSavedAnswers
}) => {
  const [viewMode, setViewMode] = useState<'search' | 'answers'>('search');
  const [filters, setFilters] = useState<JobSearchFilters>({
    query: initialQuery,
    location: 'All',
    jobType: 'All',
    workplace: 'All',
    level: 'All',
    jobSite: 'All',
    exclude: ''
  });
  const [listings, setListings] = useState<SyncedJobListing[]>(INITIAL_VERIFIED_JOBS_FEED);
  const [syncMeta, setSyncMeta] = useState<{
    fromCache: boolean;
    sourceSummary: string;
    syncedAt: string;
    syncSlot: string;
  } | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [applyBanner, setApplyBanner] = useState<string | null>(null);

  // New saved answer form
  const [newQ, setNewQ] = useState('');
  const [newA, setNewA] = useState('');

  useEffect(() => {
    if (initialQuery) {
      setFilters((prev) => ({ ...prev, query: initialQuery }));
    }
  }, [initialQuery]);

  const handleSyncJobs = async (forceRefresh = false) => {
    setSyncing(true);
    const res = await syncLiveJobsFeed(filters.query || 'python', forceRefresh);
    setListings(res.jobs);
    setSyncMeta({
      fromCache: res.fromCache,
      sourceSummary: res.sourceSummary,
      syncedAt: res.syncedAt,
      syncSlot: res.syncSlot
    });
    setSyncing(false);
  };

  useEffect(() => {
    handleSyncJobs(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredJobs = filterJobsDeterministic(listings, filters);

  const trackJob = (listing: SyncedJobListing, status: JobTarget['status']) => {
    const today = new Date().toISOString().slice(0, 10);
    const existingIdx = jobs.findIndex(
      (j) =>
        j.title.toLowerCase() === listing.title.toLowerCase() &&
        j.company.toLowerCase() === listing.company.toLowerCase()
    );
    if (existingIdx !== -1) {
      if (status === 'Applied' && jobs[existingIdx].status !== 'Applied') {
        setJobs((prev) =>
          prev.map((j, idx) =>
            idx === existingIdx ? { ...j, status: 'Applied', dateUpdated: today } : j
          )
        );
      }
      return;
    }

    const mappedChannel: JobTarget['channel'] =
      listing.source === 'Naukri'
        ? 'Naukri'
        : listing.source === 'LinkedIn'
        ? 'LinkedIn Easy Apply'
        : 'Company Portal';

    const entry: JobTarget = {
      id: `job-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: listing.title,
      company: listing.company,
      location: listing.location,
      description: listing.description,
      url: listing.url,
      salary: listing.salary,
      channel: mappedChannel,
      status,
      dateAdded: today,
      dateUpdated: today,
      notes: `Synced from ${listing.source} (${listing.workplace})`
    };

    setJobs((prev) => [entry, ...prev]);
  };

  const handleApplyOne = (listing: SyncedJobListing) => {
    trackJob(listing, 'Applied');
    setApplyBanner(`Applied & tracked in Job Tracker: ${listing.title} (${listing.company})`);
    if (listing.url && listing.url.startsWith('http')) {
      window.open(listing.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleBatchQueueSelected = () => {
    const picked = listings.filter((l) => selectedIds.includes(l.id));
    picked.forEach((l) => trackJob(l, 'Identified'));
    setSelectedIds([]);
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAddSavedAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQ.trim() || !newA.trim()) return;
    setSavedAnswers((prev) => [
      {
        id: `sa-${Date.now()}`,
        question: newQ.trim(),
        answer: newA.trim(),
        category: 'Technical'
      },
      ...prev
    ]);
    setNewQ('');
    setNewA('');
  };

  const isTracked = (listing: SyncedJobListing) =>
    jobs.some(
      (j) =>
        j.title.toLowerCase() === listing.title.toLowerCase() &&
        j.company.toLowerCase() === listing.company.toLowerCase()
    );

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Hero Banner matching NextHire /auto-apply/app/search */}
      <section className="nh-hero-gradient rounded-[28px] px-6 py-10 text-center space-y-5 border border-[#e3e7e7]/60">
        <div className="max-w-2xl mx-auto space-y-2">
          <h1 className="text-[30px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#1a3338]">
            Find the job. Auto Apply does the rest.
          </h1>
          <p className="text-[14px] text-[#5b6b70]">
            Sync live openings from open remote boards & Indian portals without burning AI tokens. Filter instantly, reuse Saved Screening Answers, and track applications.
          </p>
        </div>

        {/* Sub-nav Pills */}
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('search')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              viewMode === 'search'
                ? 'bg-[#1a3338] text-white'
                : 'bg-white text-[#3c4d52] border border-[#e3e7e7]'
            }`}
          >
            Live Job Sync & Search
          </button>
          <button
            type="button"
            onClick={() => setViewMode('answers')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              viewMode === 'answers'
                ? 'bg-[#1a3338] text-white'
                : 'bg-white text-[#3c4d52] border border-[#e3e7e7]'
            }`}
          >
            Saved Screening Answers ({savedAnswers.length})
          </button>
        </div>

        {viewMode === 'search' && (
          <div className="max-w-3xl mx-auto space-y-3">
            <div className="bg-white rounded-full border border-[#e3e7e7] shadow-sm pl-5 pr-2 py-2 flex items-center gap-3">
              <Search className="w-4 h-4 text-[#8a979b] shrink-0" />
              <input
                type="text"
                value={filters.query}
                onChange={(e) => setFilters({ ...filters, query: e.target.value })}
                placeholder="Job title, skill or company (e.g. Python, Data Analyst, SQL)"
                className="flex-1 bg-transparent text-sm text-[#0a1217] placeholder:text-[#8a979b] focus:outline-none"
              />
              <button
                type="button"
                disabled={syncing}
                onClick={() => handleSyncJobs(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1a3338] hover:bg-[#244148] text-white text-xs font-medium transition-colors shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
                <span>{syncing ? 'Syncing...' : 'Sync Jobs'}</span>
              </button>
            </div>

            {/* Filter Pills matching NextHire */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              <select
                aria-label="Location filter"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="rounded-full bg-white border border-[#e3e7e7] px-3 py-1.5 text-[#1a3338] focus:outline-none"
              >
                <option value="All">Location: All</option>
                <option value="India">India</option>
                <option value="Remote">Remote</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Gurugram">Gurugram</option>
              </select>

              <select
                aria-label="Workplace filter"
                value={filters.workplace}
                onChange={(e) => setFilters({ ...filters, workplace: e.target.value })}
                className="rounded-full bg-white border border-[#e3e7e7] px-3 py-1.5 text-[#1a3338] focus:outline-none"
              >
                <option value="All">Workplace: All</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>

              <select
                aria-label="Level filter"
                value={filters.level}
                onChange={(e) => setFilters({ ...filters, level: e.target.value })}
                className="rounded-full bg-white border border-[#e3e7e7] px-3 py-1.5 text-[#1a3338] focus:outline-none"
              >
                <option value="All">Level: All</option>
                <option value="Entry / Fresher">Entry / Fresher</option>
                <option value="Mid-Level">Mid-Level</option>
                <option value="Senior">Senior</option>
              </select>

              <select
                aria-label="Job site filter"
                value={filters.jobSite}
                onChange={(e) => setFilters({ ...filters, jobSite: e.target.value })}
                className="rounded-full bg-white border border-[#e3e7e7] px-3 py-1.5 text-[#1a3338] focus:outline-none"
              >
                <option value="All">Job site: All</option>
                <option value="Remotive">Remotive</option>
                <option value="Arbeitnow">Arbeitnow</option>
                <option value="Jobicy">Jobicy</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Naukri">Naukri</option>
                <option value="IIMJobs">IIMJobs</option>
              </select>

              <input
                type="text"
                value={filters.exclude}
                onChange={(e) => setFilters({ ...filters, exclude: e.target.value })}
                placeholder="+ Exclude keywords (comma)"
                className="rounded-full bg-white border border-[#e3e7e7] px-3 py-1.5 text-[#1a3338] placeholder:text-[#8a979b] w-44 focus:outline-none"
              />
            </div>
          </div>
        )}
      </section>

      {viewMode === 'search' ? (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#5b6b70]">
              <span className="font-semibold text-[#1a3338]">{filteredJobs.length} openings found</span>
              {syncMeta && (
                <>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#eef1f1] text-[#3c4d52] font-mono text-[11px]">
                    <Zap className="w-3 h-3 text-[#0f766e]" />
                    {syncMeta.fromCache ? `Cached (${syncMeta.syncSlot})` : syncMeta.sourceSummary}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#e3f6ec] text-[#14532d] font-mono text-[11px]">
                    Auto Sync: 2x/day (AM/PM)
                  </span>
                </>
              )}
            </div>

            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={handleBatchQueueSelected}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1a3338] text-white font-medium"
              >
                <Send className="w-3.5 h-3.5 text-[#0fddcc]" />
                <span>Queue {selectedIds.length} Selected to Job Tracker</span>
              </button>
            )}
          </div>

          {applyBanner && (
            <div className="p-3 rounded-xl bg-[#e3f6ec] border border-[#d3f3df] text-xs text-[#14532d] flex items-center justify-between">
              <span className="font-medium">{applyBanner}</span>
              <button type="button" onClick={() => setApplyBanner(null)} className="underline text-[11px]">
                Dismiss
              </button>
            </div>
          )}

          <div className="space-y-3">
            {filteredJobs.map((job) => {
              const tracked = isTracked(job);
              return (
                <div
                  key={job.id}
                  className="bg-white rounded-2xl border border-[#e3e7e7] hover:border-[#1a3338]/30 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <input
                      type="checkbox"
                      aria-label={`Select ${job.title}`}
                      checked={selectedIds.includes(job.id)}
                      onChange={() => toggleSelect(job.id)}
                      className="mt-1 rounded border-[#e3e7e7] text-[#1a3338] focus:ring-0"
                    />
                    <div className="w-10 h-10 rounded-xl bg-[#f4f6f6] border border-[#e3e7e7] flex items-center justify-center font-semibold text-sm text-[#1a3338] shrink-0">
                      {job.company.charAt(0)}
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[15px] font-semibold text-[#1a3338]">{job.title}</h3>
                        <span className="px-2 py-0.5 rounded-full bg-[#eef3fb] text-[#1e4f8a] text-[11px] font-medium">
                          {job.source}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#f4f6f6] text-[#3c4d52] text-[11px]">
                          {job.workplace}
                        </span>
                      </div>
                      <div className="text-xs text-[#5b6b70]">
                        <span className="font-medium text-[#0a1217]">{job.company}</span> · {job.location} · {job.postedAt} · {job.salary || 'Salary not listed'}
                      </div>
                      <p className="text-xs text-[#5b6b70] line-clamp-2 max-w-2xl">{job.description}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {job.skills.map((s) => (
                          <span key={s} className="px-2 py-0.5 rounded-full bg-[#f4f6f6] text-[#3c4d52] text-[11px]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pl-7 md:pl-0">
                    {tracked ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#d3f3df] text-[#14532d] text-xs font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Tracked
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => trackJob(job, 'Identified')}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#e3e7e7] text-xs font-medium text-[#1a3338] hover:bg-[#f4f6f6]"
                      >
                        <BookmarkPlus className="w-3.5 h-3.5" />
                        <span>Bookmark</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleApplyOne(job)}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1a3338] hover:bg-[#244148] text-white text-xs font-medium transition-colors"
                    >
                      <span>Apply</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <section className="space-y-4">
          <form onSubmit={handleAddSavedAnswer} className="bg-white rounded-2xl border border-[#e3e7e7] p-5 space-y-3 text-xs">
            <h3 className="text-sm font-semibold text-[#1a3338]">Add Reusable Screening Answer</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={newQ}
                onChange={(e) => setNewQ(e.target.value)}
                placeholder="Question (e.g. Expected CTC?)"
                className="rounded-lg border border-[#e3e7e7] bg-[#f4f6f6]/50 px-3 py-2 text-[#0a1217]"
              />
              <input
                type="text"
                required
                value={newA}
                onChange={(e) => setNewA(e.target.value)}
                placeholder="Your reusable factual answer..."
                className="rounded-lg border border-[#e3e7e7] bg-[#f4f6f6]/50 px-3 py-2 text-[#0a1217]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1a3338] text-white font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              Save Screening Answer
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedAnswers.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl border border-[#e3e7e7] p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-[#eef3fb] text-[#1e4f8a] text-[10.5px] font-medium">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(item.answer);
                        setCopiedId(item.id);
                        setTimeout(() => setCopiedId(null), 1500);
                      }}
                      className="text-[#0f766e] hover:underline flex items-center gap-1"
                    >
                      {copiedId === item.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      {copiedId === item.id ? 'Copied' : 'Copy'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSavedAnswers((prev) => prev.filter((x) => x.id !== item.id))}
                      aria-label="Delete saved answer"
                      className="text-[#8a979b] hover:text-[#b42318]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="font-semibold text-[#1a3338]">{item.question}</div>
                <div className="text-[#5b6b70] break-all">{item.answer}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
