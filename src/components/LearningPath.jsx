import React, { useState } from 'react';
import { TRACKS, CEFR_BIOMES, CEFR_BIOMES_MAP } from '../data/tracks';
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

const CURVE_OFFSETS = [0, -32, -44, -20, 20, 42, 22, -16, 0];

function TrackHeroSprite({ icon }) {
  if (icon === 'scroll') return <PixelScroll size={36} />;
  if (icon === 'potion') return <PixelPotion size={36} />;
  return <PixelSpellbook size={36} />;
}

export default function LearningPath({
  track,
  selectedBiome,
  onSelectBiome,
  progress,
  unlockAll,
  onToggleUnlockAll,
  onStartUnit,
  onSelectTrack,
  onOpenAiTutor,
  heartsEnabled,
  onToggleHearts,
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
  const totalStars = track.units.reduce(
    (acc, u) => acc + (trackProgress[u.id]?.stars || 0),
    0
  );
  const maxStars = track.units.length * 3;

  const activeBiomeMeta = CEFR_BIOMES_MAP[activeBiomeFilter] || null;

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-5 pb-28 lg:pb-14">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Main Quest Column */}
        <div className="xl:col-span-8 space-y-5">
          {/* Ornate 16-Bit Track Hero Panel */}
          <div className="pixel-panel-ornate p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`pixel-badge px-2.5 py-1 text-[11px] ${track.accent.badgeClass}`}
                  >
                    {track.badge}
                  </span>
                  <span className="pixel-badge px-2.5 py-1 text-[11px] bg-[#0b143b] text-[#ffe04d]">
                    {track.units.length} Missões
                  </span>

                  {/* Source Transparency Tooltip Trigger */}
                  <button
                    type="button"
                    onClick={() => setShowSourcesTooltip((v) => !v)}
                    className="pixel-badge px-2.5 py-1 text-[11px] bg-[#0d163d] text-[#fff4d4] hover:bg-[#ffc421] hover:text-[#050918] transition-colors cursor-pointer"
                    title="Ver fontes linguísticas oficiais (CEFR)"
                    aria-expanded={showSourcesTooltip}
                  >
                    <PixelHelp size={13} />
                    <span>Fontes CEFR</span>
                  </button>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-14 h-14 pixel-panel-deep flex items-center justify-center shrink-0">
                    <TrackHeroSprite icon={track.icon} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-pixel text-sm sm:text-[15px] text-[#ffe04d] pixel-shadow leading-relaxed">
                      {track.name}
                    </h2>
                    <p className="font-study text-sm text-[#e4ecff] mt-1.5 leading-relaxed">
                      {track.description}
                    </p>
                  </div>
                </div>
              </div>

              {recommendedUnit && (
                <button
                  type="button"
                  onClick={() => onStartUnit(recommendedUnit, 'guide')}
                  className="pixel-btn pixel-btn-gold px-4 py-3 text-xs shrink-0"
                >
                  <PixelPlay size={15} />
                  <span>Missão {recommendedUnit.unitNumber}</span>
                </button>
              )}
            </div>

            {/* Expandable Source Transparency Box */}
            {showSourcesTooltip && track.sourcesInfo && (
              <div className="mt-4 pixel-panel-parchment p-4 animate-pop-in">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="font-pixelUi text-xs text-[#ffe04d]">
                    {track.sourcesInfo.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowSourcesTooltip(false)}
                    className="text-[#9db4e8] hover:text-white p-0.5"
                    aria-label="Fechar fontes"
                  >
                    <PixelClose size={14} />
                  </button>
                </div>
                <p className="font-study text-xs sm:text-sm text-[#d8e2f2] leading-relaxed mb-2.5">
                  {track.sourcesInfo.summary}
                </p>
                <ul className="space-y-1.5 font-study text-xs sm:text-sm text-[#f4f7ff]">
                  {track.sourcesInfo.sources.map((src) => (
                    <li key={src} className="flex items-start gap-2">
                      <span className="text-[#ffc421] font-bold">▪</span>
                      <span>{src}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sub-bar: Chests, Stars & Free Mode */}
            <div className="mt-4 pt-3.5 border-t-[2px] border-[#050918] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="pixel-panel-deep px-3 py-1.5 inline-flex items-center gap-2 font-pixelUi text-[11px] text-[#f4f7ff]">
                  <PixelChest size={18} state="opened" />
                  <span>
                    {completedCount}/{track.units.length} baús
                  </span>
                </span>
                <span className="pixel-panel-deep px-3 py-1.5 inline-flex items-center gap-2 font-pixelUi text-[11px] text-[#ffc421]">
                  <PixelStar size={16} filled />
                  <span>
                    {totalStars}/{maxStars}
                  </span>
                </span>
              </div>

              <button
                type="button"
                onClick={onToggleUnlockAll}
                className="pixel-btn pixel-btn-slate px-3 py-1.5 text-[11px]"
              >
                {unlockAll ? (
                  <>
                    <PixelUnlock size={14} className="text-[#9bf06b]" />
                    <span>Modo Livre: Ativo</span>
                  </>
                ) : (
                  <>
                    <PixelLock size={14} className="text-[#ffc421]" />
                    <span>Destrancar todos</span>
                  </>
                )}
              </button>
            </div>

            {track.hasCefrBiomes && (
              <p className="mt-3 font-study text-xs text-[#b5c9ff]">
                Nivelamento oficial{' '}
                <strong className="text-[#ffe04d]">CEFR (A1–B2)</strong>:{' '}
                {track.id === 'words'
                  ? 'Oxford 3000™ / Oxford 5000™ & Cambridge EVP.'
                  : 'Cambridge EVP, Oxford Phrasal Verbs & PHaVE List.'}
              </p>
            )}
          </div>

          {/* CEFR Biome Selector Tabs (Words & Phrasal Verbs) */}
          {track.hasCefrBiomes && (
            <div className="pixel-panel p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-pixelUi text-xs text-[#ffe04d] pixel-shadow-sm">
                  Selecione o Bioma (Nível CEFR)
                </p>
                <button
                  type="button"
                  onClick={() => onSelectBiome(track.id, 'ALL')}
                  className={`pixel-badge px-2.5 py-1 text-[11px] cursor-pointer transition-colors ${
                    activeBiomeFilter === 'ALL'
                      ? 'bg-[#ffc421] text-[#050918]'
                      : 'bg-[#0b143b] text-[#d8e2f2] hover:text-white'
                  }`}
                >
                  Ver todos (A1–B2)
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CEFR_BIOMES.map((biome) => {
                  const biomeUnits = track.units.filter(
                    (u) => u.cefr === biome.id
                  );
                  const biomeDone = biomeUnits.filter(
                    (u) => trackProgress[u.id]?.completed
                  ).length;
                  const isSelected = activeBiomeFilter === biome.id;

                  return (
                    <button
                      key={biome.id}
                      type="button"
                      onClick={() => onSelectBiome(track.id, biome.id)}
                      className={`p-3 text-left transition-all ${
                        isSelected ? 'pixel-slot pixel-slot-active' : 'pixel-slot'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <PixelBiomeIcon biome={biome.id} size={24} />
                        <span
                          className={`pixel-badge px-1.5 py-0.5 text-[10px] ${biome.badgeClass}`}
                        >
                          {biome.id}
                        </span>
                      </div>
                      <p
                        className={`font-pixelUi text-xs font-bold ${
                          isSelected ? 'text-[#ffe04d]' : 'text-[#f4f7ff]'
                        }`}
                      >
                        {biome.name}
                      </p>
                      <p className="font-study text-xs text-[#b5c9ff] mt-0.5">
                        {biomeDone}/{biomeUnits.length} concluídas
                      </p>
                    </button>
                  );
                })}
              </div>

              {activeBiomeMeta && (
                <div className="pixel-panel-parchment px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <PixelBiomeIcon biome={activeBiomeMeta.id} size={20} />
                    <span className="font-pixelUi text-xs text-[#ffe04d]">
                      {activeBiomeMeta.cefrTitle} • Bioma {activeBiomeMeta.name}
                    </span>
                  </div>
                  <span className="font-study text-xs sm:text-sm text-[#e4ecff]">
                    {activeBiomeMeta.description}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Vertical 16-Bit Pixel Chest Quest Path */}
          <div className="relative flex flex-col items-center pt-3 pb-4">
            {/* Artisanal Oak & Steel Trail Spine */}
            <div
              aria-hidden="true"
              className="absolute top-10 bottom-14 left-1/2 -translate-x-1/2 w-2.5 bg-[#6b3112] border-x-[3px] border-[#050918] pointer-events-none"
            />

            <div className="w-full space-y-6 relative z-10">
              {visibleUnits.map((unit, idx) => {
                const record = trackProgress[unit.id];
                const completed = Boolean(record?.completed);
                const unlocked = isUnitUnlocked(unit);
                const isNext =
                  unlocked && recommendedUnit?.id === unit.id && !completed;
                const offset = CURVE_OFFSETS[idx % CURVE_OFFSETS.length];
                const biomeInfo = CEFR_BIOMES_MAP[unit.cefr] || CEFR_BIOMES[0];

                return (
                  <div key={unit.id} className="flex flex-col items-center">
                    <div
                      className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 transition-transform duration-200 sm:translate-x-[var(--node-offset)]"
                      style={{ '--node-offset': `${offset}px` }}
                    >
                      {/* Pixel Chest Node */}
                      <div className="relative flex flex-col items-center">
                        {isNext && (
                          <div className="mb-2 animate-pixel-bob">
                            <div className="pixel-badge px-2.5 py-1 bg-[#ffc421] text-[#050918] text-[10px]">
                              ABRIR BAÚ!
                            </div>
                          </div>
                        )}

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
                          className={`relative w-20 h-20 flex items-center justify-center ${
                            completed
                              ? 'pixel-slot pixel-slot-active'
                              : unlocked
                              ? 'pixel-slot hover:border-[#ffc421]'
                              : 'pixel-panel-deep opacity-75 cursor-not-allowed'
                          }`}
                        >
                          <span className="absolute top-1 left-1.5 font-pixelUi text-[10px] font-bold text-[#ffe04d]">
                            #{unit.unitNumber}
                          </span>
                          <PixelChest
                            size={48}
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

                        {/* 3 Pixel Stars Tray */}
                        <div className="mt-2 flex items-center gap-1 bg-[#091138] px-2.5 py-1 border-2 border-[#050918]">
                          {[1, 2, 3].map((starNum) => (
                            <PixelStar
                              key={starNum}
                              size={16}
                              filled={(record?.stars || 0) >= starNum}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Quest Card beside the Chest */}
                      <div
                        className={`w-full sm:w-[356px] p-4 ${
                          unlocked
                            ? completed
                              ? 'pixel-panel border-[#ffc421]/80'
                              : 'pixel-panel'
                            : 'pixel-panel opacity-75'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`pixel-badge px-2 py-0.5 text-[10px] ${biomeInfo.badgeClass}`}
                            >
                              {unit.cefr || unit.level} •{' '}
                              {unit.biome || 'Floresta'}
                            </span>
                            {completed && (
                              <span className="pixel-badge px-2 py-0.5 text-[10px] bg-[#ffc421] text-[#050918]">
                                CONCLUÍDA
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 font-pixelUi text-[11px] font-bold text-[#ffc421]">
                            <PixelXpStar size={15} />+{unit.xpReward}
                          </span>
                        </div>

                        <h3 className="font-retro text-xl font-bold text-[#ffffff] leading-snug">
                          {unit.title}
                        </h3>
                        <p className="font-study text-xs sm:text-sm text-[#d8e2f2] mt-1 leading-relaxed">
                          {unit.subtitle}
                        </p>

                        {unit.source && (
                          <p className="font-study text-[11px] text-[#9db4e8] mt-1.5">
                            Fonte: {unit.source}
                          </p>
                        )}

                        {record?.bestAccuracy != null && (
                          <p className="mt-2 font-pixelUi text-[11px] text-[#9bf06b]">
                            MELHOR PRECISÃO: {record.bestAccuracy}%
                          </p>
                        )}

                        {unlocked ? (
                          <div className="mt-3.5 flex items-center gap-2">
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
                              className="pixel-btn pixel-btn-slate py-2 px-3 text-[11px]"
                              title="Ir direto para os exercícios"
                            >
                              <PixelSword size={16} />
                              <span>Lutar</span>
                              <PixelArrowRight size={14} />
                            </button>
                          </div>
                        ) : (
                          <div className="mt-3 pt-2.5 border-t-2 border-[#0c1642] font-study text-xs text-[#d8e2f2] flex items-center justify-between gap-2">
                            <span>
                              {lockedNoticeId === unit.id
                                ? 'Conclua o baú anterior ou ative o Modo Livre!'
                                : 'Conclua o baú anterior para destrancar'}
                            </span>
                            {lockedNoticeId === unit.id && (
                              <button
                                type="button"
                                onClick={onToggleUnlockAll}
                                className="shrink-0 font-pixelUi text-[11px] text-[#ffc421] underline"
                              >
                                Liberar
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sticky RPG Quest Log (Desktop) */}
        <aside className="xl:col-span-4 space-y-4 xl:sticky xl:top-20">
          {/* Unified 3-Track Quest Map */}
          <div className="pixel-panel p-4 space-y-3">
            <h3 className="font-pixelUi text-xs text-[#ffe04d] pixel-shadow-sm">
              Diário das 3 Trilhas
            </h3>
            <div className="space-y-2.5">
              {TRACKS.map((t) => {
                const tp = progress[t.id] || {};
                const done = t.units.filter((u) => tp[u.id]?.completed).length;
                const pct = Math.round((done / t.units.length) * 100);
                const active = t.id === track.id;

                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTrack(t.id)}
                    className={`w-full text-left p-2.5 ${
                      active ? 'pixel-slot pixel-slot-active' : 'pixel-slot'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span
                        className={`font-pixelUi text-[11px] ${
                          active ? 'text-[#ffe04d]' : 'text-[#f4f7ff]'
                        }`}
                      >
                        {t.shortName}
                      </span>
                      <span className="font-pixelUi text-[11px] text-[#ffc421]">
                        {done}/{t.units.length}
                      </span>
                    </div>
                    <div className="h-3 w-full pixel-progress-track overflow-hidden p-[1px]">
                      <div
                        className={`h-full transition-all duration-300 pixel-progress-fill ${t.accent.barClass}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hearts / Free Study Mode Card */}
          <div className="pixel-panel p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <PixelHeart
                size={20}
                variant={heartsEnabled ? 'full' : 'infinite'}
              />
              <h3 className="font-pixelUi text-xs text-[#ffe04d] pixel-shadow-sm">
                Corações de Vida
              </h3>
            </div>
            <p className="font-study text-xs sm:text-sm text-[#d8e2f2] leading-relaxed">
              {heartsEnabled
                ? 'Modo aventura ativo (5 corações). Desative em 1 clique para estudar sem limites.'
                : 'Modo estudo livre ativo (∞)! Erre e revise quantas vezes quiser sem perder vidas.'}
            </p>
            <button
              type="button"
              onClick={onToggleHearts}
              className="w-full pixel-btn pixel-btn-slate py-2 px-3 text-[11px]"
            >
              {heartsEnabled
                ? 'Ativar Estudo Livre (∞)'
                : 'Reativar 5 Corações'}
            </button>
          </div>

          {/* NPC Guia RPG Dialogue Preview Card */}
          <div className="pixel-panel-ornate p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 pixel-panel-deep border-2 border-[#ffc421] flex items-center justify-center shrink-0">
                <PixelGuideNPC size={42} />
              </div>
              <div>
                <h3 className="font-pixelUi text-xs text-[#ffe04d] pixel-shadow-sm">
                  NPC Guia • Tutor IA
                </h3>
                <p className="font-study text-xs text-[#b5c9ff]">
                  Sempre ciente do seu bioma atual
                </p>
              </div>
            </div>
            <p className="font-study text-xs sm:text-sm text-[#f4f7ff] leading-relaxed pixel-panel-deep p-3">
              "Olá, aventureiro! Posso gerar +3 exemplos com áudio, corrigir suas frases em inglês ou explicar qualquer erro."
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onOpenAiTutor('practice')}
                className="pixel-btn pixel-btn-gold py-2 px-2 text-[11px]"
              >
                Praticar frase
              </button>
              <button
                type="button"
                onClick={() => onOpenAiTutor('chat')}
                className="pixel-btn pixel-btn-blue py-2 px-2 text-[11px]"
              >
                Falar c/ Guia
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
