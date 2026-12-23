import React, { useEffect, useMemo, useState } from 'react';
import MultipleChoice from './exercises/MultipleChoice';
import FillBlank from './exercises/FillBlank';
import WordBank from './exercises/WordBank';
import MatchPairs from './exercises/MatchPairs';
import { speakEnglish } from '../utils/speech';
import { playCorrect, playWrong } from '../utils/soundEffects';
import {
  PixelHeart,
  PixelSpeaker,
  PixelGuideNPC,
  PixelClose,
  PixelCheck,
  PixelBookOpen,
  PixelReplay,
} from './PixelIcons';

const PRAISE_MESSAGES = [
  'GOLPE CRÍTICO! ACERTOU!',
  'EXCELLENT! MANDOU BEM!',
  'PERFEITO! +XP GARANTIDO!',
  'ISSO AÍ, AVENTUREIRO!',
  'ACERTOU EM CHEIO!',
];

function normalizeAnswer(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.,!?]+$/, '');
}

function getCorrectAnswerDisplay(exercise) {
  if (!exercise) return '';
  switch (exercise.type) {
    case 'multiple_choice':
      return exercise.answer;
    case 'fill_blank':
      return exercise.displayAnswer || exercise.acceptedAnswers?.[0] || '';
    case 'word_bank':
      return exercise.correctWords.join(' ');
    case 'match_pairs':
      return exercise.pairs.map((p) => `${p.left} = ${p.right}`).join(' • ');
    default:
      return '';
  }
}

export default function LessonPractice({
  track,
  unit,
  heartsEnabled,
  hearts,
  maxHearts,
  onLoseHeart,
  onToggleHearts,
  onRefillHearts,
  soundEnabled,
  speechRate,
  onExitToPath,
  onBackToGuide,
  onExerciseChange,
  onExplainMistake,
  onCompleteLesson,
}) {
  const [queue, setQueue] = useState(() =>
    unit.exercises.map((ex) => ({ exercise: ex, isReview: false }))
  );
  const [currentIdx, setCurrentIdx] = useState(0);

  const [selectedOption, setSelectedOption] = useState(null);
  const [blankValue, setBlankValue] = useState('');
  const [wordTokens, setWordTokens] = useState([]);

  const [status, setStatus] = useState('idle');
  const [lastUserAnswer, setLastUserAnswer] = useState('');
  const [praiseText, setPraiseText] = useState(PRAISE_MESSAGES[0]);

  const [firstAttemptResults, setFirstAttemptResults] = useState({});
  const [pairMistakeCharged, setPairMistakeCharged] = useState(false);

  const currentItem = queue[currentIdx];
  const exercise = currentItem?.exercise;

  useEffect(() => {
    setQueue(unit.exercises.map((ex) => ({ exercise: ex, isReview: false })));
    setCurrentIdx(0);
    setSelectedOption(null);
    setBlankValue('');
    setWordTokens([]);
    setStatus('idle');
    setLastUserAnswer('');
    setFirstAttemptResults({});
    setPairMistakeCharged(false);
  }, [unit.id, unit.exercises]);

  useEffect(() => {
    if (onExerciseChange) {
      onExerciseChange({
        exercise,
        index: currentIdx + 1,
        total: queue.length,
        isChecked: status !== 'idle',
        status,
        userAnswer: lastUserAnswer,
        correctAnswer: getCorrectAnswerDisplay(exercise),
      });
    }
  }, [
    exercise,
    currentIdx,
    queue.length,
    status,
    lastUserAnswer,
    onExerciseChange,
  ]);

  const canCheck = useMemo(() => {
    if (!exercise || status !== 'idle') return false;
    if (exercise.type === 'multiple_choice') return Boolean(selectedOption);
    if (exercise.type === 'fill_blank') return blankValue.trim().length > 0;
    if (exercise.type === 'word_bank') return wordTokens.length > 0;
    return false;
  }, [exercise, status, selectedOption, blankValue, wordTokens]);

  const recordFirstAttempt = (exId, wasCorrect) => {
    setFirstAttemptResults((prev) => {
      if (exId in prev) return prev;
      return { ...prev, [exId]: wasCorrect };
    });
  };

  const handleCheck = () => {
    if (!exercise || status !== 'idle') return;

    let isRight = false;
    let userAnswerText = '';

    if (exercise.type === 'multiple_choice') {
      userAnswerText = selectedOption || '';
      isRight = selectedOption === exercise.answer;
    } else if (exercise.type === 'fill_blank') {
      userAnswerText = blankValue.trim();
      const normUser = normalizeAnswer(userAnswerText);
      isRight = exercise.acceptedAnswers.some(
        (ans) => normalizeAnswer(ans) === normUser
      );
    } else if (exercise.type === 'word_bank') {
      userAnswerText = wordTokens.map((t) => t.word).join(' ');
      const normUser = normalizeAnswer(userAnswerText);
      const validList = [
        exercise.correctWords.join(' '),
        ...(exercise.acceptedSentences || []),
      ];
      isRight = validList.some((ans) => normalizeAnswer(ans) === normUser);
    }

    setLastUserAnswer(userAnswerText);
    recordFirstAttempt(exercise.id, isRight);

    if (isRight) {
      setPraiseText(PRAISE_MESSAGES[currentIdx % PRAISE_MESSAGES.length]);
      setStatus('correct');
      playCorrect(soundEnabled);
    } else {
      setStatus('incorrect');
      playWrong(soundEnabled);
      if (heartsEnabled) {
        onLoseHeart();
      }
      if (!currentItem.isReview) {
        setQueue((prev) => [...prev, { exercise, isReview: true }]);
      }
    }
  };

  const handleMatchComplete = ({ mistakes }) => {
    const cleanWin = mistakes === 0;
    recordFirstAttempt(exercise.id, cleanWin);
    setPraiseText(
      cleanWin ? 'COMBINAÇÃO PERFEITA!' : 'TODOS OS PARES ASSOCIADOS!'
    );
    setStatus('correct');
    playCorrect(soundEnabled);
  };

  const handlePairMistake = () => {
    if (!pairMistakeCharged) {
      setPairMistakeCharged(true);
      recordFirstAttempt(exercise.id, false);
      if (heartsEnabled) {
        onLoseHeart();
      }
    }
  };

  const handleSkip = () => {
    if (!exercise || status !== 'idle') return;
    setLastUserAnswer('(pulado)');
    recordFirstAttempt(exercise.id, false);
    setStatus('incorrect');
    playWrong(soundEnabled);
    if (!currentItem.isReview) {
      setQueue((prev) => [...prev, { exercise, isReview: true }]);
    }
  };

  const handleContinue = () => {
    if (currentIdx + 1 >= queue.length) {
      const totalUnique = unit.exercises.length;
      const rightCount = unit.exercises.filter(
        (ex) => firstAttemptResults[ex.id] === true
      ).length;
      const accuracy = Math.round(
        (rightCount / Math.max(1, totalUnique)) * 100
      );
      onCompleteLesson({ accuracy, rightCount, totalUnique });
      return;
    }

    setCurrentIdx((i) => i + 1);
    setSelectedOption(null);
    setBlankValue('');
    setWordTokens([]);
    setStatus('idle');
    setLastUserAnswer('');
    setPairMistakeCharged(false);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Enter') return;
      if (e.target.tagName === 'TEXTAREA') return;
      if (status !== 'idle') {
        e.preventDefault();
        handleContinue();
      } else if (canCheck && exercise?.type !== 'fill_blank') {
        e.preventDefault();
        handleCheck();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!exercise) return null;

  const progressPct = Math.round(
    ((currentIdx + (status !== 'idle' ? 1 : 0)) / Math.max(1, queue.length)) *
      100
  );
  const correctDisplay = getCorrectAnswerDisplay(exercise);
  const outOfHearts = heartsEnabled && hearts <= 0 && status === 'idle';

  return (
    <div className="min-h-[calc(100vh-5.5rem)] flex flex-col justify-between pb-24 lg:pb-0">
      {/* Arena Progress HUD */}
      <div className="max-w-3xl w-full mx-auto px-3 sm:px-6 pt-5 pb-2">
        <div className="studio-nav p-2.5 sm:p-3 flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onExitToPath}
            className="w-9 h-9 rounded-[10px] border-2 border-[#0F172E] dark:border-[#2D3F80] bg-[#F6F1E7] dark:bg-[#0B1026] ink-main flex items-center justify-center shrink-0 hover:bg-[#FFE4E6] hover:text-[#B91C1C] transition-colors cursor-pointer"
            title="Voltar para o mapa"
            aria-label="Sair da prática"
          >
            <PixelClose size={15} />
          </button>

          {/* Segmented Pixel-Tick Progress Bar */}
          <div className="flex-1 h-4 seg-track">
            <div
              className={`seg-fill transition-all duration-300 ${track.accent.barClass}`}
              style={{ width: `${Math.max(progressPct, 8)}%` }}
            />
          </div>

          <span className="font-mono text-xs font-bold ink-main shrink-0 tabular-nums">
            {currentIdx + 1}/{queue.length}
          </span>

          <button
            type="button"
            onClick={onBackToGuide}
            className="hidden sm:inline-flex btn-tactile btn-paper px-3 py-1.5 text-[11px]"
            title="Consultar o Guia desta missão"
          >
            <PixelBookOpen size={14} />
            <span>Guia</span>
          </button>

          <button
            type="button"
            onClick={onToggleHearts}
            title={
              heartsEnabled
                ? 'Clique para desativar vidas (estudo livre ∞)'
                : 'Modo estudo livre ∞'
            }
            className="pixel-chip px-2.5 py-1.5 bg-[#FFF0F1] dark:bg-[#0B1026] text-[#B91C1C] dark:text-[#FFB5B5] shrink-0 cursor-pointer tabular-nums"
          >
            <PixelHeart
              size={15}
              variant={heartsEnabled ? 'full' : 'infinite'}
            />
            <span>{heartsEnabled ? hearts : '∞'}</span>
          </button>
        </div>

        <div className="mt-3 px-1 flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow-tag ink-soft">
            <span
              className="inline-block w-2 h-2 border border-[#0F172E]"
              style={{ backgroundColor: track.accent.hex }}
            />
            <span>
              {track.shortName} • {unit.cefr || unit.level} • Un.{' '}
              {unit.unitNumber}: {unit.title}
            </span>
          </span>
          {currentItem.isReview && (
            <span className="pixel-chip px-2.5 py-0.5 text-[10px] bg-[#FFC421] text-[#0F172E]">
              <PixelReplay size={12} />
              <span>Revisão de erro anterior</span>
            </span>
          )}
        </div>
      </div>

      {/* Main Exercise Card */}
      <div className="max-w-3xl w-full mx-auto px-3 sm:px-6 py-4 flex-1 flex flex-col justify-center">
        {outOfHearts ? (
          <div className="studio-card p-6 sm:p-8 text-center space-y-4 animate-pop-in">
            <div className="w-16 h-16 rounded-[14px] bg-[#0A0F29] border-2 border-[#0F172E] mx-auto flex items-center justify-center">
              <PixelHeart size={36} variant="empty" />
            </div>
            <h3 className="font-display text-2xl font-extrabold text-[#C72838] dark:text-[#FF8585]">
              Seus corações acabaram!
            </h3>
            <p className="font-study text-sm ink-muted max-w-md mx-auto leading-relaxed">
              Sem game over punitivo! Ative o modo estudo livre (∞ corações) ou recarregue seus {maxHearts} corações agora mesmo para concluir a missão.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onToggleHearts}
                className="btn-tactile btn-gold px-5 py-3 text-xs"
              >
                Ativar Estudo Livre (∞)
              </button>
              <button
                type="button"
                onClick={onRefillHearts}
                className="btn-tactile btn-green px-5 py-3 text-xs"
              >
                Recarregar {maxHearts} Corações
              </button>
            </div>
          </div>
        ) : (
          <div
            key={`${exercise.id}-${currentIdx}`}
            className="studio-card p-5 sm:p-8 animate-pop-in"
          >
            {exercise.type === 'multiple_choice' && (
              <MultipleChoice
                exercise={exercise}
                selectedOption={selectedOption}
                onSelect={setSelectedOption}
                isChecked={status !== 'idle'}
                speechRate={speechRate}
              />
            )}

            {exercise.type === 'fill_blank' && (
              <FillBlank
                exercise={exercise}
                value={blankValue}
                onChange={setBlankValue}
                isChecked={status !== 'idle'}
                isCorrect={status === 'correct'}
                onSubmitEnter={handleCheck}
              />
            )}

            {exercise.type === 'word_bank' && (
              <WordBank
                exercise={exercise}
                selectedTokens={wordTokens}
                onChangeTokens={setWordTokens}
                isChecked={status !== 'idle'}
                isCorrect={status === 'correct'}
                soundEnabled={soundEnabled}
              />
            )}

            {exercise.type === 'match_pairs' && (
              <MatchPairs
                exercise={exercise}
                onComplete={handleMatchComplete}
                onPairMistake={handlePairMistake}
                soundEnabled={soundEnabled}
                speechRate={speechRate}
              />
            )}
          </div>
        )}
      </div>

      {/* Bottom Action & Immediate Feedback Dock */}
      {!outOfHearts && (
        <div
          className={`sticky bottom-16 lg:bottom-0 z-20 border-t-[3px] border-[#0F172E] transition-colors ${
            status === 'correct'
              ? 'bg-[#E2F9E8] dark:bg-[#0D3019] animate-slide-up'
              : status === 'incorrect'
              ? 'bg-[#FFE4E6] dark:bg-[#3B0E18] animate-slide-up'
              : 'bg-white dark:bg-[#0D132B]'
          }`}
        >
          <div className="max-w-3xl mx-auto px-3 sm:px-6 py-4">
            {status === 'idle' ? (
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSkip}
                  className="btn-tactile btn-paper px-4 py-2.5 text-xs"
                >
                  Pular
                </button>

                {exercise.type === 'match_pairs' ? (
                  <p className="font-mono text-xs font-bold uppercase ink-soft">
                    Associe todos os pares acima para avançar
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={!canCheck}
                    onClick={handleCheck}
                    className={`btn-tactile px-7 py-3 text-xs sm:text-sm ${track.accent.btnClass}`}
                  >
                    Verificar
                  </button>
                )}
              </div>
            ) : status === 'correct' ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#22A046] border-2 border-[#0F172E] text-white flex items-center justify-center shrink-0">
                    <PixelCheck size={20} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-mono text-xs sm:text-sm font-bold uppercase text-[#12632A] dark:text-[#8EF0AA]">
                        {praiseText}
                      </h4>
                      {exercise.audioText && (
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(exercise.audioText, {
                              rate: speechRate,
                            })
                          }
                          className="btn-tactile btn-blue px-2.5 py-1 text-[10px]"
                        >
                          <PixelSpeaker size={13} />
                          <span>Ouvir</span>
                        </button>
                      )}
                    </div>
                    <p className="font-study text-sm text-[#0E4A20] dark:text-[#DCFCE7] leading-relaxed">
                      {exercise.explanation}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleContinue}
                  className="btn-tactile btn-green px-7 py-3 text-xs sm:text-sm shrink-0"
                >
                  Continuar
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#E12D39] border-2 border-[#0F172E] text-white flex items-center justify-center shrink-0">
                    <PixelClose size={18} />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-mono text-xs sm:text-sm font-bold text-[#9B141E] dark:text-[#FFB5B5]">
                        Resposta correta:{' '}
                        <span className="px-1.5 py-0.5 rounded bg-[#0F172E] text-[#FFC421]">
                          {correctDisplay}
                        </span>
                      </h4>
                      {exercise.audioText && (
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(exercise.audioText, {
                              rate: speechRate,
                            })
                          }
                          className="btn-tactile btn-blue px-2.5 py-1 text-[10px]"
                        >
                          <PixelSpeaker size={13} />
                          <span>Ouvir</span>
                        </button>
                      )}
                    </div>
                    <p className="font-study text-sm text-[#7A1019] dark:text-[#FFE4E6] leading-relaxed">
                      {exercise.explanation}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onExplainMistake({
                        exercise,
                        userAnswer: lastUserAnswer,
                        correctAnswer: correctDisplay,
                      })
                    }
                    className="btn-tactile btn-gold px-4 py-2.5 text-xs"
                  >
                    <PixelGuideNPC size={17} />
                    <span>Explique meu erro com IA</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleContinue}
                    className="btn-tactile btn-red px-7 py-2.5 text-xs sm:text-sm ml-auto"
                  >
                    Continuar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
