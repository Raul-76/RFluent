import React, { useEffect, useMemo, useState } from 'react';
import { speakEnglish } from '../../utils/speech';
import { playClick, playCorrect, playWrong } from '../../utils/soundEffects';
import { PixelSpeaker, PixelCheck } from '../PixelIcons';

function seededShuffleStrings(items, seedStr) {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 33 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function MatchPairs({
  exercise,
  onComplete,
  onPairMistake,
  soundEnabled,
  speechRate,
}) {
  const leftItems = useMemo(
    () =>
      seededShuffleStrings(
        exercise.pairs.map((p) => p.left),
        `${exercise.id}-left`
      ),
    [exercise.id, exercise.pairs]
  );

  const rightItems = useMemo(
    () =>
      seededShuffleStrings(
        exercise.pairs.map((p) => p.right),
        `${exercise.id}-right`
      ),
    [exercise.id, exercise.pairs]
  );

  const pairLookup = useMemo(() => {
    const map = {};
    exercise.pairs.forEach((p) => {
      map[p.left] = p.right;
    });
    return map;
  }, [exercise.pairs]);

  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [matchedLefts, setMatchedLefts] = useState([]);
  const [wrongPair, setWrongPair] = useState(null);
  const [mistakes, setMistakes] = useState(0);

  useEffect(() => {
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedLefts([]);
    setWrongPair(null);
    setMistakes(0);
  }, [exercise.id]);

  const matchedRights = useMemo(
    () => new Set(matchedLefts.map((l) => pairLookup[l])),
    [matchedLefts, pairLookup]
  );

  const evaluatePair = (left, right) => {
    if (pairLookup[left] === right) {
      playCorrect(soundEnabled);
      const nextMatched = [...matchedLefts, left];
      setMatchedLefts(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      setWrongPair(null);

      if (nextMatched.length === exercise.pairs.length) {
        onComplete({ mistakes });
      }
    } else {
      playWrong(soundEnabled);
      setWrongPair({ left, right });
      setMistakes((m) => m + 1);
      if (onPairMistake) {
        onPairMistake({ left, right, expectedRight: pairLookup[left] });
      }
      setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
        setWrongPair(null);
      }, 550);
    }
  };

  const handleSelectLeft = (left) => {
    if (matchedLefts.includes(left) || wrongPair) return;
    playClick(soundEnabled);
    if (selectedLeft === left) {
      setSelectedLeft(null);
      return;
    }
    if (selectedRight) {
      setSelectedLeft(left);
      evaluatePair(left, selectedRight);
    } else {
      setSelectedLeft(left);
    }
  };

  const handleSelectRight = (right) => {
    if (matchedRights.has(right) || wrongPair) return;
    playClick(soundEnabled);
    if (selectedRight === right) {
      setSelectedRight(null);
      return;
    }
    if (selectedLeft) {
      setSelectedRight(right);
      evaluatePair(selectedLeft, right);
    } else {
      setSelectedRight(right);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <span className="tm-chip px-2.5 py-1 ink-muted">
            [04] Associar Pares
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold ink-main tracking-tight leading-snug">
            {exercise.prompt}
          </h3>
        </div>
        <span className="tm-chip px-3 py-1.5 text-[#B46900] dark:text-[#FFC421] shrink-0 tabular-nums">
          {matchedLefts.length}/{exercise.pairs.length}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
        {/* Left Column */}
        <div className="space-y-2">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] ink-soft">
            Inglês / Termo
          </p>
          {leftItems.map((left) => {
            const isMatched = matchedLefts.includes(left);
            const isSelected = selectedLeft === left;
            const isWrong = wrongPair?.left === left;

            return (
              <button
                key={left}
                type="button"
                disabled={isMatched}
                onClick={() => handleSelectLeft(left)}
                className={`w-full text-left px-3.5 py-3 flex items-center justify-between gap-2 font-study text-xs sm:text-sm font-bold cursor-pointer disabled:cursor-default ${
                  isMatched
                    ? 'border border-[#16A34A] bg-[#DCFCE7] dark:bg-[#0D2617] text-[#14532D] dark:text-[#86EFAC] opacity-80'
                    : isWrong
                    ? 'border border-[#EF4960] bg-[#FEE2E2] dark:bg-[#2B0C12] text-[#7F1D1D] dark:text-[#FCA5A5] animate-shake'
                    : isSelected
                    ? 'tm-slot tm-slot-active'
                    : 'tm-slot'
                }`}
              >
                <span className="leading-snug">{left}</span>
                {isMatched ? (
                  <PixelCheck size={14} className="text-[#16A34A]" />
                ) : !left.includes('___') ? (
                  <span
                    role="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.stopPropagation();
                      speakEnglish(left, { rate: speechRate });
                    }}
                    className="p-1 opacity-75 hover:opacity-100 shrink-0"
                    title="Ouvir pronúncia"
                  >
                    <PixelSpeaker size={14} />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-2">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] ink-soft">
            Português / Sentido
          </p>
          {rightItems.map((right) => {
            const isMatched = matchedRights.has(right);
            const isSelected = selectedRight === right;
            const isWrong = wrongPair?.right === right;

            return (
              <button
                key={right}
                type="button"
                disabled={isMatched}
                onClick={() => handleSelectRight(right)}
                className={`w-full text-left px-3.5 py-3 flex items-center justify-between gap-2 font-study text-xs sm:text-sm font-bold cursor-pointer disabled:cursor-default ${
                  isMatched
                    ? 'border border-[#16A34A] bg-[#DCFCE7] dark:bg-[#0D2617] text-[#14532D] dark:text-[#86EFAC] opacity-80'
                    : isWrong
                    ? 'border border-[#EF4960] bg-[#FEE2E2] dark:bg-[#2B0C12] text-[#7F1D1D] dark:text-[#FCA5A5] animate-shake'
                    : isSelected
                    ? 'tm-slot tm-slot-active'
                    : 'tm-slot'
                }`}
              >
                <span className="leading-snug">{right}</span>
                {isMatched && (
                  <PixelCheck size={14} className="text-[#16A34A]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {mistakes > 0 && matchedLefts.length < exercise.pairs.length && (
        <p className="font-study text-xs sm:text-sm ink-main text-center tm-callout py-2 px-3">
          Dica: selecione um item da esquerda e depois o par correspondente na direita.
        </p>
      )}
    </div>
  );
}
