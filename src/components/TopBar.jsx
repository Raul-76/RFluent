import React from 'react';
import { TRACKS } from '../data/tracks';
import { getTodayISO } from '../utils/storage';
import {
  PixelXpStar,
  PixelTorch,
  PixelHeart,
  PixelSun,
  PixelMoon,
  PixelGear,
  PixelRFEmblem,
  PixelSpeaker,
  PixelSoundOff,
  PixelSpellbook,
  PixelScroll,
  PixelPotion,
  RFluentLogo,
} from './PixelIcons';

function TrackTabIcon({ icon, size = 20 }) {
  if (icon === 'scroll') return <PixelScroll size={size} />;
  if (icon === 'potion') return <PixelPotion size={size} />;
  return <PixelSpellbook size={size} />;
}

export default function TopBar({
  track,
  progress,
  onSelectTrack,
  onLogoClick,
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
  onOpenSettings,
}) {
  const studiedToday = streak?.lastStudyDate === getTodayISO();

  return (
    <header className="sticky top-2.5 sm:top-3.5 z-40 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-6xl mx-auto studio-nav px-3 sm:px-4 py-2 flex items-center justify-between gap-2.5 pointer-events-auto">
        {/* Left: Official RFluent Pixel Logo (playful micro-hop on hover) */}
        <button
          type="button"
          onClick={onLogoClick}
          className="shrink-0 flex items-center cursor-pointer transition-transform duration-100 hover:-translate-y-0.5 active:translate-y-0"
          title="RFluent — Voltar ao Mapa"
        >
          <span className="sm:hidden flex items-center">
            <PixelRFEmblem size={38} />
          </span>
          <span className="hidden sm:flex lg:hidden items-center">
            <RFluentLogo size="xs" />
          </span>
          <span className="hidden lg:flex items-center">
            <RFluentLogo size="sm" />
          </span>
        </button>

        {/* Center (Desktop lg+): 3 Clean Track Pill Tabs */}
        <nav
          aria-label="Trilhas de aprendizado"
          className="hidden lg:flex items-center gap-1.5"
        >
          {TRACKS.map((t) => {
            const isActive = t.id === track.id;
            const tp = progress?.[t.id] || {};
            const done = t.units.filter((u) => tp[u.id]?.completed).length;

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTrack(t.id)}
                className={`px-3 py-2 studio-nav-pill ${
                  isActive ? 'studio-nav-pill-active' : ''
                }`}
              >
                <TrackTabIcon icon={t.icon} size={19} />
                <span className="whitespace-nowrap">{t.shortName}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] tabular-nums ${
                    isActive
                      ? 'bg-[#FFC421] text-[#0F172E] dark:bg-[#0A0F29] dark:text-[#FFC421]'
                      : 'bg-[#F2EBE0] dark:bg-[#0A0F29] ink-muted'
                  }`}
                >
                  {done}/{t.units.length}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Mobile/Tablet Active Track Indicator */}
        <div className="lg:hidden min-w-0 flex-1">
          <p className="font-display text-sm font-extrabold ink-main truncate leading-tight">
            {track.shortName}
          </p>
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider ink-soft truncate">
            {track.badge}
          </p>
        </div>

        {/* Right: Crisp HUD Attribute Chips & Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Streak Torch */}
          <div
            title={
              studiedToday
                ? `Ofensiva acesa! ${streak.count} dia(s) seguido(s).`
                : 'Complete 1 missão hoje para acender sua tocha de ofensiva!'
            }
            className="pixel-chip px-2 sm:px-2.5 py-1.5 bg-[#FFF7E6] dark:bg-[#0B1026] text-[#B45309] dark:text-[#FFAE42] tabular-nums"
          >
            <PixelTorch
              size={16}
              lit={studiedToday || (streak?.count || 0) > 0}
            />
            <span>{streak?.count || 0}</span>
          </div>

          {/* XP Star */}
          <div
            title="Estrelas de XP acumuladas no RFluent"
            className="pixel-chip px-2 sm:px-2.5 py-1.5 bg-[#FFF9DB] dark:bg-[#0B1026] text-[#9A5B00] dark:text-[#FFC421] tabular-nums"
          >
            <PixelXpStar size={16} />
            <span>{xp}</span>
            <span className="hidden xl:inline text-[10px] opacity-80">XP</span>
          </div>

          {/* Ruby Hearts / Free Study Mode */}
          <button
            type="button"
            onClick={onToggleHearts}
            title={
              heartsEnabled
                ? 'Vidas ativadas (clique para ativar estudo livre ∞)'
                : 'Modo estudo livre ∞ (clique para reativar vidas)'
            }
            className={`pixel-chip px-2 sm:px-2.5 py-1.5 cursor-pointer transition-transform duration-75 hover:-translate-y-0.5 tabular-nums ${
              heartsEnabled
                ? 'bg-[#FFF0F1] dark:bg-[#0B1026] text-[#B91C1C] dark:text-[#FFB5B5]'
                : 'bg-[#FFF9DB] dark:bg-[#1E2B61] text-[#9A5B00] dark:text-[#FFC421]'
            }`}
          >
            {heartsEnabled ? (
              <>
                <div className="hidden xl:flex items-center gap-0.5">
                  {Array.from({ length: maxHearts }).map((_, i) => (
                    <PixelHeart
                      key={i}
                      size={14}
                      variant={i < hearts ? 'full' : 'empty'}
                    />
                  ))}
                </div>
                <div className="flex xl:hidden items-center gap-1">
                  <PixelHeart size={15} variant="full" />
                  <span>{hearts}</span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1">
                <PixelHeart size={15} variant="infinite" />
                <span>∞</span>
              </div>
            )}
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Desativar sons' : 'Ativar sons'}
            title={
              soundEnabled ? 'Efeitos 16-bit ligados' : 'Efeitos silenciados'
            }
            className="hidden sm:flex items-center justify-center w-9 h-9 rounded-[10px] border-2 border-[#0F172E] dark:border-[#2D3F80] bg-[#F6F1E7] dark:bg-[#0B1026] hover:bg-[#FFF4CC] dark:hover:bg-[#1E2B61] transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <PixelSpeaker
                size={16}
                className="text-[#167A34] dark:text-[#7EE39B]"
              />
            ) : (
              <PixelSoundOff size={16} className="ink-soft" />
            )}
          </button>

          {/* Day / Night Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Mudar para Modo Dia (Studio Paper)'
                : 'Mudar para Modo Noite (Nocturnal Cartridge)'
            }
            title={
              theme === 'dark'
                ? 'Modo Noite ativo — clique para Modo Dia'
                : 'Modo Dia ativo — clique para Modo Noite'
            }
            className="flex items-center justify-center w-9 h-9 rounded-[10px] border-2 border-[#0F172E] dark:border-[#2D3F80] bg-[#0F172E] dark:bg-[#1E2B61] text-[#FFC421] hover:brightness-110 transition-all cursor-pointer"
          >
            {theme === 'dark' ? (
              <PixelSun size={17} />
            ) : (
              <PixelMoon size={17} />
            )}
          </button>

          {/* Settings Gear (Desktop) */}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Configurações"
            title="Configurações & API Gemini"
            className="hidden lg:flex items-center justify-center w-9 h-9 rounded-[10px] border-2 border-[#0F172E] dark:border-[#2D3F80] bg-[#F6F1E7] dark:bg-[#0B1026] ink-main hover:bg-[#FFC421] hover:text-[#0F172E] transition-colors cursor-pointer"
          >
            <PixelGear size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
