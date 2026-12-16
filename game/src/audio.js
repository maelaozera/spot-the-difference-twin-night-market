// audio.js — tiny WebAudio sound effects, synthesised, no audio files.
// A soft pentatonic chime climbs with each find; wrong clicks buzz low,
// hints sparkle, and finishing a scene plays a short fanfare.

let context = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (muted) return null;
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, duration, type = 'sine', volume = 0.16) {
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

export function playFound(foundCount) {
  const base = PENTATONIC[Math.min(foundCount - 1, PENTATONIC.length - 1)];
  tone(base, 0, 0.34, 'sine', 0.2);
  tone(base * 1.5, 0.07, 0.3, 'triangle', 0.12);
  tone(base * 2, 0.14, 0.36, 'sine', 0.08);
}

export function playWrong() {
  tone(164.81, 0, 0.22, 'square', 0.07);
  tone(138.59, 0.09, 0.28, 'square', 0.06);
}

export function playHint() {
  tone(1318.5, 0, 0.2, 'sine', 0.12);
  tone(1760, 0.1, 0.26, 'sine', 0.1);
  tone(2349.3, 0.2, 0.3, 'sine', 0.07);
}

export function playTick() {
  tone(987.77, 0, 0.09, 'triangle', 0.08);
}

export function playLevelComplete() {
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    tone(freq, i * 0.13, 0.42, 'triangle', 0.16);
  });
  tone(1318.5, 0.55, 0.6, 'sine', 0.14);
}

export function playGameComplete() {
  [392, 523.25, 659.25, 783.99, 1046.5, 1318.5, 1568].forEach((freq, i) => {
    tone(freq, i * 0.14, 0.5, 'triangle', 0.16);
  });
  tone(2093, 1.0, 0.8, 'sine', 0.12);
}

export function playTimeUp() {
  [440, 415.3, 392, 349.23].forEach((freq, i) => {
    tone(freq, i * 0.18, 0.34, 'triangle', 0.13);
  });
}
