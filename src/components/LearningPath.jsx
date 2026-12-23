import React, { useState } from 'react';
import { CEFR_BIOMES, CEFR_BIOMES_MAP } from '../data/tracks';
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

function TrackHeroSprite({ icon }) {
  if (icon === 'scroll') return <PixelScroll size={40} />;
  if (icon === 'potion') return <PixelPotion size={40} />;
  return <PixelSpellbook size={40} />;
}

export default function LearningPath({
  track,
  selectedBiome,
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
    <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-6 pb-28 lg:pb-14 space-y-6">
      {/* 1. ORNATE CARVED-OAK & PARCHMENT GUILD QUEST BOARD (HERO) */}
      <section className="rpg-board p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Left: Track Emblem Pedestal + Title & Description */}
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rpg-pedestal flex items-center justify-center shrink-0">
              <TrackHeroSprite icon={track.icon} />
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`pixel-badge px-2.5 py-1 text-[11px] ${track.accent.badgeClass}`}
                >
                  {track.badge}
                </span>
                <span className="pixel-badge px-2.5 py-1 text-[11px] bg-[#3b1c0c] text-[#ffe04d]">
                  {track.units.length} Missões
                </span>
                <button
                  type="button"
                  onClick={() => setShowSourcesTooltip((v) => !v)}
                  className="pixel-badge px-2.5 py-1 text-[11px] bg-[#24397c] text-[#fff4d4] hover:bg-[#ffc421] hover:text-[#1a0c05] transition-colors cursor-pointer"
                  title="Ver fontes linguísticas oficiais (CEFR)"
                  aria-expanded={showSourcesTooltip}
                >
                  <PixelHelp size={13} />
                  <span>Fontes CEFR</span>
                </button>
              </div>

              <h1 className="font-pixel text-sm sm:text-base lg:text-lg rpg-title leading-relaxed">
                {track.name}
              </h1>
              <p className="font-study text-sm rpg-muted leading-relaxed max-w-2xl">
                {track.description}
              </p>
            </div>
          </div>

          {/* Right: Primary Quest CTA */}
          <div className="flex flex-wrap sm:flex-nowrap lg:flex-col items-stretch gap-2.5 shrink-0">
            {recommendedUnit && (
              <button
                type="button"
                onClick={() => onStartUnit(recommendedUnit, 'guide')}
                className="pixel-btn pixel-btn-gold px-5 py-3 text-xs flex-1 lg:flex-none"
              >
                <PixelPlay size={15} />
                <span>
                  {completedCount > 0
                    ? `Continuar #${recommendedUnit.unitNumber}`
                    : `Iniciar Missão #${recommendedUnit.unitNumber}`}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenAiTutor('practice')}
              className="pixel-btn pixel-btn-wood px-4 py-2.5 text-[11px] flex-1 lg:flex-none"
            >
              <PixelGuideNPC size={18} />
              <span>Praticar Frase (IA)</span>
            </button>
          </div>
        </div>

        {/* Expandable Source Transparency Callout */}
        {showSourcesTooltip && track.sourcesInfo && (
          <div className="rpg-callout p-4 animate-pop-in">
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="font-pixelUi text-xs rpg-title">
                {track.sourcesInfo.title}
              </p>
              <button
                type="button"
                onClick={() => setShowSourcesTooltip(false)}
                className="rpg-muted hover:opacity-100 p-0.5"
                aria-label="Fechar fontes"
              >
                <PixelClose size={14} />
              </button>
            </div>
            <p className="font-study text-xs sm:text-sm rpg-muted leading-relaxed mb-2.5">
              {track.sourcesInfo.summary}
            </p>
            <ul className="space-y-1.5 font-study text-xs sm:text-sm rpg-text">
              {track.sourcesInfo.sources.map((src) => (
                <li key={src} className="flex items-start gap-2">
                  <span className="text-[#c97e0e] dark:text-[#ffc421] font-bold">
                    ▪
                  </span>
                  <span>{src}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Mastery Progress Bar + Adventure Controls */}
        <div className="pt-4 border-t-2 rpg-divider space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rpg-inset px-3 py-1.5 inline-flex items-center gap-2 font-pixelUi text-[11px] rpg-text">
                <PixelChest size={18} state="opened" />
                <span>
                  {completedCount}/{track.units.length} baús ({trackPct}%)
                </span>
              </span>
              <span className="rpg-inset px-3 py-1.5 inline-flex items-center gap-2 font-pixelUi text-[11px] rpg-title">
                <PixelStar size={16} filled />
                <span>
                  {totalStars}/{maxStars} estrelas
                </span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleHearts}
                className="pixel-btn pixel-btn-slate px-3 py-1.5 text-[11px]"
              >
                <PixelHeart
                  size={15}
                  variant={heartsEnabled ? 'full' : 'infinite'}
                />
                <span>
                  {heartsEnabled ? 'Vidas: 5 ♥' : 'Estudo Livre: ∞'}
                </span>
              </button>

              <button
                type="button"
                onClick={onToggleUnlockAll}
                className={`pixel-btn px-3 py-1.5 text-[11px] ${
                  unlockAll ? 'pixel-btn-green' : 'pixel-btn-wood'
                }`}
              >
                {unlockAll ? (
                  <>
                    <PixelUnlock size={14} />
                    <span>Modo Livre: ON</span>
                  </>
                ) : (
                  <>
                    <PixelLock size={14} />
                    <span>Destrancar Todos</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="h-4 w-full pixel-progress-track overflow-hidden p-[2px]">
            <div
              className={`h-full transition-all duration-300 pixel-progress-fill ${track.accent.barClass}`}
              style={{ width: `${Math.max(trackPct, completedCount > 0 ? 4 : 0)}%` }}
            />
          </div>

          {track.hasCefrBiomes && (
            <p className="font-study text-xs rpg-soft">
              Nivelamento oficial{' '}
              <strong className="rpg-title">CEFR (A1–B2)</strong>:{' '}
              {track.id === 'words'
                ? 'Oxford 3000™ / Oxford 5000™ & Cambridge EVP.'
                : 'Cambridge EVP, Oxford Phrasal Verbs & PHaVE List.'}
            </p>
          )}
        </div>
      </section>

      {/* 2. CEFR REALM SELECTOR BOARD (Words & Phrasal Verbs) */}
      {track.hasCefrBiomes && (
        <section className="rpg-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-pixelUi text-xs sm:text-sm rpg-title">
              Escolha o Reino / Bioma (Nível CEFR)
            </h2>
            <button
              type="button"
              onClick={() => onSelectBiome(track.id, 'ALL')}
              className={`pixel-badge px-3 py-1 text-[11px] cursor-pointer transition-colors ${
                activeBiomeFilter === 'ALL'
                  ? 'bg-[#ffc421] text-[#1a0c05]'
                  : 'bg-[#3b1c0c] dark:bg-[#162354] text-[#fff4d4] hover:bg-[#ffc421] hover:text-[#1a0c05]'
              }`}
            >
              Ver todos (A1–B2)
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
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
                  className={`p-3.5 text-left space-y-2 ${
                    isSelected ? 'rpg-slot rpg-slot-active' : 'rpg-slot'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="w-10 h-10 rpg-pedestal flex items-center justify-center">
                      <PixelBiomeIcon biome={biome.id} size={24} />
                    </div>
                    <span
                      className={`pixel-badge px-2 py-0.5 text-[10px] ${biome.badgeClass}`}
                    >
                      {biome.id}
                    </span>
                  </div>

                  <div>
                    <p
                      className={`font-pixelUi text-xs font-bold ${
                        isSelected ? 'rpg-title' : 'rpg-text'
                      }`}
                    >
                      {biome.name}
                    </p>
                    <p className="font-study text-xs rpg-muted mt-0.5">
                      {biomeDone}/{biomeUnits.length} baús
                    </p>
                  </div>

                  <div className="h-2.5 w-full pixel-progress-track overflow-hidden p-[1px]">
                    <div
                      className={`h-full transition-all duration-300 pixel-progress-fill ${biome.barClass}`}
                      style={{ width: `${biomePct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {activeBiomeMeta && (
            <div className="rpg-callout px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <PixelBiomeIcon biome={activeBiomeMeta.id} size={22} />
                <span className="font-pixelUi text-xs rpg-title">
                  {activeBiomeMeta.cefrTitle} • Bioma {activeBiomeMeta.name}
                </span>
              </div>
              <span className="font-study text-xs sm:text-sm rpg-muted">
                {activeBiomeMeta.description}
              </span>
            </div>
          )}
        </section>
      )}

      {/* 3. OVERWORLD 2D COBBLESTONE ADVENTURE TRAIL */}
      <section className="relative py-2">
        {/* Stepped Pixel Cobblestone Trail Spine */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-5 rpg-cobble-path pointer-events-none"
        />

        <div className="space-y-6 relative z-10">
          {visibleUnits.map((unit, idx) => {
            const record = trackProgress[unit.id];
            const completed = Boolean(record?.completed);
            const unlocked = isUnitUnlocked(unit);
            const isNext =
              unlocked && recommendedUnit?.id === unit.id && !completed;
            const biomeInfo = CEFR_BIOMES_MAP[unit.cefr] || CEFR_BIOMES[0];
            const alignRight = idx % 2 === 1;

            return (
              <div
                key={unit.id}
                className="relative flex flex-col md:flex-row items-center"
              >
                {/* Central Cobblestone Waypoint Marker (Desktop) */}
                <div
                  aria-hidden="true"
                  className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-9 h-9 items-center justify-center font-pixelUi text-[11px] font-bold border-[3px] border-[#140905] z-20 ${
                    completed
                      ? 'bg-[#ffc421] text-[#1a0c05] shadow-[inset_2px_2px_0_0_#fff79e]'
                      : unlocked
                      ? 'bg-[#2a9636] text-white shadow-[inset_2px_2px_0_0_#9bf06b]'
                      : 'bg-[#3b1c0c] dark:bg-[#162354] text-[#d4bfa0]'
                  }`}
                >
                  {unit.unitNumber}
                </div>

                {/* Alternating Left/Right Carved-Oak Mission Plaque */}
                <div
                  className={`w-full md:w-[calc(50%-2.25rem)] ${
                    alignRight ? 'md:ml-auto' : 'md:mr-auto'
                  }`}
                >
                  {isNext && (
                    <div className="mb-2 inline-flex animate-pixel-bob">
                      <span className="pixel-badge px-3 py-1 bg-[#ffc421] text-[#1a0c05] text-[10px]">
                        ★ PRÓXIMA MISSÃO • ABRIR BAÚ!
                      </span>
                    </div>
                  )}

                  <article
                    className={`p-4 sm:p-5 transition-transform ${
                      unlocked
                        ? isNext
                          ? 'rpg-board'
                          : 'rpg-card'
                        : 'rpg-card opacity-80'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-4">
                      {/* Integrated Chest Pedestal + Stars */}
                      <div className="flex sm:flex-col items-center justify-between sm:justify-start gap-2.5 shrink-0">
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
                          className={`relative w-20 h-20 flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:translate-y-1 ${
                            completed || isNext
                              ? 'rpg-pedestal rpg-pedestal-active'
                              : unlocked
                              ? 'rpg-pedestal hover:border-[#ffc421]'
                              : 'rpg-pedestal opacity-65 cursor-not-allowed'
                          }`}
                        >
                          <span className="absolute top-1 left-1.5 font-pixelUi text-[10px] font-bold text-[#ffe04d]">
                            #{unit.unitNumber}
                          </span>
                          <PixelChest
                            size={46}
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

                        <div className="flex items-center gap-1 bg-[#1e1008] dark:bg-[#070d29] px-2 py-1 border-2 border-[#0a0504]">
                          {[1, 2, 3].map((starNum) => (
                            <PixelStar
                              key={starNum}
                              size={15}
                              filled={(record?.stars || 0) >= starNum}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Quest Details */}
                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`pixel-badge px-2 py-0.5 text-[10px] ${biomeInfo.badgeClass}`}
                            >
                              {unit.cefr || unit.level} •{' '}
                              {unit.biome || 'Floresta'}
                            </span>
                            {completed && (
                              <span className="pixel-badge px-2 py-0.5 text-[10px] bg-[#ffc421] text-[#1a0c05]">
                                CONCLUÍDA
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 font-pixelUi text-[11px] font-bold text-[#a35b00] dark:text-[#ffc421]">
                            <PixelXpStar size={15} />+{unit.xpReward}
                          </span>
                        </div>

                        <h3 className="font-retro text-xl font-bold rpg-text leading-snug">
                          {unit.title}
                        </h3>
                        <p className="font-study text-xs sm:text-sm rpg-muted leading-relaxed">
                          {unit.subtitle}
                        </p>

                        {unit.source && (
                          <p className="font-study text-[11px] rpg-soft">
                            Fonte: {unit.source}
                          </p>
                        )}

                        {record?.bestAccuracy != null && (
                          <p className="font-pixelUi text-[11px] text-[#196b2b] dark:text-[#9bf06b]">
                            MELHOR PRECISÃO: {record.bestAccuracy}%
                          </p>
                        )}

                        {unlocked ? (
                          <div className="pt-2 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onStartUnit(unit, 'guide')}
                              className={`flex-1 pixel-btn py-2 px-3 text-[11px] ${track.accent.btnClass}`}
                            >
                              <span>
                                {completed ? 'Revisar Guia' : 'Guia + Prática'}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onStartUnit(unit, 'practice')}
                              className="pixel-btn pixel-btn-wood py-2 px-3 text-[11px]"
                              title="Ir direto para os exercícios"
                            >
                              <PixelSword size={15} />
                              <span>Lutar</span>
                              <PixelArrowRight size={13} />
                            </button>
                          </div>
                        ) : (
                          <div className="pt-2.5 mt-1 border-t-2 rpg-divider font-study text-xs rpg-muted flex items-center justify-between gap-2">
                            <span>
                              {lockedNoticeId === unit.id
                                ? 'Conclua o baú anterior ou ative o Modo Livre!'
                                : 'Conclua o baú anterior para destrancar'}
                            </span>
                            {lockedNoticeId === unit.id && (
                              <button
                                type="button"
                                onClick={onToggleUnlockAll}
                                className="shrink-0 font-pixelUi text-[11px] rpg-title underline"
                              >
                                Liberar
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. NPC GUIA TAVERN BANNER (Clean Bottom Companion Invitation — Zero Overlap!) */}
      <section className="rpg-wood-plate p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 border-[3px] border-[#ffc421] bg-[#18275c] flex items-center justify-center shrink-0">
            <PixelGuideNPC size={46} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-pixelUi text-xs sm:text-sm text-[#ffe04d] pixel-shadow-sm">
                NPC GUIA • TUTOR DE IA CONTEXTUAL
              </h3>
              <span
                className={`w-2.5 h-2.5 border border-[#140905] ${
                  hasApiKey ? 'bg-[#4dbf42]' : 'bg-[#ffc421]'
                }`}
              />
            </div>
            <p className="font-study text-xs sm:text-sm text-[#fff4d4] mt-1 leading-relaxed">
              Dúvidas na lição? Peça +3 exemplos com áudio ou escreva uma frase em inglês para correção instantânea.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onOpenAiTutor('practice')}
            className="flex-1 sm:flex-none pixel-btn pixel-btn-gold px-4 py-2.5 text-[11px]"
          >
            Praticar Frase
          </button>
          <button
            type="button"
            onClick={() => onOpenAiTutor('chat')}
            className="flex-1 sm:flex-none pixel-btn pixel-btn-blue px-4 py-2.5 text-[11px]"
          >
            Abrir Diálogo
          </button>
        </div>
      </section>
    </div>
  );
}
