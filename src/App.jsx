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
import TerrariaBackground from './components/TerrariaBackground';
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
    <div className="min-h-screen relative">
      {/* Pixel-Perfect 16-Bit Parallax Biome World */}
      <TerrariaBackground
        theme={appState.settings.theme}
        biome={visualBiome}
      />

      {/* Mobile/Tablet Bottom Hotbar */}
      <Sidebar
        activeTrack={activeTrack.id}
        onSelectTrack={handleSelectTrack}
        progress={appState.progress}
        onOpenAiTutor={() => openAiTutor('chat')}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      {/* Main Spacious RPG Stage */}
      <div className="relative z-10 min-h-screen flex flex-col">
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

        {/* Artisanal Oak & Parchment Footer */}
        {!activeLesson && (
          <footer className="max-w-5xl w-full mx-auto px-3 sm:px-6 pb-24 lg:pb-10">
            <div className="rpg-card px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row items-center gap-3.5">
                <RFluentLogo size="sm" />
                <div className="text-center sm:text-left">
                  <p className="font-pixelUi text-[11px] rpg-title">
                    RFLUENT • AVENTURA 16-BIT DE INGLÊS
                  </p>
                  <p className="font-study text-xs rpg-muted mt-0.5">
                    CEFR A1–B2 • Oxford 3000/5000 • Cambridge EVP • PHaVE List
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="pixel-btn pixel-btn-wood px-4 py-2 text-[11px] shrink-0"
              >
                Configurar API / Save
              </button>
            </div>
          </footer>
        )}
      </div>

      {/* Dedicated Floating NPC Guia Companion Dock (Zero Overlap!) */}
      {!aiOpen && (
        <button
          type="button"
          onClick={() => openAiTutor('chat')}
          aria-label="Falar com o NPC Guia (Tutor de IA)"
          title="Falar com o NPC Guia (Tutor de IA)"
          className={`fixed right-4 sm:right-6 z-30 pixel-btn pixel-btn-gold px-3.5 py-2.5 text-xs transition-all ${
            liveLessonMeta.stage === 'practice'
              ? 'bottom-40 lg:bottom-24'
              : 'bottom-20 lg:bottom-6'
          }`}
        >
          <span className="w-7 h-7 border-2 border-[#140905] bg-[#18275c] flex items-center justify-center overflow-hidden">
            <PixelGuideNPC size={26} />
          </span>
          <span className="hidden sm:inline">NPC Guia</span>
          <span
            className={`w-2 h-2 border border-[#140905] ${
              hasApiKey ? 'bg-[#4dbf42]' : 'bg-[#fff79e]'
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
