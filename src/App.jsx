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
import { PixelGuideNPC, RFluentLogo } from './components/PixelIcons';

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

  const visualBiome = useMemo(() => {
    if (activeLesson?.unit?.cefr) return activeLesson.unit.cefr;
    if (activeTrack.hasCefrBiomes && selectedBiome !== 'ALL') {
      return selectedBiome;
    }
    return 'A1';
  }, [activeLesson, activeTrack.hasCefrBiomes, selectedBiome]);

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
    <div className="min-h-screen bg-textmode-canvas tm-ambient-stage flex flex-col">
      {/* Subtle Ambient Lava-Field Glow Layer (disabled under prefers-reduced-motion) */}
      <div className="tm-ambient-glow" aria-hidden="true">
        <div className="tm-glow-orb tm-glow-orb-crimson -top-32 right-[-6rem] w-[420px] h-[420px]" />
        <div
          className="tm-glow-orb tm-glow-orb-indigo bottom-10 left-[-8rem] w-[460px] h-[460px]"
          style={{ animationDelay: '-10s' }}
        />
      </div>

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
        maxHearts={appState.maxHearts}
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

      <main className="relative z-10 flex-1">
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
            visualBiome={visualBiome}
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
          />
        )}
      </main>

      {/* Architectural Ledger Footer (1px Grid + Dashed Column Headings) */}
      {!activeLesson && (
        <footer className="relative z-10 mt-6 border-t border-rule bg-[var(--rf-canvas)] pb-20 lg:pb-0">
          <div className="max-w-6xl mx-auto px-3 sm:px-6 py-10">
            <div className="tm-matrix grid-cols-1 md:grid-cols-12">
              {/* Brand Ledger Cell */}
              <div className="md:col-span-5 tm-matrix-cell p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <RFluentLogo size="sm" />
                  <p className="font-study text-xs sm:text-sm ink-muted leading-relaxed max-w-sm">
                    Plataforma interativa de inglês CEFR A1–B2 com console 16-bit, pronúncia nativa en-US e Tutor IA contextual.
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] ink-soft">
                  <span className="tm-live-dot" aria-hidden="true" />
                  <span>
                    {hasApiKey
                      ? 'GEMINI API CONECTADA • SAVE LOCAL'
                      : 'MODO LOCAL ATIVO • ZERO CADASTRO'}
                  </span>
                </div>
              </div>

              {/* Tracks Ledger Cell */}
              <div className="md:col-span-3 tm-matrix-cell p-5 sm:p-6">
                <h4 className="tm-dashed-heading">Trilhas CEFR</h4>
                <ul className="space-y-1">
                  {TRACKS.map((t) => (
                    <li key={t.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectTrack(t.id)}
                        className="w-full py-1.5 px-2 -mx-2 flex items-center justify-between font-mono text-xs uppercase tracking-wider ink-body hover:bg-[var(--rf-invert-bg)] hover:text-[var(--rf-invert-ink)] transition-colors duration-120 cursor-pointer"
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

              {/* Sources & System Cell */}
              <div className="md:col-span-4 tm-matrix-cell p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div>
                  <h4 className="tm-dashed-heading">Fontes & Sistema</h4>
                  <p className="font-study text-xs ink-muted leading-relaxed">
                    Baseado em Oxford 3000™ / 5000™, Cambridge English Vocabulary Profile (EVP) e PHaVE List.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    className="tm-btn px-3.5 py-2 text-[11px]"
                  >
                    <span>Configurar API / Save</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] ink-soft">
              <span>RFLUENT // 16-BIT ENGLISH LEARNING SYSTEM</span>
              <span>CEFR A1 — A2 — B1 — B2</span>
            </div>
          </div>
        </footer>
      )}

      {/* Floating Sharp Textmode NPC Guia Button (visible in practice or quick access) */}
      {!aiOpen && (
        <button
          type="button"
          onClick={() => openAiTutor('chat')}
          aria-label="Falar com o NPC Guia (Tutor de IA)"
          title="Falar com o NPC Guia (Tutor de IA)"
          className={`fixed right-4 sm:right-6 z-30 tm-btn-solid px-3 py-2 text-xs ${
            liveLessonMeta.stage === 'practice'
              ? 'bottom-36 lg:bottom-24'
              : 'bottom-20 lg:bottom-6'
          }`}
        >
          <span className="w-6 h-6 border border-current bg-[#141D47] flex items-center justify-center overflow-hidden">
            <PixelGuideNPC size={24} />
          </span>
          <span className="hidden sm:inline">NPC Guia</span>
          <span
            className={`w-1.5 h-1.5 ${
              hasApiKey ? 'bg-[#22C55E]' : 'bg-[#EF4960]'
            }`}
          />
        </button>
      )}

      {/* NPC Guia Contextual AI Drawer */}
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
