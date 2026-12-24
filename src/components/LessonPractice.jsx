import React, { useEffect, useMemo, useState } from 'react';
import MultipleChoice from './exercises/MultipleChoice';
import FillBlank from './exercises/FillBlank';
import WordBank from './exercises/WordBank';
import MatchPairs from './exercises/MatchPairs';
import { speakEnglish } from '../utils/speech';
import { isBossUnit } from '../utils/gameProgress';
import {
  playClick,
  playCombo,
  playCorrect,
  playHeartLoss,
  playWrong,
} from '../utils/soundEffects';
import {
  TmSpeaker,
  TmClose,
  TmCheck,
  TmReplay,
  TmHeart,
  TmBossEmblem,
} from './TextmodeIcons';

const PRAISE_MESSAGES = [
  'CORRETO // ESTRUTURA CONFIRMADA',
  'EXATO // PRECISÃO ALTA',
  'PERFEITO // PROSSIGA',
  'PRECISO // USO NATURAL',
  'VALIDADO // EXCELENTE',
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

  // Game Feel ("Juice"): Combo counter, floating +XP popup, animated heart loss
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [xpPop, setXpPop] = useState(null);
  const [heartLossPop, setHeartLossPop] = useState(null);

  const currentItem = queue[currentIdx];
  const exercise = currentItem?.exercise;
  const boss = isBossUnit(track, unit);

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
    setCombo(0);
    setMaxCombo(0);
    setXpPop(null);
    setHeartLossPop(null);
  }, [unit.id, unit.exercises]);

  useEffect(() => {
    if (!xpPop) return undefined;
    const t = window.setTimeout(() => setXpPop(null), 760);
    return () => window.clearTimeout(t);
  }, [xpPop]);

  useEffect(() => {
    if (!heartLossPop) return undefined;
    const t = window.setTimeout(() => setHeartLossPop(null), 760);
    return () => window.clearTimeout(t);
  }, [heartLossPop]);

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

  const triggerHitJuice = (nextCombo) => {
    const xpDisplay = nextCombo >= 3 ? '+20 XP' : nextCombo === 2 ? '+15 XP' : '+10 XP';
    setXpPop({ id: Date.now(), label: xpDisplay, combo: nextCombo });
    if (nextCombo >= 2) {
      playCombo(nextCombo, soundEnabled);
    } else {
      playCorrect(soundEnabled);
    }
  };

  const triggerHeartLossJuice = () => {
    if (!heartsEnabled) return;
    onLoseHeart();
    setHeartLossPop({ id: Date.now() });
    window.setTimeout(() => playHeartLoss(soundEnabled), 95);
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
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setMaxCombo((prev) => Math.max(prev, nextCombo));
      setPraiseText(
        nextCombo >= 3
          ? `COMBO ×${nextCombo} // STREAK ATIVO!`
          : PRAISE_MESSAGES[currentIdx % PRAISE_MESSAGES.length]
      );
      setStatus('correct');
      triggerHitJuice(nextCombo);
    } else {
      setCombo(0);
      setStatus('incorrect');
      playWrong(soundEnabled);
      triggerHeartLossJuice();
      if (!currentItem.isReview) {
        setQueue((prev) => [...prev, { exercise, isReview: true }]);
      }
    }
  };

  const handleMatchComplete = ({ mistakes }) => {
    const cleanWin = mistakes === 0;
    recordFirstAttempt(exercise.id, cleanWin);
    const nextCombo = cleanWin ? combo + 1 : 0;
    setCombo(nextCombo);
    if (nextCombo > maxCombo) setMaxCombo(nextCombo);
    setPraiseText(
      cleanWin
        ? nextCombo >= 2
          ? `COMBO ×${nextCombo} // ASSOCIAÇÃO PERFEITA!`
          : 'CORRETO // ASSOCIAÇÃO PERFEITA'
        : 'CONCLUÍDO // TODOS OS PARES VALIDADOS'
    );
    setStatus('correct');
    triggerHitJuice(Math.max(1, nextCombo));
  };

  const handlePairMistake = () => {
    setCombo(0);
    if (!pairMistakeCharged) {
      setPairMistakeCharged(true);
      recordFirstAttempt(exercise.id, false);
      triggerHeartLossJuice();
    }
  };

  const handleSkip = () => {
    if (!exercise || status !== 'idle') return;
    setCombo(0);
    setLastUserAnswer('(pulado)');
    recordFirstAttempt(exercise.id, false);
    setStatus('incorrect');
    playWrong(soundEnabled);
    if (!currentItem.isReview) {
      setQueue((prev) => [...prev, { exercise, isReview: true }]);
    }
  };

  const handleContinue = () => {
    playClick(soundEnabled);
    if (currentIdx + 1 >= queue.length) {
      const totalUnique = unit.exercises.length;
      const rightCount = unit.exercises.filter(
        (ex) => firstAttemptResults[ex.id] === true
      ).length;
      const accuracy = Math.round(
        (rightCount / Math.max(1, totalUnique)) * 100
      );
      onCompleteLesson({ accuracy, rightCount, totalUnique, maxCombo });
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
    <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-between pb-24 lg:pb-0">
      {/* Arena Tactical Game HUD Rail */}
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pt-6 pb-2">
        <div className="tm-frame flex items-stretch divide-x divide-[var(--tm-rule-subtle)] relative">
          <button
            type="button"
            onClick={onExitToPath}
            className="w-11 flex items-center justify-center shrink-0 tm-ink hover:bg-[#B11226] hover:text-[#F2F2EC] transition-colors duration-120 cursor-pointer"
            title="Sair para o mapa de fases"
            aria-label="Sair da prática"
          >
            <TmClose size={14} />
          </button>

          <div className="flex-1 px-4 py-3 flex items-center gap-3">
            <div className="flex-1 h-2 bg-[var(--tm-rule-subtle)] overflow-hidden">
              <div
                className="h-full bg-[#EF4960] transition-all duration-300"
                style={{ width: `${Math.max(progressPct, 6)}%` }}
              />
            </div>
            <span className="font-mono text-xs font-bold tm-ink shrink-0 tabular-nums">
              {String(currentIdx + 1).padStart(2, '0')}/
              {String(queue.length).padStart(2, '0')}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onBackToGuide();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 font-mono text-[11px] font-bold uppercase tracking-[0.08em] tm-ink hover:bg-[var(--tm-inv-bg)] hover:text-[var(--tm-inv-ink)] transition-colors duration-120 cursor-pointer"
            title="Consultar o Briefing desta fase"
          >
            <span>Guia</span>
          </button>

          {/* Animated Hearts HUD Cell */}
          <button
            type="button"
            onClick={onToggleHearts}
            title={
              heartsEnabled
                ? 'Modo Aventura ativo. Clique para Modo Livre ∞.'
                : 'Modo Livre ∞ ativo.'
            }
            className="relative px-3 sm:px-3.5 flex items-center gap-1 font-mono text-xs font-bold hover:bg-[var(--tm-hover)] transition-colors duration-120 shrink-0 cursor-pointer tabular-nums"
          >
            {heartsEnabled ? (
              <div
                key={heartLossPop ? heartLossPop.id : 'stable'}
                className={`flex items-center gap-0.5 tm-crimson ${
                  heartLossPop ? 'animate-heart-break' : ''
                }`}
              >
                <div className="hidden sm:flex items-center gap-0.5">
                  {Array.from({ length: maxHearts }).map((_, idx) => (
                    <TmHeart
                      key={idx}
                      size={12}
                      state={idx < hearts ? 'full' : 'empty'}
                    />
                  ))}
                </div>
                <div className="flex sm:hidden items-center gap-1">
                  <TmHeart size={13} state="full" />
                  <span className="tm-ink">{hearts}</span>
                </div>
              </div>
            ) : (
              <span className="tm-crimson">
                <TmHeart size={14} state="infinite" />
              </span>
            )}

            {/* Floating -1 ♥ Heart Loss Popup */}
            {heartLossPop && (
              <span
                key={heartLossPop.id}
                className="pointer-events-none absolute -top-6 right-2 font-mono text-xs font-bold tm-crimson animate-float-xp whitespace-nowrap"
                aria-hidden="true"
              >
                -1 ♥
              </span>
            )}
          </button>
        </div>

        {/* Sub-HUD Status Row: Stage Name + Boss Tag + Live COMBO Badge */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 min-h-[24px]">
          <div className="flex flex-wrap items-center gap-2">
            {boss && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#B11226] text-[#F2F2EC] font-mono text-[10px] font-bold uppercase tracking-wider">
                <TmBossEmblem size={10} />
                <span>BOSS</span>
              </span>
            )}
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] tm-muted">
              {track.shortName} // {unit.cefr || unit.level} // FASE{' '}
              {String(unit.unitNumber).padStart(2, '0')}: {unit.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {combo >= 2 && (
              <span
                key={`combo-${combo}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#B11226] text-[#F2F2EC] font-mono text-[10px] font-bold uppercase tracking-[0.12em] animate-combo-pop"
              >
                <span>COMBO ×{combo}</span>
                {combo >= 3 && <span>// STREAK!</span>}
              </span>
            )}

            {currentItem.isReview && (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-rule-strong font-mono text-[10px] font-bold uppercase tracking-wider tm-ink">
                <TmReplay size={11} />
                <span>Revisão</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Exercise Frame with Floating +XP Juice & Hit/Miss Border Feedback */}
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-4 flex-1 flex flex-col justify-center">
        {outOfHearts ? (
          <div className="tm-frame p-6 sm:p-10 text-center space-y-5 animate-pop-in">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] tm-crimson">
              ● CORAÇÕES ESGOTADOS
            </p>
            <h3 className="font-display text-3xl font-extrabold tm-ink uppercase tracking-tight">
              Continue sem perder o ritmo
            </h3>
            <p className="font-study text-sm tm-muted max-w-md mx-auto leading-relaxed">
              Sem game over punitivo: ative o Modo Livre (∞) ou recarregue seus {maxHearts} corações agora mesmo para concluir a fase.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onToggleHearts}
                className="tm-btn-solid px-5 py-3 text-xs"
              >
                ▶ Ativar Modo Livre (∞) →
              </button>
              <button
                type="button"
                onClick={onRefillHearts}
                className="tm-btn px-5 py-3 text-xs"
              >
                Recarregar {maxHearts} Corações
              </button>
            </div>
          </div>
        ) : (
          <div className="relative">
            {/* Floating +XP Popup on Hit */}
            {xpPop && (
              <div
                key={xpPop.id}
                className="pointer-events-none absolute -top-5 right-4 z-30 flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-3 py-1 bg-[#16A34A] text-[#0A0A0A] animate-float-xp"
                aria-live="polite"
              >
                <span>{xpPop.label}</span>
                {xpPop.combo >= 2 && <span>×{xpPop.combo}</span>}
              </div>
            )}

            <div
              key={`${exercise.id}-${currentIdx}`}
              className={`tm-frame p-5 sm:p-8 transition-colors duration-150 animate-pop-in ${
                status === 'correct'
                  ? '!border-[#16A34A]'
                  : status === 'incorrect'
                  ? '!border-[#EF4960] animate-shake'
                  : ''
              }`}
            >
              {exercise.type === 'multiple_choice' && (
                <MultipleChoice
                  exercise={exercise}
                  selectedOption={selectedOption}
                  onSelect={setSelectedOption}
                  isChecked={status !== 'idle'}
                  speechRate={speechRate}
                  soundEnabled={soundEnabled}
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
          </div>
        )}
      </div>

      {/* Bottom Action & Immediate Feedback Dock */}
      {!outOfHearts && (
        <div
          className={`sticky bottom-[56px] lg:bottom-0 z-20 border-t transition-colors ${
            status === 'correct'
              ? 'border-[#16A34A] bg-[#DCFCE7] dark:bg-[#0D1E13] animate-slide-up'
              : status === 'incorrect'
              ? 'border-[#EF4960] bg-[#FEE2E2] dark:bg-[#220A0F] animate-slide-up'
              : 'border-rule bg-[var(--tm-bg)]'
          }`}
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
            {status === 'idle' ? (
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSkip}
                  className="tm-btn-ghost px-4 py-2.5 text-xs"
                >
                  Pular
                </button>

                {exercise.type === 'match_pairs' ? (
                  <p className="font-mono text-[11px] uppercase tracking-wider tm-muted">
                    Associe todos os pares acima para avançar
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={!canCheck}
                    onClick={handleCheck}
                    className="tm-btn-solid px-7 py-3 text-xs sm:text-sm"
                  >
                    <span className="tm-cursor" aria-hidden="true">
                      ▶
                    </span>
                    <span>Verificar</span>
                    <span aria-hidden="true">→</span>
                  </button>
                )}
              </div>
            ) : status === 'correct' ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-[#16A34A] text-[#0A0A0A] flex items-center justify-center shrink-0">
                    <TmCheck size={18} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#14532D] dark:text-[#86EFAC]">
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
                          className="tm-btn px-2.5 py-1 text-[10px]"
                        >
                          <TmSpeaker size={12} />
                          <span>Ouvir</span>
                        </button>
                      )}
                    </div>
                    <p className="font-study text-sm text-[#14532D] dark:text-[#DCFCE7] leading-relaxed">
                      {exercise.explanation}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleContinue}
                  className="tm-btn-emerald px-7 py-3 text-xs sm:text-sm shrink-0"
                >
                  <span>▶ Continuar</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-[#B11226] text-[#F2F2EC] flex items-center justify-center shrink-0">
                    <TmClose size={16} />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-mono text-xs sm:text-sm font-bold text-[#7F1D1D] dark:text-[#FCA5A5]">
                        Resposta esperada:{' '}
                        <span className="px-2 py-0.5 bg-[#0A0A0A] text-[#F2F2EC] border border-[#5A5A56]">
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
                          className="tm-btn px-2.5 py-1 text-[10px]"
                        >
                          <TmSpeaker size={12} />
                          <span>Ouvir</span>
                        </button>
                      )}
                    </div>
                    <p className="font-study text-sm text-[#7F1D1D] dark:text-[#FEE2E2] leading-relaxed">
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
                    className="tm-btn-solid px-4 py-2.5 text-xs"
                  >
                    <span>▶ Explicar erro com Tutor IA ↗</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleContinue}
                    className="tm-btn-crimson px-7 py-2.5 text-xs sm:text-sm ml-auto"
                  >
                    <span>Continuar</span>
                    <span aria-hidden="true">→</span>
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
