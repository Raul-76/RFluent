import React from 'react';
import {
  Flame,
  Zap,
  Heart,
  Infinity as InfinityIcon,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Sparkles,
  GraduationCap,
} from 'lucide-react';
import { getTodayISO } from '../utils/storage';

export default function TopBar({
  track,
  trackCompletedCount,
  trackTotalCount,
  xp,
  streak,
  heartsEnabled,
  hearts,
  maxHearts,
  onToggleHearts,
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onOpenAiTutor,
}) {
  const pct = Math.round((trackCompletedCount / Math.max(1, trackTotalCount)) * 100);
  const studiedToday = streak?.lastStudyDate === getTodayISO();

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#131F24]/95 backdrop-blur border-b-2 border-slate-200 dark:border-[#2A3C46]">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Mobile Logo + Active Track Progress Bar */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 max-w-md">
          <div className="lg:hidden w-9 h-9 rounded-xl bg-[#58CC02] border-b-[3px] border-[#46A302] flex items-center justify-center text-white shrink-0">
            <GraduationCap className="w-5 h-5" strokeWidth={2.5} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
              <span className={`truncate ${track.accent.text}`}>
                {track.shortName}
              </span>
              <span className="text-slate-500 dark:text-slate-400 shrink-0">
                {trackCompletedCount}/{trackTotalCount} ({pct}%)
              </span>
            </div>
            <div className="mt-1 h-3 w-full rounded-full bg-slate-200 dark:bg-[#263842] overflow-hidden p-[2px]">
              <div
                className={`h-full rounded-full transition-all duration-500 ${track.accent.bg} relative`}
                style={{ width: `${Math.max(pct, trackCompletedCount > 0 ? 6 : 0)}%` }}
              >
                <div className="absolute inset-x-1.5 top-[2px] h-[3px] rounded-full bg-white/35" />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Gamification Stats & Quick Toggles */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Daily Streak */}
          <div
            title={
              studiedToday
                ? `Ofensiva ativa! Você já praticou hoje (${streak.count} dia${streak.count === 1 ? '' : 's'}).`
                : 'Complete 1 lição hoje para manter ou iniciar sua ofensiva diária!'
            }
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border-2 font-black text-xs sm:text-sm transition-colors ${
              studiedToday
                ? 'bg-orange-50 border-orange-200 text-orange-500 dark:bg-orange-950/30 dark:border-orange-800/60 dark:text-orange-400'
                : 'bg-slate-50 border-slate-200 text-slate-500 dark:bg-[#1D2B33] dark:border-[#31444F] dark:text-slate-400'
            }`}
          >
            <Flame
              className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${
                studiedToday ? 'fill-orange-500 text-orange-500' : 'text-orange-400'
              }`}
            />
            <span>{streak?.count || 0}</span>
          </div>

          {/* Total XP */}
          <div
            title="XP acumulado em todas as trilhas"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border-2 bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-950/30 dark:border-amber-800/60 dark:text-amber-400 font-black text-xs sm:text-sm"
          >
            <Zap className="w-4 h-4 sm:w-[18px] sm:h-[18px] fill-amber-400 text-amber-500" />
            <span>{xp}</span>
            <span className="hidden sm:inline text-[11px] opacity-80">XP</span>
          </div>

          {/* Hearts Toggle (Enable / Disable lives so study never gets blocked) */}
          <button
            type="button"
            onClick={onToggleHearts}
            title={
              heartsEnabled
                ? 'Vidas ativadas (clique para ativar modo estudo livre sem vidas)'
                : 'Modo estudo livre: vidas desativadas (clique para ativar vidas)'
            }
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border-2 font-black text-xs sm:text-sm transition-all active:scale-95 ${
              heartsEnabled
                ? 'bg-rose-50 border-rose-200 text-rose-500 hover:bg-rose-100/70 dark:bg-rose-950/30 dark:border-rose-800/60 dark:text-rose-400'
                : 'bg-emerald-50 border-emerald-200 text-emerald-600 hover:bg-emerald-100/70 dark:bg-emerald-950/30 dark:border-emerald-800/60 dark:text-emerald-400'
            }`}
          >
            <Heart
              className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${
                heartsEnabled
                  ? 'fill-rose-500 text-rose-500'
                  : 'text-emerald-500'
              }`}
            />
            {heartsEnabled ? (
              <span>
                {hearts}/{maxHearts}
              </span>
            ) : (
              <span className="inline-flex items-center gap-0.5">
                <InfinityIcon className="w-4 h-4" />
              </span>
            )}
          </button>

          {/* Sound Effects Toggle */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Desativar sons' : 'Ativar sons'}
            title={soundEnabled ? 'Sons ativados' : 'Sons silenciados'}
            className="hidden sm:flex items-center justify-center w-9 h-9 rounded-xl border-2 border-slate-200 dark:border-[#31444F] bg-white dark:bg-[#1D2B33] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#243540] transition-colors"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
            className="flex items-center justify-center w-9 h-9 rounded-xl border-2 border-slate-200 dark:border-[#31444F] bg-white dark:bg-[#1D2B33] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#243540] transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-500" />
            )}
          </button>

          {/* Desktop Quick AI Tutor Button */}
          <button
            type="button"
            onClick={onOpenAiTutor}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs border-b-[3px] border-purple-800 active:border-b-0 active:translate-y-[3px] transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tutor IA</span>
          </button>
        </div>
      </div>
    </header>
  );
}
