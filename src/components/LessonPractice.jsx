import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  CheckCircle2,
  XCircle,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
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
    <div className="min-h-[calc(100vh-4.5rem)] flex flex-col justify-between pb-24 lg:pb-0">
      {/* Practice Top HUD */}
      <div className="max-w-3xl w-full mx-auto px-3 sm:px-6 pt-4 pb-2">
        <div className="pixel-panel p-3 flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onExitToPath}
            className="w-9 h-9 pixel-slot flex items-center justify-center text-[#f8fafc] shrink-0"
            title="Voltar para a trilha"
            aria-label="Sair da prática"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Stepped Pixel Progress Bar */}
          <div className="flex-1 h-4 pixel-progress-track overflow-hidden p-[2px]">
            <div
              className={`h-full transition-all duration-300 ${track.accent.barClass} relative`}
              style={{ width: `${Math.max(progressPct, 8)}%` }}
            >
              <div className="absolute inset-x-0 top-0 h-[3px] bg-white/35" />
            </div>
          </div>

          <span className="font-pixel text-[10px] text-[#f4c542] shrink-0">
            {currentIdx + 1}/{queue.length}
          </span>

          <button
            type="button"
            onClick={onBackToGuide}
            className="hidden sm:inline-flex pixel-btn pixel-btn-slate px-2.5 py-1.5 text-[10px]"
            title="Consultar o Guia desta missão"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Guia</span>
          </button>

          {/* Hearts Toggle */}
          <button
            type="button"
            onClick={onToggleHearts}
            title={
              heartsEnabled
                ? 'Clique para desativar vidas (estudo livre ∞)'
                : 'Modo estudo livre ∞'
            }
            className="pixel-panel-deep px-2.5 py-1.5 flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <PixelHeart
              size={16}
              variant={heartsEnabled ? 'full' : 'infinite'}
            />
            <span className="font-pixel text-[10px] text-[#f8fafc]">
              {heartsEnabled ? hearts : '∞'}
            </span>
          </button>
        </div>

        {/* Unit & Review Meta */}
        <div className="mt-2.5 px-1 flex flex-wrap items-center justify-between gap-2">
          <span className="pixel-badge px-2.5 py-1 text-[10px] bg-[#1b264f]/95 text-[#dbeafe]">
            {track.shortName} • {unit.cefr || unit.level} • Un.{' '}
            {unit.unitNumber}: {unit.title}
          </span>
          {currentItem.isReview && (
            <span className="pixel-badge px-2.5 py-1 text-[10px] bg-[#b8860b] text-[#fef9c3]">
              <RotateCcw className="w-3 h-3" />
              <span>Revisão de erro anterior</span>
            </span>
          )}
        </div>
      </div>

      {/* Main Exercise Area */}
      <div className="max-w-3xl w-full mx-auto px-3 sm:px-6 py-4 flex-1 flex flex-col justify-center">
        {outOfHearts ? (
          <div className="pixel-panel p-6 sm:p-8 text-center space-y-4 animate-pop-in">
            <div className="w-16 h-16 pixel-panel-deep mx-auto flex items-center justify-center">
              <PixelHeart size={36} variant="empty" />
            </div>
            <h3 className="font-pixel text-sm sm:text-base text-[#ff8a80] pixel-shadow">
              SEUS CORAÇÕES ACABARAM!
            </h3>
            <p className="font-study text-xs sm:text-sm text-[#dbeafe] max-w-md mx-auto leading-relaxed">
              Sem game over punitivo! Ative o modo estudo livre (∞ corações) ou recarregue seus {maxHearts} corações agora mesmo para concluir a missão.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onToggleHearts}
                className="pixel-btn pixel-btn-gold px-5 py-3 text-xs"
              >
                Ativar Estudo Livre (∞)
              </button>
              <button
                type="button"
                onClick={onRefillHearts}
                className="pixel-btn pixel-btn-green px-5 py-3 text-xs"
              >
                Recarregar {maxHearts} Corações
              </button>
            </div>
          </div>
        ) : (
          <div key={`${exercise.id}-${currentIdx}`} className="animate-pop-in">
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

      {/* Bottom 16-bit Action & Immediate Feedback Banner */}
      {!outOfHearts && (
        <div
          className={`sticky bottom-16 lg:bottom-0 z-20 border-t-[3px] border-[#0a0f24] transition-colors ${
            status === 'correct'
              ? 'bg-[#143b1d]/95 animate-slide-up'
              : status === 'incorrect'
              ? 'bg-[#451319]/95 animate-slide-up'
              : 'bg-[#1b264f]/95'
          }`}
        >
          <div className="max-w-3xl mx-auto px-3 sm:px-6 py-4">
            {status === 'idle' ? (
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSkip}
                  className="pixel-btn pixel-btn-slate px-4 py-2.5 text-xs"
                >
                  Pular
                </button>

                {exercise.type === 'match_pairs' ? (
                  <p className="font-study text-xs text-[#fde68a]">
                    Associe todos os pares acima para avançar
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={!canCheck}
                    onClick={handleCheck}
                    className={`pixel-btn px-7 py-3 text-xs sm:text-sm ${track.accent.btnClass}`}
                  >
                    VERIFICAR
                  </button>
                )}
              </div>
            ) : status === 'correct' ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#2e7d32] border-2 border-[#0a0f24] text-[#bbf7d0] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" strokeWidth={2.8} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-pixelUi text-xs sm:text-sm text-[#86efac] pixel-shadow-sm">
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
                          className="pixel-btn pixel-btn-blue px-2.5 py-1 text-[10px]"
                        >
                          <PixelSpeaker size={13} />
                          <span>Ouvir</span>
                        </button>
                      )}
                    </div>
                    <p className="font-study text-xs sm:text-sm text-[#dcfce7] leading-relaxed">
                      {exercise.explanation}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleContinue}
                  className="pixel-btn pixel-btn-green px-7 py-3 text-xs sm:text-sm shrink-0"
                >
                  CONTINUAR
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#9b1c1c] border-2 border-[#0a0f24] text-[#fecaca] flex items-center justify-center shrink-0">
                    <XCircle className="w-6 h-6" strokeWidth={2.8} />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-pixelUi text-xs sm:text-sm text-[#fca5a5] pixel-shadow-sm">
                        Resposta correta:{' '}
                        <span className="text-[#f4c542]">{correctDisplay}</span>
                      </h4>
                      {exercise.audioText && (
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(exercise.audioText, {
                              rate: speechRate,
                            })
                          }
                          className="pixel-btn pixel-btn-blue px-2.5 py-1 text-[10px]"
                        >
                          <PixelSpeaker size={13} />
                          <span>Ouvir</span>
                        </button>
                      )}
                    </div>
                    <p className="font-study text-xs sm:text-sm text-[#fee2e2] leading-relaxed">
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
                    className="pixel-btn pixel-btn-gold px-4 py-2.5 text-[11px]"
                  >
                    <PixelGuideNPC size={18} />
                    <span>Explique meu erro com IA</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleContinue}
                    className="pixel-btn pixel-btn-red px-7 py-2.5 text-xs sm:text-sm ml-auto"
                  >
                    CONTINUAR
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
