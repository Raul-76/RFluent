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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0604]/85 animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-label="Configurações"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rpg-board">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 rpg-guild-bar">
          <div className="flex items-center gap-2.5">
            <PixelGear size={20} className="text-[#ffc421]" />
            <h2 className="font-pixel text-xs sm:text-sm text-[#ffe04d] pixel-shadow-sm">
              CONFIGURAÇÕES
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rpg-nav-tab flex items-center justify-center text-[#fff6e0]"
            aria-label="Fechar configurações"
          >
            <PixelClose size={15} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* AI Section */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-pixelUi text-xs rpg-title flex items-center gap-2">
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

            <div className="rpg-inset p-4 space-y-3">
              <div>
                <label
                  htmlFor="gemini-key-input"
                  className="block font-pixelUi text-[11px] rpg-text mb-1.5"
                >
                  Chave da API Gemini (opcional)
                </label>
                <div className="relative flex items-center">
                  <span className="rpg-soft absolute left-3 pointer-events-none flex items-center">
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
                    className="w-full pl-9 pr-10 py-2.5 pixel-input text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((v) => !v)}
                    className="absolute right-2.5 p-1 rpg-soft hover:opacity-100"
                    aria-label={showKey ? 'Ocultar chave' : 'Mostrar chave'}
                  >
                    <PixelEye size={16} closed={showKey} />
                  </button>
                </div>
                <p className="font-study text-xs rpg-muted mt-2 leading-relaxed">
                  Salva apenas no seu navegador (
                  <code className="font-mono font-bold rpg-title">
                    localStorage
                  </code>
                  ). Sem chave, o NPC Guia funciona imediatamente no modo local inteligente.
                </p>
              </div>

              <div>
                <label
                  htmlFor="gemini-model-select"
                  className="block font-pixelUi text-[11px] rpg-text mb-1.5"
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
            <h3 className="font-pixelUi text-xs rpg-title">
              JOGO, ÁUDIO & BIOMA
            </h3>

            {/* Toggle Hearts */}
            <div className="rpg-inset p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <PixelHeart
                  size={20}
                  variant={heartsEnabled ? 'full' : 'infinite'}
                />
                <div>
                  <p className="font-pixelUi text-xs rpg-text">
                    Sistema de Vidas
                  </p>
                  <p className="font-study text-xs rpg-muted">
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
            <div className="rpg-inset p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <PixelUnlock
                  size={20}
                  className="text-[#1f87cc] dark:text-[#4cb8f0]"
                />
                <div>
                  <p className="font-pixelUi text-xs rpg-text">
                    Destrancar Todos os Baús
                  </p>
                  <p className="font-study text-xs rpg-muted">
                    Acesse qualquer missão sem pré-requisitos
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleUnlockAll}
                className={`pixel-btn px-3 py-1.5 text-[11px] shrink-0 ${
                  unlockAll ? 'pixel-btn-blue' : 'pixel-btn-wood'
                }`}
              >
                {unlockAll ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Sound Effects */}
            <div className="rpg-inset p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {settings.soundEnabled ? (
                  <PixelSpeaker
                    size={20}
                    className="text-[#2a9636] dark:text-[#9bf06b]"
                  />
                ) : (
                  <PixelSoundOff size={20} className="rpg-soft" />
                )}
                <div>
                  <p className="font-pixelUi text-xs rpg-text">
                    Efeitos Sonoros 16-bit
                  </p>
                  <p className="font-study text-xs rpg-muted">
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
                  settings.soundEnabled ? 'pixel-btn-green' : 'pixel-btn-wood'
                }`}
              >
                {settings.soundEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Speech Rate */}
            <div className="rpg-inset p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="font-pixelUi text-xs rpg-text">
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
                  className="font-pixelUi text-[11px] rpg-title underline"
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
                        ? 'rpg-slot rpg-slot-active rpg-title'
                        : 'rpg-slot rpg-text'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Day (Parchment) / Night (Midnight) World Theme */}
            <div className="rpg-inset p-3.5 flex items-center justify-between gap-3">
              <p className="font-pixelUi text-xs rpg-text">Horário do Mundo</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ theme: 'light' })}
                  className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-[11px] font-pixelUi ${
                    settings.theme === 'light'
                      ? 'rpg-slot rpg-slot-active rpg-title'
                      : 'rpg-slot rpg-text'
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
                      ? 'rpg-slot rpg-slot-active rpg-title'
                      : 'rpg-slot rpg-text'
                  }`}
                >
                  <PixelMoon size={16} />
                  <span>Noite</span>
                </button>
              </div>
            </div>
          </section>

          {/* Reset Section */}
          <section className="pt-3 border-t-2 rpg-divider space-y-2.5">
            <h3 className="font-pixelUi text-xs text-[#b81d2c] dark:text-[#ffb5b5] flex items-center gap-1.5">
              <PixelTrash size={15} />
              <span>Gerenciar Save (localStorage)</span>
            </h3>

            {confirmReset ? (
              <div className="rpg-inset border-[#c72838] p-3.5 space-y-2.5">
                <p className="font-study text-xs sm:text-sm text-[#851828] dark:text-[#ffe2e2] font-semibold">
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
                  className="pixel-btn pixel-btn-wood py-2 px-3 text-[11px]"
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
