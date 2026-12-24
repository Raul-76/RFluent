import React, { useState } from 'react';
import { CEFR_BIOMES, CEFR_BIOMES_MAP } from '../data/tracks';
import TerrariaBackground from './TerrariaBackground';
import {
  PixelChest,
  PixelStar,
  PixelBiomeIcon,
  PixelXpStar,
  PixelHeart,
  PixelGuideNPC,
  PixelSpellbook,
  PixelScroll,
  PixelPotion,
  PixelSword,
  PixelHelp,
  PixelLock,
  PixelUnlock,
  PixelPlay,
  PixelClose,
} from './PixelIcons';

function TrackHeroSprite({ icon, size = 32 }) {
  if (icon === 'scroll') return <PixelScroll size={size} />;
  if (icon === 'potion') return <PixelPotion size={size} />;
  return <PixelSpellbook size={size} />;
}

export default function LearningPath({
  track,
  selectedBiome,
  visualBiome = 'A1',
  theme = 'dark',
  onSelectBiome,
  progress,
  unlockAll,
  onToggleUnlockAll,
  onStartUnit,
  onOpenAiTutor,
  heartsEnabled,
  onToggleHearts,
  hasApiKey,
}) {
  const [lockedNoticeId, setLockedNoticeId] = useState(null);
  const [showSourcesTooltip, setShowSourcesTooltip] = useState(false);

  const trackProgress = progress[track.id] || {};
  const activeBiomeFilter = track.hasCefrBiomes ? selectedBiome || 'A1' : 'ALL';

  const visibleUnits =
    track.hasCefrBiomes && activeBiomeFilter !== 'ALL'
      ? track.units.filter((u) => u.cefr === activeBiomeFilter)
      : track.units;

  const isUnitUnlocked = (unit) => {
    if (unlockAll) return true;
    const globalIdx = track.units.findIndex((u) => u.id === unit.id);
    if (globalIdx <= 0) return true;

    if (track.hasCefrBiomes) {
      const sameLevelUnits = track.units.filter((u) => u.cefr === unit.cefr);
      const idxInLevel = sameLevelUnits.findIndex((u) => u.id === unit.id);
      if (idxInLevel === 0) return true;
      const prevInLevel = sameLevelUnits[idxInLevel - 1];
      return Boolean(trackProgress[prevInLevel.id]?.completed);
    }

    const prevUnit = track.units[globalIdx - 1];
    return Boolean(trackProgress[prevUnit.id]?.completed);
  };

  const firstPendingVisible = visibleUnits.find(
    (u) => isUnitUnlocked(u) && !trackProgress[u.id]?.completed
  );
  const recommendedUnit =
    firstPendingVisible || visibleUnits[0] || track.units[0];

  const completedCount = track.units.filter(
    (u) => trackProgress[u.id]?.completed
  ).length;
  const trackPct = Math.round(
    (completedCount / Math.max(1, track.units.length)) * 100
  );
  const totalStars = track.units.reduce(
    (acc, u) => acc + (trackProgress[u.id]?.stars || 0),
    0
  );
  const maxStars = track.units.length * 3;

  const activeBiomeMeta = CEFR_BIOMES_MAP[activeBiomeFilter] || null;
  const missionSectionNumber = track.hasCefrBiomes ? '03' : '02';
  const tutorSectionNumber = track.hasCefrBiomes ? '04' : '03';

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-5 sm:pt-7 pb-24 lg:pb-12 space-y-12 sm:space-y-14">
      {/* ====================================================================
       * 01. PRESERVED EMBEDDED 16-BIT CONSOLE HERO STAGE (100% Intact!)
       * ================================================================== */}
      <section className="space-y-4">
        {/* Subtle Architectural Index Strip Framing the Preserved Console */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-rule-subtle font-mono text-[10px] font-bold uppercase tracking-[0.14em] ink-muted">
          <div className="flex items-center gap-2">
            <span className="tm-live-dot" aria-hidden="true" />
            <span>01 / CONSOLE_TRILHA_ATIVA</span>
          </div>
          <span className="tabular-nums">
            TRILHA 0{track.slotNumber} // {track.badge} // {completedCount}/
            {track.units.length} CONCLUÍDAS
          </span>
        </div>

        {/* Preserved 16-Bit Hero Console Screen (Exact layout, bezel, palette & controls) */}
        <div className="console-screen p-5 sm:p-8 lg:p-10">
          {/* Embedded Pixel-Perfect 16-Bit Biome Vista */}
          <TerrariaBackground theme={theme} biome={visualBiome} />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: Editorial Display Headline + Dual 3D Arcade CTAs */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="eyebrow-tag text-[#FFC421]">
                  <span className="inline-block w-2.5 h-2.5 bg-[#FFC421]" />
                  <span>
                    0{track.slotNumber} • {track.shortName} • {track.badge}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => setShowSourcesTooltip((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] font-mono text-[10px] font-bold uppercase tracking-wider bg-[#141D47]/90 border border-[#9BB0E0]/35 text-[#EDF2FF] hover:border-[#FFC421] hover:text-[#FFC421] transition-colors cursor-pointer"
                  aria-expanded={showSourcesTooltip}
                >
                  <PixelHelp size={12} />
                  <span>Fontes CEFR</span>
                </button>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-white leading-[1.04] tracking-[-0.03em]">
                  {track.name}
                </h1>
                <p className="font-study text-sm sm:text-base lg:text-[17px] text-[#D7E2FA] leading-relaxed max-w-2xl">
                  {track.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {recommendedUnit && (
                  <button
                    type="button"
                    onClick={() => onStartUnit(recommendedUnit, 'guide')}
                    className="btn-arcade btn-gold px-5 py-3 text-xs sm:text-[13px]"
                  >
                    <PixelPlay size={14} />
                    <span>
                      {completedCount > 0
                        ? `Continuar Missão #${recommendedUnit.unitNumber}`
                        : `Começar Missão #${recommendedUnit.unitNumber}`}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onOpenAiTutor('practice')}
                  className="btn-arcade btn-console-ghost px-4 py-3 text-xs sm:text-[13px]"
                >
                  <PixelGuideNPC size={18} />
                  <span>Praticar Frase (IA)</span>
                </button>
              </div>
            </div>

            {/* Right: Console Telemetry HUD Card */}
            <div className="lg:col-span-4">
              <div className="console-hud-pill p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-[10px] bg-[#141D47] border-2 border-[#3C55A3] flex items-center justify-center shrink-0">
                      <TrackHeroSprite icon={track.icon} size={30} />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#9BB0E0]">
                        Progresso
                      </p>
                      <p className="font-display text-2xl font-extrabold text-white tabular-nums leading-none mt-1">
                        {trackPct}%
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-[8px] bg-[#141D47] border border-[#9BB0E0]/30 text-[#FFC421] tabular-nums">
                    {track.units.length} missões
                  </span>
                </div>

                {/* Segmented Pixel-Tick Progress Bar */}
                <div className="h-3.5 w-full seg-track">
                  <div
                    className={`seg-fill transition-all duration-300 ${track.accent.barClass}`}
                    style={{
                      width: `${Math.max(trackPct, completedCount > 0 ? 5 : 0)}%`,
                    }}
                  />
                </div>

                {/* Mini Stat Row */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-[10px] bg-[#141D47]/80 border border-[#9BB0E0]/20 px-3 py-2 flex items-center gap-2">
                    <PixelChest size={20} state="opened" />
                    <div className="leading-tight">
                      <p className="font-mono text-[9px] uppercase text-[#9BB0E0]">
                        Baús
                      </p>
                      <p className="font-mono text-xs font-bold text-white tabular-nums">
                        {completedCount}/{track.units.length}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[10px] bg-[#141D47]/80 border border-[#9BB0E0]/20 px-3 py-2 flex items-center gap-2">
                    <PixelStar size={18} filled />
                    <div className="leading-tight">
                      <p className="font-mono text-[9px] uppercase text-[#9BB0E0]">
                        Estrelas
                      </p>
                      <p className="font-mono text-xs font-bold text-[#FFC421] tabular-nums">
                        {totalStars}/{maxStars}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Mode Switches */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onToggleHearts}
                    className="px-2.5 py-2 rounded-[8px] border border-[#9BB0E0]/30 bg-[#141D47] hover:border-[#FFC421] font-mono text-[10px] font-bold uppercase text-[#EDF2FF] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <PixelHeart
                      size={14}
                      variant={heartsEnabled ? 'full' : 'infinite'}
                    />
                    <span>{heartsEnabled ? '5 Vidas' : 'Livre ∞'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleUnlockAll}
                    className={`px-2.5 py-2 rounded-[8px] border font-mono text-[10px] font-bold uppercase inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      unlockAll
                        ? 'border-[#22A046] bg-[#123820] text-[#8EF0AA]'
                        : 'border-[#9BB0E0]/30 bg-[#141D47] hover:border-[#FFC421] text-[#EDF2FF]'
                    }`}
                  >
                    {unlockAll ? (
                      <>
                        <PixelUnlock size={13} />
                        <span>Liberado</span>
                      </>
                    ) : (
                      <>
                        <PixelLock size={13} />
                        <span>Destrancar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable CEFR Sources Architectural Drawer */}
        {showSourcesTooltip && track.sourcesInfo && (
          <div className="tm-frame p-5 sm:p-6 animate-pop-in space-y-4">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-rule-subtle">
              <p className="eyebrow-tag ink-main">
                <span className="tm-live-dot" aria-hidden="true" />
                <span>{track.sourcesInfo.title}</span>
              </p>
              <button
                type="button"
                onClick={() => setShowSourcesTooltip(false)}
                className="tm-btn-ghost w-7 h-7"
                aria-label="Fechar fontes"
              >
                <PixelClose size={12} />
              </button>
            </div>
            <p className="font-study text-sm ink-body leading-relaxed">
              {track.sourcesInfo.summary}
            </p>
            <ul className="tm-matrix-subtle grid-cols-1 sm:grid-cols-2 font-study text-sm">
              {track.sourcesInfo.sources.map((src, idx) => (
                <li
                  key={src}
                  className="tm-matrix-cell px-4 py-3 flex items-center gap-3"
                >
                  <span className="font-mono text-[11px] font-bold ink-soft tabular-nums">
                    [0{idx + 1}]
                  </span>
                  <span className="ink-main">{src}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* ====================================================================
       * 02. CEFR BIOME INDEX MATRIX (Shared-Border 1px Tabs + Polarity Flip)
       * ================================================================== */}
      {track.hasCefrBiomes && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-rule">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] ink-muted">
                02 / BIOMAS_CEFR
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight ink-main">
                Selecione seu nível de exploração
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onSelectBiome(track.id, 'ALL')}
              className={`px-4 py-2 text-xs self-start sm:self-auto ${
                activeBiomeFilter === 'ALL' ? 'tm-btn-solid' : 'tm-btn'
              }`}
            >
              <span>[TODOS] A1–B2</span>
            </button>
          </div>

          <div className="tm-matrix grid-cols-2 lg:grid-cols-4">
            {CEFR_BIOMES.map((biome) => {
              const biomeUnits = track.units.filter((u) => u.cefr === biome.id);
              const biomeDone = biomeUnits.filter(
                (u) => trackProgress[u.id]?.completed
              ).length;
              const biomePct = Math.round(
                (biomeDone / Math.max(1, biomeUnits.length)) * 100
              );
              const isSelected = activeBiomeFilter === biome.id;

              return (
                <button
                  key={biome.id}
                  type="button"
                  onClick={() => onSelectBiome(track.id, biome.id)}
                  className={`relative text-left p-4 sm:p-5 flex flex-col justify-between gap-4 cursor-pointer transition-colors duration-120 ${
                    isSelected
                      ? 'bg-[var(--rf-invert-bg)] text-[var(--rf-invert-ink)]'
                      : 'bg-[var(--rf-card)] ink-main hover:bg-[var(--rf-card-hover)]'
                  }`}
                >
                  {/* Surgical 3px CEFR Color Accent Line */}
                  <span
                    className="absolute top-0 inset-x-0 h-[3px]"
                    style={{ backgroundColor: biome.accentHex }}
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="w-9 h-9 bg-[#0A0F29] border border-rule flex items-center justify-center shrink-0">
                      <PixelBiomeIcon biome={biome.id} size={22} />
                    </div>
                    <span
                      className={`font-mono text-xs font-bold uppercase tracking-[0.1em] px-2 py-0.5 border ${
                        isSelected
                          ? 'border-current'
                          : 'border-rule-subtle opacity-85'
                      }`}
                    >
                      [{biome.id}]
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div>
                      <p className="font-display text-lg sm:text-xl font-extrabold leading-tight">
                        {biome.name}
                      </p>
                      <p className="font-mono text-[11px] opacity-75 mt-0.5 tabular-nums">
                        {biomeDone}/{biomeUnits.length} concluídas
                      </p>
                    </div>
                    <div className="h-1.5 w-full bg-black/20 dark:bg-white/15 overflow-hidden">
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${biomePct}%`,
                          backgroundColor: biome.accentHex,
                        }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {activeBiomeMeta && (
            <div className="tm-callout px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <PixelBiomeIcon biome={activeBiomeMeta.id} size={18} />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] ink-main">
                  [{activeBiomeMeta.id}] {activeBiomeMeta.cefrTitle} //{' '}
                  {activeBiomeMeta.name}
                </span>
              </div>
              <span className="font-study text-sm ink-muted">
                {activeBiomeMeta.description}
              </span>
            </div>
          )}
        </section>
      )}

      {/* ====================================================================
       * 03. ARCHITECTURAL MISSION DIRECTORY (Shared-Border 1px Matrix)
       * ================================================================== */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-rule">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] ink-muted">
              {missionSectionNumber} / MAPA_DE_MISSÕES
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight ink-main">
              Diretório de Unidades
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.1em] ink-muted tabular-nums">
            EXIBINDO {String(visibleUnits.length).padStart(2, '0')} DE{' '}
            {String(track.units.length).padStart(2, '0')} MISSÕES
          </p>
        </div>

        <div className="tm-matrix grid-cols-1 md:grid-cols-2">
          {visibleUnits.map((unit) => {
            const record = trackProgress[unit.id];
            const completed = Boolean(record?.completed);
            const unlocked = isUnitUnlocked(unit);
            const isNext =
              unlocked && recommendedUnit?.id === unit.id && !completed;
            const biomeInfo = CEFR_BIOMES_MAP[unit.cefr] || CEFR_BIOMES[0];
            const indexLabel = String(unit.unitNumber).padStart(2, '0');

            return (
              <article
                key={unit.id}
                className={`tm-matrix-cell flex flex-col justify-between ${
                  !unlocked ? 'opacity-65' : ''
                }`}
              >
                {/* Top Ledger Metadata Bar */}
                <div className="px-5 py-3 border-b border-rule-subtle flex items-center justify-between gap-2 bg-[var(--rf-card-sub)]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-sm font-bold ink-main tabular-nums tracking-tight">
                      [{indexLabel}]
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] ink-muted">
                      <span
                        className="inline-block w-2 h-2 shrink-0"
                        style={{ backgroundColor: biomeInfo.accentHex }}
                      />
                      <span>
                        {unit.cefr || unit.level} • {unit.biome || 'Floresta'}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#B46900] dark:text-[#FFC421] tabular-nums">
                      <PixelXpStar size={13} />+{unit.xpReward}
                    </span>
                  </div>

                  {/* Crisp Monospace Status Indicator */}
                  <div className="shrink-0">
                    {completed ? (
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 bg-[#16A34A] text-[#0A0A0A]">
                        ✓ CONCLUÍDA
                      </span>
                    ) : isNext ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 bg-[#FFC421] text-[#0A0A0A]">
                        <span className="w-1.5 h-1.5 bg-[#0A0A0A]" />
                        <span>PRÓXIMA</span>
                      </span>
                    ) : !unlocked ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] ink-soft">
                        <PixelLock size={11} />
                        <span>BLOQUEADA</span>
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] ink-soft">
                        DISPONÍVEL
                      </span>
                    )}
                  </div>
                </div>

                {/* Main Mission Body */}
                <div className="p-5 sm:p-6 flex-1 flex items-start gap-4">
                  {/* Miniature 16-bit Chest Pedestal + Stars */}
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (unlocked) {
                          setLockedNoticeId(null);
                          onStartUnit(unit, 'guide');
                        } else {
                          setLockedNoticeId(unit.id);
                        }
                      }}
                      aria-label={`Unidade ${unit.unitNumber}: ${unit.title}`}
                      className={`w-14 h-14 bg-[#0A0F29] border flex items-center justify-center cursor-pointer transition-colors duration-120 ${
                        completed || isNext
                          ? 'border-[#FFC421]'
                          : 'border-rule hover:border-rule-strong'
                      }`}
                    >
                      <PixelChest
                        size={36}
                        state={
                          completed
                            ? 'opened'
                            : unlocked
                            ? 'unlocked'
                            : 'locked'
                        }
                        accent={biomeInfo.accentHex}
                      />
                    </button>

                    <div className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-[#0A0F29] border border-rule-subtle">
                      {[1, 2, 3].map((starNum) => (
                        <PixelStar
                          key={starNum}
                          size={12}
                          filled={(record?.stars || 0) >= starNum}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Clean Editorial Copy */}
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight ink-main leading-snug">
                      {unit.title}
                    </h3>
                    <p className="font-study text-sm ink-muted leading-relaxed">
                      {unit.subtitle}
                    </p>

                    {(unit.source || record?.bestAccuracy != null) && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1.5 font-mono text-[10px] uppercase tracking-wider">
                        {unit.source && (
                          <span className="ink-soft">{unit.source}</span>
                        )}
                        {record?.bestAccuracy != null && (
                          <span className="text-[#15803D] dark:text-[#86EFAC] font-bold">
                            PRECISÃO {record.bestAccuracy}%
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Flush Bottom Action Rail (Binary Polarity Flip) */}
                {unlocked ? (
                  <div className="grid grid-cols-12 border-t border-rule-subtle divide-x divide-[var(--rf-rule-subtle)]">
                    <button
                      type="button"
                      onClick={() => onStartUnit(unit, 'guide')}
                      className={`col-span-7 py-3 px-4 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-120 cursor-pointer ${
                        isNext
                          ? 'bg-[var(--rf-invert-bg)] text-[var(--rf-invert-ink)] hover:bg-[#FFC421] hover:text-[#0A0A0A]'
                          : 'bg-transparent ink-main hover:bg-[var(--rf-invert-bg)] hover:text-[var(--rf-invert-ink)]'
                      }`}
                    >
                      <span>
                        {completed ? 'Revisar Guia' : 'Guia + Prática'}
                      </span>
                      <span aria-hidden="true">→</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onStartUnit(unit, 'practice')}
                      className="col-span-5 py-3 px-4 flex items-center justify-between font-mono text-xs font-semibold uppercase tracking-[0.08em] ink-muted hover:bg-[var(--rf-invert-bg)] hover:text-[var(--rf-invert-ink)] transition-colors duration-120 cursor-pointer"
                      title="Ir direto para os exercícios"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <PixelSword size={14} />
                        <span>Lutar</span>
                      </span>
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                ) : (
                  <div className="px-5 py-3 border-t border-rule-subtle flex items-center justify-between gap-2 font-mono text-[11px] ink-soft">
                    <span className="truncate">
                      {lockedNoticeId === unit.id
                        ? 'Conclua o baú anterior ou ative Modo Livre.'
                        : 'Conclua a missão anterior para destrancar'}
                    </span>
                    {lockedNoticeId === unit.id && (
                      <button
                        type="button"
                        onClick={onToggleUnlockAll}
                        className="shrink-0 font-bold uppercase ink-crimson hover:underline cursor-pointer"
                      >
                        Liberar ↗
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
       * 04. DRAMATIC POLARITY-INVERTED NPC GUIA SECTION (Textmode Signature)
       * ================================================================== */}
      <section className="tm-inverted p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 border border-current bg-[#0A0F29] flex items-center justify-center shrink-0">
              <PixelGuideNPC size={48} />
            </div>
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] opacity-80">
                <span className="inline-block w-2 h-2 bg-[#B11226]" />
                <span>
                  {tutorSectionNumber} / NPC_GUIA_IA •{' '}
                  {hasApiKey ? 'GEMINI API ATIVA' : 'MODO LOCAL INTELIGENTE'}
                </span>
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                Treine frases reais com correção instantânea
              </h3>
              <p className="font-study text-sm sm:text-base opacity-80 max-w-xl leading-relaxed">
                Peça +3 exemplos com áudio en-US ou escreva sua própria frase para receber explicação direta em português e a versão mais natural.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => onOpenAiTutor('practice')}
              className="flex-1 lg:flex-none tm-btn-on-invert-solid px-5 py-3 text-xs"
            >
              <span>Praticar Frase</span>
              <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenAiTutor('chat')}
              className="flex-1 lg:flex-none tm-btn-on-invert-outline px-5 py-3 text-xs"
            >
              <span>Abrir Chat</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
