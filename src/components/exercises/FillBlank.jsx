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
    <div className="space-y-5">
      <div>
        <span className="pixel-badge px-2.5 py-1 text-[10px] bg-[#b8860b] text-[#fef9c3] mb-2.5">
          Completar Lacuna
        </span>
        <h3 className="font-retro text-xl sm:text-2xl font-bold text-white pixel-shadow-sm leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      <div className="pixel-panel p-5 sm:p-6 space-y-4">
        {exercise.ptHint && (
          <p className="font-study text-xs sm:text-sm text-[#bfdbfe]">
            Tradução:{' '}
            <span className="text-[#f8fafc] font-bold">
              "{exercise.ptHint}"
            </span>
          </p>
        )}

        <div className="font-study text-lg sm:text-xl font-bold text-white leading-loose flex flex-wrap items-center gap-x-2 gap-y-2.5">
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
            className={`min-w-[150px] max-w-[260px] flex-1 sm:flex-none px-3.5 py-1.5 border-[3px] text-center font-retro font-bold text-lg sm:text-xl focus:outline-none ${
              isChecked
                ? isCorrect
                  ? 'border-[#4caf50] bg-[#1a4720] text-[#bbf7d0]'
                  : 'border-[#e53935] bg-[#52181d] text-[#fecaca] animate-shake'
                : 'border-[#f4c542] bg-[#0e1530] text-[#f4c542] placeholder-[#64748b] focus:bg-[#141f47]'
            }`}
          />

          {exercise.sentenceAfter && <span>{exercise.sentenceAfter}</span>}
        </div>

        {exercise.hint && (
          <div className="inline-flex items-center gap-2 font-study text-xs text-[#fde68a] pixel-panel-deep px-3 py-2">
            <HelpCircle className="w-4 h-4 text-[#f4c542] shrink-0" />
            <span>Dica: {exercise.hint}</span>
          </div>
        )}
      </div>
    </div>
  );
}
