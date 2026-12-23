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
    <div className="max-w-xl mx-auto px-3 sm:px-6 pt-8 pb-28 lg:pb-12 animate-pop-in">
      <div className="rpg-board p-6 sm:p-8 text-center space-y-6">
        {/* Opened Treasure Chest Pedestal + 3 Pixel Stars */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rpg-pedestal rpg-pedestal-active flex items-center justify-center animate-pixel-bob">
            <PixelChest size={64} state="opened" />
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 bg-[#1e1008] dark:bg-[#070d29] border-2 border-[#0a0504] px-4 py-2">
            {[1, 2, 3].map((n) => (
              <PixelStar key={n} size={28} filled={n <= stars} />
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="pixel-badge px-3 py-1 text-[11px] bg-[#196b2b] text-[#e7ffe4]">
            {track.shortName} • {unit.cefr || unit.level} • Baú Aberto!
          </span>
          <h2 className="font-pixel text-sm sm:text-base rpg-title leading-relaxed">
            {accuracy >= 90
              ? 'DESEMPENHO LENDÁRIO!'
              : accuracy >= 70
              ? 'MISSÃO CONCLUÍDA!'
              : 'TESOURO CONQUISTADO!'}
          </h2>
          <p className="font-study text-sm rpg-muted">
            Você completou <strong className="rpg-text">{unit.title}</strong> e
            salvou seu progresso no inventário!
          </p>
        </div>

        {/* RPG Reward Attribute Plates */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rpg-inset p-3.5 space-y-1.5">
            <div className="flex items-center justify-center gap-1 font-pixelUi text-[10px] rpg-soft">
              <PixelXpStar size={16} />
              <span>XP</span>
            </div>
            <p className="font-pixel text-sm text-[#a35b00] dark:text-[#ffc421]">
              +{xpEarned}
            </p>
          </div>

          <div className="rpg-inset p-3.5 space-y-1.5">
            <p className="font-pixelUi text-[10px] rpg-soft">PRECISÃO</p>
            <p className="font-pixel text-sm text-[#196b2b] dark:text-[#4dbf42]">
              {accuracy}%
            </p>
          </div>

          <div className="rpg-inset p-3.5 space-y-1.5">
            <div className="flex items-center justify-center gap-1 font-pixelUi text-[10px] rpg-soft">
              <PixelTorch size={15} lit />
              <span>OFENSIVA</span>
            </div>
            <p className="font-pixel text-sm text-[#b54708] dark:text-[#ff9f43]">
              {streakCount}d
            </p>
          </div>
        </div>

        {/* NPC Guia Sentence Challenge */}
        <div className="rpg-wood-plate p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 border-2 border-[#ffc421] bg-[#18275c] flex items-center justify-center shrink-0">
              <PixelGuideNPC size={40} />
            </div>
            <div>
              <p className="font-pixelUi text-xs text-[#ffe04d]">
                Desafio Bônus do NPC Guia
              </p>
              <p className="font-study text-xs sm:text-sm text-[#fff4d4]">
                Escreva uma frase própria usando "{unit.title}"!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenPracticeSentence}
            className="pixel-btn pixel-btn-gold px-3.5 py-2 text-[11px] shrink-0"
          >
            Praticar frase
          </button>
        </div>

        {/* Primary Actions */}
        <div className="space-y-2.5 pt-1">
          {nextUnit ? (
            <button
              type="button"
              onClick={() => onGoToNextUnit(nextUnit)}
              className={`w-full pixel-btn py-3.5 px-5 text-xs ${track.accent.btnClass}`}
            >
              <span>
                Próxima: #{nextUnit.unitNumber} ({nextUnit.title})
              </span>
              <PixelArrowRight size={15} />
            </button>
          ) : null}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onRetryLesson}
              className="pixel-btn pixel-btn-wood py-2.5 px-4 text-xs"
            >
              <PixelReplay size={15} />
              <span>Refazer</span>
            </button>

            <button
              type="button"
              onClick={onGoToPath}
              className="pixel-btn pixel-btn-gold py-2.5 px-4 text-xs"
            >
              Voltar ao Mapa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
