import React from 'react';
import {
  BookOpen,
  Layers,
  Zap,
  Sparkles,
  Settings,
  GraduationCap,
} from 'lucide-react';
import { TRACKS } from '../data/tracks';

const ICON_MAP = {
  BookOpen,
  Layers,
  Zap,
};

export default function Sidebar({
  activeTrack,
  onSelectTrack,
  progress,
  onOpenAiTutor,
  onOpenSettings,
  hasApiKey,
}) {
  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-72 border-r-2 border-slate-200 dark:border-[#2A3C46] bg-white dark:bg-[#131F24] z-40">
        {/* Brand */}
        <div className="px-6 pt-6 pb-5 flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#58CC02] border-b-4 border-[#46A302] flex items-center justify-center text-white shadow-sm">
            <GraduationCap className="w-6 h-6" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-[#58CC02] leading-none">
              LinguaUp
            </h1>
            <p className="text-xs font-bold text-slate-400 dark:text-slate-500 mt-0.5">
              Inglês para Brasileiros
            </p>
          </div>
        </div>

        {/* Track Navigation */}
        <div className="px-4 flex-1 overflow-y-auto">
          <p className="px-3 mb-2 text-[11px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Trilhas de Aprendizado
          </p>
          <nav className="space-y-2.5" aria-label="Trilhas de aprendizado">
            {TRACKS.map((track) => {
              const Icon = ICON_MAP[track.icon] || BookOpen;
              const isActive = activeTrack === track.id;
              const trackProgress = progress[track.id] || {};
              const completedCount = track.units.filter(
                (u) => trackProgress[u.id]?.completed
              ).length;
              const totalCount = track.units.length;
              const pct = Math.round((completedCount / totalCount) * 100);

              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(track.id)}
                  className={`w-full text-left rounded-2xl p-3.5 border-2 transition-all duration-150 group ${
                    isActive
                      ? `${track.accent.softBg} ${track.accent.softBorder} shadow-sm`
                      : 'border-transparent hover:bg-slate-100/80 dark:hover:bg-[#1D2B33]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                        isActive
                          ? `${track.accent.bg} text-white border-b-[3px] ${track.accent.borderDark}`
                          : 'bg-slate-100 dark:bg-[#23343E] text-slate-500 dark:text-slate-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={2.5} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`font-extrabold text-sm truncate ${
                            isActive
                              ? 'text-slate-900 dark:text-white'
                              : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {track.shortName}
                        </span>
                        <span className="text-[11px] font-black text-slate-400 dark:text-slate-400 shrink-0">
                          {completedCount}/{totalCount}
                        </span>
                      </div>
                      <p className="text-[11px] font-bold text-slate-400 dark:text-slate-400 truncate mt-0.5">
                        {track.badge}
                      </p>
                      <div className="mt-2 h-2 w-full rounded-full bg-slate-200/80 dark:bg-[#2B3E49] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${track.accent.bg}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* AI Tutor Shortcut Card */}
          <div className="mt-6">
            <p className="px-3 mb-2 text-[11px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Assistente
            </p>
            <button
              type="button"
              onClick={onOpenAiTutor}
              className="w-full rounded-2xl p-3.5 border-2 border-purple-200 dark:border-purple-900/60 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-[#261D38] dark:to-[#1C253B] hover:border-purple-300 dark:hover:border-purple-700 transition-all text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center border-b-[3px] border-indigo-800 shrink-0 group-hover:scale-105 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-extrabold text-sm text-purple-950 dark:text-purple-100">
                      Tutor de IA
                    </span>
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        hasApiKey ? 'bg-emerald-500' : 'bg-purple-500'
                      }`}
                      title={hasApiKey ? 'Gemini API conectada' : 'Modo local ativo'}
                    />
                  </div>
                  <p className="text-[11px] font-bold text-purple-700/80 dark:text-purple-300/80 truncate">
                    {hasApiKey ? 'Gemini API ativa' : 'Modo local inteligente'}
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Settings Footer */}
        <div className="p-4 border-t-2 border-slate-100 dark:border-[#24343D]">
          <button
            type="button"
            onClick={onOpenSettings}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-extrabold text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1D2B33] transition-colors"
          >
            <Settings className="w-5 h-5 text-slate-400" />
            <span>Configurações</span>
          </button>
        </div>
      </aside>

      {/* Mobile Fixed Bottom Navigation */}
      <nav
        aria-label="Navegação móvel"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#131F24]/95 backdrop-blur border-t-2 border-slate-200 dark:border-[#2A3C46] px-2 py-1.5 safe-area-bottom"
      >
        <div className="grid grid-cols-5 gap-1 max-w-lg mx-auto">
          {TRACKS.map((track) => {
            const Icon = ICON_MAP[track.icon] || BookOpen;
            const isActive = activeTrack === track.id;
            const trackProgress = progress[track.id] || {};
            const completedCount = track.units.filter(
              (u) => trackProgress[u.id]?.completed
            ).length;

            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onSelectTrack(track.id)}
                className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl border-2 transition-all ${
                  isActive
                    ? `${track.accent.softBg} ${track.accent.softBorder} ${track.accent.text}`
                    : 'border-transparent text-slate-500 dark:text-slate-400'
                }`}
              >
                <div className="relative">
                  <Icon className="w-5 h-5" strokeWidth={2.4} />
                  {completedCount > 0 && (
                    <span
                      className={`absolute -top-1.5 -right-2.5 text-[9px] font-black px-1 rounded-full text-white ${track.accent.bg}`}
                    >
                      {completedCount}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-extrabold mt-0.5 truncate max-w-full">
                  {track.shortName}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenAiTutor}
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl border-2 border-transparent text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/30"
          >
            <Sparkles className="w-5 h-5" strokeWidth={2.4} />
            <span className="text-[10px] font-extrabold mt-0.5">Tutor IA</span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-xl border-2 border-transparent text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1D2B33]"
          >
            <Settings className="w-5 h-5" strokeWidth={2.3} />
            <span className="text-[10px] font-extrabold mt-0.5">Ajustes</span>
          </button>
        </div>
      </nav>
    </>
  );
}
