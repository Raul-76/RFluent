import React, { useState } from 'react';
import { CEFR_BIOMES_MAP } from '../data/tracks';
import { speakEnglish } from '../utils/speech';
import {
  PixelBiomeIcon,
  PixelXpStar,
  PixelSpeaker,
  PixelGuideNPC,
  PixelSword,
  PixelArrowLeft,
  PixelAlert,
  PixelCheck,
  PixelClose,
  PixelSplit,
  PixelLock,
} from './PixelIcons';

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightedSentence({ sentence, highlight, accentClass }) {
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
            <mark key={idx} className={`px-1 py-0.5 font-extrabold ${accentClass}`}>
              {part}
            </mark>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

export default function LessonGuide({
  track,
  unit,
  speechRate,
  onBack,
  onStartPractice,
  onRequestMoreExamples,
  onOpenPracticeSentence,
}) {
  const [speakingKey, setSpeakingKey] = useState(null);
  const { guide } = unit;
  const biomeMeta = CEFR_BIOMES_MAP[unit.cefr] || null;

  const handleSpeak = (text, key, slow = false) => {
    speakEnglish(text, {
      slow,
      rate: speechRate,
      onStart: () => setSpeakingKey(`${key}-${slow ? 'slow' : 'norm'}`),
      onEnd: () => setSpeakingKey(null),
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-6 pb-28 lg:pb-16 animate-slide-up space-y-8">
      {/* Top 2-Stage Architectural Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-rule">
        <button
          type="button"
          onClick={onBack}
          className="tm-btn px-3.5 py-2 text-xs"
        >
          <PixelArrowLeft size={13} />
          <span>Voltar ao Mapa</span>
        </button>

        <div className="inline-flex border border-rule-strong divide-x divide-[var(--rf-rule)]">
          <span className="px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.08em] bg-[var(--rf-invert-bg)] text-[var(--rf-invert-ink)]">
            01 / Guia
          </span>
          <button
            type="button"
            onClick={onStartPractice}
            className="px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] ink-muted hover:bg-[var(--rf-invert-bg)] hover:text-[var(--rf-invert-ink)] transition-colors duration-120 cursor-pointer"
          >
            02 / Prática ({unit.exercises.length}) →
          </button>
        </div>
      </div>

      {/* Console Chapter Banner (Preserving 16-bit console focal identity) */}
      <header className="console-screen p-6 sm:p-8 space-y-3">
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {biomeMeta && (
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] font-mono text-[10px] font-bold uppercase tracking-wider ${biomeMeta.badgeClass}`}
                >
                  <PixelBiomeIcon biome={biomeMeta.id} size={14} />
                  <span>
                    {biomeMeta.id} • {biomeMeta.name}
                  </span>
                </span>
              )}
              <span className="console-hud-pill px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
                {track.shortName} • Missão #{String(unit.unitNumber).padStart(2, '0')}
              </span>
            </div>

            <span className="console-hud-pill px-3 py-1 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#FFC421] tabular-nums">
              <PixelXpStar size={15} />+{unit.xpReward} XP
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-[-0.025em] leading-tight">
            {unit.title}
          </h1>
          <p className="font-study text-sm sm:text-base text-[#CBD9F5] leading-relaxed">
            {unit.subtitle}
          </p>
          {unit.source && (
            <p className="font-mono text-[11px] text-[#9BB0E0]">
              Fonte CEFR: <strong className="text-[#FFC421]">{unit.source}</strong>
            </p>
          )}
        </div>
      </header>

      {/* 1. Direct Explanation */}
      <section className="tm-frame p-5 sm:p-7 space-y-5">
        <div className="pb-3 border-b border-rule-subtle">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] ink-muted mb-1">
            01 / FUNDAMENTOS
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold ink-main tracking-tight">
            Explicação Direta (Em Português)
          </h2>
        </div>

        <p className="font-study text-base ink-body leading-relaxed">
          {guide.summary}
        </p>

        <div className="space-y-3">
          {guide.rules.map((rule, idx) => (
            <div key={idx} className="tm-callout p-4 space-y-1.5">
              <h3 className="font-display text-base font-extrabold ink-main">
                <span className="font-mono text-xs ink-muted mr-2">
                  [0{idx + 1}]
                </span>
                {rule.title}
              </h3>
              <p className="font-study text-sm ink-body leading-relaxed">
                {rule.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CEFR Vocabulary Matrix */}
      {unit.vocabularyList && unit.vocabularyList.length > 0 && (
        <section className="space-y-4">
          <div className="pb-3 border-b border-rule">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] ink-muted mb-1">
              VOCABULÁRIO // {unit.cefr} {unit.biome}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold ink-main tracking-tight">
              Cartas de Vocabulário
            </h2>
            <p className="font-study text-sm ink-muted mt-1">
              Palavra, classe gramatical, uso real e pronúncia en-US.
            </p>
          </div>

          <div className="tm-matrix grid-cols-1 sm:grid-cols-2">
            {unit.vocabularyList.map((item, idx) => {
              const key = `vocab-${idx}`;
              return (
                <div
                  key={item.word}
                  className="tm-matrix-cell p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-2xl font-extrabold ink-main tracking-tight">
                          {item.word}
                        </span>
                        <span className="tm-chip px-2 py-0.5 ink-muted">
                          {item.pos}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#16A34A] text-[#0A0A0A]">
                        {item.cefr}
                      </span>
                    </div>

                    <p className="font-study text-sm font-bold ink-main">
                      {item.pt}
                    </p>
                    <p className="font-study text-xs sm:text-sm ink-muted leading-relaxed">
                      {item.usage}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-rule-subtle space-y-2">
                    <p className="font-mono text-xs sm:text-[13px] font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                      &quot;{item.exampleEn}&quot;
                    </p>
                    <p className="font-study text-xs ink-muted">
                      {item.examplePt}
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="font-mono text-[10px] ink-soft truncate">
                        {item.source}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            handleSpeak(item.exampleEn, key, false)
                          }
                          className={`px-2.5 py-1 text-[10px] ${
                            speakingKey === `${key}-norm`
                              ? 'tm-btn-emerald'
                              : 'tm-btn-solid'
                          }`}
                          title={`Ouvir: ${item.exampleEn}`}
                        >
                          <PixelSpeaker size={12} />
                          <span>Ouvir</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSpeak(item.exampleEn, key, true)}
                          className={`px-2 py-1 text-[10px] ${
                            speakingKey === `${key}-slow`
                              ? 'tm-btn-gold'
                              : 'tm-btn'
                          }`}
                          title="Ouvir devagar (0.7x)"
                        >
                          0.7x
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Phrasal Verbs Matrix */}
      {guide.phrasalMeta && guide.phrasalMeta.length > 0 && (
        <section className="space-y-4">
          <div className="pb-3 border-b border-rule">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] ink-muted mb-1">
              SENTIDO REAL & SEPARAÇÃO
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold ink-main tracking-tight">
              Literal vs. Idiomático & Separável / Inseparável
            </h2>
          </div>

          <div className="tm-matrix grid-cols-1 sm:grid-cols-2">
            {guide.phrasalMeta.map((item) => (
              <div
                key={item.verb}
                className="tm-matrix-cell p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-display text-xl font-extrabold text-[#6D28D9] dark:text-[#D8B4FE]">
                      {item.verb}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {item.cefr && (
                        <span className="tm-chip px-2 py-0.5 ink-main">
                          {item.cefr}
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase px-2 py-0.5 ${
                          item.separable
                            ? 'bg-[#16A34A] text-[#0A0A0A]'
                            : 'bg-[#FFC421] text-[#0A0A0A]'
                        }`}
                      >
                        {item.separable ? (
                          <>
                            <PixelSplit size={11} />
                            Separável
                          </>
                        ) : (
                          <>
                            <PixelLock size={11} />
                            Inseparável
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  <p className="font-study text-xs ink-soft line-through">
                    Literal: {item.literal}
                  </p>
                  <p className="font-study text-sm font-bold ink-main">
                    Idiomático: {item.idiomatic}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-rule-subtle space-y-1">
                  <p className="font-study text-xs ink-muted">
                    {item.separableNote}
                  </p>
                  {item.source && (
                    <p className="font-mono text-[10px] ink-soft">
                      {item.source}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Visual Ledger Table */}
      {guide.table && (
        <section className="space-y-3">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold ink-main tracking-tight">
            {guide.table.title}
          </h2>
          <div className="overflow-x-auto border border-rule-strong">
            <table className="w-full text-left border-collapse font-study text-xs sm:text-sm">
              <thead>
                <tr className="bg-[var(--rf-invert-bg)] text-[var(--rf-invert-ink)] border-b border-rule-strong">
                  {guide.table.headers.map((h) => (
                    <th
                      key={h}
                      className="py-3 px-4 font-mono text-[11px] font-bold uppercase tracking-[0.1em] whitespace-nowrap border-r border-rule last:border-r-0"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--rf-rule-subtle)]">
                {guide.table.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="odd:bg-[var(--rf-card)] even:bg-[var(--rf-card-sub)]"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3 px-4 align-top border-r border-rule-subtle last:border-r-0 ${
                          cIdx === 0
                            ? 'font-mono font-bold text-[#B46900] dark:text-[#FFC421] whitespace-nowrap'
                            : 'ink-body'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Common Mistakes (Surgical Crimson Ledger) */}
      {guide.commonMistakes && guide.commonMistakes.length > 0 && (
        <section className="border border-[#B11226] dark:border-[#EF4960] bg-[var(--rf-card)]">
          <div className="px-5 sm:px-7 py-3.5 bg-[#B11226] text-[#F2F2EC] flex items-center gap-2.5">
            <PixelAlert size={18} />
            <h2 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.1em]">
              Armadilhas Comuns de Brasileiros
            </h2>
          </div>

          <div className="divide-y divide-[var(--rf-rule-subtle)]">
            {guide.commonMistakes.map((m, idx) => (
              <div key={idx} className="p-4 sm:p-5 space-y-2">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-sm font-bold">
                  <span className="inline-flex items-center gap-1.5 ink-crimson">
                    <PixelClose size={13} />
                    <span className="line-through">{m.wrong}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#15803D] dark:text-[#86EFAC]">
                    <PixelCheck size={13} />
                    <span>{m.right}</span>
                  </span>
                </div>
                <p className="font-study text-sm ink-muted leading-relaxed">
                  {m.reason}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contextual Examples with Audio */}
      <section className="tm-frame p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-rule-subtle">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] ink-muted mb-1">
              ÁUDIO NATIVO EN-US
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold ink-main tracking-tight">
              Exemplos Contextualizados
            </h2>
            <p className="font-study text-sm ink-muted mt-1">
              Ouça em velocidade normal ou lenta (0.7x) e repita em voz alta.
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestMoreExamples}
            className="tm-btn-solid px-3.5 py-2 text-xs"
          >
            <PixelGuideNPC size={16} />
            <span>+3 Exemplos (IA) ↗</span>
          </button>
        </div>

        <div className="divide-y divide-[var(--rf-rule-subtle)] border border-rule-subtle">
          {guide.examples.map((ex, idx) => {
            const key = `ex-${idx}`;
            const normPlaying = speakingKey === `${key}-norm`;
            const slowPlaying = speakingKey === `${key}-slow`;

            return (
              <div
                key={idx}
                className="p-4 bg-[var(--rf-card-sub)] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <p className="font-study text-base font-bold ink-main leading-snug">
                    <HighlightedSentence
                      sentence={ex.en}
                      highlight={ex.highlight}
                      accentClass={track.accent.highlightClass}
                    />
                  </p>
                  <p className="font-study text-sm ink-muted">{ex.pt}</p>
                  {ex.note && (
                    <p className="font-mono text-xs font-semibold text-[#B46900] dark:text-[#FFC421] pt-0.5">
                      ▸ {ex.note}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSpeak(ex.en, key, false)}
                    className={`px-3 py-2 text-xs ${
                      normPlaying ? 'tm-btn-emerald' : 'tm-btn-solid'
                    }`}
                    title="Ouvir em velocidade normal (en-US)"
                    aria-label={`Ouvir: ${ex.en}`}
                  >
                    <PixelSpeaker size={13} />
                    <span>Ouvir</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSpeak(ex.en, key, true)}
                    className={`px-2.5 py-2 text-xs ${
                      slowPlaying ? 'tm-btn-gold' : 'tm-btn'
                    }`}
                    title="Ouvir devagar (0.7x)"
                    aria-label={`Ouvir devagar: ${ex.en}`}
                  >
                    0.7x
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Polarity-Inverted Action Bar */}
      <div className="tm-inverted p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onOpenPracticeSentence}
            className="tm-btn-on-invert-outline px-4 py-3 text-xs"
          >
            <PixelGuideNPC size={17} />
            <span>Praticar minha frase (IA) ↗</span>
          </button>

          <button
            type="button"
            onClick={onStartPractice}
            className="tm-btn-on-invert-solid px-6 py-3 text-xs sm:text-sm"
          >
            <PixelSword size={16} />
            <span>Começar Prática Interativa →</span>
          </button>
        </div>
      </div>
    </div>
  );
}
