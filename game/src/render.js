// render.js — paints the whole frame: header, HUD counter, the twin
// panels with found markers, hint pulse, keyboard crosshair, particles,
// footer controls and the pause / win / time-up overlays.

import {
  circle, ellipse, line, ring, roundRect, sparkle, star,
  strokeRoundRect, text, triangle, verticalGradient,
} from './draw-helpers.js';
import { LEVELS, PANEL_H, PANEL_W } from './levels.js';
import { drawMarket } from './scene-market.js';
import { drawBakery } from './scene-bakery.js';
import { drawObservatory } from './scene-observatory.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANEL_Y = 132;
export const PANEL_X = [24, 656];

const PAINTERS = [drawMarket, drawBakery, drawObservatory];

export const BUTTONS = [
  { id: 'hint', x: 884, y: 716, w: 116, h: 46, label: 'Petunjuk (H)' },
  { id: 'pause', x: 1012, y: 716, w: 104, h: 46, label: 'Jeda (P)' },
  { id: 'restart', x: 1128, y: 716, w: 128, h: 46, label: 'Ulang (R)' },
];

export const OVERLAY_BUTTON = { x: 520, y: 548, w: 240, h: 56 };

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function pill(ctx, x, y, w, h, fill) {
  roundRect(ctx, x, y, w, h, h / 2, fill);
  strokeRoundRect(ctx, x, y, w, h, h / 2, 'rgba(255,233,168,0.35)', 1.6);
}

function drawHeader(ctx, state) {
  // Lantern dots flanking the title.
  for (const x of [52, 1228]) {
    line(ctx, x, 0, x, 22, 'rgba(255,233,168,0.6)', 2);
    ellipse(ctx, x, 38, 15, 13, x < 640 ? '#e84a5f' : '#1fa8a0');
    ellipse(ctx, x - 4, 34, 4, 6, 'rgba(255,255,255,0.45)');
  }
  text(ctx, 'PASAR MALAM KEMBAR', 640, 34,
    'bold 40px "Trebuchet MS", "Segoe UI", sans-serif', '#ffe9a8');
  text(ctx, 'The Twin Night Market — temukan 7 perbedaan di setiap gambar kembar',
    640, 64, '16px "Trebuchet MS", sans-serif', '#cdbcf5');
  sparkle(ctx, 318, 32, 8, '#ffd166');
  sparkle(ctx, 962, 32, 8, '#ffd166');
}

function drawHud(ctx, state) {
  const level = LEVELS[state.levelIndex];
  const remaining = level.differences.length - state.found.size;
  const y = 78;
  const h = 42;
  // Level pill.
  pill(ctx, 24, y, 330, h, 'rgba(43,32,92,0.92)');
  text(ctx, `Level ${state.levelIndex + 1}/3 — ${level.name}`, 189, y + h / 2 + 1,
    'bold 19px "Trebuchet MS", sans-serif', '#ffffff');
  // The remaining counter: the heart of the HUD, big and amber.
  pill(ctx, 368, y, 300, h, remaining === 0 ? '#1d7a4f' : '#8a5a10');
  text(ctx, remaining === 0 ? 'Semua ketemu!' : `Sisa ${remaining} dari ${level.differences.length}`,
    518, y + h / 2 + 1, 'bold 24px "Trebuchet MS", sans-serif', '#fff6d8');
  // Found dots beside the counter.
  for (let i = 0; i < level.differences.length; i++) {
    const x = 684 + i * 24;
    if (i < state.found.size) {
      circle(ctx, x, y + h / 2, 9, '#3ddc84');
      polylineCheck(ctx, x, y + h / 2);
    } else {
      ring(ctx, x, y + h / 2, 9, 'rgba(255,246,216,0.55)', 2.4);
    }
  }
  // Timer pill, red under thirty seconds.
  const urgent = state.timeLeft <= 30 && state.phase === 'playing';
  pill(ctx, 872, y, 128, h, urgent ? '#a12638' : 'rgba(43,32,92,0.92)');
  text(ctx, `⏱ ${formatTime(state.timeLeft)}`, 936, y + h / 2 + 1,
    'bold 21px "Trebuchet MS", sans-serif', urgent ? '#ffe3e3' : '#ffffff');
  // Score pill.
  pill(ctx, 1012, y, 244, h, 'rgba(43,32,92,0.92)');
  text(ctx, `Skor ${state.score}`, 1134, y + h / 2 + 1,
    'bold 21px "Trebuchet MS", sans-serif', '#ffd166');
}

function polylineCheck(ctx, x, y) {
  ctx.beginPath();
  ctx.moveTo(x - 4.4, y + 0.4);
  ctx.lineTo(x - 1.2, y + 3.8);
  ctx.lineTo(x + 4.8, y - 3.8);
  ctx.strokeStyle = '#0d3d24';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function drawMarker(ctx, diff, scale) {
  const r = Math.max(25, diff.r * 0.8) * scale;
  ring(ctx, diff.x, diff.y, r, 'rgba(13,61,36,0.85)', 7);
  ring(ctx, diff.x, diff.y, r, '#3ddc84', 4.4);
  ring(ctx, diff.x, diff.y, r + 4.5, 'rgba(255,255,255,0.85)', 2);
  // Check badge at the ring's upper right.
  const bx = diff.x + r * 0.72;
  const by = diff.y - r * 0.72;
  circle(ctx, bx, by, 12.5, '#3ddc84');
  ring(ctx, bx, by, 12.5, '#ffffff', 2.6);
  polylineCheck(ctx, bx, by);
}

function drawPanel(ctx, state, panel, now) {
  const level = LEVELS[state.levelIndex];
  const shakeX = state.shakeUntil > now
    ? Math.sin(now * 0.09) * 5 * ((state.shakeUntil - now) / 320)
    : 0;
  const x = PANEL_X[panel] + shakeX;
  const y = PANEL_Y;
  // Frame and drop shadow.
  roundRect(ctx, x - 5, y - 5, PANEL_W + 10, PANEL_H + 10, 20, 'rgba(0,0,0,0.45)');
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, PANEL_W, PANEL_H, 16);
  ctx.clip();
  ctx.translate(x, y);
  PAINTERS[state.levelIndex](ctx, panel === 1);
  // Hint pulse on the right panel.
  if (panel === 1 && state.hintDiff !== null && state.hintUntil > now) {
    const diff = level.differences[state.hintDiff];
    const pulse = 1 + Math.sin(now * 0.012) * 0.14;
    const r = Math.max(30, diff.r * 0.92) * pulse;
    ctx.setLineDash([10, 8]);
    ring(ctx, diff.x, diff.y, r, '#ffd166', 4.6);
    ctx.setLineDash([]);
    ring(ctx, diff.x, diff.y, r + 9, 'rgba(255,209,102,0.4)', 3);
    const labelY = Math.max(24, diff.y - r - 22);
    roundRect(ctx, diff.x - 52, labelY - 14, 104, 28, 14, '#8a5a10');
    text(ctx, '💡 Petunjuk!', diff.x, labelY + 1,
      'bold 15px "Trebuchet MS", sans-serif', '#fff6d8');
  }
  // Found markers on both panels.
  for (const index of state.found) {
    const diff = level.differences[index];
    const foundAt = state.foundAt.get(index) ?? 0;
    const age = now - foundAt;
    const scale = age < 380 ? 1.45 - 0.45 * (age / 380) : 1;
    drawMarker(ctx, diff, scale);
  }
  // Wrong-click crosses.
  for (const mark of state.wrongMarks) {
    if (mark.panel !== panel) continue;
    const age = now - mark.born;
    if (age > 650) continue;
    ctx.globalAlpha = 1 - age / 650;
    line(ctx, mark.x - 13, mark.y - 13, mark.x + 13, mark.y + 13, '#ff4d5e', 6);
    line(ctx, mark.x + 13, mark.y - 13, mark.x - 13, mark.y + 13, '#ff4d5e', 6);
    ctx.globalAlpha = 1;
  }
  // Particles from finds.
  for (const p of state.particles) {
    if (p.panel !== panel) continue;
    const age = (now - p.born) / 700;
    if (age > 1) continue;
    ctx.globalAlpha = 1 - age;
    star(ctx, p.x + p.vx * age * 60, p.y + p.vy * age * 60 + age * age * 42,
      6.5 * (1 - age * 0.5), p.color);
    ctx.globalAlpha = 1;
  }
  // Keyboard crosshair.
  if (state.cursorVisible && state.cursor.panel === panel && state.phase === 'playing') {
    const { x: cx, y: cy } = state.cursor;
    ring(ctx, cx, cy, 21, 'rgba(20,16,48,0.8)', 6);
    ring(ctx, cx, cy, 21, '#ffffff', 3.2);
    for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
      line(ctx, cx + dx * 25, cy + dy * 25, cx + dx * 34, cy + dy * 34, '#ffffff', 3.4);
    }
    circle(ctx, cx, cy, 3, '#ffd166');
  }
  ctx.restore();
  strokeRoundRect(ctx, x, y, PANEL_W, PANEL_H, 16,
    panel === 0 ? 'rgba(255,184,77,0.85)' : 'rgba(127,231,220,0.85)', 3);
  // Panel caption chip.
  const label = panel === 0 ? 'Gambar A' : 'Gambar B';
  roundRect(ctx, x + 14, y + 12, 104, 30, 15, 'rgba(20,16,48,0.78)');
  text(ctx, label, x + 66, y + 28, 'bold 16px "Trebuchet MS", sans-serif',
    panel === 0 ? '#ffb84d' : '#7fe7dc');
}

function drawCenterBadge(ctx, state) {
  const remaining = LEVELS[state.levelIndex].differences.length - state.found.size;
  circle(ctx, 640, 412, 27, '#2b205c');
  ring(ctx, 640, 412, 27, '#ffd166', 3);
  text(ctx, remaining === 0 ? '✓' : String(remaining), 640, 414,
    'bold 27px "Trebuchet MS", sans-serif', '#ffe9a8');
  text(ctx, 'sisa', 640, 452, 'bold 13px "Trebuchet MS", sans-serif', '#cdbcf5');
}

function drawFooter(ctx, state, now) {
  // Message line, left.
  const message = state.messageUntil > now ? state.message : LEVELS[state.levelIndex].subtitle;
  text(ctx, message, 24, 726, 'bold 18px "Trebuchet MS", sans-serif', '#ffe9a8', 'left');
  text(ctx,
    'Klik gambar A atau B untuk menandai • Panah/WASD + Enter • H petunjuk • P jeda • R ulang • M suara',
    24, 756, '15px "Trebuchet MS", sans-serif', '#a99ad8', 'left');
  // Hints and mistakes, under the message.
  for (let i = 0; i < 3; i++) {
    const x = 40 + i * 34;
    const lit = i < state.hintsLeft;
    circle(ctx, x, 782, 9, lit ? '#ffd166' : 'rgba(255,255,255,0.18)');
    if (lit) sparkle(ctx, x, 782, 5, '#fff6d8');
  }
  text(ctx, `petunjuk tersisa   •   klik salah: ${state.mistakes} (−5 detik)`,
    140, 783, '14px "Trebuchet MS", sans-serif', '#a99ad8', 'left');
  // Buttons.
  for (const button of BUTTONS) {
    const disabled = button.id === 'hint' && (state.hintsLeft <= 0 || state.phase !== 'playing');
    roundRect(ctx, button.x, button.y, button.w, button.h, 14,
      disabled ? 'rgba(70,60,110,0.7)' : button.id === 'hint' ? '#8a5a10' : '#2b205c');
    strokeRoundRect(ctx, button.x, button.y, button.w, button.h, 14,
      'rgba(255,233,168,0.45)', 1.8);
    text(ctx, button.label, button.x + button.w / 2, button.y + button.h / 2 + 1,
      'bold 16px "Trebuchet MS", sans-serif', disabled ? '#8d82b8' : '#fff6d8');
  }
}

function drawStars(ctx, earned, cx, y) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * 62;
    star(ctx, x, y, i === 1 ? 30 : 24, i < earned ? '#ffd166' : 'rgba(255,255,255,0.22)');
    if (i < earned) sparkle(ctx, x - 8, y - 9, 6, '#fff6d8');
  }
}

function overlayCard(ctx, title, titleColor) {
  ctx.fillStyle = 'rgba(14,10,38,0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  roundRect(ctx, 370, 196, 540, 428, 26, '#241a52');
  strokeRoundRect(ctx, 370, 196, 540, 428, 26, '#ffd166', 3);
  text(ctx, title, 640, 248, 'bold 38px "Trebuchet MS", sans-serif', titleColor);
}

function overlayButton(ctx, label) {
  const b = OVERLAY_BUTTON;
  roundRect(ctx, b.x, b.y, b.w, b.h, 16, '#1d7a4f');
  strokeRoundRect(ctx, b.x, b.y, b.w, b.h, 16, '#3ddc84', 2.4);
  text(ctx, label, b.x + b.w / 2, b.y + b.h / 2 + 1,
    'bold 21px "Trebuchet MS", sans-serif', '#eafff2');
}

function statRow(ctx, label, value, y) {
  text(ctx, label, 470, y, '18px "Trebuchet MS", sans-serif', '#cdbcf5', 'left');
  text(ctx, value, 810, y, 'bold 19px "Trebuchet MS", sans-serif', '#ffffff', 'right');
}

function drawOverlay(ctx, state) {
  if (state.phase === 'paused') {
    overlayCard(ctx, '⏸  Jeda', '#ffe9a8');
    text(ctx, 'Istirahat sebentar — lentera tetap menyala.', 640, 330,
      '19px "Trebuchet MS", sans-serif', '#cdbcf5');
    text(ctx, 'Tekan P atau klik tombol di bawah untuk lanjut.', 640, 368,
      '17px "Trebuchet MS", sans-serif', '#a99ad8');
    overlayButton(ctx, 'Lanjut main (P)');
    return;
  }
  if (state.phase === 'timeup') {
    const remaining = LEVELS[state.levelIndex].differences.length - state.found.size;
    overlayCard(ctx, '⏰  Waktu habis!', '#ff9e9e');
    text(ctx, `Masih ada ${remaining} perbedaan yang bersembunyi.`, 640, 322,
      '20px "Trebuchet MS", sans-serif', '#ffffff');
    text(ctx, 'Pasar belum tutup — coba sekali lagi!', 640, 358,
      '18px "Trebuchet MS", sans-serif', '#cdbcf5');
    statRow(ctx, 'Skor sementara', String(state.score), 420);
    statRow(ctx, 'Ditemukan', `${state.found.size} dari 7`, 458);
    overlayButton(ctx, 'Coba lagi (R)');
    return;
  }
  if (state.phase === 'levelcomplete' || state.phase === 'gamecomplete') {
    const last = state.phase === 'gamecomplete';
    overlayCard(ctx, last ? '🏆  Semua gambar tuntas!' : '🎉  Level selesai!',
      '#ffe9a8');
    drawStars(ctx, state.lastStars, 640, 318);
    if (last) {
      text(ctx, 'Pasar malam, dapur kue, dan observatorium —', 640, 372,
        '18px "Trebuchet MS", sans-serif', '#cdbcf5');
      text(ctx, '21 perbedaan ditemukan. Mata elang!', 640, 398,
        '18px "Trebuchet MS", sans-serif', '#cdbcf5');
      statRow(ctx, 'Skor akhir', String(state.score), 448);
      statRow(ctx, 'Total klik salah', String(state.totalMistakes), 484);
      statRow(ctx, 'Petunjuk terpakai', String(state.totalHintsUsed), 520);
      overlayButton(ctx, 'Main lagi (Enter)');
    } else {
      text(ctx, `${LEVELS[state.levelIndex].name} beres — 7 dari 7 ditemukan!`, 640, 378,
        '19px "Trebuchet MS", sans-serif', '#ffffff');
      statRow(ctx, 'Bonus waktu', `+${state.lastTimeBonus}`, 428);
      statRow(ctx, 'Skor sekarang', String(state.score), 464);
      statRow(ctx, 'Klik salah level ini', String(state.mistakes), 500);
      overlayButton(ctx, 'Level berikut (N)');
    }
  }
}

export function drawGame(ctx, state, now) {
  verticalGradient(ctx, 0, 0, VIEW_W, VIEW_H, [
    [0, '#241a52'], [0.55, '#1b1442'], [1, '#140f33'],
  ]);
  // Decorative stars in the frame margins.
  const frameStars = [
    [90, 100], [1190, 96], [640, 706], [60, 706], [1220, 700], [452, 100], [830, 100],
  ];
  for (const [x, y] of frameStars) sparkle(ctx, x, y, 6, 'rgba(255,233,168,0.55)');
  drawHeader(ctx, state);
  drawHud(ctx, state);
  drawPanel(ctx, state, 0, now);
  drawPanel(ctx, state, 1, now);
  drawCenterBadge(ctx, state);
  drawFooter(ctx, state, now);
  if (state.phase !== 'playing') drawOverlay(ctx, state);
}
