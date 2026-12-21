import React, { useEffect, useMemo, useState } from 'react';
import { Check, Volume2 } from 'lucide-react';
import { speakEnglish } from '../../utils/speech';
import { playClick, playCorrect, playWrong } from '../../utils/soundEffects';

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

  // Reset when exercise changes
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
        <div>
          <span className="inline-block text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 mb-2">
            Associar Pares
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
            {exercise.prompt}
          </h3>
        </div>
        <span className="shrink-0 text-xs font-black px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#23343E] text-slate-600 dark:text-slate-300">
          {matchedLefts.length}/{exercise.pairs.length} pares
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {/* Left Column (English) */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-black uppercase tracking-wider text-slate-400 px-1">
            Inglês / Termo
          </p>
          {leftItems.map((left) => {
            const isMatched = matchedLefts.includes(left);
            const isSelected = selectedLeft === left;
            const isWrong = wrongPair?.left === left;

            return (
              <div key={left} className="relative flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectLeft(left)}
                  className={`w-full text-left rounded-2xl border-2 border-b-4 px-3.5 py-3 font-extrabold text-sm sm:text-base transition-all flex items-center justify-between gap-2 ${
                    isMatched
                      ? 'border-[#58CC02]/60 bg-[#E9F9DB]/70 dark:bg-[#1E3618]/60 text-[#3B8200] dark:text-[#9BE85D] opacity-75 cursor-default border-b-2'
                      : isWrong
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 animate-shake'
                      : isSelected
                      ? 'border-[#1CB0F6] bg-[#E3F5FE] dark:bg-[#143345] text-[#0F6C99] dark:text-[#7AD7FF] ring-2 ring-[#1CB0F6]/25'
                      : 'border-slate-200 dark:border-[#31444F] bg-white dark:bg-[#1D2B33] text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#243540] active:border-b-2 active:translate-y-[2px]'
                  }`}
                >
                  <span className="leading-snug">{left}</span>
                  {isMatched ? (
                    <Check className="w-4 h-4 shrink-0 text-[#58CC02]" strokeWidth={3} />
                  ) : !left.includes('___') ? (
                    <span
                      role="button"
                      tabIndex={-1}
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEnglish(left, { rate: speechRate });
                      }}
                      className="p-1 rounded-lg text-slate-400 hover:text-[#1CB0F6] hover:bg-sky-50 dark:hover:bg-sky-950/40 shrink-0"
                      title="Ouvir pronúncia"
                    >
                      <Volume2 className="w-4 h-4" />
                    </span>
                  ) : null}
                </button>
              </div>
            );
          })}
        </div>

        {/* Right Column (Portuguese / Equivalent) */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-black uppercase tracking-wider text-slate-400 px-1">
            Português / Significado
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
                className={`w-full text-left rounded-2xl border-2 border-b-4 px-3.5 py-3 font-extrabold text-sm sm:text-base transition-all flex items-center justify-between gap-2 ${
                  isMatched
                    ? 'border-[#58CC02]/60 bg-[#E9F9DB]/70 dark:bg-[#1E3618]/60 text-[#3B8200] dark:text-[#9BE85D] opacity-75 cursor-default border-b-2'
                    : isWrong
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 animate-shake'
                    : isSelected
                    ? 'border-[#1CB0F6] bg-[#E3F5FE] dark:bg-[#143345] text-[#0F6C99] dark:text-[#7AD7FF] ring-2 ring-[#1CB0F6]/25'
                    : 'border-slate-200 dark:border-[#31444F] bg-white dark:bg-[#1D2B33] text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#243540] active:border-b-2 active:translate-y-[2px]'
                }`}
              >
                <span className="leading-snug">{right}</span>
                {isMatched && (
                  <Check className="w-4 h-4 shrink-0 text-[#58CC02]" strokeWidth={3} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {mistakes > 0 && matchedLefts.length < exercise.pairs.length && (
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 text-center">
          Dica: clique em um item da esquerda e depois no correspondente da direita.
        </p>
      )}
    </div>
  );
}
