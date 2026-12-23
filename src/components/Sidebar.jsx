import React from 'react';
import { TRACKS } from '../data/tracks';
import {
  PixelSpellbook,
  PixelScroll,
  PixelPotion,
  PixelGuideNPC,
  PixelGear,
} from './PixelIcons';

function TrackSprite({ icon, size = 22 }) {
  if (icon === 'scroll') return <PixelScroll size={size} />;
  if (icon === 'potion') return <PixelPotion size={size} />;
  return <PixelSpellbook size={size} />;
}

/**
 * Floating Mobile Bottom Dock (< lg).
 * On Desktop (lg+), all 3 tracks and controls live in the floating top studio navbar.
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
      className="lg:hidden fixed bottom-2.5 inset-x-3 z-40"
    >
      <div className="max-w-lg mx-auto studio-nav px-1.5 py-1.5 grid grid-cols-5 gap-1">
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
              className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-[10px] transition-colors ${
                isActive
                  ? 'bg-[#0F172E] text-white dark:bg-[#FFC421] dark:text-[#0A0F29]'
                  : 'ink-muted hover:bg-[#F6F1E7] dark:hover:bg-[#19244D]'
              }`}
            >
              {completedCount > 0 && (
                <span
                  className={`absolute top-0.5 right-1 font-mono text-[9px] font-bold leading-none ${
                    isActive
                      ? 'text-[#FFC421] dark:text-[#0A0F29]'
                      : 'text-[#1C84D6] dark:text-[#FFC421]'
                  }`}
                >
                  {completedCount}
                </span>
              )}
              <TrackSprite icon={track.icon} size={22} />
              <span className="font-mono text-[9px] font-bold uppercase mt-1 truncate max-w-full">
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
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-[10px] ink-muted hover:bg-[#F6F1E7] dark:hover:bg-[#19244D]"
        >
          <PixelGuideNPC size={22} />
          <span className="font-mono text-[9px] font-bold uppercase mt-1">
            Guia IA
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-[10px] ink-muted hover:bg-[#F6F1E7] dark:hover:bg-[#19244D]"
        >
          <PixelGear size={20} />
          <span className="font-mono text-[9px] font-bold uppercase mt-1">
            Ajustes
          </span>
        </button>
      </div>
    </nav>
  );
}
