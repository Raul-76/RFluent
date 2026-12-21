import React, { useEffect, useRef } from 'react';
import { HelpCircle } from 'lucide-react';

export default function FillBlank({
  exercise,
  value,
  onChange,
  isChecked,
  isCorrect,
  onSubmitEnter,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isChecked && inputRef.current) {
      inputRef.current.focus();
    }
  }, [exercise.id, isChecked]);

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 mb-2">
          Complete a Lacuna
        </span>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      {/* Main Sentence Card with Inline Blank */}
      <div className="card-duo p-5 sm:p-6 space-y-4">
        {exercise.ptHint && (
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            Tradução: <span className="text-slate-700 dark:text-slate-200">"{exercise.ptHint}"</span>
          </p>
        )}

        <div className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-100 leading-loose flex flex-wrap items-center gap-x-2 gap-y-2">
          {exercise.sentenceBefore && <span>{exercise.sentenceBefore}</span>}

          <input
            ref={inputRef}
            type="text"
            value={value}
            disabled={isChecked}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && value.trim() && !isChecked) {
                e.preventDefault();
                onSubmitEnter();
              }
            }}
            placeholder="digite aqui..."
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            className={`min-w-[140px] max-w-[240px] flex-1 sm:flex-none px-3.5 py-1.5 rounded-xl border-2 border-b-4 text-center font-black text-lg sm:text-xl transition-all focus:outline-none ${
              isChecked
                ? isCorrect
                  ? 'border-[#58CC02] bg-[#E9F9DB] text-[#2F6F00] dark:bg-[#1E3618] dark:text-[#9BE85D]'
                  : 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 animate-shake'
                : 'border-[#1CB0F6] bg-sky-50/60 dark:bg-[#132936] text-slate-900 dark:text-white focus:ring-4 focus:ring-[#1CB0F6]/20'
            }`}
          />

          {exercise.sentenceAfter && <span>{exercise.sentenceAfter}</span>}
        </div>

        {exercise.hint && (
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-[#243540] px-3 py-1.5 rounded-xl">
            <HelpCircle className="w-3.5 h-3.5 text-sky-500 shrink-0" />
            <span>Dica: {exercise.hint}</span>
          </div>
        )}
      </div>
    </div>
  );
}
