import React from 'react';
import {
  PixelChest,
  PixelStar,
  PixelXpStar,
  PixelTorch,
  PixelGuideNPC,
  PixelArrowRight,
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
    <div className="max-w-xl mx-auto px-3 sm:px-6 pt-8 pb-28 lg:pb-14 animate-pop-in">
      <div className="studio-card overflow-hidden text-center">
        {/* Victory Dark Console Showcase */}
        <div className="bg-[#0A0F29] px-6 py-8 border-b-[2.5px] border-[#0F172E] flex flex-col items-center space-y-4">
          <div className="w-24 h-24 rounded-[18px] bg-[#141D47] border-2 border-[#FFC421] flex items-center justify-center animate-pixel-bob">
            <PixelChest size={62} state="opened" />
          </div>

          <div className="inline-flex items-center gap-2 bg-[#141D47] border border-[#9BB0E0]/30 rounded-[10px] px-4 py-2">
            {[1, 2, 3].map((n) => (
              <PixelStar key={n} size={26} filled={n <= stars} />
            ))}
          </div>

          <div className="space-y-1.5">
            <span className="stamp-clear px-3 py-1">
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

        {/* Clean Editorial Body */}
        <div className="p-6 sm:p-7 space-y-5">
          {/* Reward Attribute Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="studio-subcard p-3.5 space-y-1">
              <div className="flex items-center justify-center gap-1 font-mono text-[10px] font-bold uppercase ink-soft">
                <PixelXpStar size={14} />
                <span>XP</span>
              </div>
              <p className="font-display text-2xl font-extrabold text-[#B46900] dark:text-[#FFC421] tabular-nums">
                +{xpEarned}
              </p>
            </div>

            <div className="studio-subcard p-3.5 space-y-1">
              <p className="font-mono text-[10px] font-bold uppercase ink-soft">
                Precisão
              </p>
              <p className="font-display text-2xl font-extrabold text-[#167A34] dark:text-[#7EE39B] tabular-nums">
                {accuracy}%
              </p>
            </div>

            <div className="studio-subcard p-3.5 space-y-1">
              <div className="flex items-center justify-center gap-1 font-mono text-[10px] font-bold uppercase ink-soft">
                <PixelTorch size={14} lit />
                <span>Ofensiva</span>
              </div>
              <p className="font-display text-2xl font-extrabold text-[#C2410C] dark:text-[#FFAE42] tabular-nums">
                {streakCount}d
              </p>
            </div>
          </div>

          {/* Bonus NPC Guia Challenge */}
          <div className="studio-callout p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-[10px] border-2 border-[#0F172E] bg-[#18275c] flex items-center justify-center shrink-0">
                <PixelGuideNPC size={38} />
              </div>
              <div>
                <p className="font-mono text-[11px] font-bold uppercase ink-main">
                  Desafio Bônus • NPC Guia
                </p>
                <p className="font-study text-xs sm:text-sm ink-muted">
                  Escreva uma frase própria usando "{unit.title}"!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenPracticeSentence}
              className="btn-tactile btn-gold px-3.5 py-2 text-xs shrink-0"
            >
              Praticar frase
            </button>
          </div>

          {/* Primary Actions */}
          <div className="space-y-3 pt-1">
            {nextUnit ? (
              <button
                type="button"
                onClick={() => onGoToNextUnit(nextUnit)}
                className={`w-full btn-tactile py-3.5 px-5 text-xs ${track.accent.btnClass}`}
              >
                <span>
                  Próxima: #{nextUnit.unitNumber} ({nextUnit.title})
                </span>
                <PixelArrowRight size={14} />
              </button>
            ) : null}

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onRetryLesson}
                className="btn-tactile btn-paper py-2.5 px-4 text-xs"
              >
                <PixelReplay size={14} />
                <span>Refazer</span>
              </button>

              <button
                type="button"
                onClick={onGoToPath}
                className="btn-tactile btn-ink py-2.5 px-4 text-xs"
              >
                Voltar ao Mapa
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
