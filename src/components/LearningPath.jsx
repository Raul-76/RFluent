import React, { useEffect, useMemo, useState } from 'react';
import { CEFR_BIOMES, CEFR_BIOMES_MAP } from '../data/tracks';
import { speakEnglish } from '../utils/speech';
import { evaluateUserSentence } from '../utils/aiTutor';
import TextmodeCanvas from './TextmodeCanvas';
import {
  TmSpeaker,
  TmLock,
  TmUnlock,
  TmGrid,
  TmList,
  TmClose,
  TmCheck,
} from './TextmodeIcons';

const EQ_FRAMES = [
  '▁ ▂ ▄ ▆ █ ▆ ▄ ▂ ▁',
  '▂ ▅ ▇ ▄ ▂ ▆ █ ▅ ▂',
  '▄ ▇ ▃ ▆ ▅ ▂ ▇ ▄ ▃',
  '▆ ▃ ▅ █ ▄ ▇ ▂ ▆ ▅',
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightedPreview({ sentence, highlight }) {
  if (!highlight) return <span>{sentence}</span>;
  const tokens = highlight
    .split('...')
    .map((t) => t.trim())
    .filter(Boolean);
  if (!tokens.length) return <span>{sentence}</span>;

  const pattern = new RegExp(`(${tokens.map(escapeRegex).join('|')})`, 'gi');
  const parts = sentence.split(pattern);

  return (
    <>
      {parts.map((part, idx) => {
        const isMatch = tokens.some(
          (tok) => tok.toLowerCase() === part.toLowerCase()
        );
        if (isMatch) {
          return (
            <mark
              key={idx}
              className="bg-[#EF4960] text-[#0A0A0A] px-1.5 py-0.5 font-bold"
            >
              {part}
            </mark>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

export default function LearningPath({
  track,
  selectedBiome,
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
  settings,
}) {
  const [lockedNoticeId, setLockedNoticeId] = useState(null);
  const [showSources, setShowSources] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'ledger'

  // Interactive Hero Live Sentence Engine state
  const [previewIdx, setPreviewIdx] = useState(0);
  const [previewSlow, setPreviewSlow] = useState(false);
  const [isSpeakingPreview, setIsSpeakingPreview] = useState(false);
  const [eqTick, setEqTick] = useState(0);

  // Interactive Inline AI Sentence Lab state (Section 04)
  const [labSentence, setLabSentence] = useState('');
  const [labLoading, setLabLoading] = useState(false);
  const [labFeedback, setLabFeedback] = useState(null);

  useEffect(() => {
    setPreviewIdx(0);
    setIsSpeakingPreview(false);
    setLabFeedback(null);
  }, [track.id]);

  useEffect(() => {
    if (!isSpeakingPreview) return undefined;
    const id = window.setInterval(() => {
      setEqTick((v) => (v + 1) % EQ_FRAMES.length);
    }, 150);
    return () => window.clearInterval(id);
  }, [isSpeakingPreview]);

  const trackProgress = progress[track.id] || {};
  const activeLevelFilter = track.hasCefrBiomes ? selectedBiome || 'A1' : 'ALL';

  const visibleUnits =
    track.hasCefrBiomes && activeLevelFilter !== 'ALL'
      ? track.units.filter((u) => u.cefr === activeLevelFilter)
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
  const totalMastery = track.units.reduce(
    (acc, u) => acc + (trackProgress[u.id]?.stars || 0),
    0
  );
  const maxMastery = track.units.length * 3;
  const activeLevelMeta = CEFR_BIOMES_MAP[activeLevelFilter] || null;

  // Pick 3 real interactive showcase sentences from the active track
  const liveSamples = useMemo(() => {
    const picked = [];
    for (let i = 0; i < track.units.length && picked.length < 3; i += 1) {
      const unit = track.units[i];
      const ex = unit?.guide?.examples?.[0];
      if (ex) {
        picked.push({
          unit,
          en: ex.en,
          pt: ex.pt,
          highlight: ex.highlight,
          note: ex.note || unit.title,
        });
      }
    }
    return picked;
  }, [track.units]);

  const activeSample = liveSamples[previewIdx] || liveSamples[0] || null;

  const handlePlayPreview = () => {
    if (!activeSample) return;
    speakEnglish(activeSample.en, {
      slow: previewSlow,
      rate: settings?.speechRate || 0.95,
      onStart: () => setIsSpeakingPreview(true),
      onEnd: () => setIsSpeakingPreview(false),
    });
  };

  const labSuggestions = useMemo(() => {
    if (track.id === 'words') {
      return [
        'I have a important decision to make tomorrow.',
        'She is very grateful for the flexible schedule.',
      ];
    }
    if (track.id === 'phrasalVerbs') {
      return [
        'Please turn off it before you leave the room.',
        'We need to figure out this problem today.',
      ];
    }
    return [
      'She do not work here on Mondays.',
      'I have 25 years and I live in Brazil.',
    ];
  }, [track.id]);

  const handleLabSubmit = async (e) => {
    e.preventDefault();
    if (!labSentence.trim() || labLoading) return;
    setLabLoading(true);
    try {
      const result = await evaluateUserSentence({
        apiKey: settings?.geminiApiKey,
        model: settings?.geminiModel,
        context: {
          trackId: track.id,
          trackName: track.name,
          trackShortName: track.shortName,
          unit: recommendedUnit || null,
          stage: 'path',
        },
        sentence: labSentence.trim(),
      });
      setLabFeedback(result);
    } finally {
      setLabLoading(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* ====================================================================
       * 01. MONUMENTAL TEXTMODE HERO + LIVE SENTENCE ENGINE (#0A0A0A)
       * ================================================================== */}
      <section className="relative overflow-hidden border-b border-rule bg-[var(--tm-bg)]">
        {/* Live Generative ASCII/Textmode Canvas */}
        <TextmodeCanvas theme={theme} />

        {/* Ambient Blurred Crimson Lava Glow */}
        <div
          className={`tm-lava-orb ${
            theme === 'dark' ? 'tm-lava-dark' : 'tm-lava-light'
          } -top-24 right-[-4rem] w-[420px] h-[420px]`}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20">
          {/* Top Technical Telemetry Rule */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 sm:mb-10 border-b border-rule-subtle font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] tm-muted">
            <div className="flex items-center gap-2.5">
              <span className="tm-live-dot" aria-hidden="true" />
              <span>
                01 / {track.kicker}
              </span>
            </div>
            <span className="tabular-nums">
              {track.units.length} MÓDULOS // ÁUDIO EN-US // TUTOR IA
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            {/* Left: Monumental Display Headline & Primary Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-baseline gap-4">
                <span
                  className="font-mono text-5xl sm:text-6xl font-bold leading-none tm-crimson tabular-nums select-none"
                  aria-hidden="true"
                >
                  0{track.slotNumber}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] tm-muted border border-rule px-2.5 py-1">
                  {track.badge}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-extrabold tm-ink leading-[0.94] tracking-[-0.04em] uppercase">
                {track.name}
              </h1>

              <p className="font-study text-base sm:text-lg tm-body leading-relaxed max-w-2xl">
                {track.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {recommendedUnit && (
                  <button
                    type="button"
                    onClick={() => onStartUnit(recommendedUnit, 'guide')}
                    className="tm-btn-solid px-6 py-3.5 text-xs sm:text-[13px]"
                  >
                    <span>
                      {completedCount > 0
                        ? `Continuar Módulo ${String(
                            recommendedUnit.unitNumber
                          ).padStart(2, '0')}`
                        : `Iniciar Módulo ${String(
                            recommendedUnit.unitNumber
                          ).padStart(2, '0')}`}
                    </span>
                    <span aria-hidden="true">→</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onOpenAiTutor('practice')}
                  className="tm-btn px-5 py-3.5 text-xs sm:text-[13px]"
                >
                  <span>Revisar Frase (IA)</span>
                  <span aria-hidden="true">↗</span>
                </button>

                <a
                  href="#modulos"
                  className="font-mono text-xs uppercase tracking-[0.1em] tm-muted hover:tm-ink px-2 py-2 transition-colors duration-120"
                >
                  [↓] Ver Módulos
                </a>
              </div>
            </div>

            {/* Right: Interactive Live Sentence Engine Console */}
            {activeSample && (
              <div className="lg:col-span-5">
                <div className="border border-rule-strong bg-[var(--tm-surface)]/95 backdrop-blur-sm">
                  {/* Console Top Bar */}
                  <div className="px-4 py-2.5 border-b border-rule-subtle flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                    <span className="inline-flex items-center gap-2 tm-muted">
                      <span className="tm-live-dot" aria-hidden="true" />
                      <span>LIVE_SENTENCE // EN-US</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewSlow((v) => !v)}
                      className={`px-2 py-0.5 border cursor-pointer transition-colors duration-120 ${
                        previewSlow
                          ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)] border-rule-strong'
                          : 'border-rule tm-muted hover:tm-ink'
                      }`}
                      title="Alternar velocidade de pronúncia"
                    >
                      {previewSlow ? '0.7× LENTA' : '1.0× NORMAL'}
                    </button>
                  </div>

                  {/* Indexed Sample Switcher */}
                  <div className="grid grid-cols-3 border-b border-rule-subtle divide-x divide-[var(--tm-rule-subtle)]">
                    {liveSamples.map((sample, idx) => {
                      const active = idx === previewIdx;
                      return (
                        <button
                          key={sample.unit.id}
                          type="button"
                          onClick={() => {
                            setPreviewIdx(idx);
                            setIsSpeakingPreview(false);
                          }}
                          className={`py-2 px-3 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors duration-120 cursor-pointer ${
                            active
                              ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)]'
                              : 'tm-muted hover:bg-[var(--tm-hover)] hover:tm-ink'
                          }`}
                        >
                          [0{idx + 1}] {sample.unit.cefr}
                        </button>
                      );
                    })}
                  </div>

                  {/* Sentence Output Stage */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] tm-soft">
                        MOD.{String(activeSample.unit.unitNumber).padStart(2, '0')} //{' '}
                        {activeSample.unit.title}
                      </p>
                      <p className="font-display text-xl sm:text-2xl font-bold tm-ink leading-snug">
                        <HighlightedPreview
                          sentence={activeSample.en}
                          highlight={activeSample.highlight}
                        />
                      </p>
                      <p className="font-study text-sm tm-muted">
                        {activeSample.pt}
                      </p>
                    </div>

                    {/* ASCII Live Speech Equalizer Strip */}
                    <div className="px-3 py-2 border border-rule-subtle bg-[var(--tm-raised)] flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[10px] uppercase tracking-[0.12em] tm-soft">
                        {isSpeakingPreview ? 'REPRODUZINDO' : 'PRONTO'}
                      </span>
                      <span
                        className={`tracking-[0.2em] select-none ${
                          isSpeakingPreview ? 'tm-crimson font-bold' : 'tm-soft'
                        }`}
                        aria-hidden="true"
                      >
                        {isSpeakingPreview
                          ? EQ_FRAMES[eqTick]
                          : '▁ ▁ ▁ ▁ ▁ ▁ ▁ ▁ ▁'}
                      </span>
                    </div>
                  </div>

                  {/* Flush Bottom Actions */}
                  <div className="grid grid-cols-2 border-t border-rule-subtle divide-x divide-[var(--tm-rule-subtle)]">
                    <button
                      type="button"
                      onClick={handlePlayPreview}
                      className="py-3 px-4 flex items-center justify-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)] hover:bg-[#B11226] hover:text-[#F2F2EC] transition-colors duration-120 cursor-pointer"
                    >
                      <TmSpeaker size={14} />
                      <span>Ouvir En-US</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartUnit(activeSample.unit, 'guide')}
                      className="py-3 px-4 flex items-center justify-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] tm-ink hover:bg-[var(--tm-inv-bg)] hover:text-[var(--tm-inv-ink)] transition-colors duration-120 cursor-pointer"
                    >
                      <span>Abrir Módulo</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ====================================================================
       * 02. FULL-BLEED INVERTED BAND (#F2F2EC Bone Paper):
       *     TELEMETRY LEDGER + CEFR MASTER-DETAIL SELECTOR + SOURCES
       * ================================================================== */}
      <section className="tm-band-inverted">
        {/* Ambient Crimson Lava Glow with Multiply Blend on Bone Paper */}
        <div
          className={`tm-lava-orb ${
            theme === 'dark' ? 'tm-lava-light' : 'tm-lava-dark'
          } -bottom-24 left-[-6rem] w-[420px] h-[420px]`}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[var(--tm-inv-rule-subtle)]">
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] opacity-70">
                02 / TELEMETRIA &amp; ESCALA_CEFR
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight uppercase">
                Progresso &amp; Controle de Estudo
              </h2>
            </div>

            {track.sourcesInfo && (
              <button
                type="button"
                onClick={() => setShowSources((v) => !v)}
                className="tm-btn-inv-outline px-4 py-2 text-[11px]"
                aria-expanded={showSources}
              >
                <span>{showSources ? 'Ocultar Fontes [×]' : 'Fontes CEFR [?]'}</span>
              </button>
            )}
          </div>

          {/* 3-Column Inverted Architectural Telemetry Matrix */}
          <div className="tm-matrix-inv grid-cols-1 md:grid-cols-12">
            {/* Monumental Percentage Cell */}
            <div className="md:col-span-4 tm-cell-inv p-6 flex flex-col justify-between gap-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-65">
                CONCLUSÃO DA TRILHA
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-6xl sm:text-7xl font-bold leading-none tabular-nums tracking-tighter">
                  {trackPct}
                </span>
                <span className="font-mono text-2xl font-bold text-[#B11226] dark:text-[#B11226]">
                  %
                </span>
              </div>
              <div className="h-1.5 w-full bg-[var(--tm-inv-rule-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[#B11226] transition-all duration-300"
                  style={{ width: `${Math.max(trackPct, completedCount > 0 ? 4 : 0)}%` }}
                />
              </div>
            </div>

            {/* Modules & Mastery Metrics Cell */}
            <div className="md:col-span-4 tm-cell-inv p-6 grid grid-cols-2 gap-4 items-center">
              <div className="space-y-1">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] opacity-65">
                  MÓDULOS
                </p>
                <p className="font-mono text-3xl font-bold tabular-nums leading-none">
                  {String(completedCount).padStart(2, '0')}
                  <span className="text-lg opacity-45">
                    /{String(track.units.length).padStart(2, '0')}
                  </span>
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] opacity-65">
                  DOMÍNIO ◆
                </p>
                <p className="font-mono text-3xl font-bold tabular-nums leading-none">
                  {String(totalMastery).padStart(2, '0')}
                  <span className="text-lg opacity-45">
                    /{String(maxMastery).padStart(2, '0')}
                  </span>
                </p>
              </div>
              <p className="col-span-2 font-study text-xs opacity-75 pt-2 border-t border-[var(--tm-inv-rule-subtle)]">
                Cada módulo salva automaticamente precisão e nível de domínio no seu navegador.
              </p>
            </div>

            {/* Quick Mode Switches Cell */}
            <div className="md:col-span-4 tm-cell-inv p-6 flex flex-col justify-between gap-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-65">
                MODOS DE ESTUDO (1 CLIQUE)
              </p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={onToggleHearts}
                  className={`w-full px-4 py-2.5 text-[11px] justify-between ${
                    heartsEnabled ? 'tm-btn-inv-outline' : 'tm-btn-inv-solid'
                  }`}
                >
                  <span>{heartsEnabled ? 'Foco: 5 Tentativas' : 'Estudo Livre (∞)'}</span>
                  <span>{heartsEnabled ? '[ALTERNAR]' : '[ATIVO]'}</span>
                </button>

                <button
                  type="button"
                  onClick={onToggleUnlockAll}
                  className={`w-full px-4 py-2.5 text-[11px] justify-between ${
                    unlockAll ? 'tm-btn-inv-solid' : 'tm-btn-inv-outline'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {unlockAll ? <TmUnlock size={12} /> : <TmLock size={12} />}
                    <span>
                      {unlockAll ? 'Todos Módulos Abertos' : 'Desbloqueio Sequencial'}
                    </span>
                  </span>
                  <span>{unlockAll ? '[ON]' : '[LIBERAR]'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Expandable CEFR Sources Ledger */}
          {showSources && track.sourcesInfo && (
            <div className="border border-[var(--tm-inv-ink)] p-5 sm:p-6 space-y-4 animate-pop-in">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--tm-inv-rule-subtle)]">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em]">
                  ● {track.sourcesInfo.title}
                </p>
                <button
                  type="button"
                  onClick={() => setShowSources(false)}
                  className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
                  aria-label="Fechar fontes"
                >
                  <TmClose size={14} />
                </button>
              </div>
              <p className="font-study text-sm opacity-80 leading-relaxed">
                {track.sourcesInfo.summary}
              </p>
              <div className="tm-matrix-inv grid-cols-1 sm:grid-cols-3">
                {track.sourcesInfo.sources.map((src, idx) => (
                  <div key={src} className="tm-cell-inv px-4 py-3 font-mono text-xs">
                    <span className="opacity-55 mr-2">[0{idx + 1}]</span>
                    <span>{src}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CEFR Level Filter Strip (Vocabulário & Phrasal Verbs) */}
          {track.hasCefrBiomes && (
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] opacity-75">
                  FILTRAR POR FAIXA CEFR
                </p>
                <button
                  type="button"
                  onClick={() => onSelectBiome(track.id, 'ALL')}
                  className={`px-3.5 py-1.5 text-[11px] ${
                    activeLevelFilter === 'ALL'
                      ? 'tm-btn-inv-solid'
                      : 'tm-btn-inv-outline'
                  }`}
                >
                  [TODOS] A1–B2
                </button>
              </div>

              <div className="tm-matrix-inv grid-cols-2 lg:grid-cols-4">
                {CEFR_BIOMES.map((level) => {
                  const levelUnits = track.units.filter(
                    (u) => u.cefr === level.id
                  );
                  const levelDone = levelUnits.filter(
                    (u) => trackProgress[u.id]?.completed
                  ).length;
                  const levelPct = Math.round(
                    (levelDone / Math.max(1, levelUnits.length)) * 100
                  );
                  const isSelected = activeLevelFilter === level.id;

                  return (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => onSelectBiome(track.id, level.id)}
                      className={`text-left p-5 flex flex-col justify-between gap-4 cursor-pointer transition-colors duration-120 ${
                        isSelected
                          ? 'bg-[var(--tm-inv-ink)] text-[var(--tm-inv-bg)]'
                          : 'tm-cell-inv hover:bg-[var(--tm-inv-surface)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-2xl font-bold leading-none">
                          {level.id}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-75 tabular-nums">
                          {levelDone}/{levelUnits.length}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <p className="font-display text-lg font-extrabold uppercase tracking-tight leading-none">
                          {level.name}
                        </p>
                        <div className="h-[3px] w-full bg-[var(--tm-inv-rule)] opacity-40">
                          <div
                            className="h-full bg-[#B11226] transition-all duration-300"
                            style={{ width: `${levelPct}%` }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeLevelMeta && (
                <div className="px-4 py-3 border border-[var(--tm-inv-ink)] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-bold uppercase tracking-[0.1em]">
                    ● {activeLevelMeta.cefrTitle} // {activeLevelMeta.name}
                  </span>
                  <span className="font-study text-sm opacity-80">
                    {activeLevelMeta.description}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
       * 03. ARCHITECTURAL MODULE DIRECTORY (#0A0A0A — GRID & LEDGER VIEWS)
       * ================================================================== */}
      <section
        id="modulos"
        className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-rule">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] tm-muted">
              03 / DIRETÓRIO_DE_MÓDULOS
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight uppercase tm-ink">
              Unidades de Estudo
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] tm-muted tabular-nums">
              {String(visibleUnits.length).padStart(2, '0')} /{' '}
              {String(track.units.length).padStart(2, '0')} VISÍVEIS
            </span>

            {/* Grid vs. Ledger View Switcher */}
            <div className="inline-flex border border-rule-strong divide-x divide-[var(--tm-rule)]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors duration-120 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)]'
                    : 'tm-muted hover:tm-ink'
                }`}
                aria-label="Visualização em grade"
              >
                <TmGrid size={12} />
                <span>Grade</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('ledger')}
                className={`px-3 py-1.5 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors duration-120 cursor-pointer ${
                  viewMode === 'ledger'
                    ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)]'
                    : 'tm-muted hover:tm-ink'
                }`}
                aria-label="Visualização em lista ledger"
              >
                <TmList size={12} />
                <span>Lista</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
          /* ARCHITECTURAL 1PX SHARED-BORDER MATRIX */
          <div className="tm-matrix grid-cols-1 md:grid-cols-2">
            {visibleUnits.map((unit) => {
              const record = trackProgress[unit.id];
              const completed = Boolean(record?.completed);
              const unlocked = isUnitUnlocked(unit);
              const isNext =
                unlocked && recommendedUnit?.id === unit.id && !completed;
              const indexLabel = String(unit.unitNumber).padStart(2, '0');
              const stars = record?.stars || 0;

              return (
                <article
                  key={unit.id}
                  className={`tm-cell flex flex-col justify-between ${
                    !unlocked ? 'opacity-55' : ''
                  }`}
                >
                  {/* Top Metadata Strip */}
                  <div className="px-5 py-3 border-b border-rule-subtle bg-[var(--tm-raised)] flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs tm-ink tabular-nums">
                        [{indexLabel}]
                      </span>
                      <span className="tm-muted">
                        {unit.cefr || unit.level} · {unit.biome}
                      </span>
                      <span className="tm-soft tabular-nums">
                        +{unit.xpReward} PTS
                      </span>
                    </div>

                    <div className="shrink-0">
                      {completed ? (
                        <span className="px-2 py-0.5 bg-[#16A34A] text-[#0A0A0A]">
                          ✓ CONCLUÍDO
                        </span>
                      ) : isNext ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#B11226] text-[#F2F2EC]">
                          <span className="w-1.5 h-1.5 bg-[#F2F2EC]" />
                          <span>PRÓXIMO</span>
                        </span>
                      ) : !unlocked ? (
                        <span className="inline-flex items-center gap-1 tm-soft">
                          <TmLock size={11} />
                          <span>BLOQUEADO</span>
                        </span>
                      ) : (
                        <span className="tm-soft">ABERTO</span>
                      )}
                    </div>
                  </div>

                  {/* Module Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight tm-ink leading-snug">
                        {unit.title}
                      </h3>
                      <p className="font-study text-sm tm-muted leading-relaxed">
                        {unit.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-rule-subtle font-mono text-[10px] uppercase tracking-[0.1em]">
                      <div className="flex items-center gap-1.5">
                        <span className="tm-soft">DOMÍNIO</span>
                        <span
                          className="tracking-widest"
                          aria-label={`Domínio ${stars} de 3`}
                        >
                          {[1, 2, 3].map((n) => (
                            <span
                              key={n}
                              className={
                                n <= stars ? 'tm-crimson' : 'tm-soft opacity-40'
                              }
                            >
                              ◆
                            </span>
                          ))}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        {unit.source && (
                          <span className="tm-soft hidden sm:inline">
                            {unit.source}
                          </span>
                        )}
                        {record?.bestAccuracy != null && (
                          <span className="text-[#15803D] dark:text-[#22C55E] font-bold">
                            {record.bestAccuracy}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Flush Bottom Action Rail */}
                  {unlocked ? (
                    <div className="grid grid-cols-12 border-t border-rule-subtle divide-x divide-[var(--tm-rule-subtle)]">
                      <button
                        type="button"
                        onClick={() => onStartUnit(unit, 'guide')}
                        className={`col-span-7 py-3.5 px-5 flex items-center justify-between font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-120 cursor-pointer ${
                          isNext
                            ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)] hover:bg-[#B11226] hover:text-[#F2F2EC]'
                            : 'bg-transparent tm-ink hover:bg-[var(--tm-inv-bg)] hover:text-[var(--tm-inv-ink)]'
                        }`}
                      >
                        <span>{completed ? 'Revisar Guia' : 'Estudar Guia'}</span>
                        <span aria-hidden="true">→</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onStartUnit(unit, 'practice')}
                        className="col-span-5 py-3.5 px-5 flex items-center justify-between font-mono text-xs font-semibold uppercase tracking-[0.08em] tm-muted hover:bg-[var(--tm-inv-bg)] hover:text-[var(--tm-inv-ink)] transition-colors duration-120 cursor-pointer"
                      >
                        <span>Praticar</span>
                        <span aria-hidden="true">↗</span>
                      </button>
                    </div>
                  ) : (
                    <div className="px-5 py-3.5 border-t border-rule-subtle flex items-center justify-between gap-2 font-mono text-[11px] tm-soft">
                      <button
                        type="button"
                        onClick={() => setLockedNoticeId(unit.id)}
                        className="text-left truncate cursor-pointer hover:tm-ink"
                      >
                        {lockedNoticeId === unit.id
                          ? 'Conclua o módulo anterior ou libere todos.'
                          : 'Conclua o módulo anterior para desbloquear'}
                      </button>
                      {lockedNoticeId === unit.id && (
                        <button
                          type="button"
                          onClick={onToggleUnlockAll}
                          className="shrink-0 font-bold uppercase tm-crimson hover:underline cursor-pointer"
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
        ) : (
          /* TECHNICAL HORIZONTAL LEDGER VIEW */
          <div className="border border-rule-strong divide-y divide-[var(--tm-rule-subtle)] bg-[var(--tm-surface)]">
            {visibleUnits.map((unit) => {
              const record = trackProgress[unit.id];
              const completed = Boolean(record?.completed);
              const unlocked = isUnitUnlocked(unit);
              const isNext =
                unlocked && recommendedUnit?.id === unit.id && !completed;
              const indexLabel = String(unit.unitNumber).padStart(2, '0');
              const stars = record?.stars || 0;

              return (
                <div
                  key={unit.id}
                  className={`p-4 sm:px-6 sm:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors duration-120 ${
                    unlocked ? 'hover:bg-[var(--tm-hover)]' : 'opacity-55'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
                    <span className="font-mono text-lg font-bold tm-ink tabular-nums shrink-0">
                      {indexLabel}
                    </span>
                    <span className="tm-chip px-2 py-0.5 tm-muted shrink-0">
                      {unit.cefr}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base sm:text-lg font-bold tm-ink truncate">
                          {unit.title}
                        </h3>
                        {completed && (
                          <span className="font-mono text-[10px] font-bold text-[#15803D] dark:text-[#22C55E]">
                            [✓]
                          </span>
                        )}
                        {isNext && (
                          <span className="font-mono text-[10px] font-bold tm-crimson">
                            [● PRÓXIMO]
                          </span>
                        )}
                      </div>
                      <p className="font-study text-xs sm:text-sm tm-muted truncate">
                        {unit.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
                    <span className="font-mono text-xs tracking-widest">
                      {[1, 2, 3].map((n) => (
                        <span
                          key={n}
                          className={
                            n <= stars ? 'tm-crimson' : 'tm-soft opacity-35'
                          }
                        >
                          ◆
                        </span>
                      ))}
                    </span>

                    {unlocked ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onStartUnit(unit, 'guide')}
                          className="tm-btn-solid px-3.5 py-2 text-[11px]"
                        >
                          Guia →
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartUnit(unit, 'practice')}
                          className="tm-btn px-3.5 py-2 text-[11px]"
                        >
                          Praticar ↗
                        </button>
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tm-soft">
                        <TmLock size={11} />
                        <span>Bloqueado</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ====================================================================
       * 04. INLINE INTERACTIVE AI SENTENCE LAB (FULL-BLEED INVERTED BAND)
       * ================================================================== */}
      <section className="tm-band-inverted">
        <div
          className={`tm-lava-orb ${
            theme === 'dark' ? 'tm-lava-light' : 'tm-lava-dark'
          } -top-24 right-[-5rem] w-[420px] h-[420px]`}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Manifesto Column */}
            <div className="lg:col-span-5 space-y-5">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] opacity-75">
                <span className="w-2 h-2 bg-[#B11226]" aria-hidden="true" />
                <span>
                  04 / LABORATÓRIO_IA //{' '}
                  {hasApiKey ? 'GEMINI API' : 'MOTOR LOCAL'}
                </span>
              </p>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-[-0.03em] leading-[0.98]">
                Teste seu inglês ao vivo.
              </h2>

              <p className="font-study text-sm sm:text-base opacity-80 leading-relaxed">
                Escreva qualquer frase em inglês para receber correção gramatical, a forma como um nativo diria e explicação objetiva em português — com áudio en-US imediato.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenAiTutor('chat')}
                  className="tm-btn-inv-outline px-4 py-2.5 text-xs"
                >
                  <span>Abrir Chat Completo</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>

            {/* Right Interactive Live Sentence Workbench */}
            <div className="lg:col-span-7 border border-[var(--tm-inv-ink)] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--tm-inv-rule-subtle)] font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                <span>ENTRADA // FRASE EM INGLÊS</span>
                <span className="opacity-65">CONTEXTO: {track.shortName}</span>
              </div>

              {/* Quick Test Prompts */}
              <div className="flex flex-wrap gap-2">
                {labSuggestions.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setLabSentence(sample);
                      setLabFeedback(null);
                    }}
                    className="px-2.5 py-1 border border-[var(--tm-inv-rule)] font-mono text-[11px] opacity-80 hover:opacity-100 hover:bg-[var(--tm-inv-ink)] hover:text-[var(--tm-inv-bg)] transition-colors duration-120 cursor-pointer text-left"
                  >
                    + &quot;{sample}&quot;
                  </button>
                ))}
              </div>

              <form onSubmit={handleLabSubmit} className="space-y-3">
                <textarea
                  rows={2}
                  value={labSentence}
                  onChange={(e) => setLabSentence(e.target.value)}
                  placeholder="Digite uma frase em inglês (ex.: I need of help to turn off it)..."
                  className="w-full p-3.5 tm-input-inv font-mono text-sm resize-none"
                />

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setLabSentence('');
                      setLabFeedback(null);
                    }}
                    className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-65 hover:opacity-100 cursor-pointer"
                  >
                    [LIMPAR]
                  </button>

                  <button
                    type="submit"
                    disabled={!labSentence.trim() || labLoading}
                    className="tm-btn-inv-solid px-5 py-2.5 text-xs"
                  >
                    <span>
                      {labLoading ? 'ANALISANDO...' : 'ANALISAR FRASE →'}
                    </span>
                  </button>
                </div>
              </form>

              {labFeedback && (
                <div className="pt-4 border-t border-[var(--tm-inv-ink)] space-y-3 animate-pop-in">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#B11226] text-[#F2F2EC]">
                      <TmCheck size={11} />
                      <span>{labFeedback.scoreLabel}</span>
                    </span>
                    <span className="opacity-65">
                      {labFeedback.source === 'gemini'
                        ? 'GEMINI API'
                        : 'MOTOR LOCAL'}
                    </span>
                  </div>

                  <div className="tm-matrix-inv grid-cols-1 sm:grid-cols-2">
                    <div className="tm-cell-inv p-3.5 space-y-1.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-65">
                        VERSÃO CORRIGIDA
                      </p>
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-study text-sm font-bold leading-snug">
                          {labFeedback.corrected}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(labFeedback.corrected, {
                              rate: settings?.speechRate || 0.95,
                            })
                          }
                          className="tm-btn-inv-outline w-8 h-8 shrink-0"
                          title="Ouvir versão corrigida"
                        >
                          <TmSpeaker size={13} />
                        </button>
                      </div>
                    </div>

                    <div className="tm-cell-inv p-3.5 space-y-1.5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-65">
                        VERSÃO NATIVA
                      </p>
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-study text-sm font-bold leading-snug">
                          {labFeedback.naturalVersion}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(labFeedback.naturalVersion, {
                              rate: settings?.speechRate || 0.95,
                            })
                          }
                          className="tm-btn-inv-solid w-8 h-8 shrink-0"
                          title="Ouvir versão nativa"
                        >
                          <TmSpeaker size={13} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="font-study text-sm opacity-85 leading-relaxed">
                    {labFeedback.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
