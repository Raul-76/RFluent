let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, startOffset = 0, type = 'sine', volume = 0.12) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = ctx.currentTime + startOffset;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  } catch {
    // Ignore audio playback errors
  }
}

export function playClick(enabled = true) {
  if (!enabled) return;
  playTone(520, 0.05, 0, 'triangle', 0.06);
}

export function playCorrect(enabled = true) {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 'sine', 0.12); // C5
  playTone(659.25, 0.14, 0.09, 'sine', 0.12); // E5
  playTone(783.99, 0.24, 0.18, 'sine', 0.14); // G5
}

export function playWrong(enabled = true) {
  if (!enabled) return;
  playTone(260, 0.14, 0, 'sawtooth', 0.07);
  playTone(210, 0.22, 0.11, 'sawtooth', 0.07);
}

export function playComplete(enabled = true) {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 'triangle', 0.13); // C5
  playTone(659.25, 0.14, 0.1, 'triangle', 0.13); // E5
  playTone(783.99, 0.14, 0.2, 'triangle', 0.13); // G5
  playTone(1046.5, 0.38, 0.3, 'triangle', 0.15); // C6
}
