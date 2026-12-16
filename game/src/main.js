// main.js — Pasar Malam Kembar game state and rules.
// Two near-identical pictures sit side by side; click either panel (or
// aim with the keyboard crosshair) to mark the seven differences before
// the timer runs out. Three scenes: night market, cake kitchen,
// observatory garden. Wrong clicks cost five seconds, hints are limited.

import { HINTS_PER_LEVEL, LEVELS, LEVEL_SECONDS, PANEL_H, PANEL_W } from './levels.js';
import { BUTTONS, OVERLAY_BUTTON, PANEL_X, PANEL_Y, VIEW_H, VIEW_W, drawGame } from './render.js';
import {
  isMuted, playFound, playGameComplete, playHint, playLevelComplete,
  playTick, playTimeUp, playWrong, setMuted,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const FOUND_POINTS = 150;
const WRONG_PENALTY_SECONDS = 5;
const HINT_COST = 50;
const PARTICLE_COLORS = ['#ffd166', '#3ddc84', '#ff8fab', '#7fe7dc', '#fff6d8'];

const state = {
  levelIndex: 0,
  phase: 'playing', // playing | paused | levelcomplete | gamecomplete | timeup
  found: new Set(),
  foundAt: new Map(),
  score: 0,
  scoreAtLevelStart: 0,
  timeLeft: LEVEL_SECONDS,
  hintsLeft: HINTS_PER_LEVEL,
  mistakes: 0,
  totalMistakes: 0,
  totalHintsUsed: 0,
  hintDiff: null,
  hintUntil: 0,
  shakeUntil: 0,
  wrongMarks: [],
  particles: [],
  cursor: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2 },
  cursorVisible: false,
  message: '',
  messageUntil: 0,
  lastStars: 0,
  lastTimeBonus: 0,
};

let lastTimestamp = null;
let lastWholeSecond = LEVEL_SECONDS;

function announce(message) {
  statusEl.textContent = message;
}

function showMessage(message, now, duration = 2600) {
  state.message = message;
  state.messageUntil = now + duration;
  announce(message);
}

function startLevel(index, now) {
  state.levelIndex = index;
  state.phase = 'playing';
  state.found = new Set();
  state.foundAt = new Map();
  state.timeLeft = LEVEL_SECONDS;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.mistakes = 0;
  state.hintDiff = null;
  state.hintUntil = 0;
  state.wrongMarks = [];
  state.particles = [];
  state.scoreAtLevelStart = state.score;
  state.cursor = { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2 };
  lastWholeSecond = LEVEL_SECONDS;
  const level = LEVELS[index];
  showMessage(`Level ${index + 1}: ${level.name} — temukan 7 perbedaan!`, now, 3400);
}

function restartLevel(now) {
  state.score = state.scoreAtLevelStart;
  startLevel(state.levelIndex, now);
}

function spawnParticles(diff, now) {
  for (const panel of [0, 1]) {
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2 + panel * 0.4;
      state.particles.push({
        panel,
        x: diff.x,
        y: diff.y,
        vx: Math.cos(ang) * (0.7 + (i % 3) * 0.35),
        vy: Math.sin(ang) * (0.7 + (i % 4) * 0.3) - 0.5,
        born: now,
        color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
      });
    }
  }
}

function completeLevel(now) {
  state.lastTimeBonus = Math.round(state.timeLeft) * 5;
  state.score += state.lastTimeBonus;
  state.lastStars = state.mistakes <= 1 ? 3 : state.mistakes <= 4 ? 2 : 1;
  state.hintDiff = null;
  if (state.levelIndex === LEVELS.length - 1) {
    state.phase = 'gamecomplete';
    playGameComplete();
    announce(`Semua level selesai. Skor akhir ${state.score}.`);
  } else {
    state.phase = 'levelcomplete';
    playLevelComplete();
    announce(`Level selesai. Skor ${state.score}. Tekan N untuk level berikut.`);
  }
}

function markDifference(panel, x, y, now) {
  if (state.phase !== 'playing') return;
  const level = LEVELS[state.levelIndex];
  let nearest = -1;
  let nearestDist = Infinity;
  level.differences.forEach((diff, index) => {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = index;
    }
  });
  const diff = level.differences[nearest];
  const reach = Math.max(diff.r, 36);
  if (nearestDist <= reach && state.found.has(nearest)) {
    showMessage('Yang itu sudah ketemu — cari yang lain!', now, 1800);
    return;
  }
  if (nearestDist <= reach) {
    state.found.add(nearest);
    state.foundAt.set(nearest, now);
    state.score += FOUND_POINTS;
    if (state.hintDiff === nearest) state.hintDiff = null;
    spawnParticles(diff, now);
    playFound(state.found.size);
    const remaining = level.differences.length - state.found.size;
    if (remaining === 0) {
      completeLevel(now);
    } else {
      showMessage(`Ketemu! ${diff.label}. Sisa ${remaining} lagi.`, now);
    }
    return;
  }
  // Wrong click: red cross, shake, five seconds off the clock.
  state.mistakes += 1;
  state.totalMistakes += 1;
  state.timeLeft = Math.max(0, state.timeLeft - WRONG_PENALTY_SECONDS);
  state.shakeUntil = now + 320;
  state.wrongMarks.push({ panel, x, y, born: now });
  playWrong();
  showMessage(`Bukan di situ! −${WRONG_PENALTY_SECONDS} detik.`, now, 1800);
  if (state.timeLeft <= 0) timeUp(now);
}

function useHint(now) {
  if (state.phase !== 'playing') return;
  const level = LEVELS[state.levelIndex];
  const unfound = level.differences
    .map((_, index) => index)
    .filter((index) => !state.found.has(index));
  if (unfound.length === 0) return;
  if (state.hintsLeft <= 0) {
    showMessage('Petunjuk habis — percaya pada matamu!', now, 2000);
    return;
  }
  state.hintsLeft -= 1;
  state.totalHintsUsed += 1;
  state.score = Math.max(state.scoreAtLevelStart, state.score - HINT_COST);
  state.hintDiff = unfound[state.totalHintsUsed % unfound.length];
  state.hintUntil = now + 2800;
  playHint();
  showMessage('Lingkaran kuning menunjuk satu perbedaan…', now, 2400);
}

function timeUp(now) {
  if (state.phase !== 'playing') return;
  state.phase = 'timeup';
  state.hintDiff = null;
  playTimeUp();
  announce('Waktu habis. Tekan R untuk mencoba lagi.');
}

function togglePause(now) {
  if (state.phase === 'playing') {
    state.phase = 'paused';
    announce('Jeda. Tekan P untuk lanjut.');
  } else if (state.phase === 'paused') {
    state.phase = 'playing';
    showMessage('Lanjut berburu perbedaan!', now, 1600);
  }
}

function advance(now) {
  if (state.phase === 'levelcomplete') {
    startLevel(state.levelIndex + 1, now);
  } else if (state.phase === 'gamecomplete') {
    state.score = 0;
    state.totalMistakes = 0;
    state.totalHintsUsed = 0;
    startLevel(0, now);
  } else if (state.phase === 'timeup') {
    restartLevel(now);
  } else if (state.phase === 'paused') {
    togglePause(now);
  }
}

function inside(x, y, box) {
  return x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h;
}

canvas.addEventListener('pointerdown', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * VIEW_W;
  const y = ((event.clientY - rect.top) / rect.height) * VIEW_H;
  const now = performance.now();
  state.cursorVisible = false;
  if (state.phase !== 'playing' && inside(x, y, OVERLAY_BUTTON)) {
    advance(now);
    return;
  }
  for (const button of BUTTONS) {
    if (!inside(x, y, button)) continue;
    if (button.id === 'hint') useHint(now);
    else if (button.id === 'pause') togglePause(now);
    else if (button.id === 'restart' && state.phase !== 'gamecomplete') restartLevel(now);
    return;
  }
  if (state.phase !== 'playing') return;
  for (const panel of [0, 1]) {
    const localX = x - PANEL_X[panel];
    const localY = y - PANEL_Y;
    if (localX >= 0 && localX <= PANEL_W && localY >= 0 && localY <= PANEL_H) {
      markDifference(panel, localX, localY, now);
      return;
    }
  }
});

const MOVE_KEYS = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1],
};

window.addEventListener('keydown', (event) => {
  const now = performance.now();
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (key === ' ' || key.startsWith('Arrow')) event.preventDefault();
  if (MOVE_KEYS[key] && state.phase === 'playing') {
    const step = event.shiftKey ? 6 : 18;
    const [dx, dy] = MOVE_KEYS[key];
    state.cursorVisible = true;
    state.cursor.x += dx * step;
    state.cursor.y += dy * step;
    // Crossing a panel edge hops the crosshair to the twin picture.
    if (state.cursor.x > PANEL_W && state.cursor.panel === 0) {
      state.cursor.panel = 1;
      state.cursor.x = 12;
    } else if (state.cursor.x < 0 && state.cursor.panel === 1) {
      state.cursor.panel = 0;
      state.cursor.x = PANEL_W - 12;
    }
    state.cursor.x = Math.max(8, Math.min(PANEL_W - 8, state.cursor.x));
    state.cursor.y = Math.max(8, Math.min(PANEL_H - 8, state.cursor.y));
    return;
  }
  switch (key) {
    case 'Enter':
    case ' ':
      if (state.phase === 'playing') {
        state.cursorVisible = true;
        markDifference(state.cursor.panel, state.cursor.x, state.cursor.y, now);
      } else {
        advance(now);
      }
      break;
    case 'n':
      if (state.phase === 'levelcomplete') advance(now);
      break;
    case 'h':
      useHint(now);
      break;
    case 'p':
    case 'Escape':
      togglePause(now);
      break;
    case 'r':
      if (state.phase !== 'gamecomplete') restartLevel(now);
      break;
    case 'm': {
      setMuted(!isMuted());
      showMessage(isMuted() ? 'Suara mati.' : 'Suara menyala.', now, 1600);
      break;
    }
    default:
      break;
  }
});

function frame(timestamp) {
  if (lastTimestamp === null) lastTimestamp = timestamp;
  const dt = Math.min(0.1, (timestamp - lastTimestamp) / 1000);
  lastTimestamp = timestamp;
  if (state.phase === 'playing') {
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
    }
    if (state.timeLeft <= 0) timeUp(timestamp);
  }
  state.wrongMarks = state.wrongMarks.filter((mark) => timestamp - mark.born < 700);
  state.particles = state.particles.filter((p) => timestamp - p.born < 750);
  drawGame(ctx, state, timestamp);
  requestAnimationFrame(frame);
}

// Deterministic screenshot poses: ?shot=1..4 freezes a mid-hunt state so
// screenshots/ are real renders of exactly the state they claim to show.
function applyShotPose(shot) {
  const now = 100000;
  const pose = (levelIndex, found, extra) => {
    state.levelIndex = levelIndex;
    state.phase = 'playing';
    state.found = new Set(found);
    state.foundAt = new Map(found.map((index) => [index, 0]));
    Object.assign(state, extra);
    state.messageUntil = now + 60000;
  };
  if (shot === '1') {
    pose(0, [0, 2, 5], {
      score: 450, timeLeft: 134, hintsLeft: 3, mistakes: 1,
      cursor: { panel: 1, x: 463, y: 274 }, cursorVisible: true,
      message: 'Ketemu! Papan menu berganti tulisan. Sisa 4 lagi.',
    });
  } else if (shot === '2') {
    pose(1, [0, 3], {
      score: 250, timeLeft: 161, hintsLeft: 2, mistakes: 0,
      hintDiff: 5, hintUntil: now + 60000,
      message: 'Lingkaran kuning menunjuk satu perbedaan…',
    });
  } else if (shot === '3') {
    pose(2, [0, 3, 4, 6], {
      score: 600, timeLeft: 98, hintsLeft: 1, mistakes: 2,
      cursor: { panel: 0, x: 486, y: 72 }, cursorVisible: true,
      message: 'Ketemu! Lampu taman tidak menyala. Sisa 3 lagi.',
    });
  } else if (shot === '4') {
    pose(2, [0, 1, 2, 3, 4, 5, 6], {
      phase: 'gamecomplete', score: 2450, timeLeft: 74, hintsLeft: 1,
      mistakes: 1, totalMistakes: 4, totalHintsUsed: 2, lastStars: 3,
      message: 'Semua gambar kembar tuntas!',
    });
  } else {
    return false;
  }
  drawGame(ctx, state, now);
  return true;
}

const shot = new URLSearchParams(window.location.search).get('shot');
if (!applyShotPose(shot)) {
  startLevel(0, performance.now());
  requestAnimationFrame(frame);
}
