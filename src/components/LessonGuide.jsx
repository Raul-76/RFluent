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
              className={`px-1.5 py-0.5 font-extrabold ${accentClass}`}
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
    <div className="max-w-4xl mx-auto px-3 sm:px-6 pt-5 pb-28 lg:pb-14 animate-slide-up">
      {/* Top 2-Stage RPG Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <button
          type="button"
          onClick={onBack}
          className="pixel-btn pixel-btn-wood px-4 py-2 text-[11px]"
        >
          <PixelArrowLeft size={15} />
          <span>Voltar ao Mapa</span>
        </button>

        <div className="flex items-center gap-1.5 rpg-wood-plate p-1.5">
          <span className="pixel-btn pixel-btn-gold px-3.5 py-1.5 text-[11px] cursor-default">
            1. Grimório (Guia)
          </span>
          <button
            type="button"
            onClick={onStartPractice}
            className="pixel-btn pixel-btn-slate px-3.5 py-1.5 text-[11px]"
          >
            2. Prática ({unit.exercises.length})
          </button>
        </div>
      </div>

      {/* Ornate Grimoire Chapter Header */}
      <div className="rpg-board p-5 sm:p-6 mb-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {biomeMeta && (
              <span
                className={`pixel-badge px-2.5 py-1 text-[11px] ${biomeMeta.badgeClass}`}
              >
                <PixelBiomeIcon biome={biomeMeta.id} size={15} />
                <span>
                  {biomeMeta.id} • {biomeMeta.name}
                </span>
              </span>
            )}
            <span className="pixel-badge px-2.5 py-1 text-[11px] bg-[#3b1c0c] dark:bg-[#0b1336] text-[#fff4d4]">
              {track.shortName} • Missão #{unit.unitNumber}
            </span>
          </div>

          <span className="rpg-inset px-3 py-1 inline-flex items-center gap-1.5 font-pixelUi text-xs font-bold text-[#a35b00] dark:text-[#ffc421]">
            <PixelXpStar size={16} />+{unit.xpReward} XP
          </span>
        </div>

        <h1 className="font-pixel text-sm sm:text-base rpg-title leading-relaxed">
          {unit.title}
        </h1>
        <p className="font-study text-sm rpg-muted leading-relaxed">
          {unit.subtitle}
        </p>
        {unit.source && (
          <p className="font-study text-xs rpg-soft">
            Fonte CEFR: <strong className="rpg-title">{unit.source}</strong>
          </p>
        )}
      </div>

      <div className="space-y-5">
        {/* 1. Direct Explanation in Portuguese */}
        <section className="rpg-card p-5 sm:p-6 space-y-4">
          <h2 className="font-pixelUi text-xs sm:text-sm rpg-title">
            1. Explicação Direta (Em Português)
          </h2>

          <p className="font-study text-sm sm:text-[15px] rpg-text leading-relaxed font-medium">
            {guide.summary}
          </p>

          <div className="grid grid-cols-1 gap-3">
            {guide.rules.map((rule, idx) => (
              <div key={idx} className="rpg-callout p-4 space-y-1.5">
                <h3 className="font-pixelUi text-xs rpg-title">
                  {idx + 1}. {rule.title}
                </h3>
                <p className="font-study text-sm rpg-text leading-relaxed">
                  {rule.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CEFR Collectible Vocabulary Cards */}
        {unit.vocabularyList && unit.vocabularyList.length > 0 && (
          <section className="rpg-card p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-pixelUi text-xs sm:text-sm rpg-title">
                Cartas de Vocabulário ({unit.cefr} — {unit.biome})
              </h2>
              <p className="font-study text-xs sm:text-sm rpg-muted mt-1">
                Palavra, classe gramatical, uso real e pronúncia en-US.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {unit.vocabularyList.map((item, idx) => {
                const key = `vocab-${idx}`;
                return (
                  <div
                    key={item.word}
                    className="rpg-inset p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-retro text-2xl font-bold rpg-title">
                            {item.word}
                          </span>
                          <span className="pixel-badge px-2 py-0.5 text-[10px] bg-[#3b1c0c] dark:bg-[#24397c] text-[#fff4d4]">
                            {item.pos}
                          </span>
                        </div>
                        <span className="pixel-badge px-2 py-0.5 text-[10px] bg-[#196b2b] text-[#e7ffe4]">
                          {item.cefr}
                        </span>
                      </div>

                      <p className="font-study text-sm font-bold rpg-text">
                        {item.pt}
                      </p>
                      <p className="font-study text-xs sm:text-sm rpg-muted leading-relaxed">
                        {item.usage}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t-2 rpg-divider space-y-2">
                      <p className="font-mono text-xs sm:text-[13px] font-bold text-[#125894] dark:text-[#fff4d4]">
                        "{item.exampleEn}"
                      </p>
                      <p className="font-study text-xs rpg-muted">
                        {item.examplePt}
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="font-study text-[11px] rpg-soft truncate">
                          {item.source}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              handleSpeak(item.exampleEn, key, false)
                            }
                            className={`pixel-btn px-2.5 py-1 text-[10px] ${
                              speakingKey === `${key}-norm`
                                ? 'pixel-btn-green'
                                : 'pixel-btn-blue'
                            }`}
                            title={`Ouvir: ${item.exampleEn}`}
                          >
                            <PixelSpeaker size={14} />
                            <span>Ouvir</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleSpeak(item.exampleEn, key, true)
                            }
                            className={`pixel-btn px-2 py-1 text-[10px] ${
                              speakingKey === `${key}-slow`
                                ? 'pixel-btn-gold'
                                : 'pixel-btn-wood'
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
          <section className="rpg-card p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-pixelUi text-xs sm:text-sm rpg-title">
                Literal vs. Idiomático & Separável / Inseparável
              </h2>
              <p className="font-study text-xs sm:text-sm rpg-muted mt-1">
                Cada phrasal verb inclui nível CEFR, sentido real e regra de posição do pronome.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {guide.phrasalMeta.map((item) => (
                <div
                  key={item.verb}
                  className="rpg-inset p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-retro text-xl font-bold text-[#5a228c] dark:text-[#f2d4ff]">
                        {item.verb}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {item.cefr && (
                          <span className="pixel-badge px-2 py-0.5 text-[10px] bg-[#3b1c0c] dark:bg-[#162354] text-[#ffe04d]">
                            {item.cefr}
                          </span>
                        )}
                        <span
                          className={`pixel-badge px-2 py-0.5 text-[10px] ${
                            item.separable
                              ? 'bg-[#196b2b] text-[#e7ffe4]'
                              : 'bg-[#a8551d] text-[#fff4d4]'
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

                    <p className="font-study text-xs rpg-soft line-through">
                      Literal: {item.literal}
                    </p>
                    <p className="font-study text-sm font-bold rpg-text">
                      Idiomático: {item.idiomatic}
                    </p>
                  </div>

                  <div className="pt-2 border-t-2 rpg-divider space-y-1">
                    <p className="font-study text-xs rpg-muted">
                      {item.separableNote}
                    </p>
                    {item.source && (
                      <p className="font-study text-[11px] rpg-soft">
                        {item.source}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 2. Visual Table */}
        {guide.table && (
          <section className="rpg-card p-5 sm:p-6 space-y-3">
            <h2 className="font-pixelUi text-xs sm:text-sm rpg-title">
              {guide.table.title}
            </h2>
            <div className="overflow-x-auto rpg-inset">
              <table className="w-full text-left border-collapse font-study text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-[#140905] bg-[#3b1c0c] dark:bg-[#24397c]">
                    {guide.table.headers.map((h) => (
                      <th
                        key={h}
                        className="py-2.5 px-3 font-pixelUi text-[11px] text-[#ffe04d] whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#cfb07c] dark:divide-[#1e3070]">
                  {guide.table.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="odd:bg-[#f7ebd2] even:bg-[#efe0be] dark:odd:bg-[#0b143b] dark:even:bg-[#111d4d]"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-2.5 px-3 align-top ${
                            cIdx === 0
                              ? 'font-mono font-bold text-[#8c3d06] dark:text-[#ffc421] whitespace-nowrap'
                              : 'rpg-text'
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

        {/* 3. Common Mistakes of Brazilians (Carved Oak Tavern Signboard) */}
        {guide.commonMistakes && guide.commonMistakes.length > 0 && (
          <section className="rpg-wood-plate p-5 sm:p-6 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <PixelAlert size={20} />
              <h2 className="font-pixelUi text-xs sm:text-sm text-[#ffe04d] pixel-shadow-sm">
                Armadilhas Comuns de Brasileiros
              </h2>
            </div>

            <div className="space-y-3">
              {guide.commonMistakes.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-[#241006] dark:bg-[#091138] border-2 border-[#120804] p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs sm:text-sm font-bold">
                    <span className="inline-flex items-center gap-1.5 text-[#ffb5b5]">
                      <PixelClose size={14} className="text-[#f25252]" />
                      <span className="line-through">{m.wrong}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#9bf06b]">
                      <PixelCheck size={14} className="text-[#4dbf42]" />
                      <span>{m.right}</span>
                    </span>
                  </div>
                  <p className="font-study text-xs sm:text-sm text-[#f7ebd2] leading-relaxed">
                    {m.reason}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Contextual Examples with Audio */}
        <section className="rpg-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-pixelUi text-xs sm:text-sm rpg-title">
                Exemplos Contextualizados (Áudio en-US)
              </h2>
              <p className="font-study text-xs sm:text-sm rpg-muted mt-1">
                Ouça em velocidade normal ou lenta (0.7x) e repita em voz alta.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestMoreExamples}
              className="pixel-btn pixel-btn-purple px-3 py-2 text-[11px]"
            >
              <PixelGuideNPC size={18} />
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
                  className="rpg-inset p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <p className="font-study text-sm sm:text-base font-bold rpg-text leading-snug">
                      <HighlightedSentence
                        sentence={ex.en}
                        highlight={ex.highlight}
                        accentClass={track.accent.highlightClass}
                      />
                    </p>
                    <p className="font-study text-xs sm:text-sm rpg-muted">
                      {ex.pt}
                    </p>
                    {ex.note && (
                      <p className="font-study text-xs font-semibold rpg-title">
                        ▸ {ex.note}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSpeak(ex.en, key, false)}
                      className={`pixel-btn px-3 py-2 text-[11px] ${
                        normPlaying ? 'pixel-btn-green' : 'pixel-btn-blue'
                      }`}
                      title="Ouvir em velocidade normal (en-US)"
                      aria-label={`Ouvir: ${ex.en}`}
                    >
                      <PixelSpeaker size={15} />
                      <span>Ouvir</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSpeak(ex.en, key, true)}
                      className={`pixel-btn px-2.5 py-2 text-[11px] ${
                        slowPlaying ? 'pixel-btn-gold' : 'pixel-btn-wood'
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

        {/* Bottom CTA Bar */}
        <div className="rpg-board p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onOpenPracticeSentence}
            className="pixel-btn pixel-btn-purple px-4 py-3 text-xs"
          >
            <PixelGuideNPC size={20} />
            <span>Praticar minha frase (Guia IA)</span>
          </button>

          <button
            type="button"
            onClick={onStartPractice}
            className={`pixel-btn px-6 py-3 text-xs sm:text-sm ${track.accent.btnClass}`}
          >
            <PixelSword size={18} />
            <span>Começar Prática Interativa</span>
            <PixelArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
