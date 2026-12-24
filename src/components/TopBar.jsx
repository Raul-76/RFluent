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

function TrackTabIcon({ icon, size = 18 }) {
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
  onOpenAiTutor,
}) {
  const studiedToday = streak?.lastStudyDate === getTodayISO();

  return (
    <header className="sticky top-0 z-40 h-[60px] w-full tm-topbar">
      <div className="max-w-7xl mx-auto h-full flex items-stretch justify-between">
        {/* Left: Official RFluent Pixel Logo + Technical Version Tag */}
        <div className="flex items-stretch border-r border-rule-subtle shrink-0">
          <button
            type="button"
            onClick={onLogoClick}
            className="px-3 sm:px-4 flex items-center gap-2.5 cursor-pointer hover:bg-[var(--rf-card-hover)] transition-colors duration-120"
            title="RFluent — Voltar ao Mapa"
          >
            <span className="sm:hidden flex items-center">
              <PixelRFEmblem size={36} />
            </span>
            <span className="hidden sm:flex lg:hidden items-center">
              <RFluentLogo size="xs" />
            </span>
            <span className="hidden lg:flex items-center">
              <RFluentLogo size="sm" />
            </span>
            <span className="hidden xl:inline-flex items-center gap-1.5 pl-2 border-l border-rule-subtle font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ink-muted">
              <span className="tm-live-dot" aria-hidden="true" />
              <span>V2.0</span>
            </span>
          </button>
        </div>

        {/* Center (Desktop lg+): Full-Height 1px Track Cells with Binary Polarity Flip */}
        <nav
          aria-label="Trilhas de aprendizado"
          className="hidden lg:flex items-stretch flex-1 min-w-0"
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
                className={`px-3.5 xl:px-4 tm-nav-cell ${
                  isActive ? 'tm-nav-cell-active' : ''
                }`}
              >
                <span className="opacity-65 text-[10px] tabular-nums">
                  0{t.slotNumber}
                </span>
                <TrackTabIcon icon={t.icon} size={17} />
                <span className="whitespace-nowrap">{t.shortName}</span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] tabular-nums border ${
                    isActive
                      ? 'border-current opacity-90'
                      : 'border-rule-subtle ink-soft'
                  }`}
                >
                  {done}/{t.units.length}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Mobile/Tablet Active Track Readout */}
        <div className="lg:hidden min-w-0 flex-1 px-3 flex flex-col justify-center">
          <p className="font-mono text-xs font-bold uppercase tracking-wider ink-main truncate leading-tight">
            0{track.slotNumber} / {track.shortName}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-wider ink-muted truncate">
            {track.badge}
          </p>
        </div>

        {/* Right: Technical Telemetry Strip + Flush Inverted CTA */}
        <div className="flex items-stretch shrink-0">
          {/* Streak Torch */}
          <div
            title={
              studiedToday
                ? `Ofensiva acesa! ${streak.count} dia(s) seguido(s).`
                : 'Complete 1 missão hoje para acender sua tocha de ofensiva!'
            }
            className="hidden sm:flex items-center gap-1.5 px-2.5 xl:px-3 border-l border-rule-subtle font-mono text-xs font-bold ink-main tabular-nums"
          >
            <PixelTorch
              size={15}
              lit={studiedToday || (streak?.count || 0) > 0}
            />
            <span>{streak?.count || 0}</span>
          </div>

          {/* XP Star */}
          <div
            title="Estrelas de XP acumuladas no RFluent"
            className="flex items-center gap-1.5 px-2.5 xl:px-3 border-l border-rule-subtle font-mono text-xs font-bold text-[#B46900] dark:text-[#FFC421] tabular-nums"
          >
            <PixelXpStar size={15} />
            <span>{xp}</span>
            <span className="hidden xl:inline text-[10px] opacity-75">XP</span>
          </div>

          {/* Hearts / Free Study Toggle */}
          <button
            type="button"
            onClick={onToggleHearts}
            title={
              heartsEnabled
                ? 'Vidas ativadas (clique para ativar estudo livre ∞)'
                : 'Modo estudo livre ∞ (clique para reativar vidas)'
            }
            className="flex items-center gap-1.5 px-2.5 xl:px-3 border-l border-rule-subtle font-mono text-xs font-bold ink-crimson hover:bg-[var(--rf-card-hover)] transition-colors duration-120 cursor-pointer tabular-nums"
          >
            {heartsEnabled ? (
              <>
                <div className="hidden 2xl:flex items-center gap-0.5">
                  {Array.from({ length: maxHearts }).map((_, i) => (
                    <PixelHeart
                      key={i}
                      size={13}
                      variant={i < hearts ? 'full' : 'empty'}
                    />
                  ))}
                </div>
                <div className="flex 2xl:hidden items-center gap-1">
                  <PixelHeart size={14} variant="full" />
                  <span>{hearts}</span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1 text-[#B46900] dark:text-[#FFC421]">
                <PixelHeart size={14} variant="infinite" />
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
            className="hidden sm:inline-flex w-11 tm-icon-cell"
          >
            {soundEnabled ? (
              <PixelSpeaker size={15} />
            ) : (
              <PixelSoundOff size={15} className="opacity-55" />
            )}
          </button>

          {/* Day (Bone Paper) / Night (Obsidian) Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Mudar para Modo Claro (Bone Paper)'
                : 'Mudar para Modo Escuro (Obsidian)'
            }
            title={
              theme === 'dark'
                ? 'Modo Escuro ativo — alternar para Claro (#F2F2EC)'
                : 'Modo Claro ativo — alternar para Escuro (#0A0A0A)'
            }
            className="w-11 tm-icon-cell"
          >
            {theme === 'dark' ? (
              <PixelSun size={16} />
            ) : (
              <PixelMoon size={16} />
            )}
          </button>

          {/* Settings Gear (Desktop) */}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Configurações"
            title="Configurações & API Gemini"
            className="hidden lg:inline-flex w-11 tm-icon-cell"
          >
            <PixelGear size={15} />
          </button>

          {/* Flush Far-Right Inverted Action Cell (Textmode signature rhythm) */}
          {onOpenAiTutor && (
            <button
              type="button"
              onClick={onOpenAiTutor}
              className="hidden md:inline-flex items-center gap-2 px-4 bg-[var(--rf-invert-bg)] text-[var(--rf-invert-ink)] border-l border-rule-strong font-mono text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#FFC421] hover:text-[#0A0A0A] transition-colors duration-120 cursor-pointer"
              title="Abrir NPC Guia (Tutor IA)"
            >
              <span>Guia IA</span>
              <span aria-hidden="true">↗</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
