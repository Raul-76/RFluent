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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-[2px] animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-label="Configurações"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto tm-frame overflow-x-hidden">
        {/* Sharp Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-[#0A0A0A] border-b border-[#5A5A56] text-[#F2F2EC]">
          <div className="flex items-center gap-2.5">
            <PixelGear size={16} className="text-[#FFC421]" />
            <h2 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
              Sistema // Configurações
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 border border-[#5A5A56] flex items-center justify-center text-[#F2F2EC] hover:bg-[#B11226] hover:border-[#EF4960] transition-colors duration-120 cursor-pointer"
            aria-label="Fechar configurações"
          >
            <PixelClose size={13} />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* AI Section */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-rule-subtle">
              <h3 className="eyebrow-tag ink-main">
                <PixelGuideNPC size={18} />
                <span>01 / NPC Guia (Gemini API)</span>
              </h3>
              <span
                className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 ${
                  effectiveKey
                    ? 'bg-[#16A34A] text-[#0A0A0A]'
                    : 'bg-[var(--rf-invert-bg)] text-[var(--rf-invert-ink)]'
                }`}
              >
                {effectiveKey ? 'Gemini Ativa' : 'Modo Local'}
              </span>
            </div>

            <div className="tm-subpanel p-4 space-y-3.5">
              <div>
                <label
                  htmlFor="gemini-key-input"
                  className="block font-mono text-[10px] font-bold uppercase tracking-[0.1em] ink-muted mb-1.5"
                >
                  Chave da API Gemini (opcional)
                </label>
                <div className="relative flex items-center">
                  <span className="ink-soft absolute left-3 pointer-events-none flex items-center">
                    <PixelKey size={14} />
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
                    className="w-full pl-9 pr-10 py-2.5 tm-input text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((v) => !v)}
                    className="absolute right-2.5 p-1 ink-soft hover:ink-main cursor-pointer"
                    aria-label={showKey ? 'Ocultar chave' : 'Mostrar chave'}
                  >
                    <PixelEye size={14} closed={showKey} />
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
                  className="block font-mono text-[10px] font-bold uppercase tracking-[0.1em] ink-muted mb-1.5"
                >
                  Modelo Gemini
                </label>
                <select
                  id="gemini-model-select"
                  value={settings.geminiModel || 'gemini-2.5-flash'}
                  onChange={(e) =>
                    onUpdateSettings({ geminiModel: e.target.value })
                  }
                  className="w-full px-3 py-2.5 tm-input text-xs font-mono"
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
            <h3 className="eyebrow-tag ink-muted pb-2 border-b border-rule-subtle w-full">
              <span>02 / Jogo, Áudio & Aparência</span>
            </h3>

            <div className="divide-y divide-[var(--rf-rule-subtle)] border border-rule-subtle">
              {/* Toggle Hearts */}
              <div className="p-3.5 bg-[var(--rf-card-sub)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <PixelHeart
                    size={18}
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
                  className={`px-3 py-1.5 text-[11px] shrink-0 ${
                    heartsEnabled ? 'tm-btn-emerald' : 'tm-btn-gold'
                  }`}
                >
                  {heartsEnabled ? 'ON (5 ♥)' : 'OFF (∞)'}
                </button>
              </div>

              {/* Toggle Unlock All */}
              <div className="p-3.5 bg-[var(--rf-card-sub)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <PixelUnlock
                    size={18}
                    className="text-[#3B82F6] dark:text-[#93C5FD]"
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
                  className={`px-3 py-1.5 text-[11px] shrink-0 ${
                    unlockAll ? 'tm-btn-solid' : 'tm-btn-ghost'
                  }`}
                >
                  {unlockAll ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Sound Effects */}
              <div className="p-3.5 bg-[var(--rf-card-sub)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {settings.soundEnabled ? (
                    <PixelSpeaker
                      size={18}
                      className="text-[#16A34A] dark:text-[#86EFAC]"
                    />
                  ) : (
                    <PixelSoundOff size={18} className="ink-soft" />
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
                  className={`px-3 py-1.5 text-[11px] shrink-0 ${
                    settings.soundEnabled ? 'tm-btn-emerald' : 'tm-btn-ghost'
                  }`}
                >
                  {settings.soundEnabled ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Speech Rate */}
              <div className="p-3.5 bg-[var(--rf-card-sub)] space-y-2.5">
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
                    className="font-mono text-[11px] font-bold uppercase tracking-wider ink-main underline cursor-pointer"
                  >
                    Testar voz ↗
                  </button>
                </div>
                <div className="grid grid-cols-3 border border-rule divide-x divide-[var(--rf-rule)]">
                  {[
                    { label: '0.8x Lenta', value: 0.8 },
                    { label: '0.95x Normal', value: 0.95 },
                    { label: '1.08x Nativa', value: 1.08 },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        onUpdateSettings({ speechRate: opt.value })
                      }
                      className={`py-2 px-2 text-[11px] font-mono font-bold transition-colors duration-120 cursor-pointer ${
                        settings.speechRate === opt.value
                          ? 'bg-[var(--rf-invert-bg)] text-[var(--rf-invert-ink)]'
                          : 'bg-[var(--rf-card)] ink-muted hover:ink-main'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Light (Bone Paper) / Dark (Obsidian) Theme */}
              <div className="p-3.5 bg-[var(--rf-card-sub)] flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold ink-main">
                    Polaridade do Site
                  </p>
                  <p className="font-study text-xs ink-muted">
                    Obsidian Escuro (#0A0A0A) ou Papel Claro (#F2F2EC)
                  </p>
                </div>
                <div className="inline-flex border border-rule divide-x divide-[var(--rf-rule)] shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ theme: 'light' })}
                    className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-mono font-bold transition-colors duration-120 cursor-pointer ${
                      settings.theme === 'light'
                        ? 'bg-[var(--rf-invert-bg)] text-[var(--rf-invert-ink)]'
                        : 'bg-[var(--rf-card)] ink-muted hover:ink-main'
                    }`}
                  >
                    <PixelSun size={14} />
                    <span>Claro</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ theme: 'dark' })}
                    className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-mono font-bold transition-colors duration-120 cursor-pointer ${
                      settings.theme === 'dark'
                        ? 'bg-[var(--rf-invert-bg)] text-[var(--rf-invert-ink)]'
                        : 'bg-[var(--rf-card)] ink-muted hover:ink-main'
                    }`}
                  >
                    <PixelMoon size={14} />
                    <span>Escuro</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Reset Section */}
          <section className="pt-2 space-y-3">
            <h3 className="eyebrow-tag ink-crimson pb-2 border-b border-rule-subtle w-full">
              <PixelTrash size={14} />
              <span>03 / Gerenciar Save (localStorage)</span>
            </h3>

            {confirmReset ? (
              <div className="border border-[#EF4960] bg-[#FEE2E2] dark:bg-[#240B10] p-4 space-y-3">
                <p className="font-study text-sm text-[#7F1D1D] dark:text-[#FEE2E2] font-semibold">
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
                    className="tm-btn-crimson py-1.5 px-3 text-xs"
                  >
                    Sim, zerar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(null)}
                    className="tm-btn-ghost py-1.5 px-3 text-xs"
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
                  className="tm-btn-ghost py-2 px-3.5 text-xs"
                >
                  Zerar trilha atual
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset('all')}
                  className="tm-btn-crimson py-2 px-3.5 text-xs"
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
