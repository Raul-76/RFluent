import React, { useEffect, useRef } from 'react';
import { PixelHelp } from '../PixelIcons';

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
      <div className="space-y-2">
        <span className="tm-chip px-2.5 py-1 ink-muted">
          [02] Completar Lacuna
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold ink-main tracking-tight leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      <div className="tm-subpanel p-5 sm:p-6 space-y-4">
        {exercise.ptHint && (
          <p className="font-study text-sm ink-muted">
            Tradução:{' '}
            <span className="ink-main font-bold">
              &quot;{exercise.ptHint}&quot;
            </span>
          </p>
        )}

        <div className="font-study text-lg sm:text-xl font-bold ink-main leading-loose flex flex-wrap items-center gap-x-2 gap-y-2.5">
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
            className={`min-w-[160px] max-w-[280px] flex-1 sm:flex-none px-4 py-1.5 text-center font-mono font-bold text-base sm:text-lg ${
              isChecked
                ? isCorrect
                  ? 'border border-[#16A34A] bg-[#DCFCE7] dark:bg-[#0D2617] text-[#14532D] dark:text-[#86EFAC]'
                  : 'border border-[#EF4960] bg-[#FEE2E2] dark:bg-[#2B0C12] text-[#7F1D1D] dark:text-[#FCA5A5] animate-shake'
                : 'tm-input'
            }`}
          />

          {exercise.sentenceAfter && <span>{exercise.sentenceAfter}</span>}
        </div>

        {exercise.hint && (
          <div className="inline-flex items-center gap-2 font-study text-sm ink-main tm-callout px-3.5 py-2">
            <PixelHelp
              size={14}
              className="text-[#B46900] dark:text-[#FFC421]"
            />
            <span>Dica: {exercise.hint}</span>
          </div>
        )}
      </div>
    </div>
  );
}
