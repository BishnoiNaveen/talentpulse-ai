import React, { useState } from 'react';
import { Briefcase, Plus, ExternalLink, Calendar, MapPin, Building, Trash2, CheckCircle2 } from 'lucide-react';
import type { JobTarget } from '../../types';

interface ApplicationCrmProps {
  jobs: JobTarget[];
  setJobs: React.Dispatch<React.SetStateAction<JobTarget[]>>;
}

export const ApplicationCrm: React.FC<ApplicationCrmProps> = ({ jobs, setJobs }) => {
  const [filter, setFilter] = useState<string>('All');
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newLocation, setNewLocation] = useState('Remote, India');
  const [newChannel, setNewChannel] = useState<'LinkedIn Easy Apply' | 'Company Portal' | 'Email Outreach' | 'WhatsApp Recruiter'>('LinkedIn Easy Apply');

  const filteredJobs = filter === 'All' 
    ? jobs 
    : jobs.filter(j => j.status === filter);

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newCompany) return;

    const newJob: JobTarget = {
      id: `job-${Date.now()}`,
      title: newTitle,
      company: newCompany,
      location: newLocation,
      description: 'Role tracked via TalentPulse CRM.',
      channel: newChannel,
      status: 'Identified',
      dateAdded: new Date().toISOString().split('T')[0],
      dateUpdated: new Date().toISOString().split('T')[0]
    };

    setJobs(prev => [newJob, ...prev]);
    setNewTitle('');
    setNewCompany('');
    setIsAdding(false);
  };

  const updateStatus = (id: string, status: JobTarget['status']) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status, dateUpdated: new Date().toISOString().split('T')[0] } : j));
  };

  const deleteJob = (id: string) => {
    setJobs(prev => prev.filter(j => j.id !== id));
  };

  const getStatusBadge = (status: JobTarget['status']) => {
    switch (status) {
      case 'Applied': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Outreach Sent': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Interviewing': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'Offered': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      default: return 'bg-white/5 text-slate-400 border-white/10';
    }
  };

  return (
    <div className="bg-[#0B0F19] border border-white/5 rounded-xl p-5 space-y-5">
      {/* Top Bar: Stats & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-emerald-400" />
            <span>Job Pipeline & Outreach CRM</span>
          </h3>
          <p className="text-xs text-slate-400">
            Track applications, direct recruiter connections, and interview status.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-black font-semibold text-xs hover:bg-emerald-400 transition-all shadow-md shadow-emerald-500/20"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Opportunity</span>
        </button>
      </div>

      {/* Add Form Modal */}
      {isAdding && (
        <form onSubmit={handleAddJob} className="p-4 bg-white/[0.02] border border-white/10 rounded-xl space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="text-slate-400 block mb-1">Target Role</label>
              <input
                type="text"
                required
                placeholder="Data Analyst"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                className="w-full bg-[#07090E] border border-white/10 rounded px-2.5 py-1.5 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Company</label>
              <input
                type="text"
                required
                placeholder="Google / Stripe"
                value={newCompany}
                onChange={e => setNewCompany(e.target.value)}
                className="w-full bg-[#07090E] border border-white/10 rounded px-2.5 py-1.5 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Location</label>
              <input
                type="text"
                value={newLocation}
                onChange={e => setNewLocation(e.target.value)}
                className="w-full bg-[#07090E] border border-white/10 rounded px-2.5 py-1.5 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Channel</label>
              <select
                value={newChannel}
                onChange={e => setNewChannel(e.target.value as any)}
                className="w-full bg-[#07090E] border border-white/10 rounded px-2.5 py-1.5 text-white"
              >
                <option value="LinkedIn Easy Apply">LinkedIn Easy Apply</option>
                <option value="Company Portal">Company Portal</option>
                <option value="Email Outreach">Email Outreach</option>
                <option value="WhatsApp Recruiter">WhatsApp Recruiter</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-3 py-1.5 rounded bg-white/5 text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded bg-emerald-500 text-black font-semibold hover:bg-emerald-400"
            >
              Save Target
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
        {['All', 'Identified', 'Applied', 'Outreach Sent', 'Interviewing', 'Offered'].map(st => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            className={`px-3 py-1 rounded-full font-medium transition-all ${
              filter === st
                ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                : 'text-slate-400 hover:text-white bg-white/[0.02]'
            }`}
          >
            {st} ({st === 'All' ? jobs.length : jobs.filter(j => j.status === st).length})
          </button>
        ))}
      </div>

      {/* Opportunities List */}
      <div className="space-y-3">
        {filteredJobs.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs">
            No opportunities found in this stage.
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white text-sm">{job.title}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getStatusBadge(job.status)}`}>
                    {job.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-400 text-[11.5px]">
                  <span className="flex items-center gap-1 text-slate-300 font-medium">
                    <Building className="w-3.5 h-3.5 text-slate-500" />
                    {job.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {job.location}
                  </span>
                  <span className="text-emerald-400 font-mono">
                    {job.channel}
                  </span>
                </div>
                {job.notes && (
                  <p className="text-slate-400 text-[11px] italic pt-0.5">{job.notes}</p>
                )}
              </div>

              {/* Status Selector & Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={job.status}
                  onChange={(e) => updateStatus(job.id, e.target.value as any)}
                  className="bg-[#07090E] border border-white/10 rounded-lg px-2.5 py-1.5 text-slate-300 text-xs focus:outline-none focus:border-emerald-500/50"
                >
                  <option value="Identified">Identified</option>
                  <option value="Applied">Applied</option>
                  <option value="Outreach Sent">Outreach Sent</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Offered">Offered</option>
                  <option value="Archived">Archived</option>
                </select>

                <button
                  onClick={() => deleteJob(job.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors"
                  title="Delete target"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
