import React from 'react';
import { getTodayISO } from '../utils/storage';
import {
  PixelXpStar,
  PixelTorch,
  PixelHeart,
  PixelSun,
  PixelMoon,
  PixelGuideNPC,
  PixelRFEmblem,
  PixelSpeaker,
  PixelSoundOff,
  RFluentLogo,
} from './PixelIcons';

export default function TopBar({
  track,
  trackCompletedCount,
  trackTotalCount,
  xp,
  streak,
  heartsEnabled,
  hearts,
  maxHearts,
  onToggleHearts,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenAiTutor,
}) {
  const pct = Math.round(
    (trackCompletedCount / Math.max(1, trackTotalCount)) * 100
  );
  const studiedToday = streak?.lastStudyDate === getTodayISO();

  return (
    <header className="sticky top-0 z-30 pixel-panel border-t-0 border-x-0">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2.5 sm:gap-4">
        {/* Left: Mobile/Tablet Brand Emblem + Active Track HUD Progress Bar */}
        <div className="flex items-center gap-3 min-w-0 flex-1 max-w-md">
          <div className="lg:hidden shrink-0 flex items-center" title="RFluent">
            <span className="sm:hidden flex items-center">
              <PixelRFEmblem size={38} />
            </span>
            <span className="hidden sm:flex items-center">
              <RFluentLogo size="xs" />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-pixelUi text-xs font-bold text-[#ffe04d] truncate pixel-shadow-sm">
                {track.shortName}
              </span>
              <span className="font-pixelUi text-[11px] text-[#d8e2f2] shrink-0">
                {trackCompletedCount}/{trackTotalCount} ({pct}%)
              </span>
            </div>
            <div className="mt-1.5 h-3.5 w-full pixel-progress-track overflow-hidden p-[2px]">
              <div
                className={`h-full transition-all duration-300 pixel-progress-fill ${track.accent.barClass}`}
                style={{
                  width: `${Math.max(pct, trackCompletedCount > 0 ? 6 : 0)}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Right: 16-Bit RPG HUD Stats & Quick Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Daily Streak Torch */}
          <div
            title={
              studiedToday
                ? `Ofensiva acesa! ${streak.count} dia(s) seguido(s).`
                : 'Complete 1 missão hoje para acender sua tocha de ofensiva!'
            }
            className="pixel-panel-deep px-2 sm:px-2.5 py-1.5 flex items-center gap-1.5"
          >
            <PixelTorch
              size={18}
              lit={studiedToday || (streak?.count || 0) > 0}
            />
            <span className="font-pixelUi text-xs font-bold text-[#ff9f43]">
              {streak?.count || 0}
            </span>
          </div>

          {/* Total XP Star */}
          <div
            title="Estrelas de XP acumuladas no RFluent"
            className="pixel-panel-deep px-2 sm:px-2.5 py-1.5 flex items-center gap-1.5"
          >
            <PixelXpStar size={18} />
            <span className="font-pixelUi text-xs font-bold text-[#ffc421]">
              {xp}
            </span>
            <span className="hidden sm:inline font-pixelUi text-[10px] text-[#fff79e]">
              XP
            </span>
          </div>

          {/* Ruby Hearts Toggle (1-Click Enable / Disable Lives) */}
          <button
            type="button"
            onClick={onToggleHearts}
            title={
              heartsEnabled
                ? 'Vidas ativadas (clique para ativar modo estudo livre ∞)'
                : 'Modo estudo livre ∞ (clique para reativar vidas)'
            }
            className={`px-2 sm:px-2.5 py-1.5 flex items-center gap-1.5 cursor-pointer transition-colors ${
              heartsEnabled
                ? 'pixel-panel-deep hover:border-[#f25252]'
                : 'pixel-panel-deep border-[#ffc421]'
            }`}
          >
            {heartsEnabled ? (
              <>
                <div className="hidden md:flex items-center gap-0.5">
                  {Array.from({ length: maxHearts }).map((_, i) => (
                    <PixelHeart
                      key={i}
                      size={16}
                      variant={i < hearts ? 'full' : 'empty'}
                    />
                  ))}
                </div>
                <div className="flex md:hidden items-center gap-1">
                  <PixelHeart size={16} variant="full" />
                  <span className="font-pixelUi text-xs font-bold text-[#ffb5b5]">
                    {hearts}
                  </span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1">
                <PixelHeart size={16} variant="infinite" />
                <span className="font-pixelUi text-xs font-bold text-[#ffc421]">
                  ∞
                </span>
              </div>
            )}
          </button>

          {/* Sound Effects Toggle (100% Pixel Art Icon) */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Desativar sons' : 'Ativar sons'}
            title={
              soundEnabled ? 'Efeitos 16-bit ligados' : 'Efeitos silenciados'
            }
            className="hidden sm:flex items-center justify-center w-9 h-9 pixel-slot text-[#9bf06b]"
          >
            {soundEnabled ? (
              <PixelSpeaker size={18} className="text-[#9bf06b]" />
            ) : (
              <PixelSoundOff size={18} className="text-[#9db4e8]" />
            )}
          </button>

          {/* Day / Night Biome Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Mudar para Bioma Dia (Claro)'
                : 'Mudar para Bioma Noite (Escuro)'
            }
            title={
              theme === 'dark'
                ? 'Bioma Noite ativo — clique para Dia'
                : 'Bioma Dia ativo — clique para Noite'
            }
            className="flex items-center justify-center w-9 h-9 pixel-slot"
          >
            {theme === 'dark' ? <PixelSun size={18} /> : <PixelMoon size={18} />}
          </button>

          {/* Desktop Quick NPC Guia Trigger */}
          <button
            type="button"
            onClick={onOpenAiTutor}
            className="hidden md:inline-flex pixel-btn pixel-btn-gold py-1.5 px-3 text-[11px]"
          >
            <PixelGuideNPC size={20} />
            <span>Guia IA</span>
          </button>
        </div>
      </div>
    </header>
  );
}
