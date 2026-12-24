import React from 'react';
import { TRACKS } from '../data/tracks';
import { getTodayISO } from '../utils/storage';
import {
  RFluentWordmark,
  TmHeart,
  TmSpeaker,
  TmSoundOff,
  TmSun,
  TmMoon,
  TmGear,
} from './TextmodeIcons';

export default function TopBar({
  track,
  progress,
  onSelectTrack,
  onLogoClick,
  levelInfo,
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
        {/* Left: Wordmark + Compact Player LV HUD Pill */}
        <div className="flex items-stretch border-r border-rule-subtle shrink-0">
          <button
            type="button"
            onClick={onLogoClick}
            className="px-3 sm:px-4 flex items-center gap-2.5 cursor-pointer hover:bg-[var(--tm-hover)] transition-colors duration-120"
            title="RFLUENT — Voltar ao Mapa de Fases"
          >
            <span className="sm:hidden">
              <RFluentWordmark compact />
            </span>
            <span className="hidden sm:inline-flex">
              <RFluentWordmark />
            </span>
          </button>

          {/* Player LV + Live XP Bar HUD (Desktop xl+) */}
          <div
            title={`Nível ${levelInfo.level} (${levelInfo.title}) — ${levelInfo.currentLevelXp}/${levelInfo.nextLevelXp} XP para LV ${levelInfo.level + 1}`}
            className="hidden xl:flex flex-col justify-center px-3.5 border-l border-rule-subtle min-w-[144px] select-none"
          >
            <div className="flex items-baseline justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
              <span className="tm-crimson">LV {levelInfo.levelFormatted}</span>
              <span className="tm-muted truncate max-w-[82px]">
                {levelInfo.title}
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="flex-1 h-[4px] bg-[var(--tm-rule-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[#EF4960] transition-all duration-300"
                  style={{ width: `${Math.max(levelInfo.pct, levelInfo.totalXp > 0 ? 6 : 0)}%` }}
                />
              </div>
              <span className="font-mono text-[9px] tm-soft tabular-nums">
                {levelInfo.totalXp}XP
              </span>
            </div>
          </div>
        </div>

        {/* Center (Desktop lg+): Retro Game Menu Track Cells with ▶ Cursor */}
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
                {isActive ? (
                  <span className="tm-cursor text-[#EF4960]" aria-hidden="true">
                    ▶
                  </span>
                ) : (
                  <span className="opacity-55 text-[10px] tabular-nums">
                    0{t.slotNumber}
                  </span>
                )}
                <span className="whitespace-nowrap">{t.shortName}</span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] tabular-nums border ${
                    isActive
                      ? 'border-current opacity-85'
                      : 'border-rule-subtle tm-soft'
                  }`}
                >
                  {done}/{t.units.length}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Mobile/Tablet Active Track + Player LV Readout */}
        <div className="lg:hidden min-w-0 flex-1 px-3 flex flex-col justify-center">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold tm-crimson shrink-0">
              LV {levelInfo.levelFormatted}
            </span>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.06em] tm-ink truncate leading-tight">
              {track.shortName}
            </p>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <div className="w-16 h-[3px] bg-[var(--tm-rule-subtle)] overflow-hidden">
              <div
                className="h-full bg-[#EF4960] transition-all duration-300"
                style={{ width: `${Math.max(levelInfo.pct, levelInfo.totalXp > 0 ? 8 : 0)}%` }}
              />
            </div>
            <span className="font-mono text-[9px] uppercase tm-muted tabular-nums">
              {levelInfo.totalXp} XP
            </span>
          </div>
        </div>

        {/* Right: Tactical Game HUD Telemetry + Flush Inverted CTA */}
        <div className="flex items-stretch shrink-0">
          {/* Streak Counter */}
          <div
            title={
              studiedToday
                ? `Sequência ativa: ${streak.count} dia(s) seguido(s).`
                : 'Complete 1 missão hoje para acender sua sequência.'
            }
            className="hidden sm:flex items-center gap-1.5 px-2.5 xl:px-3 border-l border-rule-subtle font-mono text-[11px] uppercase tracking-wider tm-muted tabular-nums"
          >
            <span
              className={`w-1.5 h-1.5 ${
                studiedToday || (streak?.count || 0) > 0
                  ? 'bg-[#EF4960]'
                  : 'bg-[var(--tm-rule)]'
              }`}
              aria-hidden="true"
            />
            <strong className="tm-ink font-bold">{streak?.count || 0}D</strong>
          </div>

          {/* Hearts / Adventure Mode Toggle */}
          <button
            type="button"
            onClick={onToggleHearts}
            title={
              heartsEnabled
                ? `Modo Aventura: ${hearts}/${maxHearts} corações. Clique para Modo Livre ∞.`
                : 'Modo Livre ∞ ativo. Clique para reativar corações.'
            }
            className="flex items-center gap-1 px-2.5 xl:px-3 border-l border-rule-subtle font-mono text-[11px] font-bold uppercase hover:bg-[var(--tm-hover)] transition-colors duration-120 cursor-pointer tabular-nums"
          >
            {heartsEnabled ? (
              <>
                <div className="hidden 2xl:flex items-center gap-0.5 tm-crimson">
                  {Array.from({ length: maxHearts }).map((_, idx) => (
                    <TmHeart
                      key={idx}
                      size={12}
                      state={idx < hearts ? 'full' : 'empty'}
                    />
                  ))}
                </div>
                <div className="flex 2xl:hidden items-center gap-1 tm-crimson">
                  <TmHeart size={13} state="full" />
                  <span className="tm-ink">{hearts}</span>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1 tm-crimson">
                <TmHeart size={14} state="infinite" />
              </div>
            )}
          </button>

          {/* Retro SFX Mute / Unmute Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Silenciar efeitos sonoros' : 'Ativar efeitos sonoros'}
            title={
              soundEnabled
                ? 'SFX retrô ligados (Web Audio API) — clique para silenciar'
                : 'SFX silenciados — clique para ativar'
            }
            className="hidden sm:inline-flex w-11 tm-icon-cell"
          >
            {soundEnabled ? (
              <TmSpeaker size={15} />
            ) : (
              <TmSoundOff size={15} className="opacity-40" />
            )}
          </button>

          {/* Polarity Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Inverter para Bone Paper (#F2F2EC)'
                : 'Inverter para Obsidian (#0A0A0A)'
            }
            title={
              theme === 'dark'
                ? 'Alternar para Modo Claro (#F2F2EC)'
                : 'Alternar para Modo Escuro (#0A0A0A)'
            }
            className="w-11 tm-icon-cell"
          >
            {theme === 'dark' ? <TmSun size={15} /> : <TmMoon size={15} />}
          </button>

          {/* Settings */}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Configurações"
            title="Configurações & API Gemini"
            className="hidden lg:inline-flex w-11 tm-icon-cell"
          >
            <TmGear size={15} />
          </button>

          {/* Flush Far-Right Inverted Action Cell */}
          {onOpenAiTutor && (
            <button
              type="button"
              onClick={onOpenAiTutor}
              className="hidden md:inline-flex items-center gap-2 px-4 xl:px-5 bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)] border-l border-rule-strong font-mono text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#B11226] hover:text-[#F2F2EC] hover:border-[#EF4960] transition-colors duration-120 cursor-pointer"
              title="Abrir Tutor IA (Caixa de Diálogo)"
            >
              <span>Tutor IA</span>
              <span aria-hidden="true">↗</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
