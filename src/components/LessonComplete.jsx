import React from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  PixelChest,
  PixelStar,
  PixelXpStar,
  PixelTorch,
  PixelGuideNPC,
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
    <div className="max-w-xl mx-auto px-3 sm:px-6 pt-6 pb-28 lg:pb-12 animate-pop-in">
      <div className="pixel-panel p-6 sm:p-8 text-center space-y-6">
        {/* Opened Treasure Chest + 3 Pixel Stars */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 pixel-slot pixel-slot-active flex items-center justify-center animate-pixel-bob">
            <PixelChest size={62} state="opened" />
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 pixel-panel-deep px-4 py-2">
            {[1, 2, 3].map((n) => (
              <PixelStar key={n} size={28} filled={n <= stars} />
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="pixel-badge px-3 py-1 text-[10px] bg-[#2e7d32] text-[#ecfdf5]">
            {track.shortName} • {unit.cefr || unit.level} • Baú Aberto!
          </span>
          <h2 className="font-pixel text-sm sm:text-base text-[#f4c542] pixel-shadow leading-relaxed">
            {accuracy >= 90
              ? 'DESEMPENHO LENDÁRIO!'
              : accuracy >= 70
              ? 'MISSÃO CONCLUÍDA!'
              : 'TESOURO CONQUISTADO!'}
          </h2>
          <p className="font-study text-xs sm:text-sm text-[#dbeafe]">
            Você completou <strong className="text-white">{unit.title}</strong> e
            salvou seu progresso no inventário!
          </p>
        </div>

        {/* RPG Reward Slots */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="pixel-panel-deep p-3.5 space-y-1.5">
            <div className="flex items-center justify-center gap-1 font-pixelUi text-[9px] text-[#fde68a]">
              <PixelXpStar size={15} />
              <span>XP</span>
            </div>
            <p className="font-pixel text-sm text-[#f4c542]">+{xpEarned}</p>
          </div>

          <div className="pixel-panel-deep p-3.5 space-y-1.5">
            <p className="font-pixelUi text-[9px] text-[#86efac]">PRECISÃO</p>
            <p className="font-pixel text-sm text-[#4caf50]">{accuracy}%</p>
          </div>

          <div className="pixel-panel-deep p-3.5 space-y-1.5">
            <div className="flex items-center justify-center gap-1 font-pixelUi text-[9px] text-[#fdba74]">
              <PixelTorch size={14} lit />
              <span>OFENSIVA</span>
            </div>
            <p className="font-pixel text-sm text-[#fb923c]">{streakCount}d</p>
          </div>
        </div>

        {/* NPC Guia Sentence Challenge */}
        <div className="pixel-panel-indigo p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 pixel-panel-deep border-2 border-[#f4c542] flex items-center justify-center shrink-0">
              <PixelGuideNPC size={36} />
            </div>
            <div>
              <p className="font-pixelUi text-[11px] text-[#f4c542]">
                Desafio Bônus do NPC Guia
              </p>
              <p className="font-study text-xs text-[#dbeafe]">
                Escreva uma frase própria usando "{unit.title}"!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenPracticeSentence}
            className="pixel-btn pixel-btn-gold px-3.5 py-2 text-[10px] shrink-0"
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
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : null}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onRetryLesson}
              className="pixel-btn pixel-btn-slate py-2.5 px-4 text-xs"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Refazer</span>
            </button>

            <button
              type="button"
              onClick={onGoToPath}
              className="pixel-btn pixel-btn-gold py-2.5 px-4 text-xs"
            >
              Voltar à Trilha
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
