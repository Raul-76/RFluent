import React from 'react';
import { TmReplay } from './TextmodeIcons';

export default function LessonComplete({
  track,
  unit,
  result,
  streakCount,
  nextUnit,
  onGoToPath,
  onGoToNextUnit,
  onRetryLesson,
  onOpenPracticeSentence,
}) {
  const { accuracy, stars, xpEarned } = result;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-28 lg:pb-16 animate-pop-in space-y-6">
      {/* Monumental Completion Header */}
      <div className="tm-band-inverted p-8 sm:p-10 text-center space-y-5">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] opacity-75">
          ● {track.shortName} // {unit.cefr || unit.level} // MÓDULO CONCLUÍDO
        </p>

        {/* Monumental Accuracy Numeral */}
        <div className="flex items-baseline justify-center gap-1">
          <span className="font-mono text-7xl sm:text-8xl font-bold leading-none tabular-nums tracking-tighter">
            {accuracy}
          </span>
          <span className="font-mono text-3xl font-bold text-[#B11226]">%</span>
        </div>

        {/* Mastery Diamonds */}
        <div
          className="font-mono text-2xl tracking-[0.3em]"
          aria-label={`Domínio ${stars} de 3`}
        >
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={n <= stars ? 'text-[#B11226]' : 'opacity-25'}
            >
              ◆
            </span>
          ))}
        </div>

        <div className="space-y-1">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight">
            {accuracy >= 90
              ? 'Domínio Excelente'
              : accuracy >= 70
              ? 'Módulo Consolidado'
              : 'Prática Finalizada'}
          </h2>
          <p className="font-study text-sm opacity-80">
            Progresso salvo em <strong>{unit.title}</strong>.
          </p>
        </div>
      </div>

      {/* Metrics Ledger & Next Actions */}
      <div className="tm-frame p-6 space-y-6">
        <div className="tm-matrix-subtle grid-cols-3 text-center">
          <div className="tm-cell p-4 space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] tm-muted">
              PONTOS
            </p>
            <p className="font-mono text-2xl font-bold tm-ink tabular-nums">
              +{xpEarned}
            </p>
          </div>

          <div className="tm-cell p-4 space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] tm-muted">
              DOMÍNIO
            </p>
            <p className="font-mono text-2xl font-bold tm-crimson tabular-nums">
              {stars}/3
            </p>
          </div>

          <div className="tm-cell p-4 space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] tm-muted">
              SEQUÊNCIA
            </p>
            <p className="font-mono text-2xl font-bold tm-ink tabular-nums">
              {streakCount}D
            </p>
          </div>
        </div>

        {/* AI Writing Transfer Prompt */}
        <div className="tm-callout p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] tm-ink">
              APLICAÇÃO ATIVA // TUTOR IA
            </p>
            <p className="font-study text-xs sm:text-sm tm-muted mt-0.5">
              Escreva uma frase própria usando &quot;{unit.title}&quot; para fixar o conteúdo.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPracticeSentence}
            className="tm-btn px-3.5 py-2 text-xs shrink-0"
          >
            Testar frase ↗
          </button>
        </div>

        <div className="space-y-2.5">
          {nextUnit && (
            <button
              type="button"
              onClick={() => onGoToNextUnit(nextUnit)}
              className="w-full tm-btn-solid py-3.5 px-5 text-xs justify-between"
            >
              <span className="truncate">
                Próximo: [{String(nextUnit.unitNumber).padStart(2, '0')}]{' '}
                {nextUnit.title}
              </span>
              <span aria-hidden="true">→</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onRetryLesson}
              className="tm-btn-ghost py-2.5 px-4 text-xs"
            >
              <TmReplay size={13} />
              <span>Refazer</span>
            </button>

            <button
              type="button"
              onClick={onGoToPath}
              className="tm-btn py-2.5 px-4 text-xs"
            >
              Diretório
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
