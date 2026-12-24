import React, { useEffect, useRef, useState } from 'react';
import {
  askFreeQuestion,
  evaluateUserSentence,
  explainMistake,
  generateMoreExamples,
  getEffectiveApiKey,
} from '../utils/aiTutor';
import { speakEnglish } from '../utils/speech';
import { playClick } from '../utils/soundEffects';
import {
  TmSpeaker,
  TmGear,
  TmClose,
  TmSend,
  TmCheck,
  TmAlert,
  TmTrash,
  TmTutorPortrait,
} from './TextmodeIcons';

function renderFormattedText(text) {
  if (!text) return null;
  const lines = String(text).split('\n');

  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <p
        key={lineIdx}
        className={line.trim() === '' ? 'h-2' : 'leading-relaxed'}
      >
        {parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={pIdx} className="font-bold tm-ink">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={pIdx}
                className="px-1.5 py-0.5 bg-[#0A0A0A] text-[#F2F2EC] border border-[#5A5A56] font-mono font-semibold text-[12px]"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          return <React.Fragment key={pIdx}>{part}</React.Fragment>;
        })}
      </p>
    );
  });
}

/**
 * Fast, non-blocking RPG typewriter text renderer.
 * Reveals chunks briskly (~16ms per 5 chars) and lets the user click
 * anywhere on the message to instantly complete it.
 */
function RpgDialogueText({ text, enabled, animate }) {
  const fullText = String(text || '');
  const shouldAnimate = Boolean(enabled && animate && fullText.length > 0);
  const [visibleLen, setVisibleLen] = useState(() =>
    shouldAnimate ? Math.min(10, fullText.length) : fullText.length
  );

  useEffect(() => {
    if (!shouldAnimate) {
      setVisibleLen(fullText.length);
      return undefined;
    }
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setVisibleLen(fullText.length);
      return undefined;
    }

    setVisibleLen(Math.min(8, fullText.length));
    const step = Math.max(4, Math.ceil(fullText.length / 42));
    const timer = window.setInterval(() => {
      setVisibleLen((prev) => {
        const next = prev + step;
        if (next >= fullText.length) {
          window.clearInterval(timer);
          return fullText.length;
        }
        return next;
      });
    }, 16);

    return () => window.clearInterval(timer);
  }, [fullText, shouldAnimate]);

  const isTyping = visibleLen < fullText.length;
  const shown = isTyping ? fullText.slice(0, visibleLen) : fullText;

  return (
    <div
      onClick={() => {
        if (isTyping) setVisibleLen(fullText.length);
      }}
      className={isTyping ? 'cursor-pointer' : ''}
      title={isTyping ? 'Clique para mostrar tudo imediatamente' : undefined}
    >
      <div className="space-y-1 tm-body">{renderFormattedText(shown)}</div>
      {isTyping && (
        <span
          className="inline-block ml-1 font-mono text-xs tm-crimson animate-tm-pulse"
          aria-hidden="true"
        >
          ▌
        </span>
      )}
    </div>
  );
}

export default function AiTutorDrawer({
  isOpen,
  initialTab = 'chat',
  pendingAction,
  onClearPendingAction,
  onClose,
  onOpenSettings,
  context,
  settings,
  onUpdateSettings,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      source: 'local',
      animate: false,
      text: 'Transmissão aberta — sou o **Tutor IA** do **RFluent**.\n\nAcompanho sua fase, o nível CEFR e os erros em tempo real. Peça **+3 exemplos com áudio**, tire qualquer dúvida ou abra **Revisar Frase** para testar seu inglês.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [loadingChat, setLoadingChat] = useState(false);
  const [examplesBatch, setExamplesBatch] = useState(0);

  const [userSentence, setUserSentence] = useState('');
  const [loadingSentence, setLoadingSentence] = useState(false);
  const [sentenceFeedback, setSentenceFeedback] = useState(null);

  const chatBottomRef = useRef(null);
  const hasApiKey = Boolean(getEffectiveApiKey(settings?.geminiApiKey));
  const soundEnabled = settings?.soundEnabled ?? true;
  const typewriterEnabled = settings?.typewriterEnabled ?? true;

  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loadingChat, activeTab]);

  const appendMessage = (msg) => {
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, ...msg },
    ]);
  };

  const handleMoreExamples = async () => {
    playClick(soundEnabled);
    setActiveTab('chat');
    setLoadingChat(true);
    const topicLabel = context?.unit?.title || context?.trackName || 'inglês';
    appendMessage({
      role: 'user',
      text: `Gere 3 novos exemplos práticos de "${topicLabel}".`,
    });

    try {
      const result = await generateMoreExamples({
        apiKey: settings?.geminiApiKey,
        model: settings?.geminiModel,
        context,
        batchIndex: examplesBatch,
      });
      setExamplesBatch((b) => b + 1);
      appendMessage({
        role: 'assistant',
        source: result.source,
        fallbackReason: result.fallbackReason,
        text: result.intro,
        examples: result.examples,
        animate: true,
      });
    } finally {
      setLoadingChat(false);
    }
  };

  const handleExplainMistakeAction = async (payload) => {
    setActiveTab('chat');
    setLoadingChat(true);
    appendMessage({
      role: 'user',
      text: `Explique por que "${payload.userAnswer}" está errada nesta questão.`,
    });

    try {
      const result = await explainMistake({
        apiKey: settings?.geminiApiKey,
        model: settings?.geminiModel,
        context,
        exercise: payload.exercise,
        userAnswer: payload.userAnswer,
        correctAnswer: payload.correctAnswer,
      });
      appendMessage({
        role: 'assistant',
        source: result.source,
        fallbackReason: result.fallbackReason,
        text: result.text,
        animate: true,
      });
    } finally {
      setLoadingChat(false);
    }
  };

  useEffect(() => {
    if (!isOpen || !pendingAction) return;

    const action = pendingAction;
    onClearPendingAction();

    if (action.type === 'explain_mistake' && action.payload) {
      handleExplainMistakeAction(action.payload);
    } else if (action.type === 'more_examples') {
      handleMoreExamples();
    } else if (action.type === 'practice_sentence') {
      setActiveTab('practice');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, pendingAction]);

  const handleSendQuestion = async (customText) => {
    const q = (customText ?? chatInput).trim();
    if (!q || loadingChat) return;

    playClick(soundEnabled);
    setChatInput('');
    setActiveTab('chat');
    appendMessage({ role: 'user', text: q });
    setLoadingChat(true);

    try {
      const result = await askFreeQuestion({
        apiKey: settings?.geminiApiKey,
        model: settings?.geminiModel,
        context,
        question: q,
        history: messages,
      });
      appendMessage({
        role: 'assistant',
        source: result.source,
        fallbackReason: result.fallbackReason,
        text: result.text,
        examples: result.examples,
        animate: true,
      });
    } finally {
      setLoadingChat(false);
    }
  };

  const handleEvaluateSentence = async (e) => {
    e.preventDefault();
    if (!userSentence.trim() || loadingSentence) return;
    playClick(soundEnabled);
    setLoadingSentence(true);
    try {
      const result = await evaluateUserSentence({
        apiKey: settings?.geminiApiKey,
        model: settings?.geminiModel,
        context,
        sentence: userSentence.trim(),
      });
      setSentenceFeedback(result);
    } finally {
      setLoadingSentence(false);
    }
  };

  if (!isOpen) return null;

  const contextLabel = context?.unit
    ? `${context.trackShortName || context.trackName} // ${
        context.unit.cefr || context.unit.level
      } // FASE ${String(context.unit.unitNumber).padStart(2, '0')}: ${
        context.unit.title
      }${
        context.stage === 'practice' && context.exerciseIndex
          ? ` // EX.${context.exerciseIndex}/${context.exerciseTotal}`
          : ''
      }`
    : `${context?.trackName || 'RFLUENT'} // MAPA DE FASES`;

  const lastAssistantId = [...messages]
    .reverse()
    .find((m) => m.role === 'assistant')?.id;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* RPG Dialogue Drawer Shell */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Tutor IA — Caixa de Diálogo"
        className="relative z-10 w-full sm:w-[490px] h-full bg-[var(--tm-bg)] border-l border-rule-strong flex flex-col animate-slide-up"
      >
        {/* RPG Character Header with Animated Geometric Portrait */}
        <div className="px-5 pt-4 pb-4 bg-[#0A0A0A] border-b border-[#5A5A56] text-[#F2F2EC]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <TmTutorPortrait active={loadingChat || loadingSentence} size={42} />
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="tm-cursor text-[#EF4960]" aria-hidden="true">
                    ▶
                  </span>
                  <h2 className="font-mono text-sm font-bold uppercase tracking-[0.14em] text-[#F2F2EC]">
                    TUTOR_IA // TRANSMISSÃO
                  </h2>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9A9A95]">
                  {loadingChat || loadingSentence
                    ? 'ANALISANDO RESPOSTA...'
                    : hasApiKey
                    ? `GEMINI API (${settings?.geminiModel || 'flash'})`
                    : 'MOTOR LOCAL INTELIGENTE'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onOpenSettings}
                className="w-9 h-9 border border-[#5A5A56] text-[#F2F2EC] flex items-center justify-center hover:bg-[#F2F2EC] hover:text-[#0A0A0A] transition-colors duration-120 cursor-pointer"
                title="Configurar Gemini API Key"
                aria-label="Configurar Gemini API Key"
              >
                <TmGear size={14} />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 border border-[#5A5A56] text-[#F2F2EC] flex items-center justify-center hover:bg-[#B11226] hover:border-[#EF4960] transition-colors duration-120 cursor-pointer"
                aria-label="Fechar Tutor IA"
              >
                <TmClose size={14} />
              </button>
            </div>
          </div>

          {/* Live Context Ribbon */}
          <div className="mt-3 px-3 py-1.5 bg-[#101010] border border-[#292927] flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#D8D8D2]">
            <span className="truncate">CTX: {contextLabel}</span>
            {onUpdateSettings && (
              <button
                type="button"
                onClick={() => {
                  playClick(soundEnabled);
                  onUpdateSettings({ typewriterEnabled: !typewriterEnabled });
                }}
                className="shrink-0 px-1.5 py-0.5 border border-[#5A5A56] text-[9px] text-[#9A9A95] hover:text-[#F2F2EC] hover:border-[#F2F2EC] cursor-pointer"
                title="Alternar efeito de digitação RPG"
              >
                DIG:{typewriterEnabled ? 'ON' : 'OFF'}
              </button>
            )}
          </div>

          {/* Mode Tabs */}
          <div className="mt-3 grid grid-cols-2 border border-[#F2F2EC] divide-x divide-[#5A5A56]">
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setActiveTab('chat');
              }}
              className={`py-2 px-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors duration-120 cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-[#F2F2EC] text-[#0A0A0A]'
                  : 'bg-transparent text-[#D8D8D2] hover:bg-[#171717]'
              }`}
            >
              {activeTab === 'chat' ? '▶ ' : ''}01 / Diálogo
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(soundEnabled);
                setActiveTab('practice');
              }}
              className={`py-2 px-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition-colors duration-120 cursor-pointer ${
                activeTab === 'practice'
                  ? 'bg-[#F2F2EC] text-[#0A0A0A]'
                  : 'bg-transparent text-[#D8D8D2] hover:bg-[#171717]'
              }`}
            >
              {activeTab === 'practice' ? '▶ ' : ''}02 / Revisar Frase
            </button>
          </div>
        </div>

        {/* TAB 1: RPG DIALOGUE STREAM */}
        {activeTab === 'chat' ? (
          <>
            {/* Quick Action Strip */}
            <div className="px-4 py-2.5 border-b border-rule-subtle bg-[var(--tm-raised)] flex items-center gap-2 overflow-x-auto shrink-0">
              <button
                type="button"
                disabled={loadingChat}
                onClick={handleMoreExamples}
                className="shrink-0 tm-btn-solid px-3 py-1.5 text-[10px]"
              >
                +3 Exemplos
              </button>

              <button
                type="button"
                disabled={loadingChat}
                onClick={() =>
                  handleSendQuestion(
                    'Quais são os erros mais comuns de brasileiros neste tema?'
                  )
                }
                className="shrink-0 tm-btn-ghost px-3 py-1.5 text-[10px]"
              >
                Erros comuns
              </button>

              {context?.trackId === 'phrasalVerbs' && (
                <button
                  type="button"
                  disabled={loadingChat}
                  onClick={() =>
                    handleSendQuestion(
                      'Quais phrasal verbs desta lição são separáveis e inseparáveis?'
                    )
                  }
                  className="shrink-0 tm-btn-ghost px-3 py-1.5 text-[10px]"
                >
                  Separável?
                </button>
              )}

              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setMessages((prev) => prev.slice(0, 1));
                  }}
                  className="shrink-0 p-1.5 tm-soft hover:tm-crimson ml-auto cursor-pointer"
                  title="Limpar conversa"
                  aria-label="Limpar conversa"
                >
                  <TmTrash size={14} />
                </button>
              )}
            </div>

            {/* Dialogue Boxes */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((msg) => {
                const isLatestAssistant =
                  msg.role === 'assistant' && msg.id === lastAssistantId;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] tm-soft mb-1">
                      <span>
                        {msg.role === 'user' ? '▶ JOGADOR' : '◈ TUTOR_IA'}
                      </span>
                    </div>

                    <div
                      className={`max-w-[95%] p-4 font-study text-sm space-y-2 ${
                        msg.role === 'user'
                          ? 'bg-[var(--tm-inv-bg)] text-[var(--tm-inv-ink)] border border-rule-strong'
                          : 'tm-frame border-l-[3px] border-l-[#B11226]'
                      }`}
                    >
                      {msg.role === 'user' ? (
                        <p className="leading-relaxed">{msg.text}</p>
                      ) : (
                        <>
                          <RpgDialogueText
                            text={msg.text}
                            enabled={typewriterEnabled}
                            animate={Boolean(msg.animate && isLatestAssistant)}
                          />

                          {msg.examples && msg.examples.length > 0 && (
                            <div className="pt-2 space-y-2">
                              {msg.examples.map((ex, i) => (
                                <div
                                  key={i}
                                  className="tm-subpanel p-3 space-y-1"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <p className="font-bold tm-ink text-sm leading-snug">
                                      {ex.en}
                                    </p>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        speakEnglish(ex.en, {
                                          rate: settings?.speechRate || 0.95,
                                        })
                                      }
                                      className="tm-btn-solid w-8 h-8 shrink-0"
                                      title="Ouvir pronúncia (en-US)"
                                    >
                                      <TmSpeaker size={13} />
                                    </button>
                                  </div>
                                  <p className="text-xs sm:text-sm tm-muted">
                                    {ex.pt}
                                  </p>
                                  {ex.note && (
                                    <p className="font-mono text-[11px] tm-soft">
                                      // {ex.note}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          {msg.source && (
                            <div className="pt-2 border-t border-rule-subtle flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider tm-soft">
                              <span>
                                {msg.source === 'gemini'
                                  ? '● GEMINI API'
                                  : '● MOTOR LOCAL'}
                                {msg.fallbackReason ? ' (FALLBACK)' : ''}
                              </span>
                              {isLatestAssistant && (
                                <span
                                  className="tm-crimson animate-tm-pulse"
                                  aria-hidden="true"
                                >
                                  ▼
                                </span>
                              )}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}

              {loadingChat && (
                <div className="tm-panel p-3.5 flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-wider tm-muted">
                  <span className="tm-live-dot" aria-hidden="true" />
                  <span>RECEBENDO TRANSMISSÃO...</span>
                </div>
              )}

              <div ref={chatBottomRef} />
            </div>

            {/* Chat Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendQuestion();
              }}
              className="p-3.5 border-t border-rule bg-[var(--tm-surface)] flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Digite sua dúvida para o Tutor IA..."
                className="flex-1 px-3.5 py-2.5 tm-input font-study text-sm"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || loadingChat}
                className="tm-btn-solid w-11 h-11 shrink-0"
                aria-label="Enviar pergunta"
              >
                <TmSend size={14} />
              </button>
            </form>
          </>
        ) : (
          /* TAB 2: REVISAR FRASE */
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            <div className="tm-callout p-4 space-y-2.5">
              <h3 className="font-display text-base font-extrabold tm-ink uppercase">
                Laboratório de Escrita
              </h3>
              <p className="font-study text-sm tm-muted leading-relaxed">
                {context?.unit
                  ? `Escreva uma frase usando "${context.unit.title}" (${
                      context.unit.cefr || context.unit.level
                    }). Receba correção direta, explicação em português e versão natural.`
                  : 'Escreva qualquer frase em inglês para receber correção, explicação e pronúncia en-US.'}
              </p>

              {context?.unit?.targetTerms?.length > 0 && (
                <div className="pt-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] tm-soft mb-2">
                    Inserir termo-alvo:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {context.unit.targetTerms.slice(0, 7).map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          playClick(soundEnabled);
                          setUserSentence((prev) =>
                            prev.trim() ? `${prev.trim()} ${term} ` : `${term} `
                          );
                        }}
                        className="tm-word-tile px-2.5 py-1 text-xs"
                      >
                        + {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleEvaluateSentence} className="space-y-3">
              <textarea
                rows={3}
                value={userSentence}
                onChange={(e) => setUserSentence(e.target.value)}
                placeholder="Ex.: I need of help to turn off it..."
                className="w-full p-3.5 tm-input font-mono text-sm resize-none"
              />

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playClick(soundEnabled);
                    setUserSentence('');
                    setSentenceFeedback(null);
                  }}
                  className="font-mono text-xs font-bold uppercase tracking-wider tm-soft hover:tm-ink cursor-pointer"
                >
                  [Limpar]
                </button>
                <button
                  type="submit"
                  disabled={!userSentence.trim() || loadingSentence}
                  className="tm-btn-solid px-4 py-2.5 text-xs"
                >
                  <span>
                    {loadingSentence ? 'Analisando...' : '▶ Corrigir Frase →'}
                  </span>
                </button>
              </div>
            </form>

            {sentenceFeedback && (
              <div className="tm-frame p-4 space-y-3.5 animate-pop-in">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-rule-subtle">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 ${
                      sentenceFeedback.verdict === 'excellent'
                        ? 'bg-[#16A34A] text-[#0A0A0A]'
                        : 'bg-[#B11226] text-[#F2F2EC]'
                    }`}
                  >
                    {sentenceFeedback.verdict === 'excellent' ? (
                      <TmCheck size={12} />
                    ) : (
                      <TmAlert size={12} />
                    )}
                    <span>{sentenceFeedback.scoreLabel}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tm-soft">
                    {sentenceFeedback.source === 'gemini'
                      ? 'Gemini API'
                      : 'Motor Local'}
                  </span>
                </div>

                {/* Corrected */}
                <div className="border border-[#16A34A] bg-[#DCFCE7] dark:bg-[#0D2617] p-3">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#14532D] dark:text-[#86EFAC] mb-1">
                    Versão Corrigida
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-study font-bold text-sm tm-ink">
                      {sentenceFeedback.corrected}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(sentenceFeedback.corrected, {
                          rate: settings?.speechRate || 0.95,
                        })
                      }
                      className="tm-btn-emerald w-8 h-8 shrink-0"
                      title="Ouvir frase corrigida"
                    >
                      <TmSpeaker size={13} />
                    </button>
                  </div>
                </div>

                {/* Natural */}
                <div className="border border-rule-strong bg-[var(--tm-raised)] p-3">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider tm-muted mb-1">
                    Versão Mais Natural (Nativo)
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-study font-bold text-sm tm-ink">
                      {sentenceFeedback.naturalVersion}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(sentenceFeedback.naturalVersion, {
                          rate: settings?.speechRate || 0.95,
                        })
                      }
                      className="tm-btn-solid w-8 h-8 shrink-0"
                      title="Ouvir versão natural"
                    >
                      <TmSpeaker size={13} />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider tm-soft">
                    Análise dos ajustes
                  </p>
                  <p className="font-study text-sm tm-body leading-relaxed">
                    {sentenceFeedback.explanation}
                  </p>
                </div>

                {sentenceFeedback.tips && sentenceFeedback.tips.length > 0 && (
                  <div className="pt-2 border-t border-rule-subtle space-y-1.5">
                    {sentenceFeedback.tips.map((tip, i) => (
                      <p
                        key={i}
                        className="font-study text-xs sm:text-sm tm-muted"
                      >
                        <span className="font-mono tm-crimson mr-1.5">—</span>
                        {tip}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
