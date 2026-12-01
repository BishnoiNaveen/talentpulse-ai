import React, { useState } from 'react';
import { HelpCircle, ChevronRight, CheckCircle2, AlertCircle, Play, Sparkles } from 'lucide-react';
import { DEFAULT_INTERVIEW_QUESTIONS } from '../../lib/starInterview';
import type { StarInterviewQuestion } from '../../types';

export const MockInterviewCoach: React.FC = () => {
  const [selectedQuestion, setSelectedQuestion] = useState<StarInterviewQuestion>(DEFAULT_INTERVIEW_QUESTIONS[0]);
  const [candidateAnswer, setCandidateAnswer] = useState('');
  const [showModelAnswer, setShowModelAnswer] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Question Selector List */}
      <div className="lg:col-span-5 bg-[#0B0F19] border border-white/5 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/5">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Interview Bank (STAR Standard)</h3>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
            {DEFAULT_INTERVIEW_QUESTIONS.length} Questions
          </span>
        </div>

        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
          {DEFAULT_INTERVIEW_QUESTIONS.map((q) => {
            const isSelected = selectedQuestion.id === q.id;
            return (
              <button
                key={q.id}
                onClick={() => {
                  setSelectedQuestion(q);
                  setShowModelAnswer(false);
                  setCandidateAnswer('');
                }}
                className={`w-full text-left p-3 rounded-lg border transition-all text-xs ${
                  isSelected
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-white shadow-sm'
                    : 'bg-white/[0.02] border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                    q.category === 'Technical' ? 'bg-blue-500/10 text-blue-400' :
                    q.category === 'System Design' ? 'bg-purple-500/10 text-purple-400' :
                    'bg-emerald-500/10 text-emerald-400'
                  }`}>
                    {q.category}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                </div>
                <p className="line-clamp-2 leading-relaxed font-medium">{q.question}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Simulator & STAR Model Answer View */}
      <div className="lg:col-span-7 bg-[#0B0F19] border border-white/5 rounded-xl p-5 space-y-4">
        <div className="pb-3 border-b border-white/5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">
            {selectedQuestion.category} Question
          </span>
          <h2 className="text-base font-bold text-white mt-1 leading-snug">
            {selectedQuestion.question}
          </h2>
        </div>

        {/* Practice Answer Textarea */}
        <div className="space-y-2">
          <label className="text-xs text-slate-400 flex items-center justify-between">
            <span>Your Response (Practice Formulating with STAR)</span>
            <span className="text-[10px] font-mono text-slate-500">Situation • Task • Action • Result</span>
          </label>
          <textarea
            rows={4}
            value={candidateAnswer}
            onChange={(e) => setCandidateAnswer(e.target.value)}
            placeholder="Type your response here using the STAR method..."
            className="w-full bg-[#07090E] border border-white/10 rounded-lg p-3 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/50 leading-relaxed font-sans"
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => setShowModelAnswer(!showModelAnswer)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-semibold text-xs border border-emerald-500/30 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{showModelAnswer ? 'Hide Benchmark Answer' : 'Reveal Benchmark STAR Answer'}</span>
          </button>
        </div>

        {/* STAR Breakdown Card */}
        {showModelAnswer && (
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-3 text-xs animate-fadeIn">
            <h4 className="font-semibold text-emerald-400 flex items-center gap-1.5 pb-2 border-b border-white/5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Verified High-Scoring STAR Model Response</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300">
              <div className="p-2.5 rounded bg-[#07090E] border border-white/5">
                <strong className="text-emerald-300 font-mono text-[11px] block mb-1">Situation (Context)</strong>
                <p className="text-[11.5px] leading-relaxed">{selectedQuestion.idealSituation}</p>
              </div>

              <div className="p-2.5 rounded bg-[#07090E] border border-white/5">
                <strong className="text-emerald-300 font-mono text-[11px] block mb-1">Task (Goal / SLA)</strong>
                <p className="text-[11.5px] leading-relaxed">{selectedQuestion.idealTask}</p>
              </div>

              <div className="p-2.5 rounded bg-[#07090E] border border-white/5">
                <strong className="text-emerald-300 font-mono text-[11px] block mb-1">Action (What You Executed)</strong>
                <p className="text-[11.5px] leading-relaxed">{selectedQuestion.idealAction}</p>
              </div>

              <div className="p-2.5 rounded bg-[#07090E] border border-white/5">
                <strong className="text-emerald-300 font-mono text-[11px] block mb-1">Result (Measured Impact)</strong>
                <p className="text-[11.5px] leading-relaxed text-emerald-200">{selectedQuestion.idealResult}</p>
              </div>
            </div>

            <div className="p-2.5 rounded bg-rose-500/5 border border-rose-500/20 text-rose-300 text-[11.5px] flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
              <div>
                <strong className="font-medium text-rose-300">Common Recruiter Red Flag:</strong> {selectedQuestion.commonPitfalls}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
