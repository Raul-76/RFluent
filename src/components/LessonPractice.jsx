import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Heart,
  Infinity as InfinityIcon,
  CheckCircle2,
  XCircle,
  Volume2,
  Sparkles,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import MultipleChoice from './exercises/MultipleChoice';
import FillBlank from './exercises/FillBlank';
import WordBank from './exercises/WordBank';
import MatchPairs from './exercises/MatchPairs';
import { speakEnglish } from '../utils/speech';
import { playCorrect, playWrong } from '../utils/soundEffects';

const PRAISE_MESSAGES = [
  'Excelente!',
  'Mandou muito bem!',
  'Perfeito!',
  'Isso aí!',
  'Acertou em cheio!',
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
  // Queue starts with all exercises; missed ones get appended once for mastery review
  const [queue, setQueue] = useState(() =>
    unit.exercises.map((ex) => ({ exercise: ex, isReview: false }))
  );
  const [currentIdx, setCurrentIdx] = useState(0);

  // Per-exercise input states
  const [selectedOption, setSelectedOption] = useState(null);
  const [blankValue, setBlankValue] = useState('');
  const [wordTokens, setWordTokens] = useState([]);

  // Checking & feedback state
  const [status, setStatus] = useState('idle'); // 'idle' | 'correct' | 'incorrect'
  const [lastUserAnswer, setLastUserAnswer] = useState('');
  const [praiseText, setPraiseText] = useState(PRAISE_MESSAGES[0]);

  // Metrics for final score (based on initial attempts)
  const [firstAttemptResults, setFirstAttemptResults] = useState({});
  const [pairMistakeCharged, setPairMistakeCharged] = useState(false);

  const currentItem = queue[currentIdx];
  const exercise = currentItem?.exercise;

  // Reset if unit changes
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

  // Report current exercise context to App (for AI Tutor!)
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
    return false; // match_pairs completes automatically when all pairs match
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
      setPraiseText(
        PRAISE_MESSAGES[currentIdx % PRAISE_MESSAGES.length]
      );
      setStatus('correct');
      playCorrect(soundEnabled);
    } else {
      setStatus('incorrect');
      playWrong(soundEnabled);
      if (heartsEnabled) {
        onLoseHeart();
      }
      // Queue once at the end for Duolingo-style mastery review (if not already a review)
      if (!currentItem.isReview) {
        setQueue((prev) => [...prev, { exercise, isReview: true }]);
      }
    }
  };

  const handleMatchComplete = ({ mistakes }) => {
    const cleanWin = mistakes === 0;
    recordFirstAttempt(exercise.id, cleanWin);
    setPraiseText(cleanWin ? 'Combinação perfeita!' : 'Todos os pares associados!');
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
      // Calculate final accuracy based on unique exercises
      const totalUnique = unit.exercises.length;
      const rightCount = unit.exercises.filter(
        (ex) => firstAttemptResults[ex.id] === true
      ).length;
      const accuracy = Math.round((rightCount / Math.max(1, totalUnique)) * 100);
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

  // Allow Enter key to trigger Check / Continue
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
      {/* Practice Top Bar */}
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExitToPath}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1D2B33] transition-colors shrink-0"
            title="Voltar para a trilha"
            aria-label="Sair da prática"
          >
            <X className="w-6 h-6" strokeWidth={2.5} />
          </button>

          {/* Duolingo Chunky Progress Bar */}
          <div className="flex-1 h-4 rounded-full bg-slate-200 dark:bg-[#263842] overflow-hidden p-[3px]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${track.accent.bg} relative`}
              style={{ width: `${Math.max(progressPct, 8)}%` }}
            >
              <div className="absolute inset-x-2 top-[2px] h-[3px] rounded-full bg-white/40" />
            </div>
          </div>

          <span className="text-xs font-black text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
            {currentIdx + 1}/{queue.length}
          </span>

          {/* Quick Back to Guide */}
          <button
            type="button"
            onClick={onBackToGuide}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-slate-200 dark:border-[#31444F] text-xs font-extrabold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#1D2B33]"
            title="Consultar o Guia desta lição"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Guia</span>
          </button>

          {/* Hearts Pill */}
          <button
            type="button"
            onClick={onToggleHearts}
            title={
              heartsEnabled
                ? 'Clique para desativar vidas (estudo livre)'
                : 'Vidas desativadas (estudo livre)'
            }
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border-2 font-black text-xs shrink-0 ${
              heartsEnabled
                ? 'border-rose-200 bg-rose-50 text-rose-500 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-400'
                : 'border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-400'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${
                heartsEnabled ? 'fill-rose-500 text-rose-500' : 'text-emerald-500'
              }`}
            />
            {heartsEnabled ? hearts : <InfinityIcon className="w-4 h-4" />}
          </button>
        </div>

        {/* Unit Subtitle & Review Badge */}
        <div className="mt-3 flex items-center justify-between gap-2 text-xs font-extrabold text-slate-400">
          <span>
            {track.shortName} • Un. {unit.unitNumber}: {unit.title}
          </span>
          {currentItem.isReview && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300 font-black uppercase text-[10px]">
              <RotateCcw className="w-3 h-3" />
              Revisão de erro anterior
            </span>
          )}
        </div>
      </div>

      {/* Main Exercise Area */}
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-4 flex-1 flex flex-col justify-center">
        {outOfHearts ? (
          <div className="card-duo p-6 sm:p-8 text-center space-y-4 animate-pop-in">
            <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-500 mx-auto flex items-center justify-center">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              Seus corações acabaram!
            </h3>
            <p className="text-sm font-bold text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Não queremos travar o seu estudo. Você pode desativar o limite de vidas (modo estudo livre) ou recarregar seus 5 corações agora mesmo.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onToggleHearts}
                className="btn-3d px-5 py-3 text-sm bg-[#58CC02] hover:bg-[#4ec000] text-white border-[#46A302]"
              >
                Ativar estudo livre (∞ vidas)
              </button>
              <button
                type="button"
                onClick={onRefillHearts}
                className="btn-3d px-5 py-3 text-sm bg-[#1CB0F6] hover:bg-[#14A3E6] text-white border-[#1899D6]"
              >
                Recarregar {maxHearts} corações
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

      {/* Bottom Action & Immediate Feedback Banner (Duolingo Signature!) */}
      {!outOfHearts && (
        <div
          className={`sticky bottom-16 lg:bottom-0 z-20 border-t-2 transition-colors ${
            status === 'correct'
              ? 'bg-[#D7FFB8] dark:bg-[#193014] border-[#B4EB8A] dark:border-[#2E5422] animate-slide-up'
              : status === 'incorrect'
              ? 'bg-[#FFDFE0] dark:bg-[#36161B] border-[#FFB8BA] dark:border-[#63252E] animate-slide-up'
              : 'bg-white/95 dark:bg-[#131F24]/95 backdrop-blur border-slate-200 dark:border-[#2A3C46]'
          }`}
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
            {status === 'idle' ? (
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSkip}
                  className="px-4 py-2.5 rounded-xl border-2 border-slate-200 dark:border-[#31444F] text-xs sm:text-sm font-extrabold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1D2B33]"
                >
                  Pular
                </button>

                {exercise.type === 'match_pairs' ? (
                  <p className="text-xs sm:text-sm font-extrabold text-slate-400">
                    Associe todos os pares acima para avançar
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={!canCheck}
                    onClick={handleCheck}
                    className={`btn-3d px-8 py-3 text-sm sm:text-base text-white ${track.accent.bg} ${track.accent.bgHover} ${track.accent.borderDark}`}
                  >
                    VERIFICAR
                  </button>
                )}
              </div>
            ) : status === 'correct' ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-white dark:bg-[#23451B] text-[#58CC02] flex items-center justify-center shrink-0 shadow-sm">
                    <CheckCircle2 className="w-7 h-7" strokeWidth={2.8} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-lg font-black text-[#3B8200] dark:text-[#9BE85D]">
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
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-black/25 text-[#3B8200] dark:text-[#9BE85D] text-xs font-extrabold hover:bg-white"
                          title="Ouvir pronúncia correta"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Ouvir</span>
                        </button>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#2D6200] dark:text-[#CBEFA8]">
                      {exercise.explanation}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleContinue}
                  className="btn-3d px-7 py-3 text-sm sm:text-base bg-[#58CC02] hover:bg-[#4ec000] text-white border-[#46A302] shrink-0"
                >
                  CONTINUAR
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3.5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-white dark:bg-[#4F1E25] text-rose-500 flex items-center justify-center shrink-0 shadow-sm">
                      <XCircle className="w-7 h-7" strokeWidth={2.8} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base sm:text-lg font-black text-rose-700 dark:text-rose-300">
                          Resposta correta: {correctDisplay}
                        </h4>
                        {exercise.audioText && (
                          <button
                            type="button"
                            onClick={() =>
                              speakEnglish(exercise.audioText, {
                                rate: speechRate,
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-black/25 text-rose-700 dark:text-rose-200 text-xs font-extrabold hover:bg-white"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Ouvir</span>
                          </button>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-rose-800/90 dark:text-rose-200/90">
                        {exercise.explanation}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                  {/* Mandatory Contextual AI Button on Error! */}
                  <button
                    type="button"
                    onClick={() =>
                      onExplainMistake({
                        exercise,
                        userAnswer: lastUserAnswer,
                        correctAnswer: correctDisplay,
                      })
                    }
                    className="btn-3d px-4 py-2.5 text-xs sm:text-sm bg-purple-600 hover:bg-purple-500 text-white border-purple-800"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Explique meu erro com IA</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleContinue}
                    className="btn-3d px-7 py-2.5 text-sm sm:text-base bg-rose-500 hover:bg-rose-400 text-white border-rose-700 ml-auto"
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
