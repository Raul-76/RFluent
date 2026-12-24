/**
 * Pure Web Audio API Retro Chiptune Sound Engine (Zero External Assets)
 * Crisp, lightweight tactile audio feedback synchronized with the HUD mute toggle.
 */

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

function playTone(freq, duration, startOffset = 0, type = 'square', volume = 0.08) {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = ctx.currentTime + startOffset;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0008, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  } catch {
    // Ignore audio playback errors cleanly
  }
}

/** Crisp menu navigation / button click blip */
export function playClick(enabled = true) {
  if (!enabled) return;
  playTone(620, 0.038, 0, 'square', 0.035);
}

/** Exercise option select confirmation */
export function playSelect(enabled = true) {
  if (!enabled) return;
  playTone(540, 0.04, 0, 'triangle', 0.055);
  playTone(720, 0.045, 0.03, 'triangle', 0.045);
}

/** Clean correct-answer triad */
export function playCorrect(enabled = true) {
  if (!enabled) return;
  playTone(523.25, 0.1, 0, 'triangle', 0.09); // C5
  playTone(659.25, 0.1, 0.07, 'triangle', 0.09); // E5
  playTone(783.99, 0.18, 0.14, 'square', 0.065); // G5
}

/** Rising-pitch combo chime (pitch climbs with consecutive combo streak!) */
export function playCombo(comboCount = 2, enabled = true) {
  if (!enabled) return;
  const semitoneBoost = Math.min(comboCount - 1, 7);
  const ratio = Math.pow(2, semitoneBoost / 12);
  const base = 523.25 * ratio;
  playTone(base, 0.08, 0, 'triangle', 0.09);
  playTone(base * 1.25, 0.09, 0.06, 'square', 0.06);
  playTone(base * 1.5, 0.19, 0.12, 'square', 0.07);
}

/** Short tactile wrong-answer buzz */
export function playWrong(enabled = true) {
  if (!enabled) return;
  playTone(235, 0.11, 0, 'sawtooth', 0.065);
  playTone(175, 0.18, 0.09, 'sawtooth', 0.06);
}

/** Subtle descending drop when losing 1 heart */
export function playHeartLoss(enabled = true) {
  if (!enabled) return;
  playTone(310, 0.08, 0, 'square', 0.05);
  playTone(215, 0.14, 0.07, 'sawtooth', 0.055);
}

/** Stage Clear victory arpeggio */
export function playComplete(enabled = true) {
  if (!enabled) return;
  playTone(523.25, 0.11, 0, 'square', 0.065); // C5
  playTone(659.25, 0.11, 0.085, 'square', 0.065); // E5
  playTone(783.99, 0.11, 0.17, 'square', 0.07); // G5
  playTone(1046.5, 0.34, 0.255, 'triangle', 0.11); // C6
}

/** Special Level Up fanfare */
export function playLevelUp(enabled = true) {
  if (!enabled) return;
  playTone(440, 0.09, 0, 'square', 0.06); // A4
  playTone(554.37, 0.09, 0.08, 'square', 0.065); // C#5
  playTone(659.25, 0.09, 0.16, 'square', 0.07); // E5
  playTone(880, 0.12, 0.24, 'square', 0.075); // A5
  playTone(1108.73, 0.36, 0.34, 'triangle', 0.12); // C#6
}
