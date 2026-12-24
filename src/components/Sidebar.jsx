import React from 'react';
import { TRACKS } from '../data/tracks';
import {
  PixelSpellbook,
  PixelScroll,
  PixelPotion,
  PixelGuideNPC,
  PixelGear,
} from './PixelIcons';

function TrackSprite({ icon, size = 20 }) {
  if (icon === 'scroll') return <PixelScroll size={size} />;
  if (icon === 'potion') return <PixelPotion size={size} />;
  return <PixelSpellbook size={size} />;
}

/**
 * Flush Flat Mobile Bottom Rail (< lg) with 1px Shared Dividers.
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
      <div className="max-w-xl mx-auto grid grid-cols-5 divide-x divide-[var(--rf-rule-subtle)]">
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
              className={`relative flex flex-col items-center justify-center py-2 px-1 transition-colors duration-120 cursor-pointer ${
                isActive
                  ? 'bg-[var(--rf-invert-bg)] text-[var(--rf-invert-ink)]'
                  : 'ink-muted hover:bg-[var(--rf-card-hover)] hover:ink-main'
              }`}
            >
              {completedCount > 0 && (
                <span
                  className={`absolute top-1 right-1.5 font-mono text-[9px] font-bold leading-none tabular-nums ${
                    isActive ? 'opacity-80' : 'text-[#FFC421]'
                  }`}
                >
                  {completedCount}
                </span>
              )}
              <TrackSprite icon={track.icon} size={20} />
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider mt-1 truncate max-w-full">
                {track.shortName === 'Phrasal Verbs'
                  ? 'Phrasal'
                  : track.shortName}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenAiTutor}
          className="flex flex-col items-center justify-center py-2 px-1 ink-muted hover:bg-[var(--rf-invert-bg)] hover:text-[var(--rf-invert-ink)] transition-colors duration-120 cursor-pointer"
        >
          <PixelGuideNPC size={20} />
          <span className="font-mono text-[9px] font-bold uppercase tracking-wider mt-1">
            Guia IA
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          className="flex flex-col items-center justify-center py-2 px-1 ink-muted hover:bg-[var(--rf-invert-bg)] hover:text-[var(--rf-invert-ink)] transition-colors duration-120 cursor-pointer"
        >
          <PixelGear size={18} />
          <span className="font-mono text-[9px] font-bold uppercase tracking-wider mt-1">
            Ajustes
          </span>
        </button>
      </div>
    </nav>
  );
}
