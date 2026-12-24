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
    <div className="space-y-5">
      <div>
        <span className="pixel-badge px-2.5 py-1 text-[10px] bg-[#6b21a8] text-[#f3e8ff] mb-2.5">
          Forjar Frase • Blocos de Inventário
        </span>
        <h3 className="font-retro text-xl sm:text-2xl font-bold text-white pixel-shadow-sm leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      {/* Portuguese Prompt Panel */}
      <div className="pixel-panel p-4 sm:p-5">
        <p className="font-pixelUi text-[10px] uppercase tracking-wider text-[#93c5fd] mb-1.5">
          Traduza para o inglês
        </p>
        <p className="font-study text-base sm:text-lg font-bold text-[#f4c542]">
          "{exercise.translationPrompt}"
        </p>
      </div>

      {/* Answer Crafting Tray */}
      <div
        className={`min-h-[92px] p-4 border-[3px] ${
          isChecked
            ? isCorrect
              ? 'border-[#4caf50] bg-[#163d1b]/95'
              : 'border-[#e53935] bg-[#4a161b]/95 animate-shake'
            : 'border-dashed border-[#5876cf] bg-[#101836]/92'
        }`}
      >
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-pixelUi text-[10px] uppercase tracking-wider text-[#bfdbfe]">
            Mesa de Montagem (clique no bloco para remover)
          </span>
          {selectedTokens.length > 0 && !isChecked && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 font-pixelUi text-[10px] text-[#f4c542] hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Limpar</span>
            </button>
          )}
        </div>

        {selectedTokens.length === 0 ? (
          <p className="font-study text-xs sm:text-sm text-[#94a3b8] py-2">
            Clique nos blocos do inventário abaixo na ordem certa...
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {selectedTokens.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={isChecked}
                onClick={() => handleRemoveToken(item)}
                className={`px-3.5 py-2 text-base sm:text-lg ${
                  isChecked
                    ? isCorrect
                      ? 'pixel-word-block border-[#4caf50] bg-[#2e7d32] text-white'
                      : 'pixel-word-block border-[#e53935] bg-[#9b1c1c] text-white'
                    : 'pixel-word-block border-[#f4c542] bg-[#3650a3] text-[#fef9c3]'
                }`}
              >
                {item.word}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Inventory Word Bank */}
      <div className="pixel-panel p-4">
        <p className="font-pixelUi text-[10px] uppercase tracking-wider text-[#94a3b8] mb-3">
          Inventário de Palavras
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          {bankItems.map((item) => {
            const used = selectedIds.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                disabled={used || isChecked}
                onClick={() => handleAddToken(item)}
                className={`px-4 py-2.5 text-base sm:text-lg ${
                  used
                    ? 'border-[3px] border-[#0a0f24] bg-[#0e142d] text-transparent select-none cursor-default'
                    : 'pixel-word-block'
                }`}
              >
                {item.word}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
