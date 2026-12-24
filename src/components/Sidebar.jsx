import React from 'react';
import { TRACKS } from '../data/tracks';
import { TmGear } from './TextmodeIcons';

/**
 * Flush Flat Mobile Bottom Game HUD Rail (< lg) with ▶ Active Cursor.
 */
export default function Sidebar({
  activeTrack,
  onSelectTrack,
  progress,
  onOpenAiTutor,
  onOpenSettings,
}) {
  return (
    <nav
      aria-label="Navegação móvel"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-rule-strong bg-[#F2F2EC]/95 dark:bg-[#0A0A0A]/95 backdrop-blur-sm"
    >
      <div className="max-w-xl mx-auto grid grid-cols-5 divide-x divide-[var(--tm-rule-subtle)]">
        {TRACKS.map((track) => {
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
              className={`relative flex flex-col items-center justify-center py-2.5 px-1 font-mono transition-colors duration-120 cursor-pointer ${
                isActive
                  ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)]'
                  : 'tm-muted hover:bg-[var(--tm-hover)] hover:tm-ink'
              }`}
            >
              <span className="text-[10px] font-bold tracking-widest flex items-center gap-0.5">
                {isActive && (
                  <span className="text-[#EF4960]" aria-hidden="true">
                    ▶
                  </span>
                )}
                <span>0{track.slotNumber}</span>
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5 truncate max-w-full">
                {track.shortName === 'Phrasal Verbs'
                  ? 'Phrasal'
                  : track.shortName === 'Vocabulário'
                  ? 'Vocab'
                  : track.shortName}
              </span>
              {completedCount > 0 && (
                <span className="absolute top-1 right-1 text-[8px] font-bold text-[#EF4960] tabular-nums">
                  {completedCount}
                </span>
              )}
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenAiTutor}
          className="flex flex-col items-center justify-center py-2.5 px-1 font-mono tm-muted hover:bg-[var(--tm-inv-bg)] hover:text-[var(--tm-inv-ink)] transition-colors duration-120 cursor-pointer"
        >
          <span className="text-[10px] font-bold tm-crimson">◈</span>
          <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5">
            IA ↗
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          className="flex flex-col items-center justify-center py-2.5 px-1 font-mono tm-muted hover:bg-[var(--tm-inv-bg)] hover:text-[var(--tm-inv-ink)] transition-colors duration-120 cursor-pointer"
        >
          <TmGear size={13} />
          <span className="text-[9px] font-bold uppercase tracking-wider mt-1">
            Config
          </span>
        </button>
      </div>
    </nav>
  );
}
