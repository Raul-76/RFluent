import React, { useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { speakEnglish } from '../../utils/speech';

export default function MultipleChoice({
  exercise,
  selectedOption,
  onSelect,
  isChecked,
  speechRate,
}) {
  // Support number keys 1-4 for fast keyboard practice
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
    if (!text.includes('___')) {
      return <span>{text}</span>;
    }
    const parts = text.split('___');
    return (
      <>
        {parts.map((part, i) => (
          <React.Fragment key={i}>
            {part}
            {i < parts.length - 1 && (
              <span
                className={`inline-block mx-1.5 px-3 py-0.5 rounded-xl border-b-2 font-black transition-colors ${
                  isChecked
                    ? selectedOption === exercise.answer
                      ? 'bg-emerald-100 text-emerald-700 border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-700 border-rose-500 dark:bg-rose-950/60 dark:text-rose-300'
                    : selectedOption
                    ? 'bg-sky-100 text-sky-700 border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'bg-slate-100 text-slate-400 border-slate-300 dark:bg-[#263842] dark:border-slate-600'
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
      <div>
        <span className="inline-block text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300 mb-2">
          Múltipla Escolha
        </span>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      {exercise.sentence && (
        <div className="card-duo p-4 sm:p-5 flex items-center gap-3.5">
          {exercise.promptAudio && (
            <button
              type="button"
              onClick={() =>
                speakEnglish(exercise.promptAudio, { rate: speechRate })
              }
              className="w-11 h-11 rounded-2xl bg-[#1CB0F6] hover:bg-[#14A3E6] text-white border-b-4 border-[#1899D6] active:border-b-0 active:translate-y-1 flex items-center justify-center shrink-0 transition-all"
              title="Ouvir frase em inglês"
              aria-label="Ouvir frase em inglês"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          )}
          <p className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-slate-100 leading-relaxed">
            {renderSentence(exercise.sentence)}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {exercise.options.map((option, idx) => {
          const isSelected = selectedOption === option;
          const isCorrectOption = option === exercise.answer;

          let stateClasses =
            'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-[#31444F] dark:bg-[#1D2B33] dark:text-slate-100 dark:hover:bg-[#243540]';

          if (isChecked) {
            if (isCorrectOption) {
              stateClasses =
                'border-[#58CC02] bg-[#E9F9DB] text-[#2F6F00] dark:bg-[#1E3618] dark:text-[#9BE85D]';
            } else if (isSelected && !isCorrectOption) {
              stateClasses =
                'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 animate-shake';
            } else {
              stateClasses =
                'border-slate-200 dark:border-[#2B3D47] bg-white/60 dark:bg-[#1D2B33]/50 text-slate-400 dark:text-slate-500 opacity-65';
            }
          } else if (isSelected) {
            stateClasses =
              'border-[#1CB0F6] bg-[#E3F5FE] text-[#0F6C99] dark:bg-[#143345] dark:text-[#7AD7FF] ring-2 ring-[#1CB0F6]/25';
          }

          return (
            <button
              key={option}
              type="button"
              disabled={isChecked}
              onClick={() => onSelect(option)}
              className={`w-full text-left rounded-2xl border-2 border-b-4 px-4 py-3.5 font-extrabold text-base flex items-center gap-3 transition-all duration-100 active:border-b-2 active:translate-y-[2px] disabled:active:translate-y-0 disabled:active:border-b-4 ${stateClasses}`}
            >
              <span
                className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center text-xs font-black shrink-0 ${
                  isSelected && !isChecked
                    ? 'border-[#1CB0F6] bg-[#1CB0F6] text-white'
                    : isChecked && isCorrectOption
                    ? 'border-[#58CC02] bg-[#58CC02] text-white'
                    : 'border-slate-200 dark:border-[#3A4F5C] text-slate-400'
                }`}
              >
                {idx + 1}
              </span>
              <span className="leading-snug">{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
