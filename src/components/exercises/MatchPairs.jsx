import React, { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { speakEnglish } from '../../utils/speech';
import { playClick, playCorrect, playWrong } from '../../utils/soundEffects';
import { PixelSpeaker } from '../PixelIcons';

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
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="pixel-badge px-2.5 py-1 text-[10px] bg-[#2e7d32] text-[#ecfdf5] mb-2.5">
            Associar Pares
          </span>
          <h3 className="font-retro text-xl sm:text-2xl font-bold text-white pixel-shadow-sm leading-snug">
            {exercise.prompt}
          </h3>
        </div>
        <span className="pixel-panel-deep px-3 py-1.5 font-pixel text-[10px] text-[#f4c542] shrink-0">
          {matchedLefts.length}/{exercise.pairs.length}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {/* Left Column */}
        <div className="space-y-2.5">
          <p className="font-pixelUi text-[10px] uppercase tracking-wider text-[#93c5fd] px-1">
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
                className={`w-full text-left px-3.5 py-3 flex items-center justify-between gap-2 font-study text-xs sm:text-sm font-bold ${
                  isMatched
                    ? 'pixel-panel-deep border-[#4caf50] text-[#86efac] opacity-75 cursor-default'
                    : isWrong
                    ? 'pixel-slot border-[#e53935] bg-[#591a1f] text-[#fecaca] animate-shake'
                    : isSelected
                    ? 'pixel-slot pixel-slot-active text-[#f4c542]'
                    : 'pixel-slot text-[#f8fafc]'
                }`}
              >
                <span className="leading-snug">{left}</span>
                {isMatched ? (
                  <Check className="w-4 h-4 shrink-0 text-[#4caf50]" strokeWidth={3} />
                ) : !left.includes('___') ? (
                  <span
                    role="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.stopPropagation();
                      speakEnglish(left, { rate: speechRate });
                    }}
                    className="p-1 text-[#93c5fd] hover:text-[#f4c542] shrink-0"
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
          <p className="font-pixelUi text-[10px] uppercase tracking-wider text-[#93c5fd] px-1">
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
                className={`w-full text-left px-3.5 py-3 flex items-center justify-between gap-2 font-study text-xs sm:text-sm font-bold ${
                  isMatched
                    ? 'pixel-panel-deep border-[#4caf50] text-[#86efac] opacity-75 cursor-default'
                    : isWrong
                    ? 'pixel-slot border-[#e53935] bg-[#591a1f] text-[#fecaca] animate-shake'
                    : isSelected
                    ? 'pixel-slot pixel-slot-active text-[#f4c542]'
                    : 'pixel-slot text-[#f8fafc]'
                }`}
              >
                <span className="leading-snug">{right}</span>
                {isMatched && (
                  <Check className="w-4 h-4 shrink-0 text-[#4caf50]" strokeWidth={3} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {mistakes > 0 && matchedLefts.length < exercise.pairs.length && (
        <p className="font-study text-xs text-[#fde68a] text-center pixel-panel-deep py-2 px-3">
          Dica: selecione um item da esquerda e depois o par correspondente na direita.
        </p>
      )}
    </div>
  );
}
