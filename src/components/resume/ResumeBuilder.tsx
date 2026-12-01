import React, { useState } from 'react';
import { Plus, Trash2, Sparkles, Check, RefreshCw } from 'lucide-react';
import type { CandidateProfile } from '../../types';

interface ResumeBuilderProps {
  profile: CandidateProfile;
  setProfile: React.Dispatch<React.SetStateAction<CandidateProfile>>;
}

export const ResumeBuilder: React.FC<ResumeBuilderProps> = ({ profile, setProfile }) => {
  const [activeSection, setActiveSection] = useState<'profile' | 'skills' | 'experience' | 'projects'>('experience');

  const updateProfileField = (field: keyof CandidateProfile, value: unknown) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const addExperienceBullet = (expId: string) => {
    setProfile(prev => ({
      ...prev,
      experience: prev.experience.map(e => 
        e.id === expId ? { ...e, bullets: [...e.bullets, 'Engineered [System/Feature] in Python, reducing latency by 45%.'] } : e
      )
    }));
  };

  const updateBullet = (expId: string, bulletIdx: number, newText: string) => {
    setProfile(prev => ({
      ...prev,
      experience: prev.experience.map(e => {
        if (e.id !== expId) return e;
        const newBullets = [...e.bullets];
        newBullets[bulletIdx] = newText;
        return { ...e, bullets: newBullets };
      })
    }));
  };

  const removeBullet = (expId: string, bulletIdx: number) => {
    setProfile(prev => ({
      ...prev,
      experience: prev.experience.map(e => {
        if (e.id !== expId) return e;
        return { ...e, bullets: e.bullets.filter((_, i) => i !== bulletIdx) };
      })
    }));
  };

  return (
    <div className="bg-[#0B0F19] border border-white/5 rounded-xl p-5 space-y-5">
      {/* Tab Navigation */}
      <div className="flex border-b border-white/5 gap-2 pb-3 overflow-x-auto">
        {(['experience', 'skills', 'projects', 'profile'] as const).map(sec => (
          <button
            key={sec}
            onClick={() => setActiveSection(sec)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
              activeSection === sec
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      {/* Experience Editor */}
      {activeSection === 'experience' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white">Work Experience (Contextual Action-Bullet XYZ Standard)</span>
            <span className="text-[11px] text-slate-500 font-mono">Bans: spearheaded, leveraged, fostered</span>
          </div>

          {profile.experience.map((exp) => (
            <div key={exp.id} className="p-4 rounded-lg bg-white/[0.02] border border-white/5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-slate-400 mb-1 block">Role Title</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => {
                      const val = e.target.value;
                      setProfile(prev => ({
                        ...prev,
                        experience: prev.experience.map(item => item.id === exp.id ? { ...item, role: val } : item)
                      }));
                    }}
                    className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 mb-1 block">Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => {
                      const val = e.target.value;
                      setProfile(prev => ({
                        ...prev,
                        experience: prev.experience.map(item => item.id === exp.id ? { ...item, company: val } : item)
                      }));
                    }}
                    className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>
              </div>

              {/* Bullets List */}
              <div className="space-y-2 pt-2">
                <label className="text-[11px] text-slate-400 block font-medium">Impact Bullets (XYZ Formula)</label>
                {exp.bullets.map((b, bIdx) => (
                  <div key={bIdx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={b}
                      onChange={(e) => updateBullet(exp.id, bIdx, e.target.value)}
                      className="flex-1 bg-[#07090E] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/50 font-sans"
                    />
                    <button
                      onClick={() => removeBullet(exp.id, bIdx)}
                      className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors"
                      title="Remove bullet"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

                <button
                  onClick={() => addExperienceBullet(exp.id)}
                  className="flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-medium pt-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Action Bullet</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills Editor */}
      {activeSection === 'skills' && (
        <div className="space-y-4 text-xs">
          <div>
            <label className="text-slate-400 mb-1 block">Languages (comma-separated)</label>
            <input
              type="text"
              value={profile.skills.languages.join(', ')}
              onChange={(e) => {
                const arr = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                setProfile(prev => ({ ...prev, skills: { ...prev.skills, languages: arr } }));
              }}
              className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 font-mono"
            />
          </div>
          <div>
            <label className="text-slate-400 mb-1 block">Databases & Caching (comma-separated)</label>
            <input
              type="text"
              value={profile.skills.databases.join(', ')}
              onChange={(e) => {
                const arr = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                setProfile(prev => ({ ...prev, skills: { ...prev.skills, databases: arr } }));
              }}
              className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 font-mono"
            />
          </div>
          <div>
            <label className="text-slate-400 mb-1 block">Cloud & Protocols (comma-separated)</label>
            <input
              type="text"
              value={profile.skills.cloud.join(', ')}
              onChange={(e) => {
                const arr = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                setProfile(prev => ({ ...prev, skills: { ...prev.skills, cloud: arr } }));
              }}
              className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50 font-mono"
            />
          </div>
        </div>
      )}

      {/* Profile & Summary Editor */}
      {activeSection === 'profile' && (
        <div className="space-y-4 text-xs">
          <div>
            <label className="text-slate-400 mb-1 block">Full Name</label>
            <input
              type="text"
              value={profile.fullName}
              onChange={(e) => updateProfileField('fullName', e.target.value)}
              className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50"
            />
          </div>
          <div>
            <label className="text-slate-400 mb-1 block">Headline / Target Specialization</label>
            <input
              type="text"
              value={profile.headline}
              onChange={(e) => updateProfileField('headline', e.target.value)}
              className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-emerald-500/50"
            />
          </div>
          <div>
            <label className="text-slate-400 mb-1 block">Professional Summary (Concise & Quantified)</label>
            <textarea
              rows={4}
              value={profile.summary}
              onChange={(e) => updateProfileField('summary', e.target.value)}
              className="w-full bg-[#07090E] border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-emerald-500/50 leading-relaxed"
            />
          </div>
        </div>
      )}

      {/* Projects Editor */}
      {activeSection === 'projects' && (
        <div className="space-y-4 text-xs">
          {profile.projects.map((proj, pIdx) => (
            <div key={proj.id} className="p-3 bg-white/[0.02] border border-white/5 rounded-lg space-y-2">
              <input
                type="text"
                value={proj.name}
                onChange={(e) => {
                  const val = e.target.value;
                  setProfile(prev => ({
                    ...prev,
                    projects: prev.projects.map((p, i) => i === pIdx ? { ...p, name: val } : p)
                  }));
                }}
                className="w-full bg-[#07090E] border border-white/10 rounded px-2.5 py-1 text-white font-semibold"
              />
              <textarea
                rows={2}
                value={proj.description}
                onChange={(e) => {
                  const val = e.target.value;
                  setProfile(prev => ({
                    ...prev,
                    projects: prev.projects.map((p, i) => i === pIdx ? { ...p, description: val } : p)
                  }));
                }}
                className="w-full bg-[#07090E] border border-white/10 rounded p-2 text-slate-300"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
