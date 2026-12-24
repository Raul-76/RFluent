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
    <div className="space-y-5">
      <div>
        <span className="pixel-badge px-2.5 py-1 text-[11px] bg-[#a8551d] text-[#fff4d4] mb-2.5">
          Completar Lacuna
        </span>
        <h3 className="font-retro text-xl sm:text-2xl font-bold rpg-text leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      <div className="rpg-inset p-5 sm:p-6 space-y-4">
        {exercise.ptHint && (
          <p className="font-study text-xs sm:text-sm rpg-muted">
            Tradução:{' '}
            <span className="rpg-text font-bold">"{exercise.ptHint}"</span>
          </p>
        )}

        <div className="font-study text-lg sm:text-xl font-bold rpg-text leading-loose flex flex-wrap items-center gap-x-2 gap-y-2.5">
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
            className={`min-w-[155px] max-w-[270px] flex-1 sm:flex-none px-3.5 py-1.5 border-[3px] text-center font-mono font-bold text-base sm:text-lg focus:outline-none ${
              isChecked
                ? isCorrect
                  ? 'border-[#4dbf42] bg-[#196b2b] text-[#e7ffe4]'
                  : 'border-[#f25252] bg-[#851828] text-[#ffe2e2] animate-shake'
                : 'pixel-input border-[#c97e0e] dark:border-[#ffc421]'
            }`}
          />

          {exercise.sentenceAfter && <span>{exercise.sentenceAfter}</span>}
        </div>

        {exercise.hint && (
          <div className="inline-flex items-center gap-2 font-study text-xs sm:text-sm rpg-text rpg-callout px-3 py-2">
            <PixelHelp size={15} className="rpg-title" />
            <span>Dica: {exercise.hint}</span>
          </div>
        )}
      </div>
    </div>
  );
}
