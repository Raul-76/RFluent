import React from 'react';
import { TRACKS } from '../data/tracks';
import {
  PixelSpellbook,
  PixelScroll,
  PixelPotion,
  PixelGuideNPC,
  PixelGear,
} from './PixelIcons';

function TrackSprite({ icon, size = 28 }) {
  if (icon === 'scroll') return <PixelScroll size={size} />;
  if (icon === 'potion') return <PixelPotion size={size} />;
  return <PixelSpellbook size={size} />;
}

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
      {/* Desktop Fixed Terraria Inventory / Hotbar Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-72 pixel-panel border-t-0 border-b-0 border-l-0 z-40">
        {/* Brand Plate */}
        <div className="px-5 pt-5 pb-4 border-b-[3px] border-[#0a0f24] bg-[#141d42]/90">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 pixel-slot pixel-slot-active flex items-center justify-center">
              <PixelSpellbook size={30} />
            </div>
            <div>
              <h1 className="font-pixel text-sm text-[#f4c542] pixel-shadow leading-tight">
                LINGUAUP
              </h1>
              <p className="font-pixelUi text-[10px] text-[#93c5fd] mt-1 tracking-wider">
                16-BIT ENGLISH RPG
              </p>
            </div>
          </div>
        </div>

        {/* Terraria Hotbar Slots (1-Click Track Switching) */}
        <div className="px-4 py-4 flex-1 overflow-y-auto space-y-5">
          <div>
            <p className="px-1 mb-2.5 font-pixelUi text-[10px] uppercase tracking-widest text-[#94a3b8]">
              Hotbar • Trilhas (1 Clique)
            </p>
            <nav className="space-y-3" aria-label="Trilhas de aprendizado">
              {TRACKS.map((track) => {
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
                    className={`w-full text-left p-3 flex items-center gap-3 group ${
                      isActive ? 'pixel-slot pixel-slot-active' : 'pixel-slot'
                    }`}
                  >
                    {/* Hotbar Inventory Icon Slot with Corner Number */}
                    <div className="relative w-12 h-12 pixel-panel-deep flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <span
                        className={`absolute top-0.5 left-1 font-pixel text-[8px] ${
                          isActive ? 'text-[#f4c542]' : 'text-[#94a3b8]'
                        }`}
                      >
                        {track.slotNumber}
                      </span>
                      <TrackSprite icon={track.icon} size={28} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`font-pixelUi text-xs font-bold truncate ${
                            isActive ? 'text-[#f4c542] pixel-shadow-sm' : 'text-[#f8fafc]'
                          }`}
                        >
                          {track.shortName}
                        </span>
                        <span className="font-pixel text-[9px] text-[#cbd5e1] shrink-0">
                          {completedCount}/{totalCount}
                        </span>
                      </div>

                      <p className="font-study text-[11px] text-[#bfdbfe] truncate mt-0.5">
                        {track.badge}
                      </p>

                      {/* Pixel Stepped Progress Bar */}
                      <div className="mt-2 h-2.5 w-full pixel-progress-track overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${track.accent.barClass}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* NPC Guia (AI Tutor) Slot */}
          <div>
            <p className="px-1 mb-2.5 font-pixelUi text-[10px] uppercase tracking-widest text-[#94a3b8]">
              NPC da Vila
            </p>
            <button
              type="button"
              onClick={onOpenAiTutor}
              className="w-full text-left p-3 pixel-slot hover:border-[#f4c542] flex items-center gap-3 group"
            >
              <div className="w-12 h-12 pixel-panel-deep border-2 border-[#f4c542] flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
                <PixelGuideNPC size={42} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-pixelUi text-xs font-bold text-[#f4c542] pixel-shadow-sm">
                    NPC GUIA (IA)
                  </span>
                  <span
                    className={`w-2.5 h-2.5 border border-[#0a0f24] ${
                      hasApiKey ? 'bg-[#4caf50]' : 'bg-[#f4c542]'
                    }`}
                    title={hasApiKey ? 'Gemini API conectada' : 'Modo local inteligente'}
                  />
                </div>
                <p className="font-study text-[11px] text-[#dbeafe] truncate mt-0.5">
                  {hasApiKey ? 'Gemini API ativa' : 'Modo local ativo'}
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Settings Footer */}
        <div className="p-3.5 border-t-[3px] border-[#0a0f24] bg-[#141d42]/90">
          <button
            type="button"
            onClick={onOpenSettings}
            className="w-full pixel-btn pixel-btn-slate py-2.5 px-3 text-xs"
          >
            <PixelGear size={16} />
            <span>Configurações</span>
          </button>
        </div>
      </aside>

      {/* Mobile Fixed Bottom Terraria Hotbar */}
      <nav
        aria-label="Hotbar móvel"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 pixel-panel border-b-0 border-x-0 px-1.5 py-1.5"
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
                  isActive ? 'pixel-slot pixel-slot-active' : 'pixel-slot'
                }`}
              >
                <span className="absolute top-0.5 left-1 font-pixel text-[7px] text-[#cbd5e1]">
                  {track.slotNumber}
                </span>
                {completedCount > 0 && (
                  <span className="absolute top-0.5 right-1 font-pixel text-[7px] text-[#f4c542]">
                    {completedCount}
                  </span>
                )}
                <TrackSprite icon={track.icon} size={22} />
                <span
                  className={`font-pixelUi text-[9px] mt-1 truncate max-w-full ${
                    isActive ? 'text-[#f4c542]' : 'text-[#e2e8f0]'
                  }`}
                >
                  {track.shortName === 'Phrasal Verbs' ? 'Phrasal' : track.shortName}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenAiTutor}
            className="flex flex-col items-center justify-center py-1.5 px-1 pixel-slot"
          >
            <PixelGuideNPC size={22} />
            <span className="font-pixelUi text-[9px] text-[#f4c542] mt-1">
              Guia IA
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="flex flex-col items-center justify-center py-1.5 px-1 pixel-slot text-[#cbd5e1]"
          >
            <PixelGear size={20} />
            <span className="font-pixelUi text-[9px] mt-1">Ajustes</span>
          </button>
        </div>
      </nav>
    </>
  );
}
