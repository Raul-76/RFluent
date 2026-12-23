import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Split,
  Lock,
} from 'lucide-react';
import { CEFR_BIOMES_MAP } from '../data/tracks';
import { speakEnglish } from '../utils/speech';
import {
  PixelBiomeIcon,
  PixelXpStar,
  PixelSpeaker,
  PixelGuideNPC,
  PixelSword,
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
    <div className="max-w-3xl mx-auto px-3 sm:px-6 pt-4 pb-28 lg:pb-14 animate-slide-up">
      {/* Top 2-Stage RPG Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <button
          type="button"
          onClick={onBack}
          className="pixel-btn pixel-btn-slate px-3.5 py-2 text-[11px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Trilha</span>
        </button>

        <div className="flex items-center gap-1.5 pixel-panel p-1">
          <span className="pixel-btn pixel-btn-gold px-3 py-1.5 text-[10px] cursor-default">
            1. Guia
          </span>
          <button
            type="button"
            onClick={onStartPractice}
            className="pixel-btn pixel-btn-slate px-3 py-1.5 text-[10px]"
          >
            2. Prática ({unit.exercises.length})
          </button>
        </div>
      </div>

      {/* Unit Quest Header Panel */}
      <div className="pixel-panel-indigo p-5 sm:p-6 mb-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {biomeMeta && (
              <span
                className={`pixel-badge px-2.5 py-1 text-[10px] ${biomeMeta.badgeClass}`}
              >
                <PixelBiomeIcon biome={biomeMeta.id} size={14} />
                <span>
                  {biomeMeta.id} • {biomeMeta.name}
                </span>
              </span>
            )}
            <span className="pixel-badge px-2.5 py-1 text-[10px] bg-[#111938] text-[#dbeafe]">
              {track.shortName} • Missão #{unit.unitNumber}
            </span>
          </div>

          <span className="pixel-panel-deep px-2.5 py-1 inline-flex items-center gap-1 font-pixel text-[10px] text-[#f4c542]">
            <PixelXpStar size={14} />+{unit.xpReward} XP
          </span>
        </div>

        <h1 className="font-pixel text-sm sm:text-base text-[#f4c542] pixel-shadow leading-relaxed">
          {unit.title}
        </h1>
        <p className="font-study text-xs sm:text-sm text-[#e2e8f0]">
          {unit.subtitle}
        </p>
        {unit.source && (
          <p className="font-study text-[11px] text-[#93c5fd]">
            Fonte CEFR: <strong className="text-[#fde68a]">{unit.source}</strong>
          </p>
        )}
      </div>

      <div className="space-y-5">
        {/* 1. Direct Explanation in Portuguese */}
        <section className="pixel-panel p-5 sm:p-6 space-y-4">
          <h2 className="font-pixelUi text-xs sm:text-sm text-[#f4c542] pixel-shadow-sm">
            1. Explicação Direta (Em Português)
          </h2>

          <p className="font-study text-sm sm:text-[15px] text-[#f8fafc] leading-relaxed">
            {guide.summary}
          </p>

          <div className="grid grid-cols-1 gap-3">
            {guide.rules.map((rule, idx) => (
              <div key={idx} className="pixel-panel-deep p-4 space-y-1.5">
                <h3 className="font-pixelUi text-xs text-[#f4c542]">
                  {idx + 1}. {rule.title}
                </h3>
                <p className="font-study text-xs sm:text-sm text-[#dbeafe] leading-relaxed">
                  {rule.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CEFR Vocabulary Cards (Words Track — word, POS, contextual PT, usage, audio!) */}
        {unit.vocabularyList && unit.vocabularyList.length > 0 && (
          <section className="pixel-panel p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-pixelUi text-xs sm:text-sm text-[#f4c542] pixel-shadow-sm">
                  Cartas de Vocabulário ({unit.cefr} — {unit.biome})
                </h2>
                <p className="font-study text-xs text-[#bfdbfe] mt-1">
                  Palavra, classe gramatical, uso real e pronúncia en-US.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {unit.vocabularyList.map((item, idx) => {
                const key = `vocab-${idx}`;
                return (
                  <div
                    key={item.word}
                    className="pixel-panel-deep p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-retro text-xl font-bold text-[#f4c542]">
                            {item.word}
                          </span>
                          <span className="ml-2 pixel-badge px-1.5 py-0.5 text-[9px] bg-[#283b7a] text-[#bfdbfe]">
                            {item.pos}
                          </span>
                        </div>
                        <span className="pixel-badge px-1.5 py-0.5 text-[9px] bg-[#1b264f] text-[#86efac]">
                          {item.cefr}
                        </span>
                      </div>

                      <p className="font-study text-sm font-bold text-white">
                        {item.pt}
                      </p>
                      <p className="font-study text-xs text-[#dbeafe] leading-relaxed">
                        {item.usage}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-[#283b7a] space-y-2">
                      <p className="font-study text-xs font-bold text-[#fde68a]">
                        "{item.exampleEn}"
                      </p>
                      <p className="font-study text-[11px] text-[#cbd5e1]">
                        {item.examplePt}
                      </p>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="font-study text-[10px] text-[#93c5fd] truncate">
                          {item.source}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleSpeak(item.exampleEn, key, false)}
                            className={`pixel-btn px-2 py-1 text-[10px] ${
                              speakingKey === `${key}-norm`
                                ? 'pixel-btn-green'
                                : 'pixel-btn-blue'
                            }`}
                            title={`Ouvir: ${item.exampleEn}`}
                          >
                            <PixelSpeaker size={13} />
                            <span>Ouvir</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSpeak(item.exampleEn, key, true)}
                            className={`pixel-btn px-2 py-1 text-[10px] ${
                              speakingKey === `${key}-slow`
                                ? 'pixel-btn-gold'
                                : 'pixel-btn-slate'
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

        {/* Phrasal Verbs Literal vs. Idiomatic + Separable / Inseparable Cards */}
        {guide.phrasalMeta && guide.phrasalMeta.length > 0 && (
          <section className="pixel-panel p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-pixelUi text-xs sm:text-sm text-[#f4c542] pixel-shadow-sm">
                Literal vs. Idiomático & Separável / Inseparável
              </h2>
              <p className="font-study text-xs text-[#bfdbfe] mt-1">
                Cada phrasal verb inclui nível CEFR, sentido real e regra de posição do pronome.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {guide.phrasalMeta.map((item) => (
                <div
                  key={item.verb}
                  className="pixel-panel-deep p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-retro text-lg font-bold text-[#e9d5ff]">
                        {item.verb}
                      </span>
                      <div className="flex items-center gap-1">
                        {item.cefr && (
                          <span className="pixel-badge px-1.5 py-0.5 text-[9px] bg-[#1b264f] text-[#f4c542]">
                            {item.cefr}
                          </span>
                        )}
                        <span
                          className={`pixel-badge px-2 py-0.5 text-[9px] ${
                            item.separable
                              ? 'bg-[#2e7d32] text-[#ecfdf5]'
                              : 'bg-[#b8860b] text-[#fef9c3]'
                          }`}
                        >
                          {item.separable ? (
                            <>
                              <Split className="w-3 h-3" />
                              Separável
                            </>
                          ) : (
                            <>
                              <Lock className="w-3 h-3" />
                              Inseparável
                            </>
                          )}
                        </span>
                      </div>
                    </div>

                    <p className="font-study text-xs text-[#94a3b8] line-through">
                      Literal: {item.literal}
                    </p>
                    <p className="font-study text-sm font-bold text-white">
                      Idiomático: {item.idiomatic}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#283b7a] space-y-1">
                    <p className="font-study text-[11px] text-[#dbeafe]">
                      {item.separableNote}
                    </p>
                    {item.source && (
                      <p className="font-study text-[10px] text-[#93c5fd]">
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
          <section className="pixel-panel p-5 sm:p-6 space-y-3">
            <h2 className="font-pixelUi text-xs sm:text-sm text-[#f4c542] pixel-shadow-sm">
              {guide.table.title}
            </h2>
            <div className="overflow-x-auto pixel-panel-deep">
              <table className="w-full text-left border-collapse font-study text-xs sm:text-sm">
                <thead>
                  <tr className="border-b-2 border-[#0a0f24] bg-[#283b7a]">
                    {guide.table.headers.map((h) => (
                      <th
                        key={h}
                        className="py-2.5 px-3 font-pixelUi text-[10px] text-[#f4c542] whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#24346b]">
                  {guide.table.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="hover:bg-[#1e2d61] transition-colors"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-2.5 px-3 align-top ${
                            cIdx === 0
                              ? 'font-bold text-[#f4c542] whitespace-nowrap'
                              : 'text-[#f1f5f9]'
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

        {/* 3. Common Mistakes of Brazilians (Terraria Wood/Amber Trap Panel) */}
        {guide.commonMistakes && guide.commonMistakes.length > 0 && (
          <section className="pixel-panel-wood p-5 sm:p-6 space-y-3.5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#f4c542] shrink-0" />
              <h2 className="font-pixelUi text-xs sm:text-sm text-[#f4c542] pixel-shadow-sm">
                Armadilhas Comuns de Brasileiros
              </h2>
            </div>

            <div className="space-y-3">
              {guide.commonMistakes.map((m, idx) => (
                <div key={idx} className="pixel-panel-deep p-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-study text-xs sm:text-sm font-bold">
                    <span className="inline-flex items-center gap-1.5 text-[#fca5a5]">
                      <XCircle className="w-4 h-4 text-[#e53935] shrink-0" />
                      <span className="line-through">{m.wrong}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#86efac]">
                      <CheckCircle2 className="w-4 h-4 text-[#4caf50] shrink-0" />
                      <span>{m.right}</span>
                    </span>
                  </div>
                  <p className="font-study text-xs sm:text-sm text-[#e2e8f0] leading-relaxed">
                    {m.reason}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Contextual Examples with Audio (en-US) */}
        <section className="pixel-panel p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-pixelUi text-xs sm:text-sm text-[#f4c542] pixel-shadow-sm">
                Exemplos Contextualizados (Áudio en-US)
              </h2>
              <p className="font-study text-xs text-[#bfdbfe] mt-1">
                Ouça em velocidade normal ou lenta (0.7x) e repita em voz alta.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestMoreExamples}
              className="pixel-btn pixel-btn-purple px-3 py-2 text-[10px]"
            >
              <PixelGuideNPC size={16} />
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
                  className="pixel-panel-deep p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <p className="font-study text-sm sm:text-base font-bold text-white leading-snug">
                      <HighlightedSentence
                        sentence={ex.en}
                        highlight={ex.highlight}
                        accentClass={track.accent.highlightClass}
                      />
                    </p>
                    <p className="font-study text-xs sm:text-sm text-[#dbeafe]">
                      {ex.pt}
                    </p>
                    {ex.note && (
                      <p className="font-study text-[11px] text-[#fde68a]">
                        ▸ {ex.note}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSpeak(ex.en, key, false)}
                      className={`pixel-btn px-3 py-2 text-[10px] ${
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
                      className={`pixel-btn px-2.5 py-2 text-[10px] ${
                        slowPlaying ? 'pixel-btn-gold' : 'pixel-btn-slate'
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
        <div className="pixel-panel p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onOpenPracticeSentence}
            className="pixel-btn pixel-btn-purple px-4 py-3 text-xs"
          >
            <PixelGuideNPC size={18} />
            <span>Praticar minha frase (Guia IA)</span>
          </button>

          <button
            type="button"
            onClick={onStartPractice}
            className={`pixel-btn px-6 py-3 text-xs sm:text-sm ${track.accent.btnClass}`}
          >
            <PixelSword size={18} />
            <span>Começar Prática Interativa</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
