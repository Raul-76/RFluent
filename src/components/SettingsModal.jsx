import React, { useState } from 'react';
import { getEffectiveApiKey } from '../utils/aiTutor';
import { speakEnglish } from '../utils/speech';
import { BADGE_CATALOG } from '../utils/gameProgress';
import { playClick } from '../utils/soundEffects';
import {
  TmGear,
  TmSun,
  TmMoon,
  TmClose,
  TmKey,
  TmEye,
  TmSpeaker,
  TmSoundOff,
  TmTrash,
  TmUnlock,
} from './TextmodeIcons';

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
  levelInfo,
  bestCombo = 0,
  badgesCount = 0,
}) {
  const [showKey, setShowKey] = useState(false);
  const [confirmReset, setConfirmReset] = useState(null);

  if (!isOpen) return null;

  const hasEnvKey = Boolean((import.meta.env?.VITE_GEMINI_API_KEY || '').trim());
  const effectiveKey = getEffectiveApiKey(settings.geminiApiKey);
  const soundEnabled = settings.soundEnabled ?? true;
  const typewriterEnabled = settings.typewriterEnabled ?? true;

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
            <TmGear size={15} className="text-[#EF4960]" />
            <h2 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.14em]">
              SISTEMA // CONFIGURAÇÕES
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 border border-[#5A5A56] flex items-center justify-center text-[#F2F2EC] hover:bg-[#B11226] hover:border-[#EF4960] transition-colors duration-120 cursor-pointer"
            aria-label="Fechar configurações"
          >
            <TmClose size={13} />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Compact Player Profile Status Banner */}
          {levelInfo && (
            <div className="tm-matrix-subtle grid-cols-3 text-center">
              <div className="tm-cell p-3">
                <p className="font-mono text-[9px] uppercase tracking-wider tm-muted">
                  PATENTE
                </p>
                <p className="font-mono text-sm font-bold tm-crimson mt-0.5">
                  LV {levelInfo.levelFormatted}
                </p>
                <p className="font-mono text-[9px] uppercase tm-ink truncate">
                  {levelInfo.title}
                </p>
              </div>
              <div className="tm-cell p-3">
                <p className="font-mono text-[9px] uppercase tracking-wider tm-muted">
                  MAX COMBO
                </p>
                <p className="font-mono text-sm font-bold tm-ink mt-0.5 tabular-nums">
                  ×{bestCombo}
                </p>
                <p className="font-mono text-[9px] uppercase tm-soft">
                  {levelInfo.totalXp} XP
                </p>
              </div>
              <div className="tm-cell p-3">
                <p className="font-mono text-[9px] uppercase tracking-wider tm-muted">
                  SELOS
                </p>
                <p className="font-mono text-sm font-bold tm-ink mt-0.5 tabular-nums">
                  {badgesCount}/{BADGE_CATALOG.length}
                </p>
                <p className="font-mono text-[9px] uppercase tm-soft">
                  CONQUISTAS
                </p>
              </div>
            </div>
          )}

          {/* AI Section */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-rule-subtle">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] tm-ink">
                01 / Tutor IA (Gemini API)
              </h3>
              <span
                className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 ${
                  effectiveKey
                    ? 'bg-[#16A34A] text-[#0A0A0A]'
                    : 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)]'
                }`}
              >
                {effectiveKey ? 'Gemini Ativa' : 'Motor Local'}
              </span>
            </div>

            <div className="tm-subpanel p-4 space-y-3.5">
              <div>
                <label
                  htmlFor="gemini-key-input"
                  className="block font-mono text-[10px] font-bold uppercase tracking-[0.1em] tm-muted mb-1.5"
                >
                  Chave da API Gemini (opcional)
                </label>
                <div className="relative flex items-center">
                  <span className="tm-soft absolute left-3 pointer-events-none flex items-center">
                    <TmKey size={13} />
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
                    className="absolute right-2.5 p-1 tm-soft hover:tm-ink cursor-pointer"
                    aria-label={showKey ? 'Ocultar chave' : 'Mostrar chave'}
                  >
                    <TmEye size={14} closed={showKey} />
                  </button>
                </div>
                <p className="font-study text-xs tm-muted mt-2 leading-relaxed">
                  Armazenada localmente no navegador (
                  <code className="font-mono font-bold tm-ink">localStorage</code>
                  ). Sem chave, o Tutor IA opera imediatamente no motor local inteligente.
                </p>
              </div>

              <div>
                <label
                  htmlFor="gemini-model-select"
                  className="block font-mono text-[10px] font-bold uppercase tracking-[0.1em] tm-muted mb-1.5"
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

          {/* Study, Game Feel & Audio Settings */}
          <section className="space-y-3">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] tm-muted pb-2 border-b border-rule-subtle">
              02 / Jogo, Áudio &amp; Polaridade
            </h3>

            <div className="divide-y divide-[var(--tm-rule-subtle)] border border-rule-subtle">
              {/* Adventure Mode / Hearts */}
              <div className="p-3.5 bg-[var(--tm-raised)] flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold tm-ink">
                    Modo Aventura (5 corações)
                  </p>
                  <p className="font-study text-xs tm-muted">
                    Desative para praticar sem limite de erros (∞)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onToggleHearts}
                  className={`px-3 py-1.5 text-[11px] shrink-0 ${
                    heartsEnabled ? 'tm-btn-solid' : 'tm-btn-crimson'
                  }`}
                >
                  {heartsEnabled ? 'ON (5 ♥)' : 'LIVRE ∞'}
                </button>
              </div>

              {/* Unlock All */}
              <div className="p-3.5 bg-[var(--tm-raised)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <TmUnlock size={15} className="tm-muted shrink-0" />
                  <div>
                    <p className="font-display text-sm font-bold tm-ink">
                      Liberar Todas as Fases
                    </p>
                    <p className="font-study text-xs tm-muted">
                      Acesse qualquer missão ou Boss sem pré-requisito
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

              {/* Retro Web Audio SFX */}
              <div className="p-3.5 bg-[var(--tm-raised)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {soundEnabled ? (
                    <TmSpeaker size={15} className="tm-ink shrink-0" />
                  ) : (
                    <TmSoundOff size={15} className="tm-soft shrink-0" />
                  )}
                  <div>
                    <p className="font-display text-sm font-bold tm-ink">
                      Efeitos Sonoros Retrô (Web Audio)
                    </p>
                    <p className="font-study text-xs tm-muted">
                      Cliques, combos, erro, vitória e level up
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSettings({ soundEnabled: !soundEnabled })
                  }
                  className={`px-3 py-1.5 text-[11px] shrink-0 ${
                    soundEnabled ? 'tm-btn-solid' : 'tm-btn-ghost'
                  }`}
                >
                  {soundEnabled ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* RPG Typewriter Toggle */}
              <div className="p-3.5 bg-[var(--tm-raised)] flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold tm-ink">
                    Digitação RPG no Tutor IA
                  </p>
                  <p className="font-study text-xs tm-muted">
                    Efeito rápido de digitação nas caixas de diálogo
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    onUpdateSettings({ typewriterEnabled: !typewriterEnabled });
                  }}
                  className={`px-3 py-1.5 text-[11px] shrink-0 ${
                    typewriterEnabled ? 'tm-btn-solid' : 'tm-btn-ghost'
                  }`}
                >
                  {typewriterEnabled ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Speech Rate */}
              <div className="p-3.5 bg-[var(--tm-raised)] space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="font-display text-sm font-bold tm-ink">
                    Velocidade de Voz (en-US)
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      speakEnglish(
                        'Welcome to RFluent. Ready to level up your English?',
                        {
                          rate: settings.speechRate || 0.95,
                        }
                      )
                    }
                    className="font-mono text-[11px] font-bold uppercase tracking-wider tm-ink underline cursor-pointer"
                  >
                    Testar voz ↗
                  </button>
                </div>
                <div className="grid grid-cols-3 border border-rule divide-x divide-[var(--tm-rule)]">
                  {[
                    { label: '0.8× Lenta', value: 0.8 },
                    { label: '0.95× Normal', value: 0.95 },
                    { label: '1.08× Nativa', value: 1.08 },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        playClick(soundEnabled);
                        onUpdateSettings({ speechRate: opt.value });
                      }}
                      className={`py-2 px-2 text-[11px] font-mono font-bold transition-colors duration-120 cursor-pointer ${
                        settings.speechRate === opt.value
                          ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)]'
                          : 'bg-[var(--tm-surface)] tm-muted hover:tm-ink'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Polarity Switch */}
              <div className="p-3.5 bg-[var(--tm-raised)] flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold tm-ink">
                    Polaridade Visual
                  </p>
                  <p className="font-study text-xs tm-muted">
                    Obsidian (#0A0A0A) ou Bone Paper (#F2F2EC)
                  </p>
                </div>
                <div className="inline-flex border border-rule divide-x divide-[var(--tm-rule)] shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      playClick(soundEnabled);
                      onUpdateSettings({ theme: 'light' });
                    }}
                    className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-mono font-bold transition-colors duration-120 cursor-pointer ${
                      settings.theme === 'light'
                        ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)]'
                        : 'bg-[var(--tm-surface)] tm-muted hover:tm-ink'
                    }`}
                  >
                    <TmSun size={13} />
                    <span>Claro</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playClick(soundEnabled);
                      onUpdateSettings({ theme: 'dark' });
                    }}
                    className={`px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-mono font-bold transition-colors duration-120 cursor-pointer ${
                      settings.theme === 'dark'
                        ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)]'
                        : 'bg-[var(--tm-surface)] tm-muted hover:tm-ink'
                    }`}
                  >
                    <TmMoon size={13} />
                    <span>Escuro</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Reset Section */}
          <section className="pt-2 space-y-3">
            <h3 className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] tm-crimson pb-2 border-b border-rule-subtle w-full">
              <TmTrash size={13} />
              <span>03 / Gerenciar Save Local</span>
            </h3>

            {confirmReset ? (
              <div className="border border-[#EF4960] bg-[#FEE2E2] dark:bg-[#220A0F] p-4 space-y-3">
                <p className="font-study text-sm text-[#7F1D1D] dark:text-[#FEE2E2] font-semibold">
                  {confirmReset === 'track'
                    ? `Confirmar limpeza do progresso na trilha "${activeTrackName}"?`
                    : 'Confirmar limpeza de todo o save (nível, XP, combos, selos e fases)?'}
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
