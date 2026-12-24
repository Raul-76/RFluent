import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { TRACKS, TRACKS_MAP } from './data/tracks';
import {
  calculateStars,
  computeUpdatedStreak,
  getInitialState,
  loadAppState,
  saveAppState,
} from './utils/storage';
import { getEffectiveApiKey } from './utils/aiTutor';
import { stopSpeaking } from './utils/speech';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import LearningPath from './components/LearningPath';
import LessonView from './components/LessonView';
import AiTutorDrawer from './components/AiTutorDrawer';
import SettingsModal from './components/SettingsModal';
import { RFluentWordmark } from './components/TextmodeIcons';

export default function App() {
  const [appState, setAppState] = useState(() => loadAppState());
  const [activeLesson, setActiveLesson] = useState(null);
  const [liveLessonMeta, setLiveLessonMeta] = useState({
    stage: 'path',
    exercise: null,
    index: null,
    total: null,
  });

  const [aiOpen, setAiOpen] = useState(false);
  const [aiTab, setAiTab] = useState('chat');
  const [aiPendingAction, setAiPendingAction] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  useEffect(() => {
    const isDark = appState.settings.theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0A0A0A' : '#F2F2EC');
    }
  }, [appState.settings.theme]);

  const activeTrack = TRACKS_MAP[appState.activeTrack] || TRACKS[0];
  const selectedBiome = appState.selectedBiome?.[activeTrack.id] || 'A1';

  const hasApiKey = Boolean(getEffectiveApiKey(appState.settings.geminiApiKey));

  const aiContext = useMemo(
    () => ({
      trackId: activeTrack.id,
      trackName: activeTrack.name,
      trackShortName: activeTrack.shortName,
      unit: activeLesson?.unit || null,
      stage: activeLesson ? liveLessonMeta.stage : 'path',
      exercise: activeLesson ? liveLessonMeta.exercise : null,
      exerciseIndex: activeLesson ? liveLessonMeta.index : null,
      exerciseTotal: activeLesson ? liveLessonMeta.total : null,
    }),
    [activeTrack, activeLesson, liveLessonMeta]
  );

  const handleSelectTrack = useCallback((trackId) => {
    stopSpeaking();
    setActiveLesson(null);
    setLiveLessonMeta({
      stage: 'path',
      exercise: null,
      index: null,
      total: null,
    });
    setAppState((prev) => ({
      ...prev,
      activeTrack: trackId,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectBiome = useCallback((trackId, biomeId) => {
    setAppState((prev) => ({
      ...prev,
      selectedBiome: {
        ...(prev.selectedBiome || {}),
        [trackId]: biomeId,
      },
    }));
  }, []);

  const handleStartUnit = useCallback((unit, initialStage = 'guide') => {
    stopSpeaking();
    setAppState((prev) => ({
      ...prev,
      hearts: prev.hearts <= 0 ? prev.maxHearts : prev.hearts,
    }));
    setActiveLesson({ unit, initialStage });
    setLiveLessonMeta({
      stage: initialStage,
      exercise: null,
      index: null,
      total: null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExitToPath = useCallback(() => {
    stopSpeaking();
    setActiveLesson(null);
    setLiveLessonMeta({
      stage: 'path',
      exercise: null,
      index: null,
      total: null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleHearts = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      heartsEnabled: !prev.heartsEnabled,
      hearts:
        !prev.heartsEnabled && prev.hearts <= 0 ? prev.maxHearts : prev.hearts,
    }));
  }, []);

  const handleLoseHeart = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1),
    }));
  }, []);

  const handleRefillHearts = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      hearts: prev.maxHearts,
    }));
  }, []);

  const handleToggleUnlockAll = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      unlockAll: !prev.unlockAll,
    }));
  }, []);

  const handleUpdateSettings = useCallback((patch) => {
    setAppState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  }, []);

  const handleRecordUnitComplete = useCallback(
    ({ trackId, unit, accuracy }) => {
      const stars = calculateStars(accuracy);
      const alreadyCompleted = Boolean(
        appState.progress[trackId]?.[unit.id]?.completed
      );
      const accuracyBonus = accuracy >= 90 ? 10 : 0;
      const computedXp = alreadyCompleted
        ? Math.round(unit.xpReward * 0.5) + accuracyBonus
        : unit.xpReward + accuracyBonus;

      setAppState((prev) => {
        const existing = prev.progress[trackId]?.[unit.id];
        const nextStreak = computeUpdatedStreak(prev.streak);

        return {
          ...prev,
          xp: prev.xp + computedXp,
          hearts: prev.maxHearts,
          streak: {
            count: nextStreak.count,
            lastStudyDate: nextStreak.lastStudyDate,
          },
          progress: {
            ...prev.progress,
            [trackId]: {
              ...(prev.progress[trackId] || {}),
              [unit.id]: {
                completed: true,
                stars: Math.max(existing?.stars || 0, stars),
                bestAccuracy: Math.max(existing?.bestAccuracy || 0, accuracy),
                attempts: (existing?.attempts || 0) + 1,
                lastCompletedAt: new Date().toISOString(),
              },
            },
          },
        };
      });

      return {
        accuracy,
        stars,
        xpEarned: computedXp,
      };
    },
    [appState.progress]
  );

  const handleResetTrackProgress = useCallback(() => {
    setActiveLesson(null);
    setAppState((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        [prev.activeTrack]: {},
      },
    }));
  }, []);

  const handleResetAllProgress = useCallback(() => {
    setActiveLesson(null);
    setAppState((prev) => {
      const fresh = getInitialState();
      return {
        ...fresh,
        activeTrack: prev.activeTrack,
        settings: prev.settings,
      };
    });
  }, []);

  const openAiTutor = useCallback((tab = 'chat') => {
    setAiTab(tab);
    setAiOpen(true);
  }, []);

  const handleExplainMistakeWithAI = useCallback((payload) => {
    setAiTab('chat');
    setAiPendingAction({ type: 'explain_mistake', payload });
    setAiOpen(true);
  }, []);

  const handleMoreExamplesWithAI = useCallback(() => {
    setAiTab('chat');
    setAiPendingAction({ type: 'more_examples' });
    setAiOpen(true);
  }, []);

  const handleOpenPracticeSentenceWithAI = useCallback(() => {
    setAiTab('practice');
    setAiPendingAction({ type: 'practice_sentence' });
    setAiOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--tm-bg)] text-[var(--tm-ink)] flex flex-col">
      {/* Mobile Flat 1px Bottom Rail */}
      <Sidebar
        activeTrack={activeTrack.id}
        onSelectTrack={handleSelectTrack}
        progress={appState.progress}
        onOpenAiTutor={() => openAiTutor('chat')}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      {/* Fixed 60px Architectural Header Rail */}
      <TopBar
        track={activeTrack}
        progress={appState.progress}
        onSelectTrack={handleSelectTrack}
        onLogoClick={handleExitToPath}
        xp={appState.xp}
        streak={appState.streak}
        heartsEnabled={appState.heartsEnabled}
        hearts={appState.hearts}
        onToggleHearts={handleToggleHearts}
        theme={appState.settings.theme}
        onToggleTheme={() =>
          handleUpdateSettings({
            theme: appState.settings.theme === 'dark' ? 'light' : 'dark',
          })
        }
        soundEnabled={appState.settings.soundEnabled}
        onToggleSound={() =>
          handleUpdateSettings({
            soundEnabled: !appState.settings.soundEnabled,
          })
        }
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenAiTutor={() => openAiTutor('chat')}
      />

      <main className="flex-1">
        {activeLesson ? (
          <LessonView
            track={activeTrack}
            unit={activeLesson.unit}
            initialStage={activeLesson.initialStage}
            heartsEnabled={appState.heartsEnabled}
            hearts={appState.hearts}
            maxHearts={appState.maxHearts}
            streakCount={appState.streak.count}
            soundEnabled={appState.settings.soundEnabled}
            speechRate={appState.settings.speechRate}
            onLoseHeart={handleLoseHeart}
            onToggleHearts={handleToggleHearts}
            onRefillHearts={handleRefillHearts}
            onExitToPath={handleExitToPath}
            onSelectNextUnit={(nextUnit) => handleStartUnit(nextUnit, 'guide')}
            onRecordUnitComplete={handleRecordUnitComplete}
            onStageAndExerciseChange={setLiveLessonMeta}
            onExplainMistake={handleExplainMistakeWithAI}
            onRequestMoreExamples={handleMoreExamplesWithAI}
            onOpenPracticeSentence={handleOpenPracticeSentenceWithAI}
          />
        ) : (
          <LearningPath
            track={activeTrack}
            selectedBiome={selectedBiome}
            theme={appState.settings.theme}
            onSelectBiome={handleSelectBiome}
            progress={appState.progress}
            unlockAll={appState.unlockAll}
            onToggleUnlockAll={handleToggleUnlockAll}
            onStartUnit={handleStartUnit}
            onOpenAiTutor={openAiTutor}
            heartsEnabled={appState.heartsEnabled}
            onToggleHearts={handleToggleHearts}
            hasApiKey={hasApiKey}
            settings={appState.settings}
          />
        )}
      </main>

      {/* Editorial Ledger Footer with Dashed Column Headings & Monumental Mark */}
      {!activeLesson && (
        <footer className="border-t border-rule bg-[var(--tm-bg)] pb-20 lg:pb-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="tm-matrix grid-cols-1 md:grid-cols-12">
              {/* Brand Statement */}
              <div className="md:col-span-5 tm-cell p-6 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <RFluentWordmark />
                  <p className="font-study text-sm tm-muted leading-relaxed max-w-sm">
                    Estúdio interativo de fluência em inglês baseado no padrão CEFR (A1–B2), síntese de pronúncia en-US e análise contextual com IA.
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] tm-soft">
                  <span className="tm-live-dot" aria-hidden="true" />
                  <span>
                    {hasApiKey
                      ? 'GEMINI API CONECTADA // SAVE LOCAL'
                      : 'MOTOR LOCAL ATIVO // PRIVACIDADE TOTAL'}
                  </span>
                </div>
              </div>

              {/* Track Index */}
              <div className="md:col-span-3 tm-cell p-6">
                <h4 className="tm-dashed-heading">Trilhas CEFR</h4>
                <ul className="space-y-1">
                  {TRACKS.map((t) => (
                    <li key={t.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectTrack(t.id)}
                        className="w-full py-2 px-2 -mx-2 flex items-center justify-between font-mono text-xs uppercase tracking-[0.08em] tm-body hover:bg-[var(--tm-inv-bg)] hover:text-[var(--tm-inv-ink)] transition-colors duration-120 cursor-pointer"
                      >
                        <span>
                          0{t.slotNumber} / {t.shortName}
                        </span>
                        <span aria-hidden="true">↗</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sources & System */}
              <div className="md:col-span-4 tm-cell p-6 flex flex-col justify-between gap-5">
                <div>
                  <h4 className="tm-dashed-heading">Corpora & Sistema</h4>
                  <ul className="space-y-1.5 font-mono text-[11px] tm-muted">
                    <li>— Oxford 3000™ &amp; Oxford 5000™</li>
                    <li>— Cambridge English Vocabulary Profile</li>
                    <li>— PHaVE List (Garnier &amp; Schmitt)</li>
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    className="tm-btn px-4 py-2 text-[11px]"
                  >
                    <span>Configurações / API</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Monumental Subtle Footer Signature */}
            <div className="pt-4 border-t border-rule-subtle flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p
                className="font-mono text-4xl sm:text-6xl font-bold tracking-[0.18em] leading-none opacity-15 select-none"
                aria-hidden="true"
              >
                RFLUENT
              </p>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] tm-soft flex flex-wrap gap-x-5 gap-y-1">
                <span>TEXTMODE ENGLISH STUDIO</span>
                <span>CEFR A1 · A2 · B1 · B2</span>
                <span>EN-US AUDIO</span>
              </div>
            </div>
          </div>
        </footer>
      )}

      {/* Floating Sharp Tutor IA Quick Trigger (only inside active lesson views) */}
      {activeLesson && !aiOpen && (
        <button
          type="button"
          onClick={() => openAiTutor('chat')}
          aria-label="Abrir Tutor IA"
          title="Abrir Tutor IA Contextual"
          className={`fixed right-4 sm:right-6 z-30 tm-btn-solid px-4 py-2.5 text-xs ${
            liveLessonMeta.stage === 'practice'
              ? 'bottom-36 lg:bottom-24'
              : 'bottom-20 lg:bottom-6'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 ${
              hasApiKey ? 'bg-[#22C55E]' : 'bg-[#EF4960]'
            }`}
          />
          <span>Tutor IA</span>
          <span aria-hidden="true">↗</span>
        </button>
      )}

      {/* Contextual AI Tutor Drawer */}
      <AiTutorDrawer
        isOpen={aiOpen}
        initialTab={aiTab}
        pendingAction={aiPendingAction}
        onClearPendingAction={() => setAiPendingAction(null)}
        onClose={() => setAiOpen(false)}
        onOpenSettings={() => {
          setAiOpen(false);
          setSettingsOpen(true);
        }}
        context={aiContext}
        settings={appState.settings}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={appState.settings}
        onUpdateSettings={handleUpdateSettings}
        heartsEnabled={appState.heartsEnabled}
        onToggleHearts={handleToggleHearts}
        unlockAll={appState.unlockAll}
        onToggleUnlockAll={handleToggleUnlockAll}
        onResetTrackProgress={handleResetTrackProgress}
        onResetAllProgress={handleResetAllProgress}
        activeTrackName={activeTrack.name}
      />
    </div>
  );
}
