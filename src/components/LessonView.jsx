import React, { useEffect, useState } from 'react';
import LessonGuide from './LessonGuide';
import LessonPractice from './LessonPractice';
import LessonComplete from './LessonComplete';
import { playComplete, playLevelUp } from '../utils/soundEffects';

export default function LessonView({
  track,
  unit,
  initialStage = 'guide',
  heartsEnabled,
  hearts,
  maxHearts,
  streakCount,
  soundEnabled,
  speechRate,
  onLoseHeart,
  onToggleHearts,
  onRefillHearts,
  onExitToPath,
  onSelectNextUnit,
  onRecordUnitComplete,
  onStageAndExerciseChange,
  onExplainMistake,
  onRequestMoreExamples,
  onOpenPracticeSentence,
}) {
  const [stage, setStage] = useState(initialStage); // 'guide' | 'practice' | 'complete'
  const [completionResult, setCompletionResult] = useState(null);

  useEffect(() => {
    setStage(initialStage);
    setCompletionResult(null);
  }, [unit.id, initialStage]);

  useEffect(() => {
    if (stage !== 'practice' && onStageAndExerciseChange) {
      onStageAndExerciseChange({ stage, exercise: null });
    }
  }, [stage, onStageAndExerciseChange]);

  const currentIndex = track.units.findIndex((u) => u.id === unit.id);
  const nextUnit =
    currentIndex >= 0 && currentIndex + 1 < track.units.length
      ? track.units[currentIndex + 1]
      : null;

  const handleCompletePractice = ({
    accuracy,
    rightCount,
    totalUnique,
    maxCombo = 0,
  }) => {
    const savedResult = onRecordUnitComplete({
      trackId: track.id,
      unit,
      accuracy,
      rightCount,
      totalUnique,
      maxCombo,
    });
    if (savedResult?.leveledUp) {
      playLevelUp(soundEnabled);
    } else {
      playComplete(soundEnabled);
    }
    setCompletionResult(savedResult);
    setStage('complete');
  };

  if (stage === 'guide') {
    return (
      <LessonGuide
        track={track}
        unit={unit}
        speechRate={speechRate}
        soundEnabled={soundEnabled}
        onBack={onExitToPath}
        onStartPractice={() => setStage('practice')}
        onRequestMoreExamples={onRequestMoreExamples}
        onOpenPracticeSentence={onOpenPracticeSentence}
      />
    );
  }

  if (stage === 'complete' && completionResult) {
    return (
      <LessonComplete
        track={track}
        unit={unit}
        result={completionResult}
        streakCount={streakCount}
        nextUnit={nextUnit}
        soundEnabled={soundEnabled}
        onGoToPath={onExitToPath}
        onGoToNextUnit={(next) => onSelectNextUnit(next)}
        onRetryLesson={() => {
          setCompletionResult(null);
          setStage('practice');
        }}
        onOpenPracticeSentence={onOpenPracticeSentence}
      />
    );
  }

  return (
    <LessonPractice
      track={track}
      unit={unit}
      heartsEnabled={heartsEnabled}
      hearts={hearts}
      maxHearts={maxHearts}
      onLoseHeart={onLoseHeart}
      onToggleHearts={onToggleHearts}
      onRefillHearts={onRefillHearts}
      soundEnabled={soundEnabled}
      speechRate={speechRate}
      onExitToPath={onExitToPath}
      onBackToGuide={() => setStage('guide')}
      onExerciseChange={(info) =>
        onStageAndExerciseChange &&
        onStageAndExerciseChange({ stage: 'practice', ...info })
      }
      onExplainMistake={onExplainMistake}
      onCompleteLesson={handleCompletePractice}
    />
  );
}
