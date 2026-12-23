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
        <h3 className="font-retro text-xl sm:text-2xl font-bold text-white pixel-shadow-sm leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      <div className="pixel-panel-ornate p-5 sm:p-6 space-y-4">
        {exercise.ptHint && (
          <p className="font-study text-xs sm:text-sm text-[#b5c9ff]">
            Tradução:{' '}
            <span className="text-[#f4f7ff] font-bold">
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
            className={`min-w-[155px] max-w-[270px] flex-1 sm:flex-none px-3.5 py-1.5 border-[3px] text-center font-mono font-bold text-base sm:text-lg focus:outline-none ${
              isChecked
                ? isCorrect
                  ? 'border-[#4dbf42] bg-[#0e401d] text-[#e7ffe4]'
                  : 'border-[#f25252] bg-[#4a0e1a] text-[#ffe2e2] animate-shake'
                : 'border-[#ffc421] bg-[#080f2e] text-[#ffe04d] placeholder-[#6c82bd] focus:bg-[#0d163d] shadow-[inset_2px_2px_0_0_#040714]'
            }`}
          />

          {exercise.sentenceAfter && <span>{exercise.sentenceAfter}</span>}
        </div>

        {exercise.hint && (
          <div className="inline-flex items-center gap-2 font-study text-xs sm:text-sm text-[#fff4d4] pixel-panel-parchment px-3 py-2">
            <PixelHelp size={15} className="text-[#ffc421]" />
            <span>Dica: {exercise.hint}</span>
          </div>
        )}
      </div>
    </div>
  );
}
