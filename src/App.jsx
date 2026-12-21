import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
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

export default function App() {
  const [appState, setAppState] = useState(() => loadAppState());
  const [activeLesson, setActiveLesson] = useState(null); // { unit, initialStage } | null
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

  // Persist to localStorage on every state update
  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  // Apply light/dark theme to <html>
  useEffect(() => {
    const isDark = appState.settings.theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
  }, [appState.settings.theme]);

  const activeTrack = TRACKS_MAP[appState.activeTrack] || TRACKS[0];
  const trackProgress = appState.progress[activeTrack.id] || {};
  const trackCompletedCount = activeTrack.units.filter(
    (u) => trackProgress[u.id]?.completed
  ).length;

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

  // 1-Click Track Switching
  const handleSelectTrack = useCallback((trackId) => {
    stopSpeaking();
    setActiveLesson(null);
    setLiveLessonMeta({ stage: 'path', exercise: null, index: null, total: null });
    setAppState((prev) => ({
      ...prev,
      activeTrack: trackId,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartUnit = useCallback((unit, initialStage = 'guide') => {
    stopSpeaking();
    setAppState((prev) => ({
      ...prev,
      hearts: prev.hearts <= 0 ? prev.maxHearts : prev.hearts,
    }));
    setActiveLesson({ unit, initialStage });
    setLiveLessonMeta({ stage: initialStage, exercise: null, index: null, total: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExitToPath = useCallback(() => {
    stopSpeaking();
    setActiveLesson(null);
    setLiveLessonMeta({ stage: 'path', exercise: null, index: null, total: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleHearts = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      heartsEnabled: !prev.heartsEnabled,
      hearts: !prev.heartsEnabled && prev.hearts <= 0 ? prev.maxHearts : prev.hearts,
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
      let computedXp = unit.xpReward;

      setAppState((prev) => {
        const existing = prev.progress[trackId]?.[unit.id];
        const isFirstCompletion = !existing?.completed;
        const accuracyBonus = accuracy >= 90 ? 10 : 0;
        const earned = isFirstCompletion
          ? unit.xpReward + accuracyBonus
          : Math.round(unit.xpReward * 0.5) + accuracyBonus;
        computedXp = earned;

        const nextStreak = computeUpdatedStreak(prev.streak);

        return {
          ...prev,
          xp: prev.xp + earned,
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

      const alreadyCompleted = Boolean(
        appState.progress[trackId]?.[unit.id]?.completed
      );
      const accuracyBonus = accuracy >= 90 ? 10 : 0;
      computedXp = alreadyCompleted
        ? Math.round(unit.xpReward * 0.5) + accuracyBonus
        : unit.xpReward + accuracyBonus;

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

  // AI Tutor Triggers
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
    <div className="min-h-screen bg-[#F7F9FA] dark:bg-[#131F24] text-slate-800 dark:text-slate-100 transition-colors">
      {/* Fixed Navigation (Desktop Left Sidebar + Mobile Bottom Bar) */}
      <Sidebar
        activeTrack={activeTrack.id}
        onSelectTrack={handleSelectTrack}
        progress={appState.progress}
        onOpenAiTutor={() => openAiTutor('chat')}
        onOpenSettings={() => setSettingsOpen(true)}
        hasApiKey={hasApiKey}
      />

      {/* Main Content Area shifted by Desktop Sidebar width */}
      <div className="lg:pl-72 min-h-screen flex flex-col">
        {/* Fixed Gamification TopBar */}
        <TopBar
          track={activeTrack}
          trackCompletedCount={trackCompletedCount}
          trackTotalCount={activeTrack.units.length}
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
          onOpenAiTutor={() => openAiTutor('chat')}
        />

        {/* Active View: Learning Path OR 2-Stage Lesson Flow */}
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
              progress={appState.progress}
              unlockAll={appState.unlockAll}
              onToggleUnlockAll={handleToggleUnlockAll}
              onStartUnit={handleStartUnit}
              onSelectTrack={handleSelectTrack}
              onOpenAiTutor={openAiTutor}
              heartsEnabled={appState.heartsEnabled}
              onToggleHearts={handleToggleHearts}
            />
          )}
        </main>
      </div>

      {/* Floating AI Tutor Trigger (Always accessible from any screen!) */}
      {!aiOpen && (
        <button
          type="button"
          onClick={() => openAiTutor('chat')}
          aria-label="Abrir Tutor de IA Contextual"
          title="Abrir Tutor de IA Contextual"
          className={`fixed right-4 sm:right-6 z-30 btn-3d px-4 py-3 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white border-indigo-900 shadow-xl shadow-purple-600/25 transition-all ${
            liveLessonMeta.stage === 'practice'
              ? 'bottom-40 lg:bottom-24'
              : 'bottom-20 lg:bottom-6'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="hidden sm:inline text-sm font-black">Tutor IA</span>
        </button>
      )}

      {/* Contextual AI Tutor Slide-Over Drawer */}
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

      {/* Settings Modal (Gemini API Key, Hearts, Audio, Theme, Reset) */}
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
