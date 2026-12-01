import React, { useState } from 'react';
import { Send, Copy, Check, Sparkles, MessageSquare, Linkedin, Mail, Smartphone } from 'lucide-react';
import { generateColdOutreach } from '../../lib/outreachTemplates';
import type { CandidateProfile, OutreachDraft } from '../../types';

interface ColdEmailGeneratorProps {
  profile: CandidateProfile;
}

export const ColdEmailGenerator: React.FC<ColdEmailGeneratorProps> = ({ profile }) => {
  const [targetCompany, setTargetCompany] = useState('Daice Labs');
  const [targetRole, setTargetRole] = useState('Data Analyst / Python Automation');
  const [recipientName, setRecipientName] = useState('Hiring Manager');
  const [recipientRole, setRecipientRole] = useState('Talent Acquisition Lead');
  const [keyMetric, setKeyMetric] = useState('automated telemetry pipelines processing 320+ assets and cut billing sync latency by 40%');
  const [framework, setFramework] = useState<'Direct Value Hook' | 'Problem-Solving / Telematics' | 'Concise InMail (<300 Chars)' | 'WhatsApp Quick Note'>('Direct Value Hook');
  const [draft, setDraft] = useState<OutreachDraft | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const res = generateColdOutreach({
      candidateName: profile.fullName,
      candidateTitle: profile.headline.split('|')[0].trim(),
      candidateExperienceSummary: 'Python automation, SQL pipelines, and telematics APIs at KRONE Agriculture India',
      targetCompany,
      targetRole,
      recipientName,
      recipientDesignation: recipientRole,
      keyMetricOrAchievement: keyMetric,
      framework
    });
    setDraft(res);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!draft) return;
    const content = draft.subject ? `Subject: ${draft.subject}\n\n${draft.body}` : draft.body;
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Configuration Form */}
      <div className="lg:col-span-5 bg-[#0B0F19] border border-white/5 rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-white/5">
          <Send className="w-4 h-4 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">Outreach Parameters</h3>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="text-slate-400 mb-1 block">Channel & Framework</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'Direct Value Hook', icon: Mail, label: 'Value Email' },
                { id: 'Concise InMail (<300 Chars)', icon: Linkedin, label: 'LinkedIn Note' },
                { id: 'WhatsApp Quick Note', icon: Smartphone, label: 'WhatsApp DM' },
                { id: 'Problem-Solving / Telematics', icon: MessageSquare, label: 'Tech Pitch' },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setFramework(item.id as any)}
                    className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-all ${
                      framework === item.id
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-white/[0.02] border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-slate-400 mb-1 block">Target Company</label>
            <input
              type="text"
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="text-slate-400 mb-1 block">Target Role</label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-slate-400 mb-1 block">Recipient Name</label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400 mb-1 block">Designation</label>
              <input
                type="text"
                value={recipientRole}
                onChange={(e) => setRecipientRole(e.target.value)}
                className="w-full bg-[#07090E] border border-white/10 rounded-lg px-3 py-2 text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-400 mb-1 block">Primary Metric / Proof Point</label>
            <textarea
              rows={2}
              value={keyMetric}
              onChange={(e) => setKeyMetric(e.target.value)}
              className="w-full bg-[#07090E] border border-white/10 rounded-lg p-2.5 text-white"
            />
          </div>

          <button
            onClick={handleGenerate}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-xs shadow-lg shadow-emerald-500/20 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Recruiter Outreach</span>
          </button>
        </div>
      </div>

      {/* Generated Preview */}
      <div className="lg:col-span-7 bg-[#0B0F19] border border-white/5 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-white">Outreach Preview</span>
              {draft && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">
                  {draft.charCount} characters
                </span>
              )}
            </div>

            {draft && (
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition-all font-mono"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Draft'}</span>
              </button>
            )}
          </div>

          {draft ? (
            <div className="space-y-3 font-sans text-xs">
              {draft.subject && (
                <div className="p-2.5 bg-white/[0.02] border border-white/5 rounded-lg">
                  <span className="text-slate-500 font-mono">Subject: </span>
                  <span className="font-semibold text-emerald-300">{draft.subject}</span>
                </div>
              )}
              <div className="p-4 bg-[#07090E] border border-white/5 rounded-lg text-slate-200 whitespace-pre-wrap leading-relaxed font-sans">
                {draft.body}
              </div>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-slate-500 text-xs space-y-2">
              <Send className="w-8 h-8 opacity-30 text-emerald-400" />
              <span>Select parameters and click Generate above.</span>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-white/5 text-[11px] text-slate-500 flex items-center justify-between font-mono">
          <span>Rule: 0 AI cliches, pure factual candidate metrics</span>
          <span className="text-emerald-400 font-semibold">Ready to Send</span>
        </div>
      </div>
    </div>
  );
};
