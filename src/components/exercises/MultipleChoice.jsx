import React, { useEffect } from 'react';
import { speakEnglish } from '../../utils/speech';
import { playSelect } from '../../utils/soundEffects';
import { TmSpeaker } from '../TextmodeIcons';

export default function MultipleChoice({
  exercise,
  selectedOption,
  onSelect,
  isChecked,
  speechRate,
  soundEnabled = true,
}) {
  const chooseOption = (opt) => {
    playSelect(soundEnabled);
    onSelect(opt);
  };

  useEffect(() => {
    if (isChecked) return undefined;
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < exercise.options.length) {
        playSelect(soundEnabled);
        onSelect(exercise.options[idx]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [exercise.options, isChecked, onSelect, soundEnabled]);

  const renderSentence = (text) => {
    if (!text) return null;
    if (!text.includes('___')) return <span>{text}</span>;
    const parts = text.split('___');
    return (
      <>
        {parts.map((part, i) => (
          <React.Fragment key={i}>
            {part}
            {i < parts.length - 1 && (
              <span
                className={`inline-block mx-1.5 px-3 py-0.5 border font-mono font-bold ${
                  isChecked
                    ? selectedOption === exercise.answer
                      ? 'bg-[#16A34A] text-[#0A0A0A] border-[#16A34A]'
                      : 'bg-[#B11226] text-[#F2F2EC] border-[#EF4960]'
                    : selectedOption
                    ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)] border-rule-strong'
                    : 'bg-transparent tm-soft border-dashed border-rule'
                }`}
              >
                {selectedOption || '______'}
              </span>
            )}
          </React.Fragment>
        ))}
      </>
    );
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <span className="tm-chip px-2.5 py-1 tm-muted">
          [01] Múltipla Escolha // Teclas 1–4
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold tm-ink tracking-tight leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      {exercise.sentence && (
        <div className="tm-subpanel p-4 sm:p-5 flex items-center gap-3.5">
          {exercise.promptAudio && (
            <button
              type="button"
              onClick={() =>
                speakEnglish(exercise.promptAudio, { rate: speechRate })
              }
              className="tm-btn-solid w-11 h-11 shrink-0"
              title="Ouvir frase em inglês"
              aria-label="Ouvir frase em inglês"
            >
              <TmSpeaker size={16} />
            </button>
          )}
          <p className="font-study text-base sm:text-lg font-bold tm-ink leading-relaxed">
            {renderSentence(exercise.sentence)}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {exercise.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrectOption = option === exercise.answer;

          let slotStyle = 'tm-slot';
          if (isChecked) {
            if (isCorrectOption) {
              slotStyle =
                'border border-[#16A34A] bg-[#DCFCE7] dark:bg-[#0D2617] text-[#14532D] dark:text-[#86EFAC]';
            } else if (isSelected && !isCorrectOption) {
              slotStyle =
                'border border-[#EF4960] bg-[#FEE2E2] dark:bg-[#2B0C12] text-[#7F1D1D] dark:text-[#FCA5A5] animate-shake';
            } else {
              slotStyle = 'tm-subpanel tm-soft opacity-45';
            }
          } else if (isSelected) {
            slotStyle = 'tm-slot tm-slot-active';
          }

          return (
            <button
              key={option}
              type="button"
              disabled={isChecked}
              onClick={() => chooseOption(option)}
              className={`w-full text-left px-4 py-3.5 flex items-center gap-3 cursor-pointer disabled:cursor-default ${slotStyle}`}
            >
              <span
                className={`w-7 h-7 tm-keycap ${
                  isSelected && !isChecked
                    ? 'border-current'
                    : isChecked && isCorrectOption
                    ? 'bg-[#16A34A] text-[#0A0A0A] border-[#16A34A]'
                    : isChecked && isSelected && !isCorrectOption
                    ? 'bg-[#B11226] text-[#F2F2EC] border-[#EF4960]'
                    : 'bg-[var(--tm-raised)] tm-ink'
                }`}
              >
                {isSelected && !isChecked ? '▶' : idx + 1}
              </span>
              <span className="font-study text-sm sm:text-base font-bold leading-snug">
                {option}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
