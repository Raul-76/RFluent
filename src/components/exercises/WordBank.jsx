import React, { useMemo } from 'react';
import { playClick } from '../../utils/soundEffects';
import { PixelReplay } from '../PixelIcons';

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
        <span className="pixel-badge px-2.5 py-1 text-[11px] bg-[#5a228c] text-[#f6e3ff] mb-2.5">
          Forjar Frase • Blocos de Inventário
        </span>
        <h3 className="font-retro text-xl sm:text-2xl font-bold text-white pixel-shadow-sm leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      {/* Portuguese Prompt Panel */}
      <div className="pixel-panel-ornate p-4 sm:p-5">
        <p className="font-pixelUi text-[11px] uppercase tracking-wider text-[#b5c9ff] mb-1.5">
          Traduza para o inglês
        </p>
        <p className="font-study text-base sm:text-lg font-bold text-[#ffe04d]">
          "{exercise.translationPrompt}"
        </p>
      </div>

      {/* Answer Crafting Tray */}
      <div
        className={`min-h-[96px] p-4 border-[3px] ${
          isChecked
            ? isCorrect
              ? 'border-[#4dbf42] bg-[#0e401d]'
              : 'border-[#f25252] bg-[#4a0e1a] animate-shake'
            : 'border-dashed border-[#4f6ec7] bg-[#0b143b]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="font-pixelUi text-[11px] uppercase tracking-wider text-[#b5c9ff]">
            Mesa de Montagem (clique no bloco para remover)
          </span>
          {selectedTokens.length > 0 && !isChecked && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 font-pixelUi text-[11px] text-[#ffc421] hover:underline"
            >
              <PixelReplay size={14} />
              <span>Limpar</span>
            </button>
          )}
        </div>

        {selectedTokens.length === 0 ? (
          <p className="font-study text-xs sm:text-sm text-[#9db4e8] py-2">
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
                      ? 'pixel-word-block border-[#4dbf42] bg-[#196b2b] text-white'
                      : 'pixel-word-block border-[#f25252] bg-[#851828] text-white'
                    : 'pixel-word-block border-[#ffc421] bg-[#2c469e] text-[#fff79e]'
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
        <p className="font-pixelUi text-[11px] uppercase tracking-wider text-[#9db4e8] mb-3">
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
                    ? 'border-[3px] border-[#050918] bg-[#080f2e] text-transparent select-none cursor-default'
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
