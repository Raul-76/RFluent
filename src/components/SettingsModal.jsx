import React, { useState } from 'react';
import {
  X,
  KeyRound,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
  Volume2,
  Trash2,
  Sun,
  Moon,
  Heart,
  Unlock,
} from 'lucide-react';
import { getEffectiveApiKey } from '../utils/aiTutor';
import { speakEnglish } from '../utils/speech';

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
  const [confirmReset, setConfirmReset] = useState(null); // null | 'track' | 'all'

  if (!isOpen) return null;

  const hasEnvKey = Boolean((import.meta.env.VITE_GEMINI_API_KEY || '').trim());
  const effectiveKey = getEffectiveApiKey(settings.geminiApiKey);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-label="Configurações"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border-2 border-slate-200 dark:border-[#31444F] bg-white dark:bg-[#131F24] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 dark:bg-[#131F24]/95 backdrop-blur border-b-2 border-slate-100 dark:border-[#243540]">
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            Configurações
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1D2B33]"
            aria-label="Fechar configurações"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* AI Section */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-black text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-500" />
                Tutor de IA (Gemini API)
              </h3>
              <span
                className={`text-[11px] font-black px-2.5 py-1 rounded-full inline-flex items-center gap-1 ${
                  effectiveKey
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {effectiveKey ? 'Gemini Conectada' : 'Modo Local Inteligente'}
              </span>
            </div>

            <div className="rounded-2xl border-2 border-slate-200 dark:border-[#2C3F4A] bg-slate-50/70 dark:bg-[#1D2B33] p-4 space-y-3">
              <div>
                <label
                  htmlFor="gemini-key-input"
                  className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Chave da API Gemini (opcional)
                </label>
                <div className="relative flex items-center">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                  <input
                    id="gemini-key-input"
                    type={showKey ? 'text' : 'password'}
                    value={settings.geminiApiKey || ''}
                    onChange={(e) =>
                      onUpdateSettings({ geminiApiKey: e.target.value })
                    }
                    placeholder={
                      hasEnvKey
                        ? 'Usando VITE_GEMINI_API_KEY do arquivo .env'
                        : 'Cole sua Gemini API Key (AIza...)'
                    }
                    className="w-full pl-9 pr-10 py-2.5 rounded-xl border-2 border-slate-200 dark:border-[#344A56] bg-white dark:bg-[#131F24] text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:border-purple-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((v) => !v)}
                    className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    aria-label={showKey ? 'Ocultar chave' : 'Mostrar chave'}
                  >
                    {showKey ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                  Sua chave fica salva apenas no seu navegador (<code>localStorage</code>). Sem chave configurada, todos os recursos do Tutor de IA funcionam imediatamente no modo local inteligente.
                </p>
              </div>

              <div>
                <label
                  htmlFor="gemini-model-select"
                  className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1"
                >
                  Modelo Gemini
                </label>
                <select
                  id="gemini-model-select"
                  value={settings.geminiModel || 'gemini-2.5-flash'}
                  onChange={(e) =>
                    onUpdateSettings({ geminiModel: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 dark:border-[#344A56] bg-white dark:bg-[#131F24] text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:border-purple-500"
                >
                  <option value="gemini-2.5-flash">gemini-2.5-flash (Recomendado — rápido)</option>
                  <option value="gemini-2.0-flash">gemini-2.0-flash</option>
                  <option value="gemini-2.5-pro">gemini-2.5-pro (Mais detalhado)</option>
                </select>
              </div>
            </div>
          </section>

          {/* Study & Audio Preferences */}
          <section className="space-y-3">
            <h3 className="font-black text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Estudo, Áudio e Visual
            </h3>

            <div className="space-y-2.5">
              {/* Toggle Hearts */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl border-2 border-slate-200 dark:border-[#2C3F4A] bg-white dark:bg-[#1D2B33]">
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                  <div>
                    <p className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
                      Sistema de vidas (corações)
                    </p>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Desative para praticar sem travar ao errar
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleHearts}
                  className={`w-12 h-7 rounded-full p-1 transition-colors ${
                    heartsEnabled ? 'bg-[#58CC02]' : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                  aria-pressed={heartsEnabled}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      heartsEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Toggle Unlock All */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl border-2 border-slate-200 dark:border-[#2C3F4A] bg-white dark:bg-[#1D2B33]">
                <div className="flex items-center gap-3">
                  <Unlock className="w-5 h-5 text-sky-500" />
                  <div>
                    <p className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
                      Modo livre (desbloquear unidades)
                    </p>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Acesse qualquer unidade de todas as trilhas na hora
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleUnlockAll}
                  className={`w-12 h-7 rounded-full p-1 transition-colors ${
                    unlockAll ? 'bg-[#1CB0F6]' : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                  aria-pressed={unlockAll}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      unlockAll ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Sound Effects */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl border-2 border-slate-200 dark:border-[#2C3F4A] bg-white dark:bg-[#1D2B33]">
                <div className="flex items-center gap-3">
                  <Volume2 className="w-5 h-5 text-emerald-500" />
                  <div>
                    <p className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
                      Efeitos sonoros
                    </p>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Sons sutis ao acertar, errar e concluir lições
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSettings({ soundEnabled: !settings.soundEnabled })
                  }
                  className={`w-12 h-7 rounded-full p-1 transition-colors ${
                    settings.soundEnabled
                      ? 'bg-[#58CC02]'
                      : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                  aria-pressed={settings.soundEnabled}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      settings.soundEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Speech Rate */}
              <div className="p-3.5 rounded-2xl border-2 border-slate-200 dark:border-[#2C3F4A] bg-white dark:bg-[#1D2B33]">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
                    Velocidade do áudio (en-US)
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      speakEnglish('Practice makes progress every single day!', {
                        rate: settings.speechRate || 0.95,
                      })
                    }
                    className="text-xs font-black text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    Testar voz
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Lenta (0.8x)', value: 0.8 },
                    { label: 'Normal (0.95x)', value: 0.95 },
                    { label: 'Nativa (1.08x)', value: 1.08 },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onUpdateSettings({ speechRate: opt.value })}
                      className={`py-2 px-2 rounded-xl border-2 text-xs font-extrabold transition-all ${
                        settings.speechRate === opt.value
                          ? 'border-sky-500 bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300'
                          : 'border-slate-200 dark:border-[#344A56] text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme */}
              <div className="p-3.5 rounded-2xl border-2 border-slate-200 dark:border-[#2C3F4A] bg-white dark:bg-[#1D2B33] flex items-center justify-between">
                <p className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
                  Tema da interface
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ theme: 'light' })}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold ${
                      settings.theme === 'light'
                        ? 'border-amber-400 bg-amber-50 text-amber-700'
                        : 'border-slate-200 dark:border-[#344A56] text-slate-500'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    Claro
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ theme: 'dark' })}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold ${
                      settings.theme === 'dark'
                        ? 'border-indigo-400 bg-indigo-950/60 text-indigo-300'
                        : 'border-slate-200 dark:border-[#344A56] text-slate-500'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    Escuro
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Reset Section */}
          <section className="pt-2 border-t-2 border-slate-100 dark:border-[#243540] space-y-2.5">
            <h3 className="font-black text-xs uppercase tracking-wider text-rose-500 flex items-center gap-1.5">
              <Trash2 className="w-3.5 h-3.5" />
              Gerenciar Progresso
            </h3>

            {confirmReset ? (
              <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-200 dark:border-rose-800 space-y-2.5">
                <p className="text-xs font-extrabold text-rose-700 dark:text-rose-200">
                  {confirmReset === 'track'
                    ? `Tem certeza que deseja zerar o progresso da trilha "${activeTrackName}"?`
                    : 'Tem certeza que deseja zerar todo o progresso, XP e ofensiva?'}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (confirmReset === 'track') onResetTrackProgress();
                      else onResetAllProgress();
                      setConfirmReset(null);
                    }}
                    className="btn-3d py-1.5 px-3.5 text-xs bg-rose-500 text-white border-rose-700"
                  >
                    Sim, zerar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(null)}
                    className="py-1.5 px-3.5 rounded-xl text-xs font-extrabold text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-black/20"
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
                  className="px-3.5 py-2 rounded-xl border-2 border-rose-200 dark:border-rose-900/60 text-xs font-extrabold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                >
                  Zerar trilha atual
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset('all')}
                  className="px-3.5 py-2 rounded-xl border-2 border-rose-200 dark:border-rose-900/60 text-xs font-extrabold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                >
                  Zerar todo o progresso
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
