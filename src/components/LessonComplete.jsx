import React from 'react';
import {
  Trophy,
  Star,
  Zap,
  Target,
  Flame,
  ArrowRight,
  Sparkles,
  RotateCcw,
} from 'lucide-react';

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
    <div className="max-w-xl mx-auto px-4 sm:px-6 pt-8 pb-28 lg:pb-12 animate-pop-in">
      <div className="card-duo p-6 sm:p-8 text-center space-y-6 shadow-xl">
        {/* Trophy + Stars */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#FFD43B] to-[#FF9600] border-b-[6px] border-[#D97706] flex items-center justify-center text-white shadow-lg animate-float-slow">
            <Trophy className="w-12 h-12" strokeWidth={2.3} />
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-9 h-9 transition-all ${
                  n <= stars
                    ? 'fill-[#FFC800] text-[#E5A800] scale-110 drop-shadow-sm'
                    : 'text-slate-200 dark:text-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <span
            className={`inline-block text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full ${track.accent.softBg} ${track.accent.text}`}
          >
            {track.shortName} • Unidade {unit.unitNumber} Concluída!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {accuracy >= 90
              ? 'Desempenho impecável!'
              : accuracy >= 70
              ? 'Excelente progresso!'
              : 'Lição concluída com sucesso!'}
          </h2>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            Você completou <strong>{unit.title}</strong> e desbloqueou o próximo passo da sua jornada.
          </p>
        </div>

        {/* Gamification Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border-2 border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/30 p-3.5">
            <div className="flex items-center justify-center gap-1 text-amber-500 mb-1">
              <Zap className="w-4 h-4 fill-amber-400" />
              <span className="text-[11px] font-black uppercase">XP Ganho</span>
            </div>
            <p className="text-xl font-black text-amber-600 dark:text-amber-400">
              +{xpEarned}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-emerald-200 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/30 p-3.5">
            <div className="flex items-center justify-center gap-1 text-emerald-500 mb-1">
              <Target className="w-4 h-4" />
              <span className="text-[11px] font-black uppercase">Precisão</span>
            </div>
            <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">
              {accuracy}%
            </p>
          </div>

          <div className="rounded-2xl border-2 border-orange-200 dark:border-orange-800/60 bg-orange-50 dark:bg-orange-950/30 p-3.5">
            <div className="flex items-center justify-center gap-1 text-orange-500 mb-1">
              <Flame className="w-4 h-4 fill-orange-500" />
              <span className="text-[11px] font-black uppercase">Ofensiva</span>
            </div>
            <p className="text-xl font-black text-orange-600 dark:text-orange-400">
              {streakCount}d
            </p>
          </div>
        </div>

        {/* AI Practice Promo */}
        <div className="rounded-2xl border-2 border-purple-200 dark:border-purple-900/60 bg-purple-50/70 dark:bg-purple-950/30 p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
          <div>
            <p className="text-xs font-black text-purple-800 dark:text-purple-200">
              Quer fixar ainda mais "{unit.title}"?
            </p>
            <p className="text-xs font-semibold text-purple-700/80 dark:text-purple-300/80">
              Crie uma frase sua em inglês e deixe o Tutor de IA corrigir!
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPracticeSentence}
            className="btn-3d px-3.5 py-2 text-xs bg-purple-600 hover:bg-purple-500 text-white border-purple-800 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Praticar frase</span>
          </button>
        </div>

        {/* Primary Actions */}
        <div className="space-y-2.5 pt-1">
          {nextUnit ? (
            <button
              type="button"
              onClick={() => onGoToNextUnit(nextUnit)}
              className={`w-full btn-3d py-3.5 px-6 text-base text-white ${track.accent.bg} ${track.accent.bgHover} ${track.accent.borderDark}`}
            >
              <span>Próxima: Unidade {nextUnit.unitNumber} ({nextUnit.title})</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : null}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onRetryLesson}
              className="btn-3d py-2.5 px-4 text-sm bg-slate-100 hover:bg-slate-200/80 dark:bg-[#243540] dark:hover:bg-[#2D414F] text-slate-700 dark:text-slate-200 border-slate-300 dark:border-[#19252C]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Refazer</span>
            </button>

            <button
              type="button"
              onClick={onGoToPath}
              className="btn-3d py-2.5 px-4 text-sm bg-white dark:bg-[#1D2B33] hover:bg-slate-50 dark:hover:bg-[#243540] text-slate-800 dark:text-slate-100 border-slate-300 dark:border-[#31444F]"
            >
              Voltar à Trilha
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
