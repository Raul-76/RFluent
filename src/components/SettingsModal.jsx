import React, { useState } from 'react';
import { getEffectiveApiKey } from '../utils/aiTutor';
import { speakEnglish } from '../utils/speech';
import {
  PixelGear,
  PixelGuideNPC,
  PixelHeart,
  PixelSun,
  PixelMoon,
  PixelClose,
  PixelKey,
  PixelEye,
  PixelSpeaker,
  PixelSoundOff,
  PixelTrash,
  PixelUnlock,
} from './PixelIcons';

export default function SettingsModal({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  heartsEnabled,
  onToggleHearts,
  unlockAll,
  onToggleUnlockAll,
  onResetTrackProgress,
  onResetAllProgress,
  activeTrackName,
}) {
  const [showKey, setShowKey] = useState(false);
  const [confirmReset, setConfirmReset] = useState(null);

  if (!isOpen) return null;

  const hasEnvKey = Boolean((import.meta.env?.VITE_GEMINI_API_KEY || '').trim());
  const effectiveKey = getEffectiveApiKey(settings.geminiApiKey);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050814]/75 backdrop-blur-[2px] animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-label="Configurações"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto studio-card overflow-x-hidden">
        {/* Console Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-[#0A0F29] border-b-[2.5px] border-[#0F172E] text-white">
          <div className="flex items-center gap-2.5">
            <PixelGear size={18} className="text-[#FFC421]" />
            <h2 className="font-display text-lg font-extrabold tracking-tight">
              Configurações
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-[10px] border border-[#9BB0E0]/30 bg-[#141D47] flex items-center justify-center text-white hover:border-[#FFC421] cursor-pointer"
            aria-label="Fechar configurações"
          >
            <PixelClose size={14} />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* AI Section */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="eyebrow-tag ink-main">
                <PixelGuideNPC size={20} />
                <span>NPC Guia (Gemini API)</span>
              </h3>
              <span
                className={`pixel-chip px-2 py-0.5 text-[10px] ${
                  effectiveKey
                    ? 'bg-[#22A046] text-white'
                    : 'bg-[#8B3DFF] text-white'
                }`}
              >
                {effectiveKey ? 'Gemini Ativa' : 'Modo Local'}
              </span>
            </div>

            <div className="studio-subcard p-4 space-y-3.5">
              <div>
                <label
                  htmlFor="gemini-key-input"
                  className="block font-mono text-[11px] font-bold uppercase ink-main mb-1.5"
                >
                  Chave da API Gemini (opcional)
                </label>
                <div className="relative flex items-center">
                  <span className="ink-soft absolute left-3 pointer-events-none flex items-center">
                    <PixelKey size={15} />
                  </span>
                  <input
                    id="gemini-key-input"
                    type={showKey ? 'text' : 'password'}
                    value={settings.geminiApiKey || ''}
                    onChange={(e) =>
                      onUpdateSettings({ geminiApiKey: e.target.value })
                    }
                    placeholder={
                      hasEnvKey
                        ? 'Usando VITE_GEMINI_API_KEY do .env'
                        : 'Cole sua Gemini API Key (AIza...)'
                    }
                    className="w-full pl-9 pr-10 py-2.5 studio-input text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((v) => !v)}
                    className="absolute right-2.5 p-1 ink-soft hover:ink-main cursor-pointer"
                    aria-label={showKey ? 'Ocultar chave' : 'Mostrar chave'}
                  >
                    <PixelEye size={15} closed={showKey} />
                  </button>
                </div>
                <p className="font-study text-xs ink-muted mt-2 leading-relaxed">
                  Salva apenas no seu navegador (
                  <code className="font-mono font-bold ink-main">
                    localStorage
                  </code>
                  ). Sem chave, o NPC Guia funciona imediatamente no modo local inteligente.
                </p>
              </div>

              <div>
                <label
                  htmlFor="gemini-model-select"
                  className="block font-mono text-[11px] font-bold uppercase ink-main mb-1.5"
                >
                  Modelo Gemini
                </label>
                <select
                  id="gemini-model-select"
                  value={settings.geminiModel || 'gemini-2.5-flash'}
                  onChange={(e) =>
                    onUpdateSettings({ geminiModel: e.target.value })
                  }
                  className="w-full px-3 py-2.5 studio-input text-xs font-mono"
                >
                  <option value="gemini-2.5-flash">
                    gemini-2.5-flash (Recomendado)
                  </option>
                  <option value="gemini-2.0-flash">gemini-2.0-flash</option>
                  <option value="gemini-2.5-pro">
                    gemini-2.5-pro (Detalhado)
                  </option>
                </select>
              </div>
            </div>
          </section>

          {/* Study & Visual Settings */}
          <section className="space-y-3">
            <h3 className="eyebrow-tag ink-soft">
              <span className="inline-block w-2 h-2 bg-[#FFC421] border border-[#0F172E]" />
              <span>Jogo, Áudio & Aparência</span>
            </h3>

            {/* Toggle Hearts */}
            <div className="studio-subcard p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <PixelHeart
                  size={20}
                  variant={heartsEnabled ? 'full' : 'infinite'}
                />
                <div>
                  <p className="font-display text-sm font-bold ink-main">
                    Sistema de Vidas
                  </p>
                  <p className="font-study text-xs ink-muted">
                    Desative para estudar sem limite de erros
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleHearts}
                className={`btn-tactile px-3 py-1.5 text-[11px] shrink-0 ${
                  heartsEnabled ? 'btn-green' : 'btn-gold'
                }`}
              >
                {heartsEnabled ? 'ON (5 ♥)' : 'OFF (∞)'}
              </button>
            </div>

            {/* Toggle Unlock All */}
            <div className="studio-subcard p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <PixelUnlock
                  size={19}
                  className="text-[#1C84D6] dark:text-[#7CCBFF]"
                />
                <div>
                  <p className="font-display text-sm font-bold ink-main">
                    Destrancar Todos os Baús
                  </p>
                  <p className="font-study text-xs ink-muted">
                    Acesse qualquer missão sem pré-requisitos
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleUnlockAll}
                className={`btn-tactile px-3 py-1.5 text-[11px] shrink-0 ${
                  unlockAll ? 'btn-blue' : 'btn-paper'
                }`}
              >
                {unlockAll ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Sound Effects */}
            <div className="studio-subcard p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {settings.soundEnabled ? (
                  <PixelSpeaker
                    size={19}
                    className="text-[#22A046] dark:text-[#7EE39B]"
                  />
                ) : (
                  <PixelSoundOff size={19} className="ink-soft" />
                )}
                <div>
                  <p className="font-display text-sm font-bold ink-main">
                    Efeitos Sonoros 16-bit
                  </p>
                  <p className="font-study text-xs ink-muted">
                    Sons ao acertar, errar e abrir baús
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ soundEnabled: !settings.soundEnabled })
                }
                className={`btn-tactile px-3 py-1.5 text-[11px] shrink-0 ${
                  settings.soundEnabled ? 'btn-green' : 'btn-paper'
                }`}
              >
                {settings.soundEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Speech Rate */}
            <div className="studio-subcard p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="font-display text-sm font-bold ink-main">
                  Velocidade de Voz (en-US)
                </p>
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish(
                      'Welcome adventurer! Ready to master English?',
                      {
                        rate: settings.speechRate || 0.95,
                      }
                    )
                  }
                  className="font-mono text-[11px] font-bold uppercase text-[#1C84D6] dark:text-[#FFC421] underline cursor-pointer"
                >
                  Testar voz
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: '0.8x Lenta', value: 0.8 },
                  { label: '0.95x Normal', value: 0.95 },
                  { label: '1.08x Nativa', value: 1.08 },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onUpdateSettings({ speechRate: opt.value })}
                    className={`py-2 px-2 text-[11px] font-mono font-bold cursor-pointer ${
                      settings.speechRate === opt.value
                        ? 'studio-slot studio-slot-active'
                        : 'studio-slot'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Light / Dark World Theme */}
            <div className="studio-subcard p-3.5 flex items-center justify-between gap-3">
              <p className="font-display text-sm font-bold ink-main">
                Tema do Site
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ theme: 'light' })}
                  className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-mono font-bold cursor-pointer ${
                    settings.theme === 'light'
                      ? 'studio-slot studio-slot-active'
                      : 'studio-slot'
                  }`}
                >
                  <PixelSun size={15} />
                  <span>Dia</span>
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ theme: 'dark' })}
                  className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-mono font-bold cursor-pointer ${
                    settings.theme === 'dark'
                      ? 'studio-slot studio-slot-active'
                      : 'studio-slot'
                  }`}
                >
                  <PixelMoon size={15} />
                  <span>Noite</span>
                </button>
              </div>
            </div>
          </section>

          {/* Reset Section */}
          <section className="pt-4 border-t border-soft space-y-3">
            <h3 className="eyebrow-tag text-[#C72838] dark:text-[#FF8585]">
              <PixelTrash size={14} />
              <span>Gerenciar Save (localStorage)</span>
            </h3>

            {confirmReset ? (
              <div className="rounded-[12px] bg-[#FFE4E6] dark:bg-[#3B0E18] border-2 border-[#E12D39] p-4 space-y-3">
                <p className="font-study text-sm text-[#7A1019] dark:text-[#FFE4E6] font-semibold">
                  {confirmReset === 'track'
                    ? `Tem certeza que deseja zerar o progresso da trilha "${activeTrackName}"?`
                    : 'Tem certeza que deseja zerar todo o save (XP, ofensiva e baús)?'}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (confirmReset === 'track') onResetTrackProgress();
                      else onResetAllProgress();
                      setConfirmReset(null);
                    }}
                    className="btn-tactile btn-red py-1.5 px-3 text-xs"
                  >
                    Sim, zerar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(null)}
                    className="btn-tactile btn-paper py-1.5 px-3 text-xs"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmReset('track')}
                  className="btn-tactile btn-paper py-2 px-3.5 text-xs"
                >
                  Zerar trilha atual
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset('all')}
                  className="btn-tactile btn-red py-2 px-3.5 text-xs"
                >
                  Zerar todo o save
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
