import React from 'react';
import { ShieldCheck, AlertCircle, Wand2, Check } from 'lucide-react';
import type { AtsScoreBreakdown } from '../../types';

interface DeAiAuditorProps {
  score: AtsScoreBreakdown;
  onAutoFix?: (phrase: string, replacement: string) => void;
}

export const DeAiAuditor: React.FC<DeAiAuditorProps> = ({ score, onAutoFix }) => {
  return (
    <div className="bg-[#0B0F19] border border-white/5 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <div>
            <h3 className="text-sm font-semibold text-white">
              Wikipedia De-AI Humanizer Audit (`WP:AISIGNS`)
            </h3>
            <p className="text-xs text-slate-400">
              Scans resume for 26 prohibited AI writing tells, negative parallelisms, and trailing gerunds.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Score: {score.deAiScore}% Human
          </span>
        </div>
      </div>

      {score.deAiFlaggedPhrases.length === 0 ? (
        <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20 flex items-center gap-3">
          <Check className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="text-xs text-slate-300">
            <strong className="text-emerald-300 block font-medium">100% Verified Authentic Human Voice</strong>
            No generic ChatGPT tropes (*pivotal, crucial, spearheaded, tapestry, leveraged*) detected.
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Detected Flagged Phrases ({score.deAiFlaggedPhrases.length})</span>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {score.deAiFlaggedPhrases.map((flag, idx) => (
              <div 
                key={idx}
                className="p-3 rounded-lg bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:border-white/10 transition-all text-xs"
              >
                <div>
                  <span className="font-mono text-rose-400 font-semibold bg-rose-500/10 px-1.5 py-0.5 rounded">
                    "{flag.phrase}"
                  </span>
                  <span className="text-slate-400 mx-2">➔ Replace with:</span>
                  <span className="font-mono text-emerald-400 font-medium">
                    {flag.suggestion}
                  </span>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {flag.rule}
                  </div>
                </div>

                {onAutoFix && (
                  <button
                    onClick={() => onAutoFix(flag.phrase, flag.suggestion.split('/')[0].trim())}
                    className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-medium text-[11px] border border-emerald-500/20 transition-all"
                  >
                    <Wand2 className="w-3 h-3" />
                    <span>Auto-Replace</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
