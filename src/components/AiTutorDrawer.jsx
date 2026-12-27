import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Trash2,
} from 'lucide-react';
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
              <strong key={pIdx} className="font-extrabold text-[#f4c542]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={pIdx}
                className="px-1.5 py-0.5 bg-[#0e1530] border border-[#3d56a6] text-[#86efac] font-bold text-[12px]"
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
      text: 'Saudações, aventureiro! Eu sou o **NPC Guia** do **R-Fluent**, seu Tutor de IA contextual.\n\nAcompanho o bioma, o nível CEFR e o exercício em que você está. Peça **+3 exemplos com áudio**, tire qualquer dúvida ou clique em **Pratique sua frase** para eu revisar seu inglês!',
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
    : `${context?.trackName || 'R-Fluent'} • Mapa de Biomas`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#070b1a]/75 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* RPG NPC Dialogue Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="NPC Guia — Tutor de IA Contextual"
        className="relative z-10 w-full sm:w-[460px] h-full pixel-panel border-y-0 border-r-0 flex flex-col animate-slide-up"
      >
        {/* NPC Portrait & Dialogue Nameplate */}
        <div className="px-4 pt-4 pb-3 bg-[#141d42] border-b-[3px] border-[#0a0f24]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 pixel-panel-deep border-2 border-[#f4c542] flex items-center justify-center shrink-0">
                <PixelGuideNPC size={42} />
              </div>
              <div>
                <h2 className="font-pixel text-[11px] sm:text-xs text-[#f4c542] pixel-shadow-sm">
                  NPC GUIA • IA
                </h2>
                <div className="flex items-center gap-1.5 mt-1">
                  <span
                    className={`w-2 h-2 border border-[#0a0f24] ${
                      hasApiKey ? 'bg-[#4caf50]' : 'bg-[#f4c542]'
                    }`}
                  />
                  <span className="font-study text-[11px] text-[#bfdbfe]">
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
                className="w-9 h-9 pixel-slot flex items-center justify-center text-[#f8fafc]"
                title="Configurar Gemini API Key"
                aria-label="Configurar Gemini API Key"
              >
                <PixelGear size={16} />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 pixel-slot flex items-center justify-center text-[#f8fafc]"
                aria-label="Fechar NPC Guia"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Live Context Ribbon */}
          <div className="mt-3 pixel-panel-deep px-3 py-1.5 flex items-center gap-2 font-study text-[11px] text-[#fde68a]">
            <PixelScroll size={15} />
            <span className="truncate">{contextLabel}</span>
          </div>

          {/* RPG Dialogue Mode Tabs */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`py-2 px-2 text-[10px] font-pixelUi ${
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
              className={`py-2 px-2 text-[10px] font-pixelUi ${
                activeTab === 'practice'
                  ? 'pixel-btn pixel-btn-gold'
                  : 'pixel-btn pixel-btn-slate'
              }`}
            >
              Pratique sua Frase
            </button>
          </div>
        </div>

        {/* TAB 1: RPG DIALOGUE & QUICK ACTIONS */}
        {activeTab === 'chat' ? (
          <>
            {/* Quick Contextual Action Bar */}
            <div className="px-4 py-2.5 border-b-[2px] border-[#0a0f24] bg-[#1a2552] flex items-center gap-2 overflow-x-auto shrink-0">
              <button
                type="button"
                disabled={loadingChat}
                onClick={handleMoreExamples}
                className="shrink-0 pixel-btn pixel-btn-purple px-2.5 py-1.5 text-[10px]"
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
                className="shrink-0 pixel-btn pixel-btn-slate px-2.5 py-1.5 text-[10px]"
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
                  className="shrink-0 pixel-btn pixel-btn-slate px-2.5 py-1.5 text-[10px]"
                >
                  Separável?
                </button>
              )}

              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={() => setMessages((prev) => prev.slice(0, 1))}
                  className="shrink-0 p-1.5 text-[#94a3b8] hover:text-[#fca5a5] ml-auto"
                  title="Limpar diálogo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Dialogue History */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#111938]/85">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <span className="font-pixelUi text-[9px] text-[#93c5fd] mb-1 px-1">
                    {msg.role === 'user' ? 'VOCÊ' : 'NPC GUIA'}
                  </span>
                  <div
                    className={`max-w-[94%] p-3.5 font-study text-xs sm:text-[13px] space-y-1.5 ${
                      msg.role === 'user'
                        ? 'pixel-panel-indigo border-[#f4c542] text-white'
                        : 'pixel-panel text-[#f1f5f9]'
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
                                className="pixel-panel-deep p-3 space-y-1"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <p className="font-bold text-white text-xs sm:text-sm leading-snug">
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
                                    <PixelSpeaker size={14} />
                                  </button>
                                </div>
                                <p className="text-xs text-[#dbeafe]">{ex.pt}</p>
                                {ex.note && (
                                  <p className="text-[11px] text-[#fde68a]">
                                    ▸ {ex.note}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {msg.source && (
                          <div className="pt-1.5 flex items-center justify-between gap-2 text-[10px] text-[#93c5fd]">
                            <span>
                              {msg.source === 'gemini'
                                ? '★ Gemini API'
                                : '⚡ Guia Local'}
                            </span>
                            {msg.fallbackReason && (
                              <span
                                title={msg.fallbackReason}
                                className="text-[#f4c542]"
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
                <div className="flex items-center gap-2 font-pixelUi text-[10px] text-[#f4c542] px-1">
                  <Loader2 className="w-4 h-4 animate-spin" />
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
              className="p-3.5 border-t-[3px] border-[#0a0f24] bg-[#141d42] flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Pergunte ao NPC Guia..."
                className="flex-1 px-3 py-2.5 bg-[#0e1530] border-2 border-[#3d56a6] font-study text-xs sm:text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-[#f4c542]"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || loadingChat}
                className="pixel-btn pixel-btn-gold w-11 h-11 shrink-0"
                aria-label="Enviar pergunta"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          /* TAB 2: PRATIQUE SUA FRASE */
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#111938]/85">
            <div className="pixel-panel-indigo p-4 space-y-2.5">
              <h3 className="font-pixelUi text-xs text-[#f4c542]">
                Forje sua própria frase em inglês!
              </h3>
              <p className="font-study text-xs text-[#e2e8f0] leading-relaxed">
                {context?.unit
                  ? `Escreva uma frase usando "${context.unit.title}" (${context.unit.cefr || context.unit.level}). O NPC Guia corrige, explica em português e mostra como um nativo falaria.`
                  : 'Escreva qualquer frase em inglês para receber correção e sugestão natural com áudio!'}
              </p>

              {context?.unit?.targetTerms?.length > 0 && (
                <div className="pt-1">
                  <p className="font-pixelUi text-[10px] text-[#fde68a] mb-2">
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
                        className="pixel-word-block px-2.5 py-1 text-xs"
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
                className="w-full p-3.5 bg-[#0e1530] border-[3px] border-[#3d56a6] font-study text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-[#f4c542] resize-none"
              />

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setUserSentence('');
                    setSentenceFeedback(null);
                  }}
                  className="font-pixelUi text-[10px] text-[#94a3b8] hover:text-white"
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
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Analisando...</span>
                    </>
                  ) : (
                    <span>Corrigir Frase</span>
                  )}
                </button>
              </div>
            </form>

            {sentenceFeedback && (
              <div className="pixel-panel p-4 space-y-3.5 animate-pop-in">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`pixel-badge px-2.5 py-1 text-[10px] ${
                      sentenceFeedback.verdict === 'excellent'
                        ? 'bg-[#2e7d32] text-[#ecfdf5]'
                        : sentenceFeedback.verdict === 'good'
                        ? 'bg-[#0369a1] text-[#e0f2fe]'
                        : 'bg-[#b8860b] text-[#fef9c3]'
                    }`}
                  >
                    {sentenceFeedback.verdict === 'excellent' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5" />
                    )}
                    <span>{sentenceFeedback.scoreLabel}</span>
                  </span>
                  <span className="font-study text-[10px] text-[#93c5fd]">
                    {sentenceFeedback.source === 'gemini'
                      ? 'Gemini API'
                      : 'Guia Local'}
                  </span>
                </div>

                {/* Corrected Version */}
                <div className="pixel-panel-deep border-[#4caf50] p-3">
                  <p className="font-pixelUi text-[10px] text-[#86efac] mb-1">
                    Versão Corrigida
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-study font-bold text-sm text-white">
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
                      <PixelSpeaker size={14} />
                    </button>
                  </div>
                </div>

                {/* Natural Version */}
                <div className="pixel-panel-deep border-[#38bdf8] p-3">
                  <p className="font-pixelUi text-[10px] text-[#7dd3fc] mb-1">
                    Versão Mais Natural (Nativo)
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-study font-bold text-sm text-white">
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
                      <PixelSpeaker size={14} />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="font-pixelUi text-[10px] text-[#f4c542]">
                    Explicação dos ajustes:
                  </p>
                  <p className="font-study text-xs text-[#e2e8f0] leading-relaxed">
                    {sentenceFeedback.explanation}
                  </p>
                </div>

                {sentenceFeedback.tips && sentenceFeedback.tips.length > 0 && (
                  <div className="pt-2 border-t border-[#283b7a] space-y-1.5">
                    {sentenceFeedback.tips.map((tip, i) => (
                      <p
                        key={i}
                        className="font-study text-xs text-[#fde68a] flex items-start gap-1.5"
                      >
                        <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#f4c542]" />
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
