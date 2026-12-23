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
          <span className="pixel-chip px-2.5 py-1 text-[10px] bg-[#22A046] text-white">
            Associar Pares
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold ink-main tracking-tight leading-snug">
            {exercise.prompt}
          </h3>
        </div>
        <span className="pixel-chip px-3 py-1.5 bg-[#FFF9DB] dark:bg-[#0B1026] text-[#9A5B00] dark:text-[#FFC421] shrink-0 tabular-nums">
          {matchedLefts.length}/{exercise.pairs.length}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
        {/* Left Column */}
        <div className="space-y-2.5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider ink-soft px-1">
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
                    ? 'studio-subcard !border-[#22A046] !bg-[#E2F9E8] dark:!bg-[#10381F] text-[#12632A] dark:text-[#8EF0AA] opacity-85'
                    : isWrong
                    ? 'studio-slot !border-[#E12D39] !bg-[#FFE4E6] dark:!bg-[#3B0E18] text-[#9B141E] dark:text-[#FFB5B5] animate-shake'
                    : isSelected
                    ? 'studio-slot studio-slot-active ink-main'
                    : 'studio-slot ink-main'
                }`}
              >
                <span className="leading-snug">{left}</span>
                {isMatched ? (
                  <PixelCheck size={15} className="text-[#22A046]" />
                ) : !left.includes('___') ? (
                  <span
                    role="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.stopPropagation();
                      speakEnglish(left, { rate: speechRate });
                    }}
                    className="p-1 text-[#1C84D6] dark:text-[#7CCBFF] hover:text-[#FFC421] shrink-0"
                    title="Ouvir pronúncia"
                  >
                    <PixelSpeaker size={15} />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-2.5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider ink-soft px-1">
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
                    ? 'studio-subcard !border-[#22A046] !bg-[#E2F9E8] dark:!bg-[#10381F] text-[#12632A] dark:text-[#8EF0AA] opacity-85'
                    : isWrong
                    ? 'studio-slot !border-[#E12D39] !bg-[#FFE4E6] dark:!bg-[#3B0E18] text-[#9B141E] dark:text-[#FFB5B5] animate-shake'
                    : isSelected
                    ? 'studio-slot studio-slot-active ink-main'
                    : 'studio-slot ink-main'
                }`}
              >
                <span className="leading-snug">{right}</span>
                {isMatched && (
                  <PixelCheck size={15} className="text-[#22A046]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {mistakes > 0 && matchedLefts.length < exercise.pairs.length && (
        <p className="font-study text-xs sm:text-sm ink-main text-center studio-callout py-2 px-3">
          Dica: selecione um item da esquerda e depois o par correspondente na direita.
        </p>
      )}
    </div>
  );
}
