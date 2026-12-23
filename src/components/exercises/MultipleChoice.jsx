import React, { useEffect } from 'react';
import { speakEnglish } from '../../utils/speech';
import { PixelSpeaker } from '../PixelIcons';

export default function MultipleChoice({
  exercise,
  selectedOption,
  onSelect,
  isChecked,
  speechRate,
}) {
  useEffect(() => {
    if (isChecked) return;
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < exercise.options.length) {
        onSelect(exercise.options[idx]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [exercise.options, isChecked, onSelect]);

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
                className={`inline-block mx-1.5 px-3 py-0.5 rounded-[8px] border-2 font-display font-extrabold ${
                  isChecked
                    ? selectedOption === exercise.answer
                      ? 'bg-[#22A046] text-white border-[#0F172E]'
                      : 'bg-[#E12D39] text-white border-[#0F172E]'
                    : selectedOption
                    ? 'bg-[#FFC421] text-[#0F172E] border-[#0F172E]'
                    : 'bg-white dark:bg-[#0B1026] ink-soft border-dashed border-[#0F172E] dark:border-[#384F9E]'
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
        <span className="pixel-chip px-2.5 py-1 text-[10px] bg-[#1C84D6] text-white">
          Múltipla Escolha
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold ink-main tracking-tight leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      {exercise.sentence && (
        <div className="studio-subcard p-4 sm:p-5 flex items-center gap-3.5">
          {exercise.promptAudio && (
            <button
              type="button"
              onClick={() =>
                speakEnglish(exercise.promptAudio, { rate: speechRate })
              }
              className="btn-tactile btn-blue w-11 h-11 shrink-0"
              title="Ouvir frase em inglês"
              aria-label="Ouvir frase em inglês"
            >
              <PixelSpeaker size={19} />
            </button>
          )}
          <p className="font-study text-base sm:text-lg font-bold ink-main leading-relaxed">
            {renderSentence(exercise.sentence)}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {exercise.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrectOption = option === exercise.answer;

          let slotStyle = 'studio-slot ink-main';
          if (isChecked) {
            if (isCorrectOption) {
              slotStyle =
                'studio-slot !border-[#12632A] !bg-[#E2F9E8] dark:!bg-[#10381F] !text-[#0E5924] dark:!text-[#8EF0AA]';
            } else if (isSelected && !isCorrectOption) {
              slotStyle =
                'studio-slot !border-[#9B141E] !bg-[#FFE4E6] dark:!bg-[#3B0E18] !text-[#9B141E] dark:!text-[#FFB5B5] animate-shake';
            } else {
              slotStyle = 'studio-subcard ink-soft opacity-60';
            }
          } else if (isSelected) {
            slotStyle = 'studio-slot studio-slot-active ink-main';
          }

          return (
            <button
              key={option}
              type="button"
              disabled={isChecked}
              onClick={() => onSelect(option)}
              className={`w-full text-left px-4 py-3.5 flex items-center gap-3 cursor-pointer disabled:cursor-default ${slotStyle}`}
            >
              <span
                className={`w-8 h-8 studio-keycap ${
                  isSelected && !isChecked
                    ? 'bg-[#FFC421] text-[#0F172E]'
                    : isChecked && isCorrectOption
                    ? 'bg-[#22A046] text-white'
                    : isChecked && isSelected && !isCorrectOption
                    ? 'bg-[#E12D39] text-white'
                    : 'bg-[#F6F1E7] dark:bg-[#0B1026] ink-main'
                }`}
              >
                {idx + 1}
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
