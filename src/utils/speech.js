let cachedVoices = [];

function loadVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickBestUSVoice() {
  const voices = loadVoices();
  if (!voices.length) return null;

  const enUSVoices = voices.filter((v) =>
    v.lang?.toLowerCase().replace('_', '-').startsWith('en-us')
  );

  const preferredKeywords = [
    'Google US English',
    'Aria',
    'Jenny',
    'Guy',
    'Samantha',
    'Natural',
    'Zira',
    'David',
  ];

  for (const kw of preferredKeywords) {
    const match = enUSVoices.find((v) =>
      v.name.toLowerCase().includes(kw.toLowerCase())
    );
    if (match) return match;
  }

  if (enUSVoices.length > 0) return enUSVoices[0];

  const anyEnglish = voices.find((v) => v.lang?.toLowerCase().startsWith('en'));
  return anyEnglish || null;
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}

export function speakEnglish(text, options = {}) {
  if (!text || !isSpeechSupported()) return false;

  const { slow = false, rate = 0.95, onStart, onEnd } = options;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = slow ? Math.max(0.62, rate * 0.72) : rate;
    utterance.pitch = 1;

    const voice = pickBestUSVoice();
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      if (onStart) onStart();
    };
    utterance.onend = () => {
      if (onEnd) onEnd();
    };
    utterance.onerror = () => {
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    if (onEnd) onEnd();
    return false;
  }
}
