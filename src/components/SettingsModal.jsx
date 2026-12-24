import React, { useState } from 'react';
import { X, KeyRound, Eye, EyeOff, Volume2, Trash2, Unlock } from 'lucide-react';
import { getEffectiveApiKey } from '../utils/aiTutor';
import { speakEnglish } from '../utils/speech';
import {
  PixelGear,
  PixelGuideNPC,
  PixelHeart,
  PixelSun,
  PixelMoon,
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070b1a]/80 backdrop-blur-[2px] animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-label="Configurações"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto pixel-panel text-[#f8fafc]">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-[#141d42] border-b-[3px] border-[#0a0f24]">
          <div className="flex items-center gap-2.5">
            <PixelGear size={20} className="text-[#f4c542]" />
            <h2 className="font-pixel text-xs sm:text-sm text-[#f4c542] pixel-shadow-sm">
              CONFIGURAÇÕES
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 pixel-slot flex items-center justify-center text-[#f8fafc]"
            aria-label="Fechar configurações"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* AI Section */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-pixelUi text-xs text-[#f4c542] flex items-center gap-2">
                <PixelGuideNPC size={20} />
                <span>NPC GUIA (GEMINI API)</span>
              </h3>
              <span
                className={`pixel-badge px-2 py-0.5 text-[9px] ${
                  effectiveKey
                    ? 'bg-[#2e7d32] text-white'
                    : 'bg-[#6b21a8] text-white'
                }`}
              >
                {effectiveKey ? 'Gemini Ativa' : 'Modo Local'}
              </span>
            </div>

            <div className="pixel-panel-deep p-4 space-y-3">
              <div>
                <label
                  htmlFor="gemini-key-input"
                  className="block font-pixelUi text-[10px] text-[#dbeafe] mb-1.5"
                >
                  Chave da API Gemini (opcional)
                </label>
                <div className="relative flex items-center">
                  <KeyRound className="w-4 h-4 text-[#94a3b8] absolute left-3 pointer-events-none" />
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
                    className="w-full pl-9 pr-10 py-2.5 bg-[#0e1530] border-2 border-[#3d56a6] text-xs font-study text-white placeholder-[#64748b] focus:outline-none focus:border-[#f4c542]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((v) => !v)}
                    className="absolute right-2.5 p-1 text-[#94a3b8] hover:text-white"
                    aria-label={showKey ? 'Ocultar chave' : 'Mostrar chave'}
                  >
                    {showKey ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="font-study text-[11px] text-[#bfdbfe] mt-2 leading-relaxed">
                  Salva apenas no seu navegador (<code>localStorage</code>). Sem chave, o NPC Guia funciona imediatamente no modo local inteligente.
                </p>
              </div>

              <div>
                <label
                  htmlFor="gemini-model-select"
                  className="block font-pixelUi text-[10px] text-[#dbeafe] mb-1.5"
                >
                  Modelo Gemini
                </label>
                <select
                  id="gemini-model-select"
                  value={settings.geminiModel || 'gemini-2.5-flash'}
                  onChange={(e) =>
                    onUpdateSettings({ geminiModel: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-[#0e1530] border-2 border-[#3d56a6] text-xs font-study text-white focus:outline-none focus:border-[#f4c542]"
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
          <section className="space-y-2.5">
            <h3 className="font-pixelUi text-xs text-[#f4c542]">
              JOGO, ÁUDIO & BIOMA
            </h3>

            {/* Toggle Hearts */}
            <div className="pixel-panel-deep p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <PixelHeart
                  size={20}
                  variant={heartsEnabled ? 'full' : 'infinite'}
                />
                <div>
                  <p className="font-pixelUi text-xs text-white">
                    Sistema de Vidas
                  </p>
                  <p className="font-study text-[11px] text-[#bfdbfe]">
                    Desative para estudar sem limite de erros
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleHearts}
                className={`pixel-btn px-3 py-1.5 text-[10px] ${
                  heartsEnabled ? 'pixel-btn-green' : 'pixel-btn-gold'
                }`}
              >
                {heartsEnabled ? 'ON (5 ♥)' : 'OFF (∞)'}
              </button>
            </div>

            {/* Toggle Unlock All */}
            <div className="pixel-panel-deep p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Unlock className="w-5 h-5 text-[#38bdf8] shrink-0" />
                <div>
                  <p className="font-pixelUi text-xs text-white">
                    Destrancar Todos os Baús
                  </p>
                  <p className="font-study text-[11px] text-[#bfdbfe]">
                    Acesse qualquer missão sem pré-requisitos
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleUnlockAll}
                className={`pixel-btn px-3 py-1.5 text-[10px] ${
                  unlockAll ? 'pixel-btn-blue' : 'pixel-btn-slate'
                }`}
              >
                {unlockAll ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Sound Effects */}
            <div className="pixel-panel-deep p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Volume2 className="w-5 h-5 text-[#86efac] shrink-0" />
                <div>
                  <p className="font-pixelUi text-xs text-white">
                    Efeitos Sonoros 16-bit
                  </p>
                  <p className="font-study text-[11px] text-[#bfdbfe]">
                    Sons ao acertar, errar e abrir baús
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ soundEnabled: !settings.soundEnabled })
                }
                className={`pixel-btn px-3 py-1.5 text-[10px] ${
                  settings.soundEnabled ? 'pixel-btn-green' : 'pixel-btn-slate'
                }`}
              >
                {settings.soundEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Speech Rate */}
            <div className="pixel-panel-deep p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="font-pixelUi text-xs text-white">
                  Velocidade de Voz (en-US)
                </p>
                <button
                  type="button"
                  onClick={() =>
                    speakEnglish('Welcome adventurer! Ready to master English?', {
                      rate: settings.speechRate || 0.95,
                    })
                  }
                  className="font-pixelUi text-[10px] text-[#f4c542] underline"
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
                    className={`py-2 px-2 text-[10px] font-pixelUi ${
                      settings.speechRate === opt.value
                        ? 'pixel-slot pixel-slot-active text-[#f4c542]'
                        : 'pixel-slot text-[#e2e8f0]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Day / Night Sky Theme */}
            <div className="pixel-panel-deep p-3.5 flex items-center justify-between gap-3">
              <p className="font-pixelUi text-xs text-white">
                Horário do Mundo
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ theme: 'light' })}
                  className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-[10px] font-pixelUi ${
                    settings.theme === 'light'
                      ? 'pixel-slot pixel-slot-active text-[#f4c542]'
                      : 'pixel-slot text-[#cbd5e1]'
                  }`}
                >
                  <PixelSun size={15} />
                  <span>Dia</span>
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ theme: 'dark' })}
                  className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-[10px] font-pixelUi ${
                    settings.theme === 'dark'
                      ? 'pixel-slot pixel-slot-active text-[#f4c542]'
                      : 'pixel-slot text-[#cbd5e1]'
                  }`}
                >
                  <PixelMoon size={15} />
                  <span>Noite</span>
                </button>
              </div>
            </div>
          </section>

          {/* Reset Section */}
          <section className="pt-3 border-t-[2px] border-[#0a0f24] space-y-2.5">
            <h3 className="font-pixelUi text-[11px] text-[#ff8a80] flex items-center gap-1.5">
              <Trash2 className="w-3.5 h-3.5" />
              <span>Gerenciar Save (localStorage)</span>
            </h3>

            {confirmReset ? (
              <div className="pixel-panel-deep border-[#e53935] p-3.5 space-y-2.5">
                <p className="font-study text-xs text-[#fecaca]">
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
                    className="pixel-btn pixel-btn-red py-1.5 px-3 text-[10px]"
                  >
                    Sim, zerar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(null)}
                    className="pixel-btn pixel-btn-slate py-1.5 px-3 text-[10px]"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset('track')}
                  className="pixel-btn pixel-btn-slate py-2 px-3 text-[10px] text-[#fca5a5]"
                >
                  Zerar trilha atual
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset('all')}
                  className="pixel-btn pixel-btn-red py-2 px-3 text-[10px]"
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
