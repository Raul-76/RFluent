import React, { useState } from 'react';
import { speakEnglish } from '../utils/speech';
import { isBossUnit } from '../utils/gameProgress';
import { playClick } from '../utils/soundEffects';
import {
  TmSpeaker,
  TmAlert,
  TmCheck,
  TmClose,
  TmSplit,
  TmLock,
  TmBossEmblem,
} from './TextmodeIcons';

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
            <mark key={idx} className={`py-0.5 font-bold ${accentClass}`}>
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
  soundEnabled = true,
  onBack,
  onStartPractice,
  onRequestMoreExamples,
  onOpenPracticeSentence,
}) {
  const [speakingKey, setSpeakingKey] = useState(null);
  const { guide } = unit;
  const indexLabel = String(unit.unitNumber).padStart(2, '0');
  const boss = isBossUnit(track, unit);

  const handleSpeak = (text, key, slow = false) => {
    playClick(soundEnabled);
    speakEnglish(text, {
      slow,
      rate: speechRate,
      onStart: () => setSpeakingKey(`${key}-${slow ? 'slow' : 'norm'}`),
      onEnd: () => setSpeakingKey(null),
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-28 lg:pb-16 animate-slide-up space-y-10">
      {/* Top Game Menu Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-rule">
        <button
          type="button"
          onClick={onBack}
          className="tm-btn px-4 py-2 text-xs"
        >
          <span aria-hidden="true">←</span>
          <span>Mapa de Fases</span>
        </button>

        <div className="inline-flex border border-rule-strong divide-x divide-[var(--tm-rule)]">
          <span className="px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.08em] bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)] inline-flex items-center gap-1.5">
            <span className="tm-cursor text-[#EF4960]" aria-hidden="true">
              ▶
            </span>
            <span>01 / Briefing</span>
          </span>
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onStartPractice();
            }}
            className="px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] tm-muted hover:bg-[var(--tm-inv-bg)] hover:text-[var(--tm-inv-ink)] transition-colors duration-120 cursor-pointer"
          >
            02 / {boss ? 'Boss' : 'Prática'} ({unit.exercises.length}) →
          </button>
        </div>
      </div>

      {/* Monumental Mission Briefing Header */}
      <header className="tm-frame overflow-hidden">
        {boss && (
          <div className="px-6 py-2.5 bg-[#B11226] text-[#F2F2EC] flex items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
            <span className="inline-flex items-center gap-2">
              <TmBossEmblem size={13} />
              <span>DESAFIO BOSS DO BLOCO // BÔNUS +15 XP</span>
            </span>
            <span>ALTA PRIORIDADE</span>
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-rule-subtle font-mono text-[11px] font-bold uppercase tracking-[0.12em]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 tm-crimson">
                <span className="tm-live-dot" aria-hidden="true" />
                <span>{track.shortName}</span>
              </span>
              <span className="tm-muted">
                {unit.cefr || unit.level} · {unit.biome}
              </span>
            </div>
            <span className="tm-ink tabular-nums">
              +{unit.xpReward + (boss ? 15 : 0)} XP
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-4xl sm:text-5xl font-bold leading-none tm-crimson tabular-nums">
                {indexLabel}
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tm-ink tracking-[-0.03em] leading-tight">
                {unit.title}
              </h1>
            </div>
            <p className="font-study text-sm sm:text-base tm-body leading-relaxed max-w-2xl">
              {unit.subtitle}
            </p>
            {unit.source && (
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] tm-soft">
                FONTE: <strong className="tm-ink">{unit.source}</strong>
              </p>
            )}
          </div>
        </div>
      </header>

      {/* 01. Direct Explanation */}
      <section className="space-y-5">
        <div className="pb-3 border-b border-rule">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] tm-muted mb-1">
            01 / FUNDAMENTOS
          </p>
          <h2 className="font-display text-2xl font-extrabold tm-ink tracking-tight uppercase">
            Explicação Direta
          </h2>
        </div>

        <p className="font-study text-base tm-body leading-relaxed">
          {guide.summary}
        </p>

        <div className="space-y-3">
          {guide.rules.map((rule, idx) => (
            <div key={idx} className="tm-callout p-4 sm:p-5 space-y-1.5">
              <h3 className="font-display text-base sm:text-lg font-extrabold tm-ink">
                <span className="font-mono text-xs tm-crimson mr-2.5">
                  [0{idx + 1}]
                </span>
                {rule.title}
              </h3>
              <p className="font-study text-sm tm-body leading-relaxed">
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
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] tm-muted mb-1">
              LÉXICO // {unit.cefr} · {unit.biome}
            </p>
            <h2 className="font-display text-2xl font-extrabold tm-ink tracking-tight uppercase">
              Vocabulário-Alvo
            </h2>
          </div>

          <div className="tm-matrix grid-cols-1 sm:grid-cols-2">
            {unit.vocabularyList.map((item, idx) => {
              const key = `vocab-${idx}`;
              return (
                <div
                  key={item.word}
                  className="tm-cell p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-2xl font-extrabold tm-ink tracking-tight">
                          {item.word}
                        </span>
                        <span className="tm-chip px-2 py-0.5 tm-muted">
                          {item.pos}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)]">
                        {item.cefr}
                      </span>
                    </div>

                    <p className="font-study text-sm font-bold tm-ink">
                      {item.pt}
                    </p>
                    <p className="font-study text-xs sm:text-sm tm-muted leading-relaxed">
                      {item.usage}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-rule-subtle space-y-2">
                    <p className="font-mono text-xs sm:text-[13px] font-semibold tm-ink">
                      &quot;{item.exampleEn}&quot;
                    </p>
                    <p className="font-study text-xs tm-muted">
                      {item.examplePt}
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="font-mono text-[10px] tm-soft truncate">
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
                              ? 'tm-btn-crimson'
                              : 'tm-btn-solid'
                          }`}
                          title={`Ouvir: ${item.exampleEn}`}
                        >
                          <TmSpeaker size={12} />
                          <span>Ouvir</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSpeak(item.exampleEn, key, true)}
                          className={`px-2 py-1 text-[10px] ${
                            speakingKey === `${key}-slow`
                              ? 'tm-btn-crimson'
                              : 'tm-btn'
                          }`}
                          title="Ouvir devagar (0.7x)"
                        >
                          0.7×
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
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] tm-muted mb-1">
              SENTIDO REAL &amp; SEPARABILIDADE
            </p>
            <h2 className="font-display text-2xl font-extrabold tm-ink tracking-tight uppercase">
              Literal vs. Idiomático
            </h2>
          </div>

          <div className="tm-matrix grid-cols-1 sm:grid-cols-2">
            {guide.phrasalMeta.map((item) => (
              <div
                key={item.verb}
                className="tm-cell p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-display text-xl font-extrabold tm-ink">
                      {item.verb}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {item.cefr && (
                        <span className="tm-chip px-2 py-0.5 tm-muted">
                          {item.cefr}
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase px-2 py-0.5 ${
                          item.separable
                            ? 'bg-[#16A34A] text-[#0A0A0A]'
                            : 'bg-[#B11226] text-[#F2F2EC]'
                        }`}
                      >
                        {item.separable ? (
                          <>
                            <TmSplit size={11} />
                            Separável
                          </>
                        ) : (
                          <>
                            <TmLock size={11} />
                            Inseparável
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  <p className="font-study text-xs tm-soft line-through">
                    Literal: {item.literal}
                  </p>
                  <p className="font-study text-sm font-bold tm-ink">
                    Real: {item.idiomatic}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-rule-subtle space-y-1">
                  <p className="font-study text-xs tm-muted">
                    {item.separableNote}
                  </p>
                  {item.source && (
                    <p className="font-mono text-[10px] tm-soft">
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
          <h2 className="font-display text-xl sm:text-2xl font-extrabold tm-ink tracking-tight uppercase">
            {guide.table.title}
          </h2>
          <div className="overflow-x-auto border border-rule-strong">
            <table className="w-full text-left border-collapse font-study text-xs sm:text-sm">
              <thead>
                <tr className="bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)] border-b border-rule-strong">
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
              <tbody className="divide-y divide-[var(--tm-rule-subtle)]">
                {guide.table.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="odd:bg-[var(--tm-surface)] even:bg-[var(--tm-raised)]"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-3 px-4 align-top border-r border-rule-subtle last:border-r-0 ${
                          cIdx === 0
                            ? 'font-mono font-bold tm-crimson whitespace-nowrap'
                            : 'tm-body'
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
        <section className="border border-[#B11226] dark:border-[#EF4960] bg-[var(--tm-surface)]">
          <div className="px-5 sm:px-6 py-3.5 bg-[#B11226] text-[#F2F2EC] flex items-center gap-2.5">
            <TmAlert size={16} />
            <h2 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
              Armadilhas Comuns de Brasileiros
            </h2>
          </div>

          <div className="divide-y divide-[var(--tm-rule-subtle)]">
            {guide.commonMistakes.map((m, idx) => (
              <div key={idx} className="p-4 sm:p-5 space-y-2">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs sm:text-sm font-bold">
                  <span className="inline-flex items-center gap-1.5 tm-crimson">
                    <TmClose size={13} />
                    <span className="line-through">{m.wrong}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#15803D] dark:text-[#22C55E]">
                    <TmCheck size={13} />
                    <span>{m.right}</span>
                  </span>
                </div>
                <p className="font-study text-sm tm-muted leading-relaxed">
                  {m.reason}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contextual Examples with Audio */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 pb-3 border-b border-rule">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] tm-muted mb-1">
              ÁUDIO NATIVO // EN-US
            </p>
            <h2 className="font-display text-2xl font-extrabold tm-ink tracking-tight uppercase">
              Exemplos em Contexto
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onRequestMoreExamples();
            }}
            className="tm-btn-solid px-4 py-2 text-xs"
          >
            <span>+3 Exemplos (IA) ↗</span>
          </button>
        </div>

        <div className="border border-rule-strong divide-y divide-[var(--tm-rule-subtle)] bg-[var(--tm-surface)]">
          {guide.examples.map((ex, idx) => {
            const key = `ex-${idx}`;
            const normPlaying = speakingKey === `${key}-norm`;
            const slowPlaying = speakingKey === `${key}-slow`;

            return (
              <div
                key={idx}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1 min-w-0">
                  <p className="font-study text-base font-bold tm-ink leading-snug">
                    <HighlightedSentence
                      sentence={ex.en}
                      highlight={ex.highlight}
                      accentClass={track.accent.highlightClass}
                    />
                  </p>
                  <p className="font-study text-sm tm-muted">{ex.pt}</p>
                  {ex.note && (
                    <p className="font-mono text-[11px] tm-soft pt-0.5">
                      // {ex.note}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSpeak(ex.en, key, false)}
                    className={`px-3 py-2 text-xs ${
                      normPlaying ? 'tm-btn-crimson' : 'tm-btn-solid'
                    }`}
                    title="Ouvir em velocidade normal (en-US)"
                    aria-label={`Ouvir: ${ex.en}`}
                  >
                    <TmSpeaker size={13} />
                    <span>Ouvir</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSpeak(ex.en, key, true)}
                    className={`px-2.5 py-2 text-xs ${
                      slowPlaying ? 'tm-btn-crimson' : 'tm-btn'
                    }`}
                    title="Ouvir devagar (0.7x)"
                    aria-label={`Ouvir devagar: ${ex.en}`}
                  >
                    0.7×
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Polarity-Inverted Action Bar */}
      <div className="tm-band-inverted p-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onOpenPracticeSentence();
            }}
            className="tm-btn-inv-outline px-4 py-3 text-xs"
          >
            <span>Testar minha frase (IA) ↗</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick(soundEnabled);
              onStartPractice();
            }}
            className="tm-btn-inv-solid px-6 py-3 text-xs sm:text-sm"
          >
            <span className="tm-cursor" aria-hidden="true">
              ▶
            </span>
            <span>{boss ? 'Iniciar Desafio Boss →' : 'Iniciar Missão →'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
