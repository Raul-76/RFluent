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
  PixelArrowRight,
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
  theme = 'light',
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

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-6 sm:pt-8 pb-28 lg:pb-16 space-y-10 sm:space-y-12">
      {/* ====================================================================
       * 01. EMBEDDED 16-BIT CONSOLE HERO STAGE (Live Biome Parallax Inside!)
       * ================================================================== */}
      <section className="space-y-4">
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

        {/* Expandable CEFR Sources Editorial Drawer */}
        {showSourcesTooltip && track.sourcesInfo && (
          <div className="studio-card p-5 sm:p-6 animate-pop-in">
            <div className="flex items-start justify-between gap-3 mb-2">
              <p className="eyebrow-tag ink-main">
                <span className="inline-block w-2 h-2 bg-[#FFC421] border border-[#0F172E]" />
                <span>{track.sourcesInfo.title}</span>
              </p>
              <button
                type="button"
                onClick={() => setShowSourcesTooltip(false)}
                className="ink-soft hover:ink-main p-1 cursor-pointer"
                aria-label="Fechar fontes"
              >
                <PixelClose size={14} />
              </button>
            </div>
            <p className="font-study text-sm ink-muted leading-relaxed mb-3">
              {track.sourcesInfo.summary}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-study text-sm ink-main">
              {track.sourcesInfo.sources.map((src) => (
                <li
                  key={src}
                  className="studio-subcard px-3.5 py-2 flex items-center gap-2"
                >
                  <span className="inline-block w-2 h-2 bg-[#FFC421] border border-[#0F172E] shrink-0" />
                  <span>{src}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* ====================================================================
       * 02. CEFR REALM / BIOME SELECTOR (Neo-Brutalist Cards on Paper)
       * ================================================================== */}
      {track.hasCefrBiomes && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="eyebrow-tag ink-soft mb-1.5">
                <span className="inline-block w-2.5 h-2.5 bg-[#1C84D6] border border-[#0F172E]" />
                <span>02 • Biomas CEFR (A1–B2)</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight ink-main">
                Escolha seu nível de exploração
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onSelectBiome(track.id, 'ALL')}
              className={`btn-tactile px-4 py-2 text-xs self-start sm:self-auto ${
                activeBiomeFilter === 'ALL' ? 'btn-ink' : 'btn-paper'
              }`}
            >
              Ver todos (A1–B2)
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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
                  className={`text-left overflow-hidden cursor-pointer ${
                    isSelected ? 'studio-slot studio-slot-active' : 'studio-slot'
                  }`}
                >
                  {/* Color-Blocked Dot-Pattern Top Strip */}
                  <div
                    className={`px-3.5 py-3 bg-dot-header border-b-2 border-[#0F172E] dark:border-[#2D3F80] flex items-center justify-between gap-2 ${biome.headerTintClass}`}
                  >
                    <div className="w-10 h-10 rounded-[10px] bg-[#0A0F29] border-2 border-[#0F172E] flex items-center justify-center shrink-0">
                      <PixelBiomeIcon biome={biome.id} size={24} />
                    </div>
                    <span
                      className={`pixel-chip px-2 py-0.5 text-[10px] ${biome.badgeClass}`}
                    >
                      {biome.id}
                    </span>
                  </div>

                  {/* Clean Paper Body */}
                  <div className="p-3.5 space-y-2.5">
                    <div>
                      <p className="font-display text-lg font-extrabold ink-main leading-tight">
                        {biome.name}
                      </p>
                      <p className="font-mono text-[11px] font-bold ink-soft mt-0.5 tabular-nums">
                        {biomeDone}/{biomeUnits.length} concluídas
                      </p>
                    </div>
                    <div className="h-2.5 w-full seg-track">
                      <div
                        className={`seg-fill transition-all duration-300 ${biome.barClass}`}
                        style={{ width: `${biomePct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {activeBiomeMeta && (
            <div className="studio-callout px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <PixelBiomeIcon biome={activeBiomeMeta.id} size={20} />
                <span className="font-mono text-xs font-bold uppercase tracking-wider ink-main">
                  {activeBiomeMeta.cefrTitle} • {activeBiomeMeta.name}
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
       * 03. WORLD-MAP MISSION GRID (Tactile Neo-Brutalist Level Cards)
       * ================================================================== */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="eyebrow-tag ink-soft mb-1.5">
              <span
                className="inline-block w-2.5 h-2.5 border border-[#0F172E]"
                style={{ backgroundColor: track.accent.hex }}
              />
              <span>
                {track.hasCefrBiomes ? '03' : '02'} • Mapa de Missões
              </span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight ink-main">
              Fases da Trilha
            </h2>
          </div>

          <p className="font-mono text-xs font-bold uppercase tracking-wider ink-soft tabular-nums">
            Exibindo {visibleUnits.length} de {track.units.length} unidades
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleUnits.map((unit) => {
            const record = trackProgress[unit.id];
            const completed = Boolean(record?.completed);
            const unlocked = isUnitUnlocked(unit);
            const isNext =
              unlocked && recommendedUnit?.id === unit.id && !completed;
            const biomeInfo = CEFR_BIOMES_MAP[unit.cefr] || CEFR_BIOMES[0];

            return (
              <article
                key={unit.id}
                className={`studio-card overflow-hidden flex flex-col justify-between ${
                  unlocked
                    ? isNext
                      ? 'studio-card-hover ring-4 ring-[#FFC421]/60'
                      : 'studio-card-hover'
                    : 'opacity-80'
                }`}
              >
                {/* Color-Blocked Dot-Pattern Level Header */}
                <div
                  className={`px-5 py-4 bg-dot-header border-b-[2.5px] border-[#0F172E] dark:border-[#2D3F80] flex items-center justify-between gap-3 ${biomeInfo.headerTintClass}`}
                >
                  <div className="flex items-center gap-3.5">
                    {/* Miniature Dark Console Chest Pedestal */}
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
                      className={`w-14 h-14 rounded-[12px] bg-[#0A0F29] border-2 flex items-center justify-center shrink-0 transition-transform hover:scale-105 cursor-pointer ${
                        completed || isNext
                          ? 'border-[#FFC421] shadow-[0_0_0_2px_#0F172E]'
                          : 'border-[#0F172E]'
                      }`}
                    >
                      <PixelChest
                        size={38}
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

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="pixel-chip px-2 py-0.5 text-[10px] bg-[#0F172E] text-white">
                          #{String(unit.unitNumber).padStart(2, '0')}
                        </span>
                        <span
                          className={`pixel-chip px-2 py-0.5 text-[10px] ${biomeInfo.badgeClass}`}
                        >
                          {unit.cefr || unit.level} •{' '}
                          {unit.biome || 'Floresta'}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <div className="inline-flex items-center gap-0.5 bg-[#0A0F29] px-1.5 py-0.5 rounded-[6px] border border-[#0F172E]">
                          {[1, 2, 3].map((starNum) => (
                            <PixelStar
                              key={starNum}
                              size={13}
                              filled={(record?.stars || 0) >= starNum}
                            />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold ink-main tabular-nums">
                          <PixelXpStar size={14} />+{unit.xpReward}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status Stamp */}
                  <div className="shrink-0">
                    {completed ? (
                      <span className="stamp-clear px-2.5 py-1">
                        CONCLUÍDA
                      </span>
                    ) : isNext ? (
                      <span className="pixel-chip px-2.5 py-1 text-[10px] bg-[#FFC421] text-[#0F172E] animate-pixel-bob">
                        ★ PRÓXIMA
                      </span>
                    ) : !unlocked ? (
                      <span className="pixel-chip px-2 py-1 text-[10px] bg-white/80 dark:bg-[#0B1026] ink-soft">
                        <PixelLock size={12} />
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Clean Editorial Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-extrabold tracking-tight ink-main leading-snug">
                      {unit.title}
                    </h3>
                    <p className="font-study text-sm ink-muted leading-relaxed">
                      {unit.subtitle}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {unit.source && (
                        <span className="font-mono text-[11px] ink-soft">
                          {unit.source}
                        </span>
                      )}
                      {record?.bestAccuracy != null && (
                        <span className="pixel-chip px-2 py-0.5 text-[10px] bg-[#E2F9E8] dark:bg-[#10381F] text-[#167A34] dark:text-[#8EF0AA]">
                          Precisão: {record.bestAccuracy}%
                        </span>
                      )}
                    </div>
                  </div>

                  {unlocked ? (
                    <div className="flex items-center gap-2.5 pt-2 border-t border-soft">
                      <button
                        type="button"
                        onClick={() => onStartUnit(unit, 'guide')}
                        className={`flex-1 btn-tactile py-2.5 px-4 text-xs ${track.accent.btnClass}`}
                      >
                        <span>
                          {completed ? 'Revisar Guia' : 'Guia + Prática'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartUnit(unit, 'practice')}
                        className="btn-tactile btn-paper py-2.5 px-3.5 text-xs"
                        title="Ir direto para os exercícios"
                      >
                        <PixelSword size={15} />
                        <span>Lutar</span>
                        <PixelArrowRight size={13} />
                      </button>
                    </div>
                  ) : (
                    <div className="pt-3 border-t border-soft flex items-center justify-between gap-2 font-study text-xs ink-soft">
                      <span>
                        {lockedNoticeId === unit.id
                          ? 'Conclua o baú anterior ou ative o Modo Livre.'
                          : 'Conclua a missão anterior para destrancar'}
                      </span>
                      {lockedNoticeId === unit.id && (
                        <button
                          type="button"
                          onClick={onToggleUnlockAll}
                          className="shrink-0 font-mono text-[11px] font-bold uppercase text-[#1C84D6] dark:text-[#FFC421] underline cursor-pointer"
                        >
                          Liberar
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
       * 04. NPC GUIA CONSOLE INVITATION STRIP
       * ================================================================== */}
      <section className="console-screen p-6 sm:p-7">
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-[14px] border-2 border-[#FFC421] bg-[#141D47] flex items-center justify-center shrink-0">
              <PixelGuideNPC size={50} />
            </div>
            <div className="space-y-1">
              <p className="eyebrow-tag text-[#FFC421]">
                <span
                  className={`inline-block w-2 h-2 ${
                    hasApiKey ? 'bg-[#22A046]' : 'bg-[#FFC421]'
                  }`}
                />
                <span>
                  NPC Guia •{' '}
                  {hasApiKey ? 'Gemini API Ativa' : 'Modo Local Inteligente'}
                </span>
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Treine frases reais com correção instantânea
              </h3>
              <p className="font-study text-sm text-[#B8C7EB] max-w-xl">
                Peça +3 exemplos com áudio en-US ou escreva sua própria frase para receber explicação em português e versão natural.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onOpenAiTutor('practice')}
              className="flex-1 sm:flex-none btn-arcade btn-gold px-4 py-2.5 text-xs"
            >
              Praticar Frase
            </button>
            <button
              type="button"
              onClick={() => onOpenAiTutor('chat')}
              className="flex-1 sm:flex-none btn-arcade btn-console-ghost px-4 py-2.5 text-xs"
            >
              Abrir Chat
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
