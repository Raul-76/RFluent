import React, { useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { playClick } from '../../utils/soundEffects';

function seededShuffle(items, seedStr) {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = items.map((word, idx) => ({ id: `${idx}-${word}`, word }));
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function WordBank({
  exercise,
  selectedTokens,
  onChangeTokens,
  isChecked,
  isCorrect,
  soundEnabled,
}) {
  const bankItems = useMemo(
    () => seededShuffle(exercise.wordBank, exercise.id),
    [exercise.id, exercise.wordBank]
  );

  const selectedIds = new Set(selectedTokens.map((t) => t.id));

  const handleAddToken = (item) => {
    if (isChecked || selectedIds.has(item.id)) return;
    playClick(soundEnabled);
    onChangeTokens([...selectedTokens, item]);
  };

  const handleRemoveToken = (item) => {
    if (isChecked) return;
    playClick(soundEnabled);
    onChangeTokens(selectedTokens.filter((t) => t.id !== item.id));
  };

  const handleClear = () => {
    if (isChecked || selectedTokens.length === 0) return;
    playClick(soundEnabled);
    onChangeTokens([]);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-purple-100 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300 mb-2">
          Montar a Frase
        </span>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      {/* Portuguese Sentence Prompt */}
      <div className="card-duo p-4 sm:p-5 bg-slate-50/70 dark:bg-[#1D2B33]">
        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-1">
          Traduza para o inglês
        </p>
        <p className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
          "{exercise.translationPrompt}"
        </p>
      </div>

      {/* Answer Drop Tray */}
      <div
        className={`min-h-[84px] rounded-2xl border-2 border-dashed p-3.5 transition-colors ${
          isChecked
            ? isCorrect
              ? 'border-[#58CC02] bg-[#E9F9DB]/60 dark:bg-[#1E3618]/50'
              : 'border-rose-400 bg-rose-50/60 dark:bg-rose-950/40 animate-shake'
            : 'border-slate-300 dark:border-[#39505E] bg-white dark:bg-[#16232A]'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
            Sua frase em inglês
          </span>
          {selectedTokens.length > 0 && !isChecked && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limpar
            </button>
          )}
        </div>

        {selectedTokens.length === 0 ? (
          <p className="text-sm font-bold text-slate-400 dark:text-slate-500 py-2">
            Clique nos blocos abaixo na ordem correta...
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {selectedTokens.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={isChecked}
                onClick={() => handleRemoveToken(item)}
                className={`px-3.5 py-2 rounded-xl border-2 border-b-4 font-extrabold text-sm sm:text-base transition-all active:border-b-2 active:translate-y-[2px] ${
                  isChecked
                    ? isCorrect
                      ? 'border-[#58CC02] bg-white dark:bg-[#1D2B33] text-[#2F6F00] dark:text-[#9BE85D]'
                      : 'border-rose-400 bg-white dark:bg-[#1D2B33] text-rose-700 dark:text-rose-300'
                    : 'border-[#1CB0F6] bg-[#E3F5FE] dark:bg-[#153447] text-[#0E6A96] dark:text-[#82DAFF]'
                }`}
              >
                {item.word}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Word Bank Choices */}
      <div className="flex flex-wrap justify-center gap-2.5 pt-1">
        {bankItems.map((item) => {
          const used = selectedIds.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              disabled={used || isChecked}
              onClick={() => handleAddToken(item)}
              className={`px-4 py-2.5 rounded-2xl border-2 border-b-4 font-extrabold text-sm sm:text-base transition-all duration-100 ${
                used
                  ? 'border-slate-200 dark:border-[#243540] bg-slate-100 dark:bg-[#1A272F] text-transparent select-none cursor-default border-b-2'
                  : 'border-slate-200 dark:border-[#31444F] bg-white dark:bg-[#1D2B33] text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#253742] active:border-b-2 active:translate-y-[2px]'
              }`}
            >
              {item.word}
            </button>
          );
        })}
      </div>
    </div>
  );
}
