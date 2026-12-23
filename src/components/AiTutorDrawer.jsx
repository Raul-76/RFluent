import React, { useEffect, useRef, useState } from 'react';
import {
  askFreeQuestion,
  evaluateUserSentence,
  explainMistake,
  generateMoreExamples,
  getEffectiveApiKey,
} from '../utils/aiTutor';
import { speakEnglish } from '../utils/speech';
import {
  PixelGuideNPC,
  PixelSpeaker,
  PixelGear,
  PixelScroll,
  PixelClose,
  PixelSend,
  PixelCheck,
  PixelAlert,
  PixelBulb,
  PixelTrash,
  PixelXpStar,
} from './PixelIcons';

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
              <strong
                key={pIdx}
                className="font-extrabold text-[#0F172E] dark:text-[#FFC421]"
              >
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={pIdx}
                className="px-1.5 py-0.5 rounded bg-[#0F172E] dark:bg-[#080C1D] text-[#FFC421] dark:text-[#8EF0AA] font-mono font-bold text-[12px]"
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

export default function AiTutorDrawer({
  isOpen,
  initialTab = 'chat',
  pendingAction,
  onClearPendingAction,
  onClose,
  onOpenSettings,
  context,
  settings,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      source: 'local',
      text: 'Saudações, aventureiro! Eu sou o **NPC Guia** do **RFluent**, seu Tutor de IA contextual.\n\nAcompanho o bioma, o nível CEFR e o exercício em que você está. Peça **+3 exemplos com áudio**, tire qualquer dúvida ou clique em **Pratique sua frase** para eu revisar seu inglês!',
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
      });
    } finally {
      setLoadingChat(false);
    }
  };

  const handleEvaluateSentence = async (e) => {
    e.preventDefault();
    if (!userSentence.trim() || loadingSentence) return;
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
    ? `${context.trackShortName || context.trackName} • ${
        context.unit.cefr || context.unit.level
      } • #${context.unit.unitNumber}: ${context.unit.title}${
        context.stage === 'practice' && context.exerciseIndex
          ? ` • Ex. ${context.exerciseIndex}/${context.exerciseTotal}`
          : ''
      }`
    : `${context?.trackName || 'RFluent'} • Mapa de Biomas`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#050814]/70 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* Drawer Shell */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="NPC Guia — Tutor de IA Contextual"
        className="relative z-10 w-full sm:w-[480px] h-full bg-[#FAF6EE] dark:bg-[#0B1026] border-l-[3px] border-[#0F172E] dark:border-[#2D3F80] flex flex-col animate-slide-up"
      >
        {/* Dark Console Header */}
        <div className="px-5 pt-4 pb-4 bg-[#0A0F29] border-b-[3px] border-[#0F172E] text-white">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-[10px] border-2 border-[#FFC421] bg-[#141D47] flex items-center justify-center shrink-0">
                <PixelGuideNPC size={40} />
              </div>
              <div>
                <h2 className="font-display text-lg font-extrabold text-white leading-tight">
                  NPC Guia • Tutor IA
                </h2>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span
                    className={`w-2 h-2 ${
                      hasApiKey ? 'bg-[#22A046]' : 'bg-[#FFC421]'
                    }`}
                  />
                  <span className="font-mono text-[11px] text-[#9BB0E0]">
                    {hasApiKey
                      ? `Gemini (${settings?.geminiModel || 'flash'})`
                      : 'Modo Local Inteligente'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onOpenSettings}
                className="w-9 h-9 rounded-[10px] border border-[#9BB0E0]/30 bg-[#141D47] text-[#FFC421] flex items-center justify-center hover:border-[#FFC421] cursor-pointer"
                title="Configurar Gemini API Key"
                aria-label="Configurar Gemini API Key"
              >
                <PixelGear size={16} />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-[10px] border border-[#9BB0E0]/30 bg-[#141D47] text-white flex items-center justify-center hover:border-[#FFC421] cursor-pointer"
                aria-label="Fechar NPC Guia"
              >
                <PixelClose size={14} />
              </button>
            </div>
          </div>

          {/* Live Context Ribbon */}
          <div className="mt-3 console-hud-pill px-3 py-1.5 flex items-center gap-2 font-mono text-[11px] text-[#FFC421]">
            <PixelScroll size={15} />
            <span className="truncate">{contextLabel}</span>
          </div>

          {/* Mode Tabs */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`py-2 px-3 text-xs ${
                activeTab === 'chat'
                  ? 'btn-arcade btn-gold'
                  : 'btn-arcade btn-console-ghost'
              }`}
            >
              Diálogo & Exemplos
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className={`py-2 px-3 text-xs ${
                activeTab === 'practice'
                  ? 'btn-arcade btn-gold'
                  : 'btn-arcade btn-console-ghost'
              }`}
            >
              Pratique sua Frase
            </button>
          </div>
        </div>

        {/* TAB 1: DIALOGUE */}
        {activeTab === 'chat' ? (
          <>
            {/* Quick Action Strip */}
            <div className="px-4 py-2.5 border-b border-soft bg-[#F2EBE0] dark:bg-[#131B3B] flex items-center gap-2 overflow-x-auto shrink-0">
              <button
                type="button"
                disabled={loadingChat}
                onClick={handleMoreExamples}
                className="shrink-0 btn-tactile btn-purple px-3 py-1.5 text-[11px]"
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
                className="shrink-0 btn-tactile btn-paper px-3 py-1.5 text-[11px]"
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
                  className="shrink-0 btn-tactile btn-paper px-3 py-1.5 text-[11px]"
                >
                  Separável?
                </button>
              )}

              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={() => setMessages((prev) => prev.slice(0, 1))}
                  className="shrink-0 p-1.5 ink-soft hover:text-[#E12D39] ml-auto cursor-pointer"
                  title="Limpar diálogo"
                  aria-label="Limpar diálogo"
                >
                  <PixelTrash size={15} />
                </button>
              )}
            </div>

            {/* Dialogue History */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider ink-soft mb-1 px-1">
                    {msg.role === 'user' ? 'Você' : 'NPC Guia'}
                  </span>
                  <div
                    className={`max-w-[94%] p-3.5 font-study text-sm space-y-1.5 ${
                      msg.role === 'user'
                        ? 'rounded-[14px] bg-[#0F172E] text-white border-2 border-[#0F172E] shadow-[3px_3px_0_rgba(15,23,46,0.2)]'
                        : 'studio-card !shadow-[4px_4px_0_var(--rf-shadow)] !rounded-[14px]'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p className="leading-relaxed">{msg.text}</p>
                    ) : (
                      <>
                        <div className="space-y-1 ink-main">
                          {renderFormattedText(msg.text)}
                        </div>

                        {msg.examples && msg.examples.length > 0 && (
                          <div className="pt-2 space-y-2">
                            {msg.examples.map((ex, i) => (
                              <div
                                key={i}
                                className="studio-subcard p-3 space-y-1"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <p className="font-bold ink-main text-sm leading-snug">
                                    {ex.en}
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      speakEnglish(ex.en, {
                                        rate: settings?.speechRate || 0.95,
                                      })
                                    }
                                    className="btn-tactile btn-blue w-8 h-8 shrink-0"
                                    title="Ouvir pronúncia (en-US)"
                                  >
                                    <PixelSpeaker size={14} />
                                  </button>
                                </div>
                                <p className="text-xs sm:text-sm ink-muted">
                                  {ex.pt}
                                </p>
                                {ex.note && (
                                  <p className="font-mono text-[11px] font-semibold text-[#9A5B00] dark:text-[#FFC421]">
                                    ▸ {ex.note}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {msg.source && (
                          <div className="pt-1.5 flex items-center justify-between gap-2 font-mono text-[10px] ink-soft">
                            <span>
                              {msg.source === 'gemini'
                                ? '★ Gemini API'
                                : '⚡ Guia Local'}
                            </span>
                            {msg.fallbackReason && (
                              <span
                                title={msg.fallbackReason}
                                className="text-[#9A5B00] dark:text-[#FFC421]"
                              >
                                (fallback automático)
                              </span>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}

              {loadingChat && (
                <div className="flex items-center gap-2 font-mono text-xs font-bold ink-muted px-1">
                  <PixelXpStar size={16} className="animate-pixel-bob" />
                  <span>Consultando os pergaminhos...</span>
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
              className="p-3.5 border-t-2 border-[#0F172E] dark:border-[#2D3F80] bg-white dark:bg-[#131B3B] flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Pergunte ao NPC Guia..."
                className="flex-1 px-3.5 py-2.5 studio-input font-study text-sm"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || loadingChat}
                className="btn-tactile btn-gold w-11 h-11 shrink-0"
                aria-label="Enviar pergunta"
              >
                <PixelSend size={15} />
              </button>
            </form>
          </>
        ) : (
          /* TAB 2: PRATIQUE SUA FRASE */
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            <div className="studio-callout p-4 space-y-2.5">
              <h3 className="font-display text-base font-extrabold ink-main">
                Forje sua própria frase em inglês
              </h3>
              <p className="font-study text-sm ink-muted leading-relaxed">
                {context?.unit
                  ? `Escreva uma frase usando "${context.unit.title}" (${
                      context.unit.cefr || context.unit.level
                    }). O NPC Guia corrige, explica em português e mostra como um nativo falaria.`
                  : 'Escreva qualquer frase em inglês para receber correção e sugestão natural com áudio!'}
              </p>

              {context?.unit?.targetTerms?.length > 0 && (
                <div className="pt-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider ink-soft mb-2">
                    Clique para inserir:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {context.unit.targetTerms.slice(0, 7).map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() =>
                          setUserSentence((prev) =>
                            prev.trim() ? `${prev.trim()} ${term} ` : `${term} `
                          )
                        }
                        className="word-tile px-2.5 py-1 text-xs"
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
                className="w-full p-3.5 studio-input font-study text-sm resize-none"
              />

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setUserSentence('');
                    setSentenceFeedback(null);
                  }}
                  className="font-mono text-xs font-bold uppercase ink-soft hover:ink-main cursor-pointer"
                >
                  Limpar
                </button>
                <button
                  type="submit"
                  disabled={!userSentence.trim() || loadingSentence}
                  className="btn-tactile btn-gold px-4 py-2.5 text-xs"
                >
                  {loadingSentence ? (
                    <>
                      <PixelXpStar size={15} className="animate-pixel-bob" />
                      <span>Analisando...</span>
                    </>
                  ) : (
                    <span>Corrigir Frase</span>
                  )}
                </button>
              </div>
            </form>

            {sentenceFeedback && (
              <div className="studio-card p-4 space-y-3.5 animate-pop-in">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`pixel-chip px-2.5 py-1 text-[10px] ${
                      sentenceFeedback.verdict === 'excellent'
                        ? 'bg-[#22A046] text-white'
                        : sentenceFeedback.verdict === 'good'
                        ? 'bg-[#1C84D6] text-white'
                        : 'bg-[#FFC421] text-[#0F172E]'
                    }`}
                  >
                    {sentenceFeedback.verdict === 'excellent' ? (
                      <PixelCheck size={13} />
                    ) : (
                      <PixelAlert size={13} />
                    )}
                    <span>{sentenceFeedback.scoreLabel}</span>
                  </span>
                  <span className="font-mono text-[10px] ink-soft">
                    {sentenceFeedback.source === 'gemini'
                      ? 'Gemini API'
                      : 'Guia Local'}
                  </span>
                </div>

                {/* Corrected */}
                <div className="rounded-[12px] bg-[#E2F9E8] dark:bg-[#10301C] border-2 border-[#22A046] p-3">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#12632A] dark:text-[#8EF0AA] mb-1">
                    Versão Corrigida
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-study font-bold text-sm ink-main">
                      {sentenceFeedback.corrected}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(sentenceFeedback.corrected, {
                          rate: settings?.speechRate || 0.95,
                        })
                      }
                      className="btn-tactile btn-green w-8 h-8 shrink-0"
                      title="Ouvir frase corrigida"
                    >
                      <PixelSpeaker size={14} />
                    </button>
                  </div>
                </div>

                {/* Natural */}
                <div className="rounded-[12px] bg-[#E0F2FE] dark:bg-[#0D2742] border-2 border-[#1C84D6] p-3">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#0E518A] dark:text-[#7CCBFF] mb-1">
                    Versão Mais Natural (Nativo)
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-study font-bold text-sm ink-main">
                      {sentenceFeedback.naturalVersion}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(sentenceFeedback.naturalVersion, {
                          rate: settings?.speechRate || 0.95,
                        })
                      }
                      className="btn-tactile btn-blue w-8 h-8 shrink-0"
                      title="Ouvir versão natural"
                    >
                      <PixelSpeaker size={14} />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="font-mono text-[10px] font-bold uppercase ink-soft">
                    Explicação dos ajustes
                  </p>
                  <p className="font-study text-sm ink-main leading-relaxed">
                    {sentenceFeedback.explanation}
                  </p>
                </div>

                {sentenceFeedback.tips && sentenceFeedback.tips.length > 0 && (
                  <div className="pt-2 border-t border-soft space-y-2">
                    {sentenceFeedback.tips.map((tip, i) => (
                      <p
                        key={i}
                        className="font-study text-xs sm:text-sm ink-muted flex items-start gap-2"
                      >
                        <PixelBulb size={16} className="mt-0.5" />
                        <span>{tip}</span>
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
