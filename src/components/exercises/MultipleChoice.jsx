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
                      ? 'bg-[#1b4d22] text-[#bbf7d0] border-[#4caf50]'
                      : 'bg-[#4f161b] text-[#fecaca] border-[#e53935]'
                    : selectedOption
                    ? 'bg-[#283b7a] text-[#f4c542] border-[#f4c542]'
                    : 'bg-[#0e1530] text-[#94a3b8] border-[#4a66ba]'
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
        <span className="pixel-badge px-2.5 py-1 text-[10px] bg-[#0369a1] text-[#e0f2fe] mb-2.5">
          Múltipla Escolha
        </span>
        <h3 className="font-retro text-xl sm:text-2xl font-bold text-white pixel-shadow-sm leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      {exercise.sentence && (
        <div className="pixel-panel p-4 sm:p-5 flex items-center gap-3.5">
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
          <p className="font-study text-base sm:text-lg font-bold text-[#f8fafc] leading-relaxed">
            {renderSentence(exercise.sentence)}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {exercise.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrectOption = option === exercise.answer;

          let slotStyle = 'pixel-slot text-[#f8fafc]';
          if (isChecked) {
            if (isCorrectOption) {
              slotStyle =
                'pixel-slot border-[#4caf50] bg-[#1e4f25] text-[#dcfce7]';
            } else if (isSelected && !isCorrectOption) {
              slotStyle =
                'pixel-slot border-[#e53935] bg-[#591a1f] text-[#fecaca] animate-shake';
            } else {
              slotStyle = 'pixel-panel-deep text-[#64748b] opacity-65';
            }
          } else if (isSelected) {
            slotStyle = 'pixel-slot pixel-slot-active text-[#f4c542]';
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
                className={`w-7 h-7 border-2 flex items-center justify-center font-pixel text-[10px] shrink-0 ${
                  isSelected && !isChecked
                    ? 'border-[#0a0f24] bg-[#f4c542] text-[#0a0f24]'
                    : isChecked && isCorrectOption
                    ? 'border-[#0a0f24] bg-[#4caf50] text-white'
                    : 'border-[#0a0f24] bg-[#111938] text-[#cbd5e1]'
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
