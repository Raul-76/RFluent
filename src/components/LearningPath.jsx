import React, { useState } from 'react';
import {
  Check,
  Lock,
  Star,
  Play,
  BookOpen,
  Sparkles,
  Unlock,
  Trophy,
  ArrowRight,
  Heart,
} from 'lucide-react';
import { TRACKS } from '../data/tracks';

const CURVE_OFFSETS = [0, -44, -64, -28, 28, 60, 32, -24, 0];

export default function LearningPath({
  track,
  progress,
  unlockAll,
  onToggleUnlockAll,
  onStartUnit,
  onSelectTrack,
  onOpenAiTutor,
  heartsEnabled,
  onToggleHearts,
}) {
  const [lockedNoticeId, setLockedNoticeId] = useState(null);
  const trackProgress = progress[track.id] || {};

  // Determine the first uncompleted unit as the "current" recommended unit
  const firstPendingIndex = track.units.findIndex(
    (u) => !trackProgress[u.id]?.completed
  );
  const currentUnitIndex =
    firstPendingIndex === -1 ? track.units.length - 1 : firstPendingIndex;
  const currentUnit = track.units[currentUnitIndex];

  const completedCount = track.units.filter(
    (u) => trackProgress[u.id]?.completed
  ).length;
  const totalStars = track.units.reduce(
    (acc, u) => acc + (trackProgress[u.id]?.stars || 0),
    0
  );
  const maxStars = track.units.length * 3;

  const isUnitUnlocked = (idx) => {
    if (unlockAll || idx === 0) return true;
    const prevUnit = track.units[idx - 1];
    return Boolean(trackProgress[prevUnit.id]?.completed);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-28 lg:pb-12">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
        {/* Main Column: Hero + Vertical Duolingo Path */}
        <div className="xl:col-span-8">
          {/* Track Hero Card */}
          <div
            className={`rounded-3xl p-5 sm:p-6 text-white bg-gradient-to-br ${track.accent.gradient} border-b-[6px] ${track.accent.borderDark} shadow-md relative overflow-hidden`}
          >
            <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
            <div className="absolute right-12 -bottom-10 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <span>{track.badge}</span>
                  <span>•</span>
                  <span>{track.units.length} unidades</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                  {track.name}
                </h2>
                <p className="text-sm font-bold text-white/90 max-w-xl">
                  {track.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onStartUnit(currentUnit, 'guide')}
                className="btn-3d bg-white text-slate-900 border-slate-300 hover:bg-slate-50 px-5 py-3 text-sm shrink-0 shadow-sm"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>
                  {completedCount === track.units.length
                    ? 'Revisar'
                    : `Unidade ${currentUnit.unitNumber}`}
                </span>
              </button>
            </div>

            {/* Sub-bar inside Hero: Stars + Unlock-all Toggle */}
            <div className="relative z-10 mt-5 pt-4 border-t border-white/20 flex flex-wrap items-center justify-between gap-3 text-xs font-extrabold">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 bg-black/15 px-3 py-1.5 rounded-xl">
                  <Trophy className="w-4 h-4 text-amber-300" />
                  {completedCount}/{track.units.length} concluídas
                </span>
                <span className="inline-flex items-center gap-1.5 bg-black/15 px-3 py-1.5 rounded-xl">
                  <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                  {totalStars}/{maxStars} estrelas
                </span>
              </div>

              <button
                type="button"
                onClick={onToggleUnlockAll}
                className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-xl transition-colors"
                title="Permite abrir qualquer unidade imediatamente sem depender da ordem sequencial"
              >
                {unlockAll ? (
                  <>
                    <Unlock className="w-3.5 h-3.5" />
                    <span>Modo Livre: Todas abertas</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Desbloquear todas</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Vertical Sinuous Path */}
          <div className="mt-8 relative flex flex-col items-center">
            {/* Subtle vertical guide spine */}
            <div className="absolute top-12 bottom-16 left-1/2 -translate-x-1/2 w-1.5 rounded-full bg-slate-200/80 dark:bg-[#243640] pointer-events-none" />

            <div className="w-full space-y-7 relative z-10">
              {track.units.map((unit, idx) => {
                const record = trackProgress[unit.id];
                const completed = Boolean(record?.completed);
                const unlocked = isUnitUnlocked(idx);
                const isCurrent = unlocked && idx === currentUnitIndex && !completed;
                const offset = CURVE_OFFSETS[idx % CURVE_OFFSETS.length];

                return (
                  <div
                    key={unit.id}
                    className="flex flex-col items-center"
                  >
                    <div
                      className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 transition-transform duration-300 sm:translate-x-[var(--node-offset)]"
                      style={{ '--node-offset': `${offset}px` }}
                    >
                      {/* Circular Tactile Duolingo Node */}
                      <div className="relative flex flex-col items-center">
                        {isCurrent && (
                          <div className="mb-2.5 animate-float-slow">
                            <div
                              className={`px-3.5 py-1 rounded-xl bg-white dark:bg-[#1D2B33] border-2 ${track.accent.softBorder} shadow-md text-xs font-black uppercase tracking-wider ${track.accent.text} relative`}
                            >
                              Começar!
                              <span
                                className={`absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white dark:bg-[#1D2B33] border-r-2 border-b-2 ${track.accent.softBorder}`}
                              />
                            </div>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            if (unlocked) {
                              setLockedNoticeId(null);
                              onStartUnit(unit, 'guide');
                            } else {
                              setLockedNoticeId(unit.id);
                            }
                          }}
                          aria-label={`Unidade ${unit.unitNumber}: ${unit.title}`}
                          className={`relative w-20 h-20 rounded-full flex items-center justify-center border-b-[6px] transition-all duration-150 focus:outline-none ${
                            completed
                              ? 'bg-[#FFC800] border-[#D9A300] text-amber-950 hover:brightness-105 active:border-b-0 active:translate-y-1.5 shadow-lg shadow-amber-500/20'
                              : unlocked
                              ? `${track.accent.bg} ${track.accent.borderDark} text-white hover:brightness-105 active:border-b-0 active:translate-y-1.5 shadow-lg ring-8 ${track.accent.ring}`
                              : 'bg-slate-200 dark:bg-[#263842] border-slate-300 dark:border-[#1B2830] text-slate-400 dark:text-slate-500 cursor-not-allowed'
                          }`}
                        >
                          {completed ? (
                            <Check className="w-9 h-9" strokeWidth={3.5} />
                          ) : unlocked ? (
                            <span className="text-2xl font-black">
                              {unit.unitNumber}
                            </span>
                          ) : (
                            <Lock className="w-7 h-7" strokeWidth={2.5} />
                          )}

                          {/* Mini unit number badge on completed node */}
                          {completed && (
                            <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-white dark:bg-[#131F24] border-2 border-[#FFC800] text-xs font-black text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-sm">
                              {unit.unitNumber}
                            </span>
                          )}
                        </button>

                        {/* Stars Row under Node */}
                        <div className="mt-2 flex items-center gap-0.5">
                          {[1, 2, 3].map((starNum) => {
                            const filled = (record?.stars || 0) >= starNum;
                            return (
                              <Star
                                key={starNum}
                                className={`w-4 h-4 ${
                                  filled
                                    ? 'fill-[#FFC800] text-[#E5A800]'
                                    : 'text-slate-300 dark:text-slate-700'
                                }`}
                              />
                            );
                          })}
                        </div>
                      </div>

                      {/* Unit Detail Card beside the Node */}
                      <div
                        className={`w-full sm:w-80 rounded-2xl border-2 p-4 transition-all ${
                          unlocked
                            ? 'bg-white dark:bg-[#1D2B33] border-slate-200 dark:border-[#31444F] hover:border-slate-300 dark:hover:border-slate-500 shadow-sm'
                            : 'bg-slate-100/80 dark:bg-[#18252C]/70 border-slate-200/70 dark:border-[#24343D] opacity-75'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span
                            className={`text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg ${
                              completed
                                ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                                : unlocked
                                ? `${track.accent.softBg} ${track.accent.text}`
                                : 'bg-slate-200 dark:bg-[#263842] text-slate-500'
                            }`}
                          >
                            Unidade {unit.unitNumber} • {unit.level}
                          </span>
                          <span className="text-[11px] font-black text-amber-500">
                            +{unit.xpReward} XP
                          </span>
                        </div>

                        <h3 className="font-black text-base text-slate-900 dark:text-white leading-snug">
                          {unit.title}
                        </h3>
                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
                          {unit.subtitle}
                        </p>

                        {record?.bestAccuracy != null && (
                          <p className="mt-1.5 text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400">
                            Melhor precisão: {record.bestAccuracy}%
                          </p>
                        )}

                        {unlocked ? (
                          <div className="mt-3 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onStartUnit(unit, 'guide')}
                              className={`flex-1 btn-3d py-2 px-3 text-xs text-white ${track.accent.bg} ${track.accent.bgHover} ${track.accent.borderDark}`}
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>{completed ? 'Revisar Guia' : 'Guia + Prática'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onStartUnit(unit, 'practice')}
                              className="btn-3d py-2 px-3 text-xs bg-slate-100 hover:bg-slate-200/80 dark:bg-[#263842] dark:hover:bg-[#2E424E] text-slate-700 dark:text-slate-200 border-slate-300 dark:border-[#1A272F]"
                              title="Ir direto para os exercícios interativos"
                            >
                              <span>Praticar</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="mt-3 text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2">
                            <span>
                              {lockedNoticeId === unit.id
                                ? 'Conclua a unidade anterior ou ative o Modo Livre!'
                                : 'Conclua a unidade anterior para liberar'}
                            </span>
                            {lockedNoticeId === unit.id && (
                              <button
                                type="button"
                                onClick={onToggleUnlockAll}
                                className={`shrink-0 underline font-black ${track.accent.text}`}
                              >
                                Liberar
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sticky Panel (Desktop): Unified 3-Track Progress + AI Tutor + Hearts */}
        <aside className="xl:col-span-4 space-y-4 xl:sticky xl:top-20">
          {/* Unified 3-Track Summary Card */}
          <div className="card-duo p-5">
            <h3 className="font-black text-base text-slate-900 dark:text-white mb-3">
              Seu Progresso nas 3 Trilhas
            </h3>
            <div className="space-y-3.5">
              {TRACKS.map((t) => {
                const tp = progress[t.id] || {};
                const done = t.units.filter((u) => tp[u.id]?.completed).length;
                const pct = Math.round((done / t.units.length) * 100);
                const active = t.id === track.id;

                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectTrack(t.id)}
                    className={`w-full text-left p-3 rounded-xl border-2 transition-all ${
                      active
                        ? `${t.accent.softBg} ${t.accent.softBorder}`
                        : 'border-slate-100 dark:border-[#263842] hover:bg-slate-50 dark:hover:bg-[#23343E]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                      <span className="text-slate-800 dark:text-slate-100">
                        {t.name}
                      </span>
                      <span className={t.accent.text}>
                        {done}/{t.units.length}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-[#2A3D48] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${t.accent.bg}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hearts Mode Info Card */}
          <div className="card-duo p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                  <span>Sistema de Vidas</span>
                </h3>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                  {heartsEnabled
                    ? 'Modo desafio ativo (5 corações). Desative a qualquer momento se quiser estudar sem limites.'
                    : 'Modo estudo livre ativo! Você pode errar e revisar à vontade sem perder corações.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleHearts}
              className="mt-3 w-full py-2 px-3 rounded-xl border-2 border-slate-200 dark:border-[#31444F] text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#243540] transition-colors"
            >
              {heartsEnabled
                ? 'Desativar vidas (estudo livre)'
                : 'Reativar vidas (modo desafio)'}
            </button>
          </div>

          {/* Contextual AI Tutor Promo Card */}
          <div className="rounded-2xl border-2 border-purple-200 dark:border-purple-900/60 bg-gradient-to-br from-purple-50 via-white to-indigo-50 dark:from-[#241B36] dark:via-[#1D2535] dark:to-[#1B263B] p-5">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center border-b-[3px] border-purple-800">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-sm text-purple-950 dark:text-purple-100">
                  Tutor de IA Contextual
                </h3>
                <p className="text-[11px] font-bold text-purple-600 dark:text-purple-300">
                  Pronto para ajudar em português
                </p>
              </div>
            </div>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
              Peça mais exemplos com áudio, tire dúvidas de qualquer unidade ou escreva sua própria frase em inglês para correção imediata!
            </p>
            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onOpenAiTutor('practice')}
                className="btn-3d py-2 px-3 text-xs bg-purple-600 hover:bg-purple-500 text-white border-purple-800"
              >
                Praticar frase
              </button>
              <button
                type="button"
                onClick={() => onOpenAiTutor('chat')}
                className="btn-3d py-2 px-3 text-xs bg-white dark:bg-[#243242] text-purple-700 dark:text-purple-200 border-purple-200 dark:border-purple-800 hover:bg-purple-50"
              >
                Tirar dúvida
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
