import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, ArrowUpRight, Zap } from 'lucide-react';
import type { AtsScoreBreakdown } from '../../types';

interface AtsScoreCardProps {
  score: AtsScoreBreakdown;
  onApplyRecommendations?: () => void;
}

export const AtsScoreCard: React.FC<AtsScoreCardProps> = ({ score, onApplyRecommendations }) => {
  const getScoreColor = (val: number) => {
    if (val >= 85) return 'text-emerald-400';
    if (val >= 70) return 'text-amber-400';
    return 'text-rose-400';
  };

  const getScoreBg = (val: number) => {
    if (val >= 85) return 'bg-emerald-500/10 border-emerald-500/20';
    if (val >= 70) return 'bg-amber-500/10 border-amber-500/20';
    return 'bg-rose-500/10 border-rose-500/20';
  };

  return (
    <div className="bg-[#0B0F19] border border-white/5 rounded-xl p-5 space-y-5">
      {/* Top Banner: Composite Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
            Real-Time ATS Parsing Index
          </span>
          <div className="flex items-baseline gap-3 mt-1">
            <span className={`text-4xl font-extrabold font-mono tracking-tight ${getScoreColor(score.overallScore)}`}>
              {score.overallScore}%
            </span>
            <span className="text-xs text-slate-400 font-medium">
              {score.overallScore >= 85 ? 'Recruiter Ready & Pre-Qualified' : 'Requires Keyword / Metric Alignment'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {score.deAiScore >= 90 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>0% AI Slop Detected</span>
            </div>
          )}
        </div>
      </div>

      {/* Sub-Metric Score Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className={`p-3 rounded-lg border ${getScoreBg(score.keywordScore)}`}>
          <div className="text-[11px] text-slate-400 mb-0.5">JD Keywords</div>
          <div className={`text-xl font-bold font-mono ${getScoreColor(score.keywordScore)}`}>
            {score.keywordScore}%
          </div>
        </div>

        <div className={`p-3 rounded-lg border ${getScoreBg(score.quantificationScore)}`}>
          <div className="text-[11px] text-slate-400 mb-0.5">XYZ Metrics</div>
          <div className={`text-xl font-bold font-mono ${getScoreColor(score.quantificationScore)}`}>
            {score.quantificationScore}%
          </div>
        </div>

        <div className={`p-3 rounded-lg border ${getScoreBg(score.deAiScore)}`}>
          <div className="text-[11px] text-slate-400 mb-0.5">De-AI Human Voice</div>
          <div className={`text-xl font-bold font-mono ${getScoreColor(score.deAiScore)}`}>
            {score.deAiScore}%
          </div>
        </div>

        <div className={`p-3 rounded-lg border ${getScoreBg(score.formattingScore)}`}>
          <div className="text-[11px] text-slate-400 mb-0.5">Single-Column ATS</div>
          <div className={`text-xl font-bold font-mono ${getScoreColor(score.formattingScore)}`}>
            {score.formattingScore}%
          </div>
        </div>
      </div>

      {/* Keyword Gap Breakdown */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-white">
          <span>Tier 1 JD Keyword Alignment</span>
          <span className="font-mono text-emerald-400">{score.tier1Matched.length}/{score.tier1Matched.length + score.tier1Missing.length} Matched</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {score.tier1Matched.map((kw, i) => (
            <span key={i} className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
              <CheckCircle className="w-3 h-3 text-emerald-400" />
              {kw}
            </span>
          ))}
          {score.tier1Missing.map((kw, i) => (
            <span key={i} className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20">
              <XCircle className="w-3 h-3 text-rose-400" />
              {kw} (Missing)
            </span>
          ))}
        </div>
      </div>

      {/* Strengths & Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Observed Strengths</span>
          </div>
          <ul className="text-xs text-slate-300 space-y-1.5 list-disc ml-4">
            {score.strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Recommended Actions</span>
          </div>
          <ul className="text-xs text-slate-300 space-y-1.5 list-disc ml-4">
            {score.recommendations.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
