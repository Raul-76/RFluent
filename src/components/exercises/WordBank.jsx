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
    <div className="space-y-6">
      <div className="space-y-2">
        <span className="tm-chip px-2.5 py-1 ink-muted">
          [03] Forjar Frase // Blocos
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold ink-main tracking-tight leading-snug">
          {exercise.prompt}
        </h3>
      </div>

      {/* Portuguese Prompt */}
      <div className="tm-callout p-4 sm:p-5">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] ink-soft mb-1">
          Traduza para o inglês
        </p>
        <p className="font-display text-lg sm:text-xl font-extrabold ink-main">
          &quot;{exercise.translationPrompt}&quot;
        </p>
      </div>

      {/* Answer Crafting Bench */}
      <div
        className={`min-h-[104px] p-4 border ${
          isChecked
            ? isCorrect
              ? 'border-[#16A34A] bg-[#DCFCE7] dark:bg-[#0D2617]'
              : 'border-[#EF4960] bg-[#FEE2E2] dark:bg-[#2B0C12] animate-shake'
            : 'border-dashed border-rule bg-[var(--rf-card-sub)]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] ink-soft">
            Mesa de Montagem (clique no bloco para remover)
          </span>
          {selectedTokens.length > 0 && !isChecked && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase ink-main hover:underline cursor-pointer"
            >
              <PixelReplay size={12} />
              <span>Limpar</span>
            </button>
          )}
        </div>

        {selectedTokens.length === 0 ? (
          <p className="font-study text-sm ink-soft py-2">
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
                className={`px-3.5 py-2 text-sm ${
                  isChecked
                    ? isCorrect
                      ? 'word-tile !border-[#16A34A] !bg-[#16A34A] !text-[#0A0A0A]'
                      : 'word-tile !border-[#EF4960] !bg-[#B11226] !text-[#F2F2EC]'
                    : 'word-tile !bg-[#FFC421] !text-[#0A0A0A] !border-[#FFC421]'
                }`}
              >
                {item.word}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Inventory Word Bank */}
      <div className="tm-subpanel p-4 sm:p-5">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] ink-soft mb-3">
          Inventário de Palavras
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {bankItems.map((item) => {
            const used = selectedIds.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                disabled={used || isChecked}
                onClick={() => handleAddToken(item)}
                className={`px-4 py-2 text-sm ${
                  used
                    ? 'border border-dashed border-rule-subtle bg-transparent text-transparent select-none cursor-default font-mono font-bold'
                    : 'word-tile'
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
