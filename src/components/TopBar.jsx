import React from 'react';
import { TRACKS } from '../data/tracks';
import { getTodayISO } from '../utils/storage';
import {
  RFluentWordmark,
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
  xp,
  streak,
  heartsEnabled,
  hearts,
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
        {/* Left: Pure Typographic RFLUENT Wordmark + Version Live Tag */}
        <div className="flex items-stretch border-r border-rule-subtle shrink-0">
          <button
            type="button"
            onClick={onLogoClick}
            className="px-3 sm:px-5 flex items-center gap-3 cursor-pointer hover:bg-[var(--tm-hover)] transition-colors duration-120"
            title="RFLUENT — Voltar ao Início"
          >
            <span className="sm:hidden">
              <RFluentWordmark compact />
            </span>
            <span className="hidden sm:inline-flex">
              <RFluentWordmark />
            </span>
            <span className="hidden xl:inline-flex items-center gap-1.5 pl-3 border-l border-rule-subtle font-mono text-[10px] font-semibold uppercase tracking-[0.14em] tm-muted">
              <span className="tm-live-dot" aria-hidden="true" />
              <span>V3.0</span>
            </span>
          </button>
        </div>

        {/* Center (Desktop lg+): Full-Height 1px Track Navigation Cells */}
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
                className={`px-4 xl:px-5 tm-nav-cell ${
                  isActive ? 'tm-nav-cell-active' : ''
                }`}
              >
                <span className="opacity-60 text-[10px] tabular-nums">
                  [0{t.slotNumber}]
                </span>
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

        {/* Mobile/Tablet Active Track Indicator */}
        <div className="lg:hidden min-w-0 flex-1 px-3 flex flex-col justify-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.08em] tm-ink truncate leading-tight">
            0{track.slotNumber} / {track.shortName}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] tm-muted truncate">
            {track.badge}
          </p>
        </div>

        {/* Right: Minimalist Monospace Telemetry + Flush Inverted CTA */}
        <div className="flex items-stretch shrink-0">
          {/* Streak Counter */}
          <div
            title={
              studiedToday
                ? `Sequência ativa: ${streak.count} dia(s) seguido(s).`
                : 'Complete 1 módulo hoje para iniciar sua sequência.'
            }
            className="hidden sm:flex items-center gap-1.5 px-3 border-l border-rule-subtle font-mono text-[11px] uppercase tracking-wider tm-muted tabular-nums"
          >
            <span
              className={`w-1.5 h-1.5 ${
                studiedToday || (streak?.count || 0) > 0
                  ? 'bg-[#EF4960]'
                  : 'bg-[var(--tm-rule)]'
              }`}
              aria-hidden="true"
            />
            <span>SEQ</span>
            <strong className="tm-ink font-bold">{streak?.count || 0}D</strong>
          </div>

          {/* Points Counter */}
          <div
            title="Pontos acumulados no RFluent"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 border-l border-rule-subtle font-mono text-[11px] uppercase tracking-wider tm-muted tabular-nums"
          >
            <strong className="tm-ink font-bold">{xp}</strong>
            <span className="hidden xl:inline text-[10px]">PTS</span>
          </div>

          {/* Focus Mode / Unlimited Toggle */}
          <button
            type="button"
            onClick={onToggleHearts}
            title={
              heartsEnabled
                ? 'Modo Foco ativo (5 tentativas). Clique para Modo Livre ∞.'
                : 'Modo Livre ∞ ativo. Clique para reativar Modo Foco.'
            }
            className="flex items-center gap-1.5 px-2.5 sm:px-3 border-l border-rule-subtle font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-[var(--tm-hover)] transition-colors duration-120 cursor-pointer tabular-nums"
          >
            <span className="tm-crimson">●</span>
            <span className="tm-ink">{heartsEnabled ? hearts : '∞'}</span>
          </button>

          {/* Audio Feedback Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Silenciar efeitos' : 'Ativar efeitos'}
            title={
              soundEnabled ? 'Sons de interface ativos' : 'Sons silenciados'
            }
            className="hidden sm:inline-flex w-11 tm-icon-cell"
          >
            {soundEnabled ? (
              <TmSpeaker size={15} />
            ) : (
              <TmSoundOff size={15} className="opacity-45" />
            )}
          </button>

          {/* Polarity Toggle (Obsidian Dark ↔ Bone Paper Light) */}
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

          {/* Flush Far-Right Inverted CTA (extension.textmode.art signature) */}
          {onOpenAiTutor && (
            <button
              type="button"
              onClick={onOpenAiTutor}
              className="hidden md:inline-flex items-center gap-2 px-5 bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)] border-l border-rule-strong font-mono text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#B11226] hover:text-[#F2F2EC] hover:border-[#EF4960] transition-colors duration-120 cursor-pointer"
              title="Abrir Tutor IA Contextual"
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
