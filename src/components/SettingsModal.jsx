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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050918]/85 animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-label="Configurações"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto pixel-panel-ornate text-[#f4f7ff]">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-[#0d163d] border-b-[3px] border-[#050918]">
          <div className="flex items-center gap-2.5">
            <PixelGear size={20} className="text-[#ffc421]" />
            <h2 className="font-pixel text-xs sm:text-sm text-[#ffe04d] pixel-shadow-sm">
              CONFIGURAÇÕES
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 pixel-slot flex items-center justify-center text-[#f4f7ff]"
            aria-label="Fechar configurações"
          >
            <PixelClose size={15} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* AI Section */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-pixelUi text-xs text-[#ffe04d] flex items-center gap-2">
                <PixelGuideNPC size={22} />
                <span>NPC GUIA (GEMINI API)</span>
              </h3>
              <span
                className={`pixel-badge px-2 py-0.5 text-[10px] ${
                  effectiveKey
                    ? 'bg-[#196b2b] text-[#e7ffe4]'
                    : 'bg-[#5a228c] text-[#f6e3ff]'
                }`}
              >
                {effectiveKey ? 'Gemini Ativa' : 'Modo Local'}
              </span>
            </div>

            <div className="pixel-panel-deep p-4 space-y-3">
              <div>
                <label
                  htmlFor="gemini-key-input"
                  className="block font-pixelUi text-[11px] text-[#d8e2f2] mb-1.5"
                >
                  Chave da API Gemini (opcional)
                </label>
                <div className="relative flex items-center">
                  <span className="text-[#9db4e8] absolute left-3 pointer-events-none flex items-center">
                    <PixelKey size={16} />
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
                    className="w-full pl-9 pr-10 py-2.5 pixel-input text-xs font-mono placeholder-[#6c82bd]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((v) => !v)}
                    className="absolute right-2.5 p-1 text-[#9db4e8] hover:text-white"
                    aria-label={showKey ? 'Ocultar chave' : 'Mostrar chave'}
                  >
                    <PixelEye size={16} closed={showKey} />
                  </button>
                </div>
                <p className="font-study text-xs text-[#b5c9ff] mt-2 leading-relaxed">
                  Salva apenas no seu navegador (
                  <code className="font-mono text-[#fff4d4]">localStorage</code>
                  ). Sem chave, o NPC Guia funciona imediatamente no modo local inteligente.
                </p>
              </div>

              <div>
                <label
                  htmlFor="gemini-model-select"
                  className="block font-pixelUi text-[11px] text-[#d8e2f2] mb-1.5"
                >
                  Modelo Gemini
                </label>
                <select
                  id="gemini-model-select"
                  value={settings.geminiModel || 'gemini-2.5-flash'}
                  onChange={(e) =>
                    onUpdateSettings({ geminiModel: e.target.value })
                  }
                  className="w-full px-3 py-2 pixel-input text-xs font-mono"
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
            <h3 className="font-pixelUi text-xs text-[#ffe04d]">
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
                  <p className="font-study text-xs text-[#b5c9ff]">
                    Desative para estudar sem limite de erros
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleHearts}
                className={`pixel-btn px-3 py-1.5 text-[11px] shrink-0 ${
                  heartsEnabled ? 'pixel-btn-green' : 'pixel-btn-gold'
                }`}
              >
                {heartsEnabled ? 'ON (5 ♥)' : 'OFF (∞)'}
              </button>
            </div>

            {/* Toggle Unlock All */}
            <div className="pixel-panel-deep p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <PixelUnlock size={20} className="text-[#4cb8f0]" />
                <div>
                  <p className="font-pixelUi text-xs text-white">
                    Destrancar Todos os Baús
                  </p>
                  <p className="font-study text-xs text-[#b5c9ff]">
                    Acesse qualquer missão sem pré-requisitos
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleUnlockAll}
                className={`pixel-btn px-3 py-1.5 text-[11px] shrink-0 ${
                  unlockAll ? 'pixel-btn-blue' : 'pixel-btn-slate'
                }`}
              >
                {unlockAll ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Sound Effects */}
            <div className="pixel-panel-deep p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {settings.soundEnabled ? (
                  <PixelSpeaker size={20} className="text-[#9bf06b]" />
                ) : (
                  <PixelSoundOff size={20} className="text-[#9db4e8]" />
                )}
                <div>
                  <p className="font-pixelUi text-xs text-white">
                    Efeitos Sonoros 16-bit
                  </p>
                  <p className="font-study text-xs text-[#b5c9ff]">
                    Sons ao acertar, errar e abrir baús
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ soundEnabled: !settings.soundEnabled })
                }
                className={`pixel-btn px-3 py-1.5 text-[11px] shrink-0 ${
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
                    speakEnglish(
                      'Welcome adventurer! Ready to master English?',
                      {
                        rate: settings.speechRate || 0.95,
                      }
                    )
                  }
                  className="font-pixelUi text-[11px] text-[#ffc421] underline"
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
                    className={`py-2 px-2 text-[11px] font-pixelUi ${
                      settings.speechRate === opt.value
                        ? 'pixel-slot pixel-slot-active text-[#ffe04d]'
                        : 'pixel-slot text-[#e4ecff]'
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
                  className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-[11px] font-pixelUi ${
                    settings.theme === 'light'
                      ? 'pixel-slot pixel-slot-active text-[#ffe04d]'
                      : 'pixel-slot text-[#d8e2f2]'
                  }`}
                >
                  <PixelSun size={16} />
                  <span>Dia</span>
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ theme: 'dark' })}
                  className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-[11px] font-pixelUi ${
                    settings.theme === 'dark'
                      ? 'pixel-slot pixel-slot-active text-[#ffe04d]'
                      : 'pixel-slot text-[#d8e2f2]'
                  }`}
                >
                  <PixelMoon size={16} />
                  <span>Noite</span>
                </button>
              </div>
            </div>
          </section>

          {/* Reset Section */}
          <section className="pt-3 border-t-[2px] border-[#050918] space-y-2.5">
            <h3 className="font-pixelUi text-xs text-[#ffb5b5] flex items-center gap-1.5">
              <PixelTrash size={15} />
              <span>Gerenciar Save (localStorage)</span>
            </h3>

            {confirmReset ? (
              <div className="pixel-panel-deep border-[#f25252] p-3.5 space-y-2.5">
                <p className="font-study text-xs sm:text-sm text-[#ffe2e2]">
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
                    className="pixel-btn pixel-btn-red py-1.5 px-3 text-[11px]"
                  >
                    Sim, zerar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(null)}
                    className="pixel-btn pixel-btn-slate py-1.5 px-3 text-[11px]"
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
                  className="pixel-btn pixel-btn-slate py-2 px-3 text-[11px] text-[#ffb5b5]"
                >
                  Zerar trilha atual
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset('all')}
                  className="pixel-btn pixel-btn-red py-2 px-3 text-[11px]"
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
