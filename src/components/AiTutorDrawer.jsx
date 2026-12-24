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
              <strong key={pIdx} className="font-extrabold rpg-title">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={pIdx}
                className="px-1.5 py-0.5 bg-[#3b1c0c] dark:bg-[#080f2e] border border-[#140905] dark:border-[#324d9c] text-[#ffe04d] dark:text-[#9bf06b] font-mono font-bold text-[12px]"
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
      {/* Dark RPG backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0a0604]/80"
        aria-hidden="true"
      />

      {/* RPG Dialogue Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="NPC Guia — Tutor de IA Contextual"
        className="relative z-10 w-full sm:w-[476px] h-full bg-[#f7ebd2] dark:bg-[#0b1336] border-l-[5px] border-[#9c4b18] dark:border-[#6e3515] outline outline-[3px] outline-[#1a0c05] flex flex-col animate-slide-up"
      >
        {/* Dark Oak / Midnight NPC Header */}
        <div className="px-4 pt-4 pb-3 rpg-guild-bar border-b-[4px]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 border-2 border-[#ffc421] bg-[#18275c] flex items-center justify-center shrink-0">
                <PixelGuideNPC size={42} />
              </div>
              <div>
                <h2 className="font-pixel text-xs text-[#ffe04d] pixel-shadow-sm">
                  NPC GUIA • IA
                </h2>
                <div className="flex items-center gap-1.5 mt-1">
                  <span
                    className={`w-2.5 h-2.5 border border-[#050918] ${
                      hasApiKey ? 'bg-[#4dbf42]' : 'bg-[#ffc421]'
                    }`}
                  />
                  <span className="font-study text-xs text-[#f0e2c6]">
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
                className="w-9 h-9 rpg-nav-tab flex items-center justify-center text-[#ffe04d]"
                title="Configurar Gemini API Key"
                aria-label="Configurar Gemini API Key"
              >
                <PixelGear size={16} />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rpg-nav-tab flex items-center justify-center text-[#fff6e0]"
                aria-label="Fechar NPC Guia"
              >
                <PixelClose size={15} />
              </button>
            </div>
          </div>

          {/* Live Context Ribbon */}
          <div className="mt-3 rpg-hud-well px-3 py-1.5 flex items-center gap-2 font-study text-xs text-[#fff4d4]">
            <PixelScroll size={16} />
            <span className="truncate">{contextLabel}</span>
          </div>

          {/* Dialogue Mode Tabs */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`py-2 px-2 text-[11px] font-pixelUi ${
                activeTab === 'chat'
                  ? 'pixel-btn pixel-btn-gold'
                  : 'pixel-btn pixel-btn-slate'
              }`}
            >
              Diálogo & Exemplos
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className={`py-2 px-2 text-[11px] font-pixelUi ${
                activeTab === 'practice'
                  ? 'pixel-btn pixel-btn-gold'
                  : 'pixel-btn pixel-btn-slate'
              }`}
            >
              Pratique sua Frase
            </button>
          </div>
        </div>

        {/* TAB 1: DIALOGUE */}
        {activeTab === 'chat' ? (
          <>
            {/* Quick Contextual Action Bar */}
            <div className="px-4 py-2.5 border-b-2 rpg-divider bg-[#ebd9b4] dark:bg-[#121d4a] flex items-center gap-2 overflow-x-auto shrink-0">
              <button
                type="button"
                disabled={loadingChat}
                onClick={handleMoreExamples}
                className="shrink-0 pixel-btn pixel-btn-purple px-2.5 py-1.5 text-[11px]"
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
                className="shrink-0 pixel-btn pixel-btn-wood px-2.5 py-1.5 text-[11px]"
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
                  className="shrink-0 pixel-btn pixel-btn-slate px-2.5 py-1.5 text-[11px]"
                >
                  Separável?
                </button>
              )}

              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={() => setMessages((prev) => prev.slice(0, 1))}
                  className="shrink-0 p-1.5 rpg-muted hover:text-[#c72838] ml-auto"
                  title="Limpar diálogo"
                  aria-label="Limpar diálogo"
                >
                  <PixelTrash size={16} />
                </button>
              )}
            </div>

            {/* Dialogue History */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#f7ebd2] dark:bg-[#0b1336]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <span className="font-pixelUi text-[10px] rpg-soft mb-1 px-1">
                    {msg.role === 'user' ? 'VOCÊ' : 'NPC GUIA'}
                  </span>
                  <div
                    className={`max-w-[94%] p-3.5 font-study text-xs sm:text-sm space-y-1.5 ${
                      msg.role === 'user'
                        ? 'rpg-wood-plate text-[#fff6e0]'
                        : 'rpg-inset rpg-text'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p className="leading-relaxed">{msg.text}</p>
                    ) : (
                      <>
                        <div className="space-y-1">
                          {renderFormattedText(msg.text)}
                        </div>

                        {msg.examples && msg.examples.length > 0 && (
                          <div className="pt-2 space-y-2">
                            {msg.examples.map((ex, i) => (
                              <div
                                key={i}
                                className="bg-[#fff6e0] dark:bg-[#121d4a] border-2 border-[#1a0c05] p-3 space-y-1"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <p className="font-bold rpg-text text-sm leading-snug">
                                    {ex.en}
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      speakEnglish(ex.en, {
                                        rate: settings?.speechRate || 0.95,
                                      })
                                    }
                                    className="pixel-btn pixel-btn-blue w-8 h-8 shrink-0"
                                    title="Ouvir pronúncia (en-US)"
                                  >
                                    <PixelSpeaker size={15} />
                                  </button>
                                </div>
                                <p className="text-xs sm:text-sm rpg-muted">
                                  {ex.pt}
                                </p>
                                {ex.note && (
                                  <p className="text-xs font-semibold rpg-title">
                                    ▸ {ex.note}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {msg.source && (
                          <div className="pt-1.5 flex items-center justify-between gap-2 text-[11px] rpg-soft">
                            <span>
                              {msg.source === 'gemini'
                                ? '★ Gemini API'
                                : '⚡ Guia Local'}
                            </span>
                            {msg.fallbackReason && (
                              <span
                                title={msg.fallbackReason}
                                className="rpg-title"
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
                <div className="flex items-center gap-2 font-pixelUi text-[11px] rpg-title px-1">
                  <PixelXpStar size={16} className="animate-pixel-bob" />
                  <span>O NPC Guia está consultando os pergaminhos...</span>
                </div>
              )}

              <div ref={chatBottomRef} />
            </div>

            {/* Free Chat Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendQuestion();
              }}
              className="p-3.5 rpg-guild-bar border-b-0 border-t-[4px] border-t-[#120804] flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Pergunte ao NPC Guia..."
                className="flex-1 px-3 py-2.5 pixel-input font-study text-sm"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || loadingChat}
                className="pixel-btn pixel-btn-gold w-11 h-11 shrink-0"
                aria-label="Enviar pergunta"
              >
                <PixelSend size={16} />
              </button>
            </form>
          </>
        ) : (
          /* TAB 2: PRATIQUE SUA FRASE */
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#f7ebd2] dark:bg-[#0b1336]">
            <div className="rpg-callout p-4 space-y-2.5">
              <h3 className="font-pixelUi text-xs rpg-title">
                Forje sua própria frase em inglês!
              </h3>
              <p className="font-study text-xs sm:text-sm rpg-muted leading-relaxed">
                {context?.unit
                  ? `Escreva uma frase usando "${context.unit.title}" (${
                      context.unit.cefr || context.unit.level
                    }). O NPC Guia corrige, explica em português e mostra como um nativo falaria.`
                  : 'Escreva qualquer frase em inglês para receber correção e sugestão natural com áudio!'}
              </p>

              {context?.unit?.targetTerms?.length > 0 && (
                <div className="pt-1">
                  <p className="font-pixelUi text-[11px] rpg-title mb-2">
                    Itens da missão (clique para inserir):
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
                        className="pixel-word-block px-2.5 py-1 text-sm"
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
                className="w-full p-3.5 pixel-input font-study text-sm resize-none"
              />

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setUserSentence('');
                    setSentenceFeedback(null);
                  }}
                  className="font-pixelUi text-[11px] rpg-soft hover:underline"
                >
                  Limpar
                </button>
                <button
                  type="submit"
                  disabled={!userSentence.trim() || loadingSentence}
                  className="pixel-btn pixel-btn-gold px-4 py-2.5 text-xs"
                >
                  {loadingSentence ? (
                    <>
                      <PixelXpStar size={16} className="animate-pixel-bob" />
                      <span>Analisando...</span>
                    </>
                  ) : (
                    <span>Corrigir Frase</span>
                  )}
                </button>
              </div>
            </form>

            {sentenceFeedback && (
              <div className="rpg-inset p-4 space-y-3.5 animate-pop-in">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`pixel-badge px-2.5 py-1 text-[11px] ${
                      sentenceFeedback.verdict === 'excellent'
                        ? 'bg-[#196b2b] text-[#e7ffe4]'
                        : sentenceFeedback.verdict === 'good'
                        ? 'bg-[#125894] text-[#e0f6ff]'
                        : 'bg-[#a8551d] text-[#fff4d4]'
                    }`}
                  >
                    {sentenceFeedback.verdict === 'excellent' ? (
                      <PixelCheck size={14} />
                    ) : (
                      <PixelAlert size={14} />
                    )}
                    <span>{sentenceFeedback.scoreLabel}</span>
                  </span>
                  <span className="font-study text-xs rpg-soft">
                    {sentenceFeedback.source === 'gemini'
                      ? 'Gemini API'
                      : 'Guia Local'}
                  </span>
                </div>

                {/* Corrected Version */}
                <div className="bg-[#fff8e6] dark:bg-[#121d4a] border-2 border-[#2a9636] p-3">
                  <p className="font-pixelUi text-[11px] text-[#196b2b] dark:text-[#9bf06b] mb-1">
                    Versão Corrigida
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-study font-bold text-sm rpg-text">
                      {sentenceFeedback.corrected}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(sentenceFeedback.corrected, {
                          rate: settings?.speechRate || 0.95,
                        })
                      }
                      className="pixel-btn pixel-btn-green w-8 h-8 shrink-0"
                      title="Ouvir frase corrigida"
                    >
                      <PixelSpeaker size={15} />
                    </button>
                  </div>
                </div>

                {/* Natural Version */}
                <div className="bg-[#fff8e6] dark:bg-[#121d4a] border-2 border-[#1f87cc] p-3">
                  <p className="font-pixelUi text-[11px] text-[#125894] dark:text-[#b5ebff] mb-1">
                    Versão Mais Natural (Nativo)
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-study font-bold text-sm rpg-text">
                      {sentenceFeedback.naturalVersion}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(sentenceFeedback.naturalVersion, {
                          rate: settings?.speechRate || 0.95,
                        })
                      }
                      className="pixel-btn pixel-btn-blue w-8 h-8 shrink-0"
                      title="Ouvir versão natural"
                    >
                      <PixelSpeaker size={15} />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="font-pixelUi text-[11px] rpg-title">
                    Explicação dos ajustes:
                  </p>
                  <p className="font-study text-xs sm:text-sm rpg-text leading-relaxed">
                    {sentenceFeedback.explanation}
                  </p>
                </div>

                {sentenceFeedback.tips && sentenceFeedback.tips.length > 0 && (
                  <div className="pt-2 border-t-2 rpg-divider space-y-2">
                    {sentenceFeedback.tips.map((tip, i) => (
                      <p
                        key={i}
                        className="font-study text-xs sm:text-sm rpg-muted flex items-start gap-2"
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
