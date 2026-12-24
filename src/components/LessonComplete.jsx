import React from 'react';
import {
  PixelChest,
  PixelStar,
  PixelXpStar,
  PixelTorch,
  PixelGuideNPC,
  PixelReplay,
} from './PixelIcons';

export default function LessonComplete({
  track,
  unit,
  result,
  streakCount,
  nextUnit,
  onGoToPath,
  onGoToNextUnit,
  onRetryLesson,
  onOpenPracticeSentence,
}) {
  const { accuracy, stars, xpEarned } = result;

  return (
    <div className="max-w-xl mx-auto px-3 sm:px-6 pt-8 pb-28 lg:pb-14 animate-pop-in space-y-6">
      {/* Victory Console Showcase */}
      <div className="console-screen px-6 py-8 flex flex-col items-center text-center space-y-4">
        <div className="relative z-10 flex flex-col items-center space-y-4">
          <div className="w-24 h-24 rounded-[16px] bg-[#141D47] border-2 border-[#FFC421] flex items-center justify-center animate-pixel-bob">
            <PixelChest size={62} state="opened" />
          </div>

          <div className="inline-flex items-center gap-2 bg-[#141D47] border border-[#9BB0E0]/30 rounded-[10px] px-4 py-2">
            {[1, 2, 3].map((n) => (
              <PixelStar key={n} size={26} filled={n <= stars} />
            ))}
          </div>

          <div className="space-y-1.5">
            <span className="inline-block px-3 py-1 bg-[#FFC421] text-[#0A0A0A] font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
              {track.shortName} • {unit.cefr || unit.level} • CLEAR!
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight pt-1">
              {accuracy >= 90
                ? 'Desempenho Lendário!'
                : accuracy >= 70
                ? 'Missão Concluída!'
                : 'Tesouro Conquistado!'}
            </h2>
            <p className="font-study text-sm text-[#B8C7EB]">
              Você completou <strong className="text-white">{unit.title}</strong>{' '}
              e salvou seu progresso!
            </p>
          </div>
        </div>
      </div>

      {/* Reward Matrix & Actions */}
      <div className="tm-frame p-5 sm:p-6 space-y-5">
        <div className="tm-matrix-subtle grid-cols-3 text-center">
          <div className="tm-matrix-cell p-4 space-y-1">
            <div className="flex items-center justify-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider ink-muted">
              <PixelXpStar size={13} />
              <span>XP</span>
            </div>
            <p className="font-display text-2xl font-extrabold text-[#B46900] dark:text-[#FFC421] tabular-nums">
              +{xpEarned}
            </p>
          </div>

          <div className="tm-matrix-cell p-4 space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider ink-muted">
              Precisão
            </p>
            <p className="font-display text-2xl font-extrabold text-[#15803D] dark:text-[#86EFAC] tabular-nums">
              {accuracy}%
            </p>
          </div>

          <div className="tm-matrix-cell p-4 space-y-1">
            <div className="flex items-center justify-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider ink-muted">
              <PixelTorch size={13} lit />
              <span>Ofensiva</span>
            </div>
            <p className="font-display text-2xl font-extrabold ink-crimson tabular-nums">
              {streakCount}d
            </p>
          </div>
        </div>

        {/* Bonus NPC Guia Challenge */}
        <div className="tm-callout p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 border border-rule bg-[#0A0F29] flex items-center justify-center shrink-0">
              <PixelGuideNPC size={36} />
            </div>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider ink-main">
                Desafio Bônus // NPC Guia
              </p>
              <p className="font-study text-xs sm:text-sm ink-muted">
                Escreva uma frase própria usando &quot;{unit.title}&quot;!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenPracticeSentence}
            className="tm-btn-gold px-3.5 py-2 text-xs shrink-0"
          >
            Praticar frase ↗
          </button>
        </div>

        {/* Primary Actions */}
        <div className="space-y-2.5 pt-1">
          {nextUnit && (
            <button
              type="button"
              onClick={() => onGoToNextUnit(nextUnit)}
              className="w-full tm-btn-solid py-3.5 px-5 text-xs justify-between"
            >
              <span className="truncate">
                Próxima: #{String(nextUnit.unitNumber).padStart(2, '0')} (
                {nextUnit.title})
              </span>
              <span aria-hidden="true">→</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onRetryLesson}
              className="tm-btn-ghost py-2.5 px-4 text-xs"
            >
              <PixelReplay size={13} />
              <span>Refazer</span>
            </button>

            <button
              type="button"
              onClick={onGoToPath}
              className="tm-btn py-2.5 px-4 text-xs"
            >
              Voltar ao Mapa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
