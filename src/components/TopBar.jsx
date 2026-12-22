import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getTodayISO } from '../utils/storage';
import {
  PixelCoin,
  PixelTorch,
  PixelHeart,
  PixelSun,
  PixelMoon,
  PixelGuideNPC,
  PixelSpellbook,
  PixelScroll,
  PixelPotion,
} from './PixelIcons';

function MiniTrackSprite({ icon }) {
  if (icon === 'scroll') return <PixelScroll size={22} />;
  if (icon === 'potion') return <PixelPotion size={22} />;
  return <PixelSpellbook size={22} />;
}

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
      <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Active Track HUD Progress Bar */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1 max-w-md">
          <div className="lg:hidden w-9 h-9 pixel-slot pixel-slot-active flex items-center justify-center shrink-0">
            <MiniTrackSprite icon={track.icon} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-pixelUi text-[11px] sm:text-xs font-bold text-[#f4c542] truncate pixel-shadow-sm">
                {track.shortName}
              </span>
              <span className="font-pixel text-[9px] text-[#dbeafe] shrink-0">
                {trackCompletedCount}/{trackTotalCount} ({pct}%)
              </span>
            </div>
            <div className="mt-1 h-3.5 w-full pixel-progress-track overflow-hidden p-[2px]">
              <div
                className={`h-full transition-all duration-300 ${track.accent.barClass} relative`}
                style={{
                  width: `${Math.max(pct, trackCompletedCount > 0 ? 6 : 0)}%`,
                }}
              >
                <div className="absolute inset-x-0 top-0 h-[3px] bg-white/35" />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Terraria RPG HUD Stats & Quick Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Daily Streak Torch */}
          <div
            title={
              studiedToday
                ? `Ofensiva acesa! ${streak.count} dia(s) seguido(s).`
                : 'Complete 1 missão hoje para acender sua tocha de ofensiva!'
            }
            className="pixel-panel-deep px-2 py-1.5 flex items-center gap-1.5"
          >
            <PixelTorch size={18} lit={studiedToday || (streak?.count || 0) > 0} />
            <span className="font-pixel text-[10px] sm:text-[11px] text-[#fb923c]">
              {streak?.count || 0}
            </span>
          </div>

          {/* Total XP Gold Coin */}
          <div
            title="XP acumulado em todas as trilhas"
            className="pixel-panel-deep px-2 sm:px-2.5 py-1.5 flex items-center gap-1.5"
          >
            <PixelCoin size={18} />
            <span className="font-pixel text-[10px] sm:text-[11px] text-[#f4c542]">
              {xp}
            </span>
            <span className="hidden sm:inline font-pixelUi text-[9px] text-[#fde68a]">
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
                ? 'pixel-panel-deep hover:border-[#e53935]'
                : 'pixel-panel-deep border-[#f4c542]'
            }`}
          >
            {heartsEnabled ? (
              <>
                <div className="hidden md:flex items-center gap-0.5">
                  {Array.from({ length: maxHearts }).map((_, i) => (
                    <PixelHeart
                      key={i}
                      size={15}
                      variant={i < hearts ? 'full' : 'empty'}
                    />
                  ))}
                </div>
                <div className="flex md:hidden items-center gap-1">
                  <PixelHeart size={16} variant="full" />
                  <span className="font-pixel text-[10px] text-[#ff8a80]">
                    {hearts}
                  </span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1">
                <PixelHeart size={16} variant="infinite" />
                <span className="font-pixel text-[10px] text-[#f4c542]">∞</span>
              </div>
            )}
          </button>

          {/* Sound Effects Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Desativar sons' : 'Ativar sons'}
            title={soundEnabled ? 'Efeitos 16-bit ligados' : 'Efeitos silenciados'}
            className="hidden sm:flex items-center justify-center w-9 h-9 pixel-slot text-[#e2e8f0]"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#86efac]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#94a3b8]" />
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
            className="hidden md:inline-flex pixel-btn pixel-btn-gold py-1.5 px-2.5 text-[10px]"
          >
            <PixelGuideNPC size={18} />
            <span>Guia IA</span>
          </button>
        </div>
      </div>
    </header>
  );
}
