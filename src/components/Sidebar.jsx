import React from 'react';
import { TRACKS } from '../data/tracks';
import {
  PixelSpellbook,
  PixelScroll,
  PixelPotion,
  PixelGuideNPC,
  PixelGear,
} from './PixelIcons';

function TrackSprite({ icon, size = 24 }) {
  if (icon === 'scroll') return <PixelScroll size={size} />;
  if (icon === 'potion') return <PixelPotion size={size} />;
  return <PixelSpellbook size={size} />;
}

/**
 * Hotbar fixa inferior exclusivamente para telas Mobile/Tablet (< lg).
 * No Desktop (lg+), as 3 trilhas e controles vivem na Barra de Guilda superior unificada.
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
      aria-label="Hotbar móvel"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 rpg-guild-bar border-b-0 border-t-[4px] border-t-[#120804] px-1.5 py-1.5"
    >
      <div className="grid grid-cols-5 gap-1.5 max-w-lg mx-auto">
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
              className={`relative flex flex-col items-center justify-center py-1.5 px-1 ${
                isActive ? 'rpg-nav-tab rpg-nav-tab-active' : 'rpg-nav-tab'
              }`}
            >
              <span
                className={`absolute top-0.5 left-1 font-pixelUi text-[9px] leading-none ${
                  isActive
                    ? 'text-[#8c3d06] dark:text-[#ffe04d]'
                    : 'text-[#d4bfa0]'
                }`}
              >
                {track.slotNumber}
              </span>
              {completedCount > 0 && (
                <span className="absolute top-0.5 right-1 font-pixelUi text-[9px] leading-none text-[#ffc421]">
                  {completedCount}
                </span>
              )}
              <TrackSprite icon={track.icon} size={24} />
              <span
                className={`font-pixelUi text-[10px] mt-1 truncate max-w-full ${
                  isActive
                    ? 'text-[#241409] dark:text-[#ffe04d]'
                    : 'text-[#fff6e0]'
                }`}
              >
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
          className="flex flex-col items-center justify-center py-1.5 px-1 rpg-nav-tab"
        >
          <PixelGuideNPC size={24} />
          <span className="font-pixelUi text-[10px] text-[#ffe04d] mt-1">
            Guia IA
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          className="flex flex-col items-center justify-center py-1.5 px-1 rpg-nav-tab text-[#f0e2c6]"
        >
          <PixelGear size={22} />
          <span className="font-pixelUi text-[10px] mt-1">Ajustes</span>
        </button>
      </div>
    </nav>
  );
}
