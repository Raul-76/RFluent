import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Sparkles,
  Send,
  Volume2,
  Settings,
  MessageCircle,
  PenTool,
  Loader2,
  CheckCircle2,
  AlertCircle,
  BookOpen,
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

function renderFormattedText(text) {
  if (!text) return null;
  const lines = String(text).split('\n');

  return lines.map((line, lineIdx) => {
    // Parse **bold** and `code` inline tokens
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
                className="font-black text-slate-900 dark:text-white"
              >
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={pIdx}
                className="px-1.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-[#2A3D48] text-purple-700 dark:text-purple-300 font-extrabold text-[12px]"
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
  const [activeTab, setActiveTab] = useState(initialTab); // 'chat' | 'practice'
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      source: 'local',
      text: 'Olá! Sou seu **Tutor de IA contextual** da LinguaUp. Eu acompanho a trilha, unidade e exercício em que você está.\n\nVocê pode pedir **+3 exemplos com áudio**, tirar qualquer dúvida em português ou usar a aba **Pratique sua frase** para eu corrigir suas frases em inglês!',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [loadingChat, setLoadingChat] = useState(false);
  const [examplesBatch, setExamplesBatch] = useState(0);

  // "Pratique sua frase" mode state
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
      text: `✨ Gere 3 novos exemplos práticos de "${topicLabel}".`,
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
      text: `🔍 Explique por que "${payload.userAnswer}" está errada nesta questão.`,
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

  // Process external contextual actions (e.g., "Explique meu erro com IA" or "Mais exemplos")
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
    ? `${context.trackShortName || context.trackName} • Un. ${context.unit.unitNumber}: ${context.unit.title}${
        context.stage === 'practice' && context.exerciseIndex
          ? ` • Ex. ${context.exerciseIndex}/${context.exerciseTotal}`
          : ''
      }`
    : `${context?.trackName || 'LinguaUp'} • Visão da Trilha`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px] transition-opacity"
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Tutor de IA Contextual"
        className="relative z-10 w-full sm:w-[450px] h-full bg-white dark:bg-[#131F24] border-l-2 border-slate-200 dark:border-[#2A3C46] shadow-2xl flex flex-col animate-slide-up"
      >
        {/* Drawer Header */}
        <div className="px-4 sm:px-5 pt-4 pb-3 border-b-2 border-slate-100 dark:border-[#243540] bg-gradient-to-r from-purple-50/80 to-indigo-50/80 dark:from-[#221A34] dark:to-[#182334]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white flex items-center justify-center border-b-[3px] border-indigo-800 shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-black text-base text-slate-900 dark:text-white leading-tight">
                  Tutor de IA Contextual
                </h2>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      hasApiKey ? 'bg-emerald-500' : 'bg-purple-500'
                    }`}
                  />
                  <span className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400">
                    {hasApiKey
                      ? `Gemini (${settings?.geminiModel || 'flash'})`
                      : 'Modo Local Inteligente'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onOpenSettings}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-white/70 dark:hover:bg-white/10"
                title="Configurar Gemini API Key"
                aria-label="Configurar Gemini API Key"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-white/70 dark:hover:bg-white/10"
                aria-label="Fechar Tutor de IA"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Live Context Pill */}
          <div className="mt-3 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-[#131F24]/80 border border-purple-200/80 dark:border-purple-900/60 flex items-center gap-2 text-xs font-extrabold text-purple-800 dark:text-purple-200">
            <BookOpen className="w-3.5 h-3.5 shrink-0 text-purple-500" />
            <span className="truncate">{contextLabel}</span>
          </div>

          {/* Mode Tabs */}
          <div className="mt-3 grid grid-cols-2 gap-1.5 bg-white/80 dark:bg-[#131F24]/70 p-1 rounded-2xl border border-purple-200/60 dark:border-purple-900/50">
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-black transition-all ${
                activeTab === 'chat'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-950/30'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chat & Exemplos</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-black transition-all ${
                activeTab === 'practice'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-950/30'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Pratique sua frase</span>
            </button>
          </div>
        </div>

        {/* TAB 1: CHAT & CONTEXTUAL QUICK ACTIONS */}
        {activeTab === 'chat' ? (
          <>
            {/* Quick Contextual Action Chips */}
            <div className="px-4 py-2.5 border-b border-slate-100 dark:border-[#243540] flex items-center gap-2 overflow-x-auto shrink-0 bg-slate-50/70 dark:bg-[#17242C]">
              <button
                type="button"
                disabled={loadingChat}
                onClick={handleMoreExamples}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-100 hover:bg-purple-200/80 dark:bg-purple-950/60 dark:hover:bg-purple-900/60 text-purple-800 dark:text-purple-200 text-xs font-black transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Mais exemplos</span>
              </button>

              <button
                type="button"
                disabled={loadingChat}
                onClick={() =>
                  handleSendQuestion('Quais são os erros mais comuns de brasileiros neste tema?')
                }
                className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1D2B33] border border-slate-200 dark:border-[#31444F] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#243540] text-xs font-extrabold"
              >
                <span>Erros comuns</span>
              </button>

              {context?.trackId === 'phrasalVerbs' && (
                <button
                  type="button"
                  disabled={loadingChat}
                  onClick={() =>
                    handleSendQuestion('Quais phrasal verbs desta lição são separáveis e inseparáveis?')
                  }
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1D2B33] border border-slate-200 dark:border-[#31444F] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#243540] text-xs font-extrabold"
                >
                  <span>Separável?</span>
                </button>
              )}

              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={() => setMessages((prev) => prev.slice(0, 1))}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-slate-400 hover:text-rose-500 text-xs font-bold ml-auto"
                  title="Limpar conversa"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Messages Stream */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm font-semibold space-y-1.5 ${
                      msg.role === 'user'
                        ? 'bg-purple-600 text-white rounded-br-md'
                        : 'bg-slate-100 dark:bg-[#1D2B33] text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-[#2C3F4A] rounded-bl-md'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p className="leading-relaxed">{msg.text}</p>
                    ) : (
                      <>
                        <div className="space-y-1">
                          {renderFormattedText(msg.text)}
                        </div>

                        {/* Interactive Examples with Audio inside AI messages */}
                        {msg.examples && msg.examples.length > 0 && (
                          <div className="pt-2 space-y-2">
                            {msg.examples.map((ex, i) => (
                              <div
                                key={i}
                                className="rounded-xl bg-white dark:bg-[#131F24] border border-slate-200 dark:border-[#2E424E] p-3 space-y-1"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <p className="font-black text-slate-900 dark:text-white text-sm leading-snug">
                                    {ex.en}
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      speakEnglish(ex.en, {
                                        rate: settings?.speechRate || 0.95,
                                      })
                                    }
                                    className="w-8 h-8 rounded-lg bg-[#1CB0F6] hover:bg-[#14A3E6] text-white flex items-center justify-center shrink-0"
                                    title="Ouvir pronúncia (en-US)"
                                  >
                                    <Volume2 className="w-4 h-4" />
                                  </button>
                                </div>
                                <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                                  {ex.pt}
                                </p>
                                {ex.note && (
                                  <p className="text-[11px] font-semibold text-purple-600 dark:text-purple-300">
                                    💡 {ex.note}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {msg.source && (
                          <div className="pt-1 flex items-center justify-between gap-2 text-[10px] font-extrabold text-slate-400">
                            <span>
                              {msg.source === 'gemini'
                                ? '✨ Respondido pela Gemini API'
                                : '⚡ Tutor Local Inteligente'}
                            </span>
                            {msg.fallbackReason && (
                              <span
                                title={msg.fallbackReason}
                                className="text-amber-500"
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
                <div className="flex items-center gap-2 text-xs font-extrabold text-purple-600 dark:text-purple-300 px-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>O Tutor está preparando sua explicação...</span>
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
              className="p-3.5 border-t-2 border-slate-100 dark:border-[#243540] bg-white dark:bg-[#131F24] flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Tire uma dúvida sobre a lição..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border-2 border-slate-200 dark:border-[#31444F] bg-slate-50 dark:bg-[#1D2B33] text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || loadingChat}
                className="btn-3d w-11 h-11 bg-purple-600 hover:bg-purple-500 text-white border-purple-800 shrink-0"
                aria-label="Enviar pergunta"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          /* TAB 2: MODO "PRATIQUE SUA FRASE" */
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            <div className="rounded-2xl bg-purple-50/70 dark:bg-[#221A34] border-2 border-purple-200/80 dark:border-purple-900/60 p-4 space-y-2">
              <h3 className="font-black text-sm text-purple-950 dark:text-purple-100 flex items-center gap-1.5">
                <PenTool className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                Escreva sua própria frase em inglês!
              </h3>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
                {context?.unit
                  ? `Tente montar uma frase real usando o tema "${context.unit.title}". Eu vou corrigir, explicar os ajustes em português e sugerir uma versão ainda mais natural.`
                  : 'Escreva qualquer frase em inglês que você queira testar. Eu corrijo e mostro como um nativo falaria!'}
              </p>

              {/* Clickable Target Terms for Inspiration */}
              {context?.unit?.targetTerms?.length > 0 && (
                <div className="pt-1">
                  <p className="text-[11px] font-black text-purple-700 dark:text-purple-300 mb-1.5">
                    Termos desta lição (clique para inserir):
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
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#131F24] border border-purple-200 dark:border-purple-800 text-xs font-extrabold text-purple-700 dark:text-purple-200 hover:bg-purple-100 dark:hover:bg-purple-950/60 transition-colors"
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
                placeholder="Ex.: I have 25 years and I pretend to turn off it..."
                className="w-full p-3.5 rounded-2xl border-2 border-slate-200 dark:border-[#31444F] bg-white dark:bg-[#1D2B33] text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:border-purple-500 resize-none"
              />

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setUserSentence('');
                    setSentenceFeedback(null);
                  }}
                  className="text-xs font-extrabold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  Limpar
                </button>
                <button
                  type="submit"
                  disabled={!userSentence.trim() || loadingSentence}
                  className="btn-3d px-5 py-2.5 text-sm bg-purple-600 hover:bg-purple-500 text-white border-purple-800"
                >
                  {loadingSentence ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Analisando...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Corrigir minha frase</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Structured Feedback Result */}
            {sentenceFeedback && (
              <div className="rounded-2xl border-2 border-slate-200 dark:border-[#31444F] bg-slate-50 dark:bg-[#1A2730] p-4 space-y-3.5 animate-pop-in">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-full ${
                      sentenceFeedback.verdict === 'excellent'
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : sentenceFeedback.verdict === 'good'
                        ? 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    }`}
                  >
                    {sentenceFeedback.verdict === 'excellent' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5" />
                    )}
                    {sentenceFeedback.scoreLabel}
                  </span>
                  <span className="text-[10px] font-extrabold text-slate-400">
                    {sentenceFeedback.source === 'gemini' ? 'Gemini API' : 'Tutor Local'}
                  </span>
                </div>

                {/* Corrected Version */}
                <div className="rounded-xl bg-white dark:bg-[#131F24] border border-emerald-200 dark:border-emerald-900/60 p-3">
                  <p className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                    Versão Corrigida
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-black text-sm text-slate-900 dark:text-white">
                      {sentenceFeedback.corrected}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(sentenceFeedback.corrected, {
                          rate: settings?.speechRate || 0.95,
                        })
                      }
                      className="w-8 h-8 rounded-lg bg-[#58CC02] text-white flex items-center justify-center shrink-0"
                      title="Ouvir frase corrigida"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Natural Native Version */}
                <div className="rounded-xl bg-white dark:bg-[#131F24] border border-sky-200 dark:border-sky-900/60 p-3">
                  <p className="text-[11px] font-black uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-1">
                    Versão Mais Natural (Nativo)
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-black text-sm text-slate-900 dark:text-white">
                      {sentenceFeedback.naturalVersion}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(sentenceFeedback.naturalVersion, {
                          rate: settings?.speechRate || 0.95,
                        })
                      }
                      className="w-8 h-8 rounded-lg bg-[#1CB0F6] text-white flex items-center justify-center shrink-0"
                      title="Ouvir versão natural"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Portuguese Explanation */}
                <div className="space-y-1">
                  <p className="text-xs font-black text-slate-700 dark:text-slate-200">
                    Explicação dos ajustes:
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
                    {sentenceFeedback.explanation}
                  </p>
                </div>

                {/* Extra Tips */}
                {sentenceFeedback.tips && sentenceFeedback.tips.length > 0 && (
                  <div className="pt-2 border-t border-slate-200 dark:border-[#2C3F4A] space-y-1.5">
                    {sentenceFeedback.tips.map((tip, i) => (
                      <p
                        key={i}
                        className="text-xs font-bold text-purple-700 dark:text-purple-300 flex items-start gap-1.5"
                      >
                        <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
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
