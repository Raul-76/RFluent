import React from 'react';
import { BADGE_MAP } from '../utils/gameProgress';
import { playClick } from '../utils/soundEffects';
import { TmReplay, TmBossEmblem } from './TextmodeIcons';

export default function LessonComplete({
  track,
  unit,
  result,
  streakCount,
  nextUnit,
  soundEnabled = true,
  onGoToPath,
  onGoToNextUnit,
  onRetryLesson,
  onOpenPracticeSentence,
}) {
  const {
    accuracy,
    stars,
    rank = 'B',
    baseXp = 0,
    accuracyBonus = 0,
    comboBonus = 0,
    xpEarned = 0,
    maxCombo = 0,
    isBoss = false,
    previousLevel,
    nextLevel,
    leveledUp = false,
    newlyUnlockedBadges = [],
  } = result;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-8 pb-28 lg:pb-16 animate-pop-in space-y-6">
      {/* Special LEVEL UP! Celebration Banner */}
      {leveledUp && nextLevel && (
        <div className="border border-[#EF4960] bg-[#B11226] text-[#F2F2EC] p-5 sm:p-6 animate-level-flash">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
                ▲ LEVEL UP // NOVA PATENTE ATINGIDA
              </p>
              <h2 className="font-mono text-3xl sm:text-4xl font-bold tracking-tight">
                LV {previousLevel?.levelFormatted} → LV {nextLevel.levelFormatted}
              </h2>
            </div>
            <div className="sm:text-right font-mono">
              <span className="inline-block px-3 py-1 bg-[#0A0A0A] text-[#F2F2EC] text-xs font-bold uppercase tracking-[0.14em]">
                {nextLevel.title}
              </span>
              <p className="text-[10px] uppercase tracking-wider opacity-85 mt-1">
                {nextLevel.currentLevelXp}/{nextLevel.nextLevelXp} XP
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Monumental Post-Stage Victory Header */}
      <div className="tm-band-inverted p-8 sm:p-10 text-center space-y-5">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] opacity-80">
          {isBoss && <TmBossEmblem size={13} className="text-[#B11226]" />}
          <span>
            {isBoss ? 'BOSS DEFEATED' : 'STAGE CLEAR'} // {track.shortName} ·{' '}
            {unit.cefr || unit.level}
          </span>
        </div>

        {/* Monumental RANK S / A / B / C Showcase */}
        <div className="flex flex-col items-center space-y-2">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">
            CLASSIFICAÇÃO DA MISSÃO
          </p>
          <div className="inline-flex items-baseline gap-3">
            <span className="font-mono text-2xl font-bold uppercase tracking-[0.14em] opacity-75">
              RANK
            </span>
            <span
              className={`font-mono text-7xl sm:text-8xl font-bold leading-none tracking-tighter ${
                rank === 'S' ? 'text-[#B11226]' : ''
              }`}
            >
              {rank}
            </span>
          </div>
        </div>

        {/* Mastery Diamonds */}
        <div
          className="font-mono text-2xl tracking-[0.35em]"
          aria-label={`Domínio ${stars} de 3`}
        >
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={n <= stars ? 'text-[#B11226]' : 'opacity-25'}
            >
              ◆
            </span>
          ))}
        </div>

        <div className="space-y-1">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
            {rank === 'S'
              ? 'Execução Perfeita!'
              : rank === 'A'
              ? 'Missão Dominada!'
              : rank === 'B'
              ? 'Fase Concluída!'
              : 'Treino Registrado!'}
          </h2>
          <p className="font-study text-sm opacity-80">
            <strong>{unit.title}</strong> salvo no seu histórico.
          </p>
        </div>
      </div>

      {/* Rewards Ledger & Level XP Progress */}
      <div className="tm-frame p-6 space-y-6">
        {/* 4-Cell Post-Mission Stats Matrix */}
        <div className="tm-matrix-subtle grid-cols-2 sm:grid-cols-4 text-center">
          <div className="tm-cell p-4 space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] tm-muted">
              XP TOTAL
            </p>
            <p className="font-mono text-2xl font-bold tm-crimson tabular-nums">
              +{xpEarned}
            </p>
          </div>

          <div className="tm-cell p-4 space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] tm-muted">
              PRECISÃO
            </p>
            <p className="font-mono text-2xl font-bold text-[#15803D] dark:text-[#22C55E] tabular-nums">
              {accuracy}%
            </p>
          </div>

          <div className="tm-cell p-4 space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] tm-muted">
              MAX COMBO
            </p>
            <p className="font-mono text-2xl font-bold tm-ink tabular-nums">
              ×{maxCombo}
            </p>
          </div>

          <div className="tm-cell p-4 space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] tm-muted">
              SEQUÊNCIA
            </p>
            <p className="font-mono text-2xl font-bold tm-ink tabular-nums">
              {streakCount}D
            </p>
          </div>
        </div>

        {/* XP Breakdown Line + Player Level Progress Bar */}
        {nextLevel && (
          <div className="tm-subpanel p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
              <span className="font-bold tm-ink">
                LV {nextLevel.levelFormatted} // {nextLevel.title}
              </span>
              <span className="tm-muted tabular-nums">
                BASE +{baseXp}
                {accuracyBonus > 0 ? ` · PRECISÃO +${accuracyBonus}` : ''}
                {comboBonus > 0 ? ` · COMBO +${comboBonus}` : ''}
              </span>
            </div>
            <div className="h-2 w-full bg-[var(--tm-rule-subtle)] overflow-hidden">
              <div
                className="h-full bg-[#EF4960] transition-all duration-500"
                style={{ width: `${Math.max(nextLevel.pct, 6)}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[10px] tm-soft tabular-nums">
              <span>
                {nextLevel.currentLevelXp}/{nextLevel.nextLevelXp} XP
              </span>
              <span>
                FALTAM {nextLevel.xpToNext} XP PARA LV {nextLevel.level + 1}
              </span>
            </div>
          </div>
        )}

        {/* Newly Unlocked Badges */}
        {newlyUnlockedBadges.length > 0 && (
          <div className="border border-rule-strong p-4 space-y-2.5 animate-pop-in">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] tm-crimson">
              ★ NOVO SELO DESBLOQUEADO
            </p>
            <div className="flex flex-wrap gap-2">
              {newlyUnlockedBadges.map((id) => {
                const badge = BADGE_MAP[id];
                if (!badge) return null;
                return (
                  <span
                    key={id}
                    className="px-3 py-1 bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)] font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    ✓ {badge.name}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* AI Writing Transfer Prompt */}
        <div className="tm-callout p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] tm-ink">
              DESAFIO BÔNUS // TUTOR IA
            </p>
            <p className="font-study text-xs sm:text-sm tm-muted mt-0.5">
              Escreva uma frase própria usando &quot;{unit.title}&quot; para fixar o conteúdo.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onOpenPracticeSentence();
            }}
            className="tm-btn px-3.5 py-2 text-xs shrink-0"
          >
            Testar frase ↗
          </button>
        </div>

        {/* Next Mission / Replay / Directory */}
        <div className="space-y-2.5">
          {nextUnit && (
            <button
              type="button"
              onClick={() => onGoToNextUnit(nextUnit)}
              className="w-full tm-btn-solid py-3.5 px-5 text-xs justify-between"
            >
              <span className="truncate inline-flex items-center gap-2">
                <span className="tm-cursor" aria-hidden="true">
                  ▶
                </span>
                <span>
                  Próxima Fase: [{String(nextUnit.unitNumber).padStart(2, '0')}]{' '}
                  {nextUnit.title}
                </span>
              </span>
              <span aria-hidden="true">→</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                onRetryLesson();
              }}
              className="tm-btn-ghost py-2.5 px-4 text-xs"
            >
              <TmReplay size={13} />
              <span>Refazer</span>
            </button>

            <button
              type="button"
              onClick={onGoToPath}
              className="tm-btn py-2.5 px-4 text-xs"
            >
              Mapa de Fases
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
