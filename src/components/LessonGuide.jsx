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
  PixelArrowRight,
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
            <mark
              key={idx}
              className={`px-1.5 py-0.5 rounded-[4px] font-extrabold ${accentClass}`}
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
    <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-6 pb-28 lg:pb-16 animate-slide-up space-y-6">
      {/* Top 2-Stage Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="btn-tactile btn-paper px-4 py-2 text-xs"
        >
          <PixelArrowLeft size={14} />
          <span>Voltar ao Mapa</span>
        </button>

        <div className="inline-flex items-center gap-1.5 studio-nav p-1.5">
          <span className="px-3.5 py-1.5 rounded-[10px] font-mono text-xs font-bold uppercase bg-[#0F172E] text-white dark:bg-[#FFC421] dark:text-[#0A0F29]">
            1. Guia
          </span>
          <button
            type="button"
            onClick={onStartPractice}
            className="px-3.5 py-1.5 rounded-[10px] font-mono text-xs font-bold uppercase ink-muted hover:ink-main hover:bg-[#F6F1E7] dark:hover:bg-[#19244D] transition-colors cursor-pointer"
          >
            2. Prática ({unit.exercises.length})
          </button>
        </div>
      </div>

      {/* Console Chapter Banner */}
      <header className="console-screen p-6 sm:p-8 space-y-3">
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {biomeMeta && (
                <span
                  className={`pixel-chip px-2.5 py-1 text-[10px] ${biomeMeta.badgeClass}`}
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
      <section className="studio-card p-5 sm:p-7 space-y-5">
        <div>
          <p className="eyebrow-tag ink-soft mb-1">
            <span className="inline-block w-2 h-2 bg-[#FFC421] border border-[#0F172E]" />
            <span>01 • Fundamentos</span>
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold ink-main tracking-tight">
            Explicação Direta (Em Português)
          </h2>
        </div>

        <p className="font-study text-base ink-main leading-relaxed">
          {guide.summary}
        </p>

        <div className="grid grid-cols-1 gap-3">
          {guide.rules.map((rule, idx) => (
            <div key={idx} className="studio-callout p-4 space-y-1.5">
              <h3 className="font-display text-base font-extrabold ink-main">
                {idx + 1}. {rule.title}
              </h3>
              <p className="font-study text-sm ink-muted leading-relaxed">
                {rule.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CEFR Vocabulary Cards */}
      {unit.vocabularyList && unit.vocabularyList.length > 0 && (
        <section className="studio-card p-5 sm:p-7 space-y-5">
          <div>
            <p className="eyebrow-tag ink-soft mb-1">
              <span className="inline-block w-2 h-2 bg-[#1C84D6] border border-[#0F172E]" />
              <span>Vocabulário • {unit.cefr} {unit.biome}</span>
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold ink-main tracking-tight">
              Cartas de Vocabulário
            </h2>
            <p className="font-study text-sm ink-muted mt-1">
              Palavra, classe gramatical, uso real e pronúncia en-US.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {unit.vocabularyList.map((item, idx) => {
              const key = `vocab-${idx}`;
              return (
                <div
                  key={item.word}
                  className="studio-subcard p-4 flex flex-col justify-between gap-3.5"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-2xl font-extrabold ink-main tracking-tight">
                          {item.word}
                        </span>
                        <span className="pixel-chip px-2 py-0.5 text-[10px] bg-white dark:bg-[#131B3B] ink-muted">
                          {item.pos}
                        </span>
                      </div>
                      <span className="pixel-chip px-2 py-0.5 text-[10px] bg-[#22A046] text-white">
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

                  <div className="pt-3 border-t border-soft space-y-2">
                    <p className="font-mono text-xs sm:text-[13px] font-semibold text-[#0E64A8] dark:text-[#7CCBFF]">
                      "{item.exampleEn}"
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
                          className={`btn-tactile px-2.5 py-1 text-[10px] ${
                            speakingKey === `${key}-norm`
                              ? 'btn-green'
                              : 'btn-blue'
                          }`}
                          title={`Ouvir: ${item.exampleEn}`}
                        >
                          <PixelSpeaker size={13} />
                          <span>Ouvir</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSpeak(item.exampleEn, key, true)}
                          className={`btn-tactile px-2 py-1 text-[10px] ${
                            speakingKey === `${key}-slow`
                              ? 'btn-gold'
                              : 'btn-paper'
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

      {/* Phrasal Verbs Cards */}
      {guide.phrasalMeta && guide.phrasalMeta.length > 0 && (
        <section className="studio-card p-5 sm:p-7 space-y-5">
          <div>
            <p className="eyebrow-tag ink-soft mb-1">
              <span className="inline-block w-2 h-2 bg-[#8B3DFF] border border-[#0F172E]" />
              <span>Sentido Real & Separação</span>
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold ink-main tracking-tight">
              Literal vs. Idiomático & Separável / Inseparável
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {guide.phrasalMeta.map((item) => (
              <div
                key={item.verb}
                className="studio-subcard p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-display text-xl font-extrabold text-[#6820D6] dark:text-[#D0A6FF]">
                      {item.verb}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {item.cefr && (
                        <span className="pixel-chip px-2 py-0.5 text-[10px] bg-[#0F172E] text-[#FFC421]">
                          {item.cefr}
                        </span>
                      )}
                      <span
                        className={`pixel-chip px-2 py-0.5 text-[10px] ${
                          item.separable
                            ? 'bg-[#22A046] text-white'
                            : 'bg-[#FFC421] text-[#0F172E]'
                        }`}
                      >
                        {item.separable ? (
                          <>
                            <PixelSplit size={12} />
                            Separável
                          </>
                        ) : (
                          <>
                            <PixelLock size={12} />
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

                <div className="pt-2.5 border-t border-soft space-y-1">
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

      {/* Visual Table */}
      {guide.table && (
        <section className="studio-card p-5 sm:p-7 space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold ink-main tracking-tight">
            {guide.table.title}
          </h2>
          <div className="overflow-x-auto rounded-[14px] border-2 border-[#0F172E] dark:border-[#2D3F80]">
            <table className="w-full text-left border-collapse font-study text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0F172E] dark:bg-[#0A0F29] text-white border-b-2 border-[#0F172E]">
                  {guide.table.headers.map((h) => (
                    <th
                      key={h}
                      className="py-3 px-4 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFC421] whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DACB] dark:divide-[#223063]">
                {guide.table.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="odd:bg-white even:bg-[#FAF6EE] dark:odd:bg-[#131B3B] dark:even:bg-[#0E1530]"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3 px-4 align-top ${
                          cIdx === 0
                            ? 'font-mono font-bold text-[#0E64A8] dark:text-[#FFC421] whitespace-nowrap'
                            : 'ink-main'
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

      {/* Common Mistakes */}
      {guide.commonMistakes && guide.commonMistakes.length > 0 && (
        <section className="studio-card overflow-hidden">
          <div className="px-5 sm:px-7 py-4 bg-[#FFE4E6] dark:bg-[#3A111B] bg-dot-header border-b-[2.5px] border-[#0F172E] dark:border-[#2D3F80] flex items-center gap-2.5">
            <PixelAlert size={20} />
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#9B141E] dark:text-[#FFB5B5] tracking-tight">
              Armadilhas Comuns de Brasileiros
            </h2>
          </div>

          <div className="p-5 sm:p-7 space-y-3">
            {guide.commonMistakes.map((m, idx) => (
              <div key={idx} className="studio-subcard p-4 space-y-2">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs sm:text-sm font-bold">
                  <span className="inline-flex items-center gap-1.5 text-[#C72838] dark:text-[#FF8585]">
                    <PixelClose size={14} />
                    <span className="line-through">{m.wrong}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#167A34] dark:text-[#8EF0AA]">
                    <PixelCheck size={14} />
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
      <section className="studio-card p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="eyebrow-tag ink-soft mb-1">
              <span className="inline-block w-2 h-2 bg-[#22A046] border border-[#0F172E]" />
              <span>Áudio Nativo en-US</span>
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
            className="btn-tactile btn-purple px-3.5 py-2 text-xs"
          >
            <PixelGuideNPC size={17} />
            <span>+3 Exemplos (Guia IA)</span>
          </button>
        </div>

        <div className="space-y-3">
          {guide.examples.map((ex, idx) => {
            const key = `ex-${idx}`;
            const normPlaying = speakingKey === `${key}-norm`;
            const slowPlaying = speakingKey === `${key}-slow`;

            return (
              <div
                key={idx}
                className="studio-subcard p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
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
                    <p className="font-mono text-xs font-semibold text-[#9A5B00] dark:text-[#FFC421] pt-0.5">
                      ▸ {ex.note}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSpeak(ex.en, key, false)}
                    className={`btn-tactile px-3 py-2 text-xs ${
                      normPlaying ? 'btn-green' : 'btn-blue'
                    }`}
                    title="Ouvir em velocidade normal (en-US)"
                    aria-label={`Ouvir: ${ex.en}`}
                  >
                    <PixelSpeaker size={14} />
                    <span>Ouvir</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSpeak(ex.en, key, true)}
                    className={`btn-tactile px-2.5 py-2 text-xs ${
                      slowPlaying ? 'btn-gold' : 'btn-paper'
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

      {/* Bottom CTA Console Bar */}
      <div className="console-screen p-5 sm:p-6">
        <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onOpenPracticeSentence}
            className="btn-arcade btn-console-ghost px-4 py-3 text-xs"
          >
            <PixelGuideNPC size={18} />
            <span>Praticar minha frase (Guia IA)</span>
          </button>

          <button
            type="button"
            onClick={onStartPractice}
            className={`btn-arcade px-6 py-3 text-xs sm:text-sm ${track.accent.btnClass}`}
          >
            <PixelSword size={17} />
            <span>Começar Prática Interativa</span>
            <PixelArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
