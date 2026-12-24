import React, { useState } from 'react';
import { HelpCircle, Lock, Unlock, Play, ArrowRight, X } from 'lucide-react';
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
} from './PixelIcons';

const CURVE_OFFSETS = [0, -34, -48, -22, 22, 44, 24, -18, 0];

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

  // Determine unlocked status:
  // In CEFR-leveled tracks (Words & Phrasal Verbs), the FIRST unit of EACH level (A1, A2, B1, B2)
  // is unlocked immediately so intermediate learners can start directly in B1/B2!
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

  // Recommended next unit in currently visible list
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
          {/* Terraria Track Hero Panel */}
          <div className="pixel-panel-indigo p-5 sm:p-6 relative">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2.5 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`pixel-badge px-2.5 py-1 text-[10px] ${track.accent.badgeClass}`}
                  >
                    {track.badge}
                  </span>
                  <span className="pixel-badge px-2.5 py-1 text-[10px] bg-[#1b264f] text-[#f4c542]">
                    {track.units.length} Missões
                  </span>

                  {/* Discreet RPG '?' Source Transparency Tooltip Trigger */}
                  <button
                    type="button"
                    onClick={() => setShowSourcesTooltip((v) => !v)}
                    className="pixel-badge px-2 py-1 text-[10px] bg-[#111938] text-[#fde68a] hover:bg-[#f4c542] hover:text-[#0a0f24] transition-colors cursor-pointer"
                    title="Ver fontes linguísticas oficiais (CEFR)"
                    aria-expanded={showSourcesTooltip}
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Fontes CEFR ?</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 pixel-panel-deep flex items-center justify-center shrink-0">
                    <TrackHeroSprite icon={track.icon} />
                  </div>
                  <div>
                    <h2 className="font-pixel text-sm sm:text-base text-[#f4c542] pixel-shadow leading-relaxed">
                      {track.name}
                    </h2>
                    <p className="font-study text-xs sm:text-sm text-[#e2e8f0] mt-1 leading-relaxed">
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
                  <Play className="w-4 h-4 fill-current" />
                  <span>Missão {recommendedUnit.unitNumber}</span>
                </button>
              )}
            </div>

            {/* Expandable Source Transparency Tooltip Box */}
            {showSourcesTooltip && track.sourcesInfo && (
              <div className="mt-4 pixel-panel-deep border-[#f4c542] p-4 animate-pop-in">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="font-pixelUi text-xs text-[#f4c542]">
                    {track.sourcesInfo.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowSourcesTooltip(false)}
                    className="text-[#94a3b8] hover:text-white"
                    aria-label="Fechar fontes"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="font-study text-xs text-[#dbeafe] leading-relaxed mb-2">
                  {track.sourcesInfo.summary}
                </p>
                <ul className="space-y-1 font-study text-xs text-[#f8fafc]">
                  {track.sourcesInfo.sources.map((src) => (
                    <li key={src} className="flex items-start gap-2">
                      <span className="text-[#f4c542] font-bold">▪</span>
                      <span>{src}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sub-bar: Chests Opened, Stars, Sources caption & Free Mode */}
            <div className="mt-4 pt-3.5 border-t-[2px] border-[#0a0f24] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="pixel-panel-deep px-2.5 py-1.5 inline-flex items-center gap-1.5 font-pixelUi text-[10px] text-[#f8fafc]">
                  <PixelChest size={16} state="opened" />
                  {completedCount}/{track.units.length} baús
                </span>
                <span className="pixel-panel-deep px-2.5 py-1.5 inline-flex items-center gap-1.5 font-pixelUi text-[10px] text-[#f4c542]">
                  <PixelStar size={14} filled />
                  {totalStars}/{maxStars}
                </span>
              </div>

              <button
                type="button"
                onClick={onToggleUnlockAll}
                className="pixel-btn pixel-btn-slate px-3 py-1.5 text-[10px]"
              >
                {unlockAll ? (
                  <>
                    <Unlock className="w-3.5 h-3.5 text-[#86efac]" />
                    <span>Modo Livre: Ativo</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 text-[#f4c542]" />
                    <span>Destrancar todos</span>
                  </>
                )}
              </button>
            </div>

            {/* Subtle persistent CEFR Source Transparency Line */}
            {track.hasCefrBiomes && (
              <p className="mt-2.5 font-study text-[11px] text-[#bfdbfe]">
                Nivelamento oficial <strong className="text-[#f4c542]">CEFR (A1–B2)</strong>:{' '}
                {track.id === 'words'
                  ? 'Oxford 3000™ / Oxford 5000™ & Cambridge EVP.'
                  : 'Cambridge EVP, Oxford Phrasal Verbs & PHaVE List.'}
              </p>
            )}
          </div>

          {/* CEFR Biome Selector Tabs (For Words & Phrasal Verbs) */}
          {track.hasCefrBiomes && (
            <div className="pixel-panel p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-pixelUi text-[11px] text-[#f4c542] pixel-shadow-sm">
                  Selecione o Bioma (Nível CEFR)
                </p>
                <button
                  type="button"
                  onClick={() => onSelectBiome(track.id, 'ALL')}
                  className={`pixel-badge px-2.5 py-1 text-[10px] cursor-pointer transition-colors ${
                    activeBiomeFilter === 'ALL'
                      ? 'bg-[#f4c542] text-[#0a0f24]'
                      : 'bg-[#111938] text-[#cbd5e1] hover:text-white'
                  }`}
                >
                  Ver todos (A1–B2)
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CEFR_BIOMES.map((biome) => {
                  const biomeUnits = track.units.filter((u) => u.cefr === biome.id);
                  const biomeDone = biomeUnits.filter(
                    (u) => trackProgress[u.id]?.completed
                  ).length;
                  const isSelected = activeBiomeFilter === biome.id;

                  return (
                    <button
                      key={biome.id}
                      type="button"
                      onClick={() => onSelectBiome(track.id, biome.id)}
                      className={`p-2.5 text-left transition-all ${
                        isSelected ? 'pixel-slot pixel-slot-active' : 'pixel-slot'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <PixelBiomeIcon biome={biome.id} size={22} />
                        <span
                          className={`pixel-badge px-1.5 py-0.5 text-[9px] ${biome.badgeClass}`}
                        >
                          {biome.id}
                        </span>
                      </div>
                      <p
                        className={`font-pixelUi text-xs font-bold ${
                          isSelected ? 'text-[#f4c542]' : 'text-[#f8fafc]'
                        }`}
                      >
                        {biome.name}
                      </p>
                      <p className="font-study text-[10px] text-[#cbd5e1] mt-0.5">
                        {biomeDone}/{biomeUnits.length} concluídas
                      </p>
                    </button>
                  );
                })}
              </div>

              {activeBiomeMeta && (
                <div className="pixel-panel-deep px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <PixelBiomeIcon biome={activeBiomeMeta.id} size={18} />
                    <span className="font-pixelUi text-[11px] text-[#f4c542]">
                      {activeBiomeMeta.cefrTitle} • Bioma {activeBiomeMeta.name}
                    </span>
                  </div>
                  <span className="font-study text-xs text-[#dbeafe]">
                    {activeBiomeMeta.description}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Vertical Terraria Pixel Chest Path */}
          <div className="relative flex flex-col items-center pt-3 pb-4">
            {/* Pixel Wooden/Stone Spine connecting the chests */}
            <div
              aria-hidden="true"
              className="absolute top-10 bottom-14 left-1/2 -translate-x-1/2 w-2 bg-[#0a0f24] border-x-2 border-[#6b4423] opacity-80 pointer-events-none"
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
                            <div className="pixel-badge px-2.5 py-1 bg-[#f4c542] text-[#0a0f24] text-[10px]">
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
                          className={`relative w-20 h-20 flex items-center justify-center transition-transform active:translate-y-1 ${
                            completed
                              ? 'pixel-slot pixel-slot-active hover:scale-105'
                              : unlocked
                              ? 'pixel-slot hover:border-[#f4c542] hover:scale-105'
                              : 'pixel-panel-deep opacity-70 cursor-not-allowed'
                          }`}
                        >
                          <span className="absolute top-1 left-1.5 font-pixel text-[8px] text-[#f4c542]">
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

                        {/* 3 Pixel Stars Row */}
                        <div className="mt-2 flex items-center gap-1 bg-[#0a0f24]/85 px-2 py-1 border-2 border-[#0a0f24]">
                          {[1, 2, 3].map((starNum) => (
                            <PixelStar
                              key={starNum}
                              size={15}
                              filled={(record?.stars || 0) >= starNum}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Quest Card beside the Chest */}
                      <div
                        className={`w-full sm:w-[340px] p-4 ${
                          unlocked ? 'pixel-panel' : 'pixel-panel opacity-75'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`pixel-badge px-2 py-0.5 text-[9px] ${biomeInfo.badgeClass}`}
                            >
                              {unit.cefr || unit.level} • {unit.biome || 'Floresta'}
                            </span>
                            {completed && (
                              <span className="pixel-badge px-2 py-0.5 text-[9px] bg-[#f4c542] text-[#0a0f24]">
                                CONCLUÍDA
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 font-pixel text-[9px] text-[#f4c542]">
                            <PixelXpStar size={14} />+{unit.xpReward}
                          </span>
                        </div>

                        <h3 className="font-retro text-lg font-bold text-[#ffffff] leading-snug">
                          {unit.title}
                        </h3>
                        <p className="font-study text-xs text-[#bfdbfe] mt-1 leading-relaxed">
                          {unit.subtitle}
                        </p>

                        {unit.source && (
                          <p className="font-study text-[10px] text-[#93c5fd] mt-1.5">
                            Fonte: {unit.source}
                          </p>
                        )}

                        {record?.bestAccuracy != null && (
                          <p className="mt-1.5 font-pixelUi text-[10px] text-[#86efac]">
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
                              <span>{completed ? 'Revisar Guia' : 'Guia + Prática'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onStartUnit(unit, 'practice')}
                              className="pixel-btn pixel-btn-slate py-2 px-3 text-[11px]"
                              title="Ir direto para os exercícios"
                            >
                              <PixelSword size={15} />
                              <span>Lutar</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="mt-3 pt-2 border-t border-[#283b7a] font-study text-[11px] text-[#cbd5e1] flex items-center justify-between gap-2">
                            <span>
                              {lockedNoticeId === unit.id
                                ? 'Conclua o baú anterior ou ative o Modo Livre!'
                                : 'Conclua o baú anterior para destrancar'}
                            </span>
                            {lockedNoticeId === unit.id && (
                              <button
                                type="button"
                                onClick={onToggleUnlockAll}
                                className="shrink-0 font-pixelUi text-[10px] text-[#f4c542] underline"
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
            <h3 className="font-pixelUi text-xs text-[#f4c542] pixel-shadow-sm">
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
                      <span className="font-pixelUi text-[11px] text-[#f8fafc]">
                        {t.shortName}
                      </span>
                      <span className="font-pixel text-[9px] text-[#f4c542]">
                        {done}/{t.units.length}
                      </span>
                    </div>
                    <div className="h-2.5 w-full pixel-progress-track overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${t.accent.barClass}`}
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
                size={18}
                variant={heartsEnabled ? 'full' : 'infinite'}
              />
              <h3 className="font-pixelUi text-xs text-[#f4c542] pixel-shadow-sm">
                Corações de Vida
              </h3>
            </div>
            <p className="font-study text-xs text-[#dbeafe] leading-relaxed">
              {heartsEnabled
                ? 'Modo aventura ativo (5 corações). Desative em 1 clique para estudar sem limites.'
                : 'Modo estudo livre ativo (∞)! Erre e revise quantas vezes quiser sem perder vidas.'}
            </p>
            <button
              type="button"
              onClick={onToggleHearts}
              className="w-full pixel-btn pixel-btn-slate py-2 px-3 text-[10px]"
            >
              {heartsEnabled
                ? 'Ativar Estudo Livre (∞)'
                : 'Reativar 5 Corações'}
            </button>
          </div>

          {/* NPC Guia RPG Dialogue Preview Card */}
          <div className="pixel-panel-indigo p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 pixel-panel-deep border-2 border-[#f4c542] flex items-center justify-center shrink-0">
                <PixelGuideNPC size={42} />
              </div>
              <div>
                <h3 className="font-pixelUi text-xs text-[#f4c542] pixel-shadow-sm">
                  NPC Guia • Tutor IA
                </h3>
                <p className="font-study text-[11px] text-[#bfdbfe]">
                  Sempre ciente do seu bioma atual
                </p>
              </div>
            </div>
            <p className="font-study text-xs text-[#f1f5f9] leading-relaxed pixel-panel-deep p-2.5">
              "Olá, aventureiro! Posso gerar +3 exemplos com áudio, corrigir suas frases em inglês ou explicar qualquer erro."
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onOpenAiTutor('practice')}
                className="pixel-btn pixel-btn-gold py-2 px-2 text-[10px]"
              >
                Praticar frase
              </button>
              <button
                type="button"
                onClick={() => onOpenAiTutor('chat')}
                className="pixel-btn pixel-btn-blue py-2 px-2 text-[10px]"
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
