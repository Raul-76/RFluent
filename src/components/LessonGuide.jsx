import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Volume2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Sparkles,
  BookOpen,
  Lightbulb,
  Split,
  Lock,
  MessageSquarePlus,
} from 'lucide-react';
import { speakEnglish } from '../utils/speech';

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
              className={`px-1.5 py-0.5 rounded-lg font-black ${accentClass}`}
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
  const [speakingIdx, setSpeakingIdx] = useState(null);
  const { guide } = unit;

  const handleSpeak = (text, idx, slow = false) => {
    speakEnglish(text, {
      slow,
      rate: speechRate,
      onStart: () => setSpeakingIdx(`${idx}-${slow ? 'slow' : 'norm'}`),
      onEnd: () => setSpeakingIdx(null),
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-28 lg:pb-14 animate-slide-up">
      {/* Top Lesson Stepper Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 border-slate-200 dark:border-[#31444F] bg-white dark:bg-[#1D2B33] text-sm font-extrabold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#243540] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Trilha</span>
        </button>

        {/* 2-Stage Pedagogical Stepper */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#1D2B33] p-1 rounded-2xl border-2 border-slate-200 dark:border-[#31444F]">
          <span
            className={`px-3 py-1.5 rounded-xl text-xs font-black text-white ${track.accent.bg}`}
          >
            1. Guia da Lição
          </span>
          <button
            type="button"
            onClick={onStartPractice}
            className="px-3 py-1.5 rounded-xl text-xs font-extrabold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors"
          >
            2. Prática ({unit.exercises.length})
          </button>
        </div>
      </div>

      {/* Unit Header Banner */}
      <div
        className={`rounded-3xl p-5 sm:p-6 text-white bg-gradient-to-br ${track.accent.gradient} border-b-[5px] ${track.accent.borderDark} shadow-md mb-6`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-black uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            {track.shortName} • Unidade {unit.unitNumber} • {unit.level}
          </span>
          <span className="text-xs font-black bg-black/15 px-3 py-1 rounded-full">
            +{unit.xpReward} XP na prática
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
          {unit.title}
        </h1>
        <p className="text-sm sm:text-base font-bold text-white/90 mt-1">
          {unit.subtitle}
        </p>
      </div>

      <div className="space-y-6">
        {/* 1. Direct Explanation in Portuguese */}
        <section className="card-duo p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center ${track.accent.softBg} ${track.accent.text}`}
            >
              <Lightbulb className="w-4 h-4" strokeWidth={2.5} />
            </div>
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              Explicação Direta
            </h2>
          </div>

          <p className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-200 leading-relaxed">
            {guide.summary}
          </p>

          <div className="grid grid-cols-1 gap-3 pt-1">
            {guide.rules.map((rule, idx) => (
              <div
                key={idx}
                className="rounded-2xl p-4 bg-slate-50 dark:bg-[#16232A] border-2 border-slate-100 dark:border-[#293B45]"
              >
                <h3 className={`text-sm font-black mb-1 ${track.accent.text}`}>
                  {idx + 1}. {rule.title}
                </h3>
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
                  {rule.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Optional Phrasal Verb Literal vs Idiomatic + Separable Cards */}
        {guide.phrasalMeta && guide.phrasalMeta.length > 0 && (
          <section className="card-duo p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                Literal vs. Idiomático & Regra de Separação
              </h2>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                Entenda por que traduzir ao pé da letra engana e saiba quando o pronome vai no meio.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {guide.phrasalMeta.map((item) => (
                <div
                  key={item.verb}
                  className="rounded-2xl border-2 border-slate-200 dark:border-[#2C3F4A] bg-slate-50/70 dark:bg-[#16232A] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-base font-black text-purple-700 dark:text-purple-300">
                        {item.verb}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                          item.separable
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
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

                    <p className="text-xs font-bold text-slate-400 line-through">
                      Literal: {item.literal}
                    </p>
                    <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100 mt-1">
                      Real: {item.idiomatic}
                    </p>
                  </div>

                  <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/80 dark:border-[#263842]">
                    {item.separableNote}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 2. Visual Table */}
        {guide.table && (
          <section className="card-duo p-5 sm:p-6 space-y-3">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              {guide.table.title}
            </h2>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-200 dark:border-[#2E424E]">
                    {guide.table.headers.map((h) => (
                      <th
                        key={h}
                        className="py-2.5 px-3 text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#263842]">
                  {guide.table.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="hover:bg-slate-50 dark:hover:bg-[#23343E]/60 transition-colors"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-2.5 px-3 align-top ${
                            cIdx === 0
                              ? 'font-black text-slate-900 dark:text-white whitespace-nowrap'
                              : 'font-semibold text-slate-700 dark:text-slate-300'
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

        {/* 3. Common Mistakes of Brazilians */}
        {guide.commonMistakes && guide.commonMistakes.length > 0 && (
          <section className="rounded-2xl border-2 border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-[#2A2416] p-5 sm:p-6 space-y-3.5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
              <h2 className="text-lg font-black text-amber-950 dark:text-amber-200">
                Erros Comuns de Brasileiros
              </h2>
            </div>

            <div className="space-y-3">
              {guide.commonMistakes.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white dark:bg-[#1D2B33] border-2 border-amber-200/70 dark:border-amber-900/40 p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-extrabold">
                    <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
                      <XCircle className="w-4 h-4 shrink-0" />
                      <span className="line-through">{m.wrong}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{m.right}</span>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
                    {m.reason}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Contextual Examples with Web Speech API Audio */}
        <section className="card-duo p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                Exemplos Contextualizados (Áudio en-US)
              </h2>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Ouça em velocidade normal ou lenta (0.7x) e repita em voz alta.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestMoreExamples}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-100 hover:bg-purple-200/80 dark:bg-purple-950/60 dark:hover:bg-purple-900/60 text-purple-700 dark:text-purple-200 text-xs font-black transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mais exemplos com IA</span>
            </button>
          </div>

          <div className="space-y-3">
            {guide.examples.map((ex, idx) => {
              const normPlaying = speakingIdx === `${idx}-norm`;
              const slowPlaying = speakingIdx === `${idx}-slow`;

              return (
                <div
                  key={idx}
                  className="rounded-2xl border-2 border-slate-200 dark:border-[#2C3F4A] bg-slate-50/70 dark:bg-[#16232A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                      <HighlightedSentence
                        sentence={ex.en}
                        highlight={ex.highlight}
                        accentClass={`${track.accent.softBg} ${track.accent.text}`}
                      />
                    </p>
                    <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                      {ex.pt}
                    </p>
                    {ex.note && (
                      <p className="text-xs font-semibold text-slate-400 dark:text-slate-400">
                        💡 {ex.note}
                      </p>
                    )}
                  </div>

                  {/* Audio Controls: Normal + Slow */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSpeak(ex.en, idx, false)}
                      className={`btn-3d px-3.5 py-2 text-xs text-white ${
                        normPlaying
                          ? 'bg-emerald-500 border-emerald-700 scale-105'
                          : 'bg-[#1CB0F6] hover:bg-[#14A3E6] border-[#1899D6]'
                      }`}
                      title="Ouvir em velocidade normal (en-US)"
                      aria-label={`Ouvir: ${ex.en}`}
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Ouvir</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSpeak(ex.en, idx, true)}
                      className={`btn-3d px-2.5 py-2 text-xs ${
                        slowPlaying
                          ? 'bg-amber-400 text-amber-950 border-amber-600'
                          : 'bg-white dark:bg-[#23343E] text-slate-700 dark:text-slate-200 border-slate-300 dark:border-[#19252C] hover:bg-slate-100'
                      }`}
                      title="Ouvir devagar (0.7x)"
                      aria-label={`Ouvir devagar: ${ex.en}`}
                    >
                      🐢 0.7x
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA Bar */}
        <div className="card-duo p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onOpenPracticeSentence}
            className="btn-3d px-4 py-3 text-sm bg-purple-100 hover:bg-purple-200/70 dark:bg-purple-950/60 dark:hover:bg-purple-900/60 text-purple-800 dark:text-purple-200 border-purple-300 dark:border-purple-800"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Praticar minha frase com IA</span>
          </button>

          <button
            type="button"
            onClick={onStartPractice}
            className={`btn-3d px-6 py-3.5 text-base text-white ${track.accent.bg} ${track.accent.bgHover} ${track.accent.borderDark} shadow-md`}
          >
            <span>Começar Prática Interativa</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
