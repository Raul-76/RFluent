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
                className={`inline-block mx-1.5 px-3 py-0.5 border-2 font-retro font-bold ${
                  isChecked
                    ? selectedOption === exercise.answer
                      ? 'bg-[#196b2b] text-[#e7ffe4] border-[#4dbf42]'
                      : 'bg-[#851828] text-[#ffe2e2] border-[#f25252]'
                    : selectedOption
                    ? 'bg-[#24397c] text-[#ffe04d] border-[#ffc421]'
                    : 'bg-[#080f2e] text-[#9db4e8] border-[#4764b8]'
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
    <div className="space-y-5">
      <div>
        <span className="pixel-badge px-2.5 py-1 text-[11px] bg-[#125894] text-[#e0f6ff] mb-2.5">
          Múltipla Escolha
        </span>
        <h3 className="font-retro text-xl sm:text-2xl font-bold text-white pixel-shadow-sm leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      {exercise.sentence && (
        <div className="pixel-panel-ornate p-4 sm:p-5 flex items-center gap-3.5">
          {exercise.promptAudio && (
            <button
              type="button"
              onClick={() =>
                speakEnglish(exercise.promptAudio, { rate: speechRate })
              }
              className="pixel-btn pixel-btn-blue w-11 h-11 shrink-0"
              title="Ouvir frase em inglês"
              aria-label="Ouvir frase em inglês"
            >
              <PixelSpeaker size={20} />
            </button>
          )}
          <p className="font-study text-base sm:text-lg font-bold text-[#f4f7ff] leading-relaxed">
            {renderSentence(exercise.sentence)}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {exercise.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrectOption = option === exercise.answer;

          let slotStyle = 'pixel-slot text-[#f4f7ff]';
          if (isChecked) {
            if (isCorrectOption) {
              slotStyle =
                'pixel-slot border-[#4dbf42] bg-[#196b2b] text-[#e7ffe4]';
            } else if (isSelected && !isCorrectOption) {
              slotStyle =
                'pixel-slot border-[#f25252] bg-[#6e1422] text-[#ffe2e2] animate-shake';
            } else {
              slotStyle = 'pixel-panel-deep text-[#6c82bd] opacity-65';
            }
          } else if (isSelected) {
            slotStyle = 'pixel-slot pixel-slot-active text-[#ffe04d]';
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
                className={`w-8 h-8 pixel-keycap flex items-center justify-center font-pixelUi text-xs font-bold shrink-0 ${
                  isSelected && !isChecked
                    ? 'bg-[#ffc421] text-[#050918]'
                    : isChecked && isCorrectOption
                    ? 'bg-[#2a9636] text-white'
                    : isChecked && isSelected && !isCorrectOption
                    ? 'bg-[#c72838] text-white'
                    : 'bg-[#0b143b] text-[#d8e2f2]'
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
