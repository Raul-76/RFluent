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

function TrackTabIcon({ icon, size = 22 }) {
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
    <header className="sticky top-0 z-40 rpg-guild-bar">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Left: Official RFluent 16-Bit Framed Logo */}
        <button
          type="button"
          onClick={onLogoClick}
          className="shrink-0 flex items-center cursor-pointer hover:brightness-110 transition-all"
          title="RFluent — Voltar ao Mapa de Aventura"
        >
          <span className="sm:hidden flex items-center">
            <PixelRFEmblem size={40} />
          </span>
          <span className="hidden sm:flex lg:hidden items-center">
            <RFluentLogo size="xs" />
          </span>
          <span className="hidden lg:flex items-center">
            <RFluentLogo size="sm" />
          </span>
        </button>

        {/* Center (Desktop lg+): 3 Full-Width RPG Track Plaques (Zero Truncation!) */}
        <nav
          aria-label="Trilhas de aprendizado"
          className="hidden lg:flex items-center gap-2.5"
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
                className={`px-3.5 py-2 flex items-center gap-2.5 cursor-pointer ${
                  isActive
                    ? 'rpg-nav-tab rpg-nav-tab-active'
                    : 'rpg-nav-tab'
                }`}
              >
                <TrackTabIcon icon={t.icon} size={22} />
                <div className="text-left leading-tight">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`font-pixelUi text-[11px] font-bold whitespace-nowrap ${
                        isActive
                          ? 'text-[#241409] dark:text-[#ffe04d]'
                          : 'text-[#fff6e0]'
                      }`}
                    >
                      {t.shortName}
                    </span>
                    <span
                      className={`font-pixelUi text-[10px] px-1.5 py-0.5 border border-[#140905] ${
                        isActive
                          ? 'bg-[#ffc421] text-[#1a0c05]'
                          : 'bg-[#1a0c05]/70 text-[#ffe04d]'
                      }`}
                    >
                      {done}/{t.units.length}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Mobile/Tablet Active Track Label */}
        <div className="lg:hidden min-w-0 flex-1">
          <p className="font-pixelUi text-xs font-bold text-[#ffe04d] truncate pixel-shadow-sm">
            {track.shortName}
          </p>
          <p className="font-study text-[11px] text-[#e8d6b8] truncate">
            {track.badge}
          </p>
        </div>

        {/* Right: Recessed Guild HUD Stats & Quick Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Streak Torch */}
          <div
            title={
              studiedToday
                ? `Ofensiva acesa! ${streak.count} dia(s) seguido(s).`
                : 'Complete 1 missão hoje para acender sua tocha de ofensiva!'
            }
            className="rpg-hud-well px-2 sm:px-2.5 py-1.5 flex items-center gap-1.5"
          >
            <PixelTorch
              size={18}
              lit={studiedToday || (streak?.count || 0) > 0}
            />
            <span className="font-pixelUi text-xs font-bold text-[#ffae42]">
              {streak?.count || 0}
            </span>
          </div>

          {/* XP Star */}
          <div
            title="Estrelas de XP acumuladas no RFluent"
            className="rpg-hud-well px-2 sm:px-2.5 py-1.5 flex items-center gap-1.5"
          >
            <PixelXpStar size={18} />
            <span className="font-pixelUi text-xs font-bold text-[#ffc421]">
              {xp}
            </span>
            <span className="hidden xl:inline font-pixelUi text-[10px] text-[#fff4d4]">
              XP
            </span>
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
            className={`rpg-hud-well px-2 sm:px-2.5 py-1.5 flex items-center gap-1.5 cursor-pointer transition-colors ${
              heartsEnabled
                ? 'hover:border-[#f25252]'
                : 'border-[#ffc421]'
            }`}
          >
            {heartsEnabled ? (
              <>
                <div className="hidden xl:flex items-center gap-0.5">
                  {Array.from({ length: maxHearts }).map((_, i) => (
                    <PixelHeart
                      key={i}
                      size={15}
                      variant={i < hearts ? 'full' : 'empty'}
                    />
                  ))}
                </div>
                <div className="flex xl:hidden items-center gap-1">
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

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Desativar sons' : 'Ativar sons'}
            title={
              soundEnabled ? 'Efeitos 16-bit ligados' : 'Efeitos silenciados'
            }
            className="hidden sm:flex items-center justify-center w-9 h-9 rpg-nav-tab"
          >
            {soundEnabled ? (
              <PixelSpeaker size={17} className="text-[#9bf06b]" />
            ) : (
              <PixelSoundOff size={17} className="text-[#d4bfa0]" />
            )}
          </button>

          {/* Day (Parchment) / Night (Midnight) Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Mudar para Modo Dia (Pergaminho)'
                : 'Mudar para Modo Noite (Meia-Noite)'
            }
            title={
              theme === 'dark'
                ? 'Modo Noite ativo — clique para Modo Dia (Pergaminho)'
                : 'Modo Dia ativo — clique para Modo Noite'
            }
            className="flex items-center justify-center w-9 h-9 rpg-nav-tab"
          >
            {theme === 'dark' ? (
              <PixelSun size={18} />
            ) : (
              <PixelMoon size={18} />
            )}
          </button>

          {/* Settings Button (Desktop) */}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Configurações"
            title="Configurações & API Gemini"
            className="hidden lg:flex items-center justify-center w-9 h-9 rpg-nav-tab text-[#ffe04d]"
          >
            <PixelGear size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
