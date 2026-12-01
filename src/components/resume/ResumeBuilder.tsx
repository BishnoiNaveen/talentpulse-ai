import React, { useState } from 'react';
import { Plus, Trash2, Sparkles, Loader2 } from 'lucide-react';
import type { CandidateProfile } from '../../types';
import { callGeminiApi } from '../../lib/geminiClient';

interface ResumeBuilderProps {
  profile: CandidateProfile;
  setProfile: React.Dispatch<React.SetStateAction<CandidateProfile>>;
  targetJd?: string;
  geminiKey?: string;
}

export const ResumeBuilder: React.FC<ResumeBuilderProps> = ({
  profile,
  setProfile,
  targetJd = '',
  geminiKey = ''
}) => {
  const [activeSection, setActiveSection] = useState<'experience' | 'skills' | 'projects' | 'profile'>('experience');
  const [tailoringId, setTailoringId] = useState<string | null>(null);

  const updateProfileField = (field: keyof CandidateProfile, value: unknown) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const addExperienceBullet = (expId: string) => {
    setProfile((prev) => ({
      ...prev,
      experience: prev.experience.map((e) =>
        e.id === expId
          ? { ...e, bullets: [...e.bullets, 'Engineered automated Python workflow reducing manual reconciliation by 30%.'] }
          : e
      )
    }));
  };

  const updateBullet = (expId: string, bulletIdx: number, newText: string) => {
    setProfile((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => {
        if (e.id !== expId) return e;
        const newBullets = [...e.bullets];
        newBullets[bulletIdx] = newText;
        return { ...e, bullets: newBullets };
      })
    }));
  };

  const removeBullet = (expId: string, bulletIdx: number) => {
    setProfile((prev) => ({
      ...prev,
      experience: prev.experience.map((e) =>
        e.id === expId ? { ...e, bullets: e.bullets.filter((_, i) => i !== bulletIdx) } : e
      )
    }));
  };

  const handleAiTailorExperience = async (expId: string) => {
    if (!geminiKey.trim()) return;
    const exp = profile.experience.find((e) => e.id === expId);
    if (!exp) return;

    setTailoringId(expId);
    const prompt = [
      `Refine these resume bullets to align with the Target JD while preserving 100% of original facts, numbers, and technologies.`,
      `ROLE: ${exp.role} at ${exp.company}`,
      `TARGET JD: ${targetJd}`,
      `CURRENT BULLETS:\n${exp.bullets.map((b, i) => `${i + 1}. ${b}`).join('\n')}`,
      `Return valid JSON: {"bullets": string[]} with exact same bullet count, stronger XYZ action verbs (no AI buzzwords).`
    ].join('\n\n');

    const res = await callGeminiApi(prompt, {
      namespace: 'resume_tailor_bullets',
      apiKey: geminiKey,
      jsonMode: true,
      temperature: 0.2
    });

    if (res.isLiveAi && res.text) {
      try {
        const parsed = JSON.parse(res.text) as { bullets?: string[] };
        if (Array.isArray(parsed.bullets) && parsed.bullets.length > 0) {
          setProfile((prev) => ({
            ...prev,
            experience: prev.experience.map((e) =>
              e.id === expId ? { ...e, bullets: parsed.bullets as string[] } : e
            )
          }));
        }
      } catch {
        // leave bullets unchanged on parse failure
      }
    }
    setTailoringId(null);
  };

  return (
    <div className="bg-white border border-[#e3e7e7] rounded-2xl p-5 space-y-5 shadow-sm">
      {/* Tab Navigation */}
      <div className="flex border-b border-[#eef1f1] gap-2 pb-3 overflow-x-auto">
        {(['experience', 'skills', 'projects', 'profile'] as const).map((sec) => (
          <button
            type="button"
            key={sec}
            onClick={() => setActiveSection(sec)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${
              activeSection === sec
                ? 'bg-[#1a3338] text-white'
                : 'bg-[#f4f6f6] text-[#3c4d52] hover:bg-[#eaeded]'
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      {/* Experience Editor */}
      {activeSection === 'experience' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#1a3338]">Work Experience (XYZ Metric Bullets)</span>
            <span className="text-[11px] text-[#5b6b70] font-mono">Bans: spearheaded, leveraged</span>
          </div>

          {profile.experience.map((exp) => (
            <div key={exp.id} className="p-4 rounded-xl bg-[#f4f6f6]/70 border border-[#e3e7e7] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#0f766e] uppercase tracking-wider">
                  {exp.company}
                </span>
                {geminiKey.trim() && (
                  <button
                    type="button"
                    disabled={tailoringId === exp.id}
                    onClick={() => handleAiTailorExperience(exp.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1a3338] hover:bg-[#244148] text-white text-[11px] font-medium"
                  >
                    {tailoringId === exp.id ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-[#0fddcc]" />
                    )}
                    <span>Tailor with Gemini</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-[#5b6b70] mb-1 block">Role Title</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => {
                      const val = e.target.value;
                      setProfile((prev) => ({
                        ...prev,
                        experience: prev.experience.map((item) => (item.id === exp.id ? { ...item, role: val } : item))
                      }));
                    }}
                    className="w-full bg-white border border-[#e3e7e7] rounded-lg px-3 py-1.5 text-xs text-[#0a1217] focus:outline-none focus:border-[#1a3338]"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-[#5b6b70] mb-1 block">Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => {
                      const val = e.target.value;
                      setProfile((prev) => ({
                        ...prev,
                        experience: prev.experience.map((item) => (item.id === exp.id ? { ...item, company: val } : item))
                      }));
                    }}
                    className="w-full bg-white border border-[#e3e7e7] rounded-lg px-3 py-1.5 text-xs text-[#0a1217] focus:outline-none focus:border-[#1a3338]"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="text-[11px] text-[#5b6b70] block font-medium">Impact Bullets (XYZ Formula)</label>
                {exp.bullets.map((b, bIdx) => (
                  <div key={bIdx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={b}
                      onChange={(e) => updateBullet(exp.id, bIdx, e.target.value)}
                      className="flex-1 bg-white border border-[#e3e7e7] rounded-lg px-3 py-1.5 text-xs text-[#0a1217] focus:outline-none focus:border-[#1a3338]"
                    />
                    <button
                      type="button"
                      onClick={() => removeBullet(exp.id, bIdx)}
                      className="p-1.5 text-[#8a979b] hover:text-[#b42318] transition-colors"
                      title="Remove bullet"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => addExperienceBullet(exp.id)}
                  className="flex items-center gap-1.5 text-xs text-[#0f766e] hover:text-[#047857] font-medium pt-1"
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
          {[
            { key: 'languages' as const, label: 'Languages' },
            { key: 'frameworks' as const, label: 'Frameworks & Libraries' },
            { key: 'databases' as const, label: 'Databases & Caching' },
            { key: 'cloud' as const, label: 'Cloud & Protocols' },
            { key: 'tools' as const, label: 'Tools & DevOps' }
          ].map((field) => (
            <div key={field.key}>
              <label className="text-[#5b6b70] font-medium mb-1 block">{field.label} (comma-separated)</label>
              <input
                type="text"
                value={profile.skills[field.key].join(', ')}
                onChange={(e) => {
                  const arr = e.target.value
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean);
                  setProfile((prev) => ({ ...prev, skills: { ...prev.skills, [field.key]: arr } }));
                }}
                className="w-full bg-[#f4f6f6]/50 border border-[#e3e7e7] rounded-lg px-3 py-2 text-[#0a1217] font-mono focus:outline-none focus:border-[#1a3338]"
              />
            </div>
          ))}
        </div>
      )}

      {/* Profile & Summary Editor */}
      {activeSection === 'profile' && (
        <div className="space-y-4 text-xs">
          <div>
            <label className="text-[#5b6b70] font-medium mb-1 block">Full Name</label>
            <input
              type="text"
              value={profile.fullName}
              onChange={(e) => updateProfileField('fullName', e.target.value)}
              className="w-full bg-[#f4f6f6]/50 border border-[#e3e7e7] rounded-lg px-3 py-2 text-[#0a1217]"
            />
          </div>
          <div>
            <label className="text-[#5b6b70] font-medium mb-1 block">Headline</label>
            <input
              type="text"
              value={profile.headline}
              onChange={(e) => updateProfileField('headline', e.target.value)}
              className="w-full bg-[#f4f6f6]/50 border border-[#e3e7e7] rounded-lg px-3 py-2 text-[#0a1217]"
            />
          </div>
          <div>
            <label className="text-[#5b6b70] font-medium mb-1 block">Professional Summary</label>
            <textarea
              rows={4}
              value={profile.summary}
              onChange={(e) => updateProfileField('summary', e.target.value)}
              className="w-full bg-[#f4f6f6]/50 border border-[#e3e7e7] rounded-lg p-3 text-[#0a1217] leading-relaxed"
            />
          </div>
        </div>
      )}

      {/* Projects Editor */}
      {activeSection === 'projects' && (
        <div className="space-y-4 text-xs">
          {profile.projects.map((proj, pIdx) => (
            <div key={proj.id} className="p-3 bg-[#f4f6f6]/60 border border-[#e3e7e7] rounded-xl space-y-2">
              <input
                type="text"
                value={proj.name}
                onChange={(e) => {
                  const val = e.target.value;
                  setProfile((prev) => ({
                    ...prev,
                    projects: prev.projects.map((p, i) => (i === pIdx ? { ...p, name: val } : p))
                  }));
                }}
                className="w-full bg-white border border-[#e3e7e7] rounded-lg px-2.5 py-1.5 text-[#1a3338] font-semibold"
              />
              <textarea
                rows={2}
                value={proj.description}
                onChange={(e) => {
                  const val = e.target.value;
                  setProfile((prev) => ({
                    ...prev,
                    projects: prev.projects.map((p, i) => (i === pIdx ? { ...p, description: val } : p))
                  }));
                }}
                className="w-full bg-white border border-[#e3e7e7] rounded-lg p-2 text-[#404040]"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
