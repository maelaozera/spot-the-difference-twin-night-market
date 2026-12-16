// scene-market.js — Level 1: Pasar Malam (the twin night market).
// drawMarket(ctx, altered) paints one 600x560 panel; when `altered` is
// true (the right-hand picture) the seven differences from levels.js
// appear: extra star, lantern colour, missing balloon, green apple,
// flipped awning stripe, changed menu board, missing cat bell.

import {
  awning, circle, ellipse, glowDot, lantern, line, mulberry32, polyline,
  rect, ring, roundRect, sittingCat, sparkle, star, text, triangle,
  verticalGradient,
} from './draw-helpers.js';

function nightSky(ctx, altered) {
  verticalGradient(ctx, 0, 0, 600, 560, [
    [0, '#1d1650'], [0.45, '#35256e'], [0.72, '#5b3679'], [1, '#7a4468'],
  ]);
  const rand = mulberry32(20261216);
  for (let i = 0; i < 90; i++) {
    const x = rand() * 600;
    const y = rand() * 300;
    const r = 0.8 + rand() * 1.7;
    circle(ctx, x, y, r, rand() > 0.3 ? 'rgba(255,246,214,0.85)' : 'rgba(168,216,255,0.8)');
  }
  sparkle(ctx, 196, 58, 7, '#ffe9a8');
  sparkle(ctx, 372, 40, 6, '#ffe9a8');
  // Crescent moon, top right.
  circle(ctx, 518, 74, 31, '#ffe6a3');
  circle(ctx, 503, 64, 27, '#241a58');
  circle(ctx, 528, 88, 4, 'rgba(214,178,96,0.7)');
  circle(ctx, 536, 70, 3, 'rgba(214,178,96,0.7)');
  if (altered) sparkle(ctx, 462, 50, 13, '#fff3b0');
}

function ferrisWheel(ctx) {
  const cx = 92;
  const cy = 126;
  const r = 70;
  ctx.strokeStyle = 'rgba(24,17,54,0.9)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  const cabinColors = ['#ff7a6b', '#ffd166', '#6be3c3', '#ff9ecb', '#8ecbff', '#ffb84d'];
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + 0.26;
    const x = cx + Math.cos(ang) * r;
    const y = cy + Math.sin(ang) * r;
    line(ctx, cx, cy, x, y, 'rgba(24,17,54,0.85)', 2.4);
    if (i % 2 === 0) {
      roundRect(ctx, x - 9, y - 2, 18, 15, 5, cabinColors[(i / 2) % cabinColors.length]);
      glowDot(ctx, x, y + 5, 2.4, '#fff6d8', 'rgba(255,230,160,0.55)');
    } else {
      glowDot(ctx, x, y, 2.6, '#ffe9a8', 'rgba(255,220,140,0.5)');
    }
  }
  circle(ctx, cx, cy, 8, '#ffd166');
  line(ctx, cx, cy, cx - 44, 268, 'rgba(24,17,54,0.95)', 7);
  line(ctx, cx, cy, cx + 44, 268, 'rgba(24,17,54,0.95)', 7);
}

function rooftops(ctx) {
  ctx.fillStyle = '#241a4a';
  const roofs = [[0, 322, 130], [118, 300, 120], [228, 330, 140], [356, 306, 118], [462, 326, 138]];
  for (const [x, y, w] of roofs) {
    rect(ctx, x, y, w, 150, '#241a4a');
    triangle(ctx, x - 6, y, x + w / 2, y - 34, x + w + 6, y, '#1b1340');
  }
  const rand = mulberry32(777);
  for (let i = 0; i < 34; i++) {
    const x = 12 + rand() * 576;
    const y = 322 + rand() * 92;
    rect(ctx, x, y, 9, 12, rand() > 0.35 ? 'rgba(255,205,110,0.9)' : 'rgba(140,170,230,0.55)');
  }
}

function stringLights(ctx) {
  const spans = [[-6, 84, 300, 140, 606, 80], [-6, 150, 300, 196, 606, 146]];
  const bulbColors = ['#ffd166', '#ff8fab', '#6be3c3', '#8ecbff', '#ffb84d'];
  spans.forEach(([x1, y1, mx, my, x2, y2], spanIndex) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my + 44, x2, y2);
    ctx.strokeStyle = 'rgba(16,11,40,0.9)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    for (let i = 1; i < 16; i++) {
      const t = i / 16;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (my + 44) + t * t * y2;
      line(ctx, x, y, x, y + 7, 'rgba(16,11,40,0.9)', 1.8);
      glowDot(ctx, x, y + 12, 4.2, bulbColors[(i + spanIndex * 2) % bulbColors.length], 'rgba(255,220,150,0.45)');
    }
  });
}

function bigLanterns(ctx, altered) {
  line(ctx, 150, 118, 150, 168, 'rgba(16,11,40,0.9)', 2.4);
  line(ctx, 300, 128, 300, 182, 'rgba(16,11,40,0.9)', 2.4);
  line(ctx, 452, 118, 452, 168, 'rgba(16,11,40,0.9)', 2.4);
  lantern(ctx, 150, 196, 26, '#e84a5f', '#8f2438');
  lantern(ctx, 300, 214, 30, altered ? '#c44bd8' : '#f5a623', altered ? '#6e2478' : '#9a6210');
  lantern(ctx, 452, 196, 26, '#1fa8a0', '#0d5c57');
}

function balloons(ctx, altered) {
  const handX = 284;
  const handY = 262;
  const bunch = [
    { x: 284, y: 122, c: '#ff7a6b', show: true },
    { x: 320, y: 148, c: '#ffd166', show: true },
    { x: 248, y: 148, c: '#9b6bff', show: !altered },
  ];
  for (const b of bunch) {
    if (!b.show) continue;
    ctx.beginPath();
    ctx.moveTo(handX, handY);
    ctx.quadraticCurveTo(b.x + 14, (b.y + handY) / 2, b.x, b.y + 30);
    ctx.strokeStyle = 'rgba(240,235,255,0.75)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  for (const b of bunch) {
    if (!b.show) continue;
    ellipse(ctx, b.x, b.y, 24, 29, b.c);
    ellipse(ctx, b.x - 8, b.y - 11, 7, 11, 'rgba(255,255,255,0.45)', -0.4);
    triangle(ctx, b.x - 4, b.y + 28, b.x + 4, b.y + 28, b.x, b.y + 35, b.c);
  }
  circle(ctx, handX, handY, 5, '#e8b34b');
}

function fruitStall(ctx, altered) {
  // Posts, back wall, counter.
  rect(ctx, 30, 292, 188, 128, '#4a2c50');
  rect(ctx, 24, 398, 200, 16, '#8a5a33');
  rect(ctx, 24, 414, 200, 66, '#6e4525');
  for (let i = 0; i < 5; i++) line(ctx, 24 + i * 50, 414, 24 + i * 50, 480, 'rgba(0,0,0,0.22)', 3);
  rect(ctx, 34, 292, 9, 188, '#5d3a1e');
  rect(ctx, 205, 292, 9, 188, '#5d3a1e');
  awning(ctx, 18, 252, 212, 42, '#e84a5f', '#fff1d6', 8);
  // Shelf of jars behind the counter.
  rect(ctx, 44, 344, 160, 7, '#8a5a33');
  const jarColors = ['#ff9e4d', '#e84a5f', '#7ed957', '#ffd166', '#ff8fab', '#6be3c3'];
  jarColors.forEach((c, i) => {
    const x = 58 + i * 27;
    roundRect(ctx, x - 10, 316, 20, 28, 6, c);
    rect(ctx, x - 8, 310, 16, 7, '#5d3a1e');
    ellipse(ctx, x - 4, 326, 3.4, 7, 'rgba(255,255,255,0.4)');
  });
  // Orange pyramid on the counter; the top fruit changes on the right.
  const pile = [
    [58, 388], [80, 388], [102, 388], [124, 388],
    [69, 376], [91, 376], [113, 376],
  ];
  for (const [x, y] of pile) {
    circle(ctx, x, y, 12, '#f58a2a');
    circle(ctx, x - 4, y - 4, 3.4, 'rgba(255,255,255,0.45)');
  }
  circle(ctx, 90, 364, 12, altered ? '#7ed957' : '#f58a2a');
  circle(ctx, 86, 360, 3.4, 'rgba(255,255,255,0.5)');
  ellipse(ctx, 96, 352, 6, 3.4, '#3d9950', -0.5);
  // Watermelons and a crate of mangoes.
  ellipse(ctx, 168, 384, 26, 17, '#2e7d4f');
  ctx.strokeStyle = '#1d5535';
  ctx.lineWidth = 3;
  for (const dx of [-14, 0, 14]) {
    ctx.beginPath();
    ctx.ellipse(168, 384, Math.abs(dx) + 4, 16, 0, -1.2, 1.2);
    ctx.stroke();
  }
  ellipse(ctx, 168, 362, 20, 13, '#35945e');
  roundRect(ctx, 138, 452, 64, 34, 4, '#a06a38');
  for (let i = 0; i < 4; i++) circle(ctx, 152 + i * 15, 452, 9, '#ffc44d');
  roundRect(ctx, 44, 452, 64, 34, 4, '#a06a38');
  for (let i = 0; i < 4; i++) circle(ctx, 58 + i * 15, 452, 9, '#e84a5f');
  text(ctx, 'BUAH SEGAR', 124, 432, 'bold 15px "Trebuchet MS", sans-serif', '#ffe9a8');
}

function cakeStall(ctx, altered) {
  rect(ctx, 382, 292, 188, 128, '#274b5c');
  rect(ctx, 376, 398, 200, 16, '#8a5a33');
  rect(ctx, 376, 414, 200, 66, '#6e4525');
  for (let i = 0; i < 5; i++) line(ctx, 376 + i * 50, 414, 376 + i * 50, 480, 'rgba(0,0,0,0.22)', 3);
  rect(ctx, 386, 292, 9, 188, '#5d3a1e');
  rect(ctx, 557, 292, 9, 188, '#5d3a1e');
  awning(ctx, 370, 252, 212, 42, '#1fa8a0', '#fff6e0', 8, altered ? 3 : -1);
  // Display shelves: cakes under glass domes and stacked tins.
  rect(ctx, 396, 348, 160, 7, '#8a5a33');
  const cakes = [
    { x: 424, body: '#ff8fab', top: '#fff1f6' },
    { x: 476, body: '#8a5a33', top: '#ffd9a0' },
    { x: 528, body: '#6be3c3', top: '#eafff8' },
  ];
  for (const cake of cakes) {
    ellipse(ctx, cake.x, 348, 24, 5, '#d9d9e6');
    roundRect(ctx, cake.x - 19, 326, 38, 21, 5, cake.body);
    ellipse(ctx, cake.x, 326, 19, 6, cake.top);
    circle(ctx, cake.x, 318, 5, '#e84a5f');
    ctx.beginPath();
    ctx.arc(cake.x, 348, 25, Math.PI, 0);
    ctx.strokeStyle = 'rgba(220,240,255,0.75)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  // Cupcakes on the counter.
  for (let i = 0; i < 5; i++) {
    const x = 404 + i * 36;
    triangle(ctx, x - 11, 398, x + 11, 398, x + 6, 380, '#c98a4b');
    triangle(ctx, x - 11, 398, x - 6, 380, x + 6, 380, '#b57a3e');
    circle(ctx, x, 376, 10, ['#ff8fab', '#fff1f6', '#8ecbff', '#ffd166', '#c39bff'][i]);
    circle(ctx, x, 366, 3.6, '#e84a5f');
  }
  // Hanging price tags.
  for (const x of [420, 476, 532]) {
    line(ctx, x, 296, x, 308, 'rgba(255,255,255,0.7)', 1.6);
    roundRect(ctx, x - 13, 308, 26, 15, 3, '#fff6e0');
    text(ctx, '5k', x, 316, 'bold 10px "Trebuchet MS", sans-serif', '#8a5a33');
  }
  text(ctx, 'KUE & ROTI', 476, 432, 'bold 15px "Trebuchet MS", sans-serif', '#b8fff2');
  roundRect(ctx, 492, 452, 64, 34, 4, '#a06a38');
  for (let i = 0; i < 4; i++) ellipse(ctx, 506 + i * 15, 452, 9, 7, '#e8b877');
}

function menuSign(ctx, altered) {
  rect(ctx, 294, 356, 12, 118, '#5d3a1e');
  circle(ctx, 300, 474, 16, '#4a2c50');
  roundRect(ctx, 240, 298, 120, 60, 10, '#3d2b1f');
  roundRect(ctx, 246, 304, 108, 48, 7, '#fff6e0');
  text(ctx, 'MENU', 300, 316, 'bold 12px "Trebuchet MS", sans-serif', '#b57a3e');
  text(ctx, altered ? 'SATE • KOPI' : 'SATE • TEH', 300, 338, 'bold 19px "Trebuchet MS", sans-serif', '#4a2c1a');
  lantern(ctx, 248, 288, 13, '#ffd166', '#b57a3e');
  lantern(ctx, 352, 288, 13, '#ff8fab', '#b04a6e');
}

function groundAndShoppers(ctx) {
  verticalGradient(ctx, 0, 470, 600, 90, [[0, '#3d2b5c'], [1, '#2a1e47']]);
  const rand = mulberry32(4242);
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 11; i++) {
      const x = 28 + i * 54 + (row % 2) * 26 + rand() * 8;
      const y = 486 + row * 20;
      ellipse(ctx, x, y, 24, 7.5, row % 2 ? 'rgba(255,220,180,0.10)' : 'rgba(160,190,255,0.10)');
    }
  }
  // Two shoppers as friendly silhouettes at the edges.
  const shopper = (x, y, coat, hat) => {
    ellipse(ctx, x, y + 44, 17, 26, coat);
    circle(ctx, x, y + 8, 12, '#f2c49b');
    ellipse(ctx, x, y - 2, 17, 5, hat);
    roundRect(ctx, x - 10, y - 16, 20, 14, 5, hat);
    roundRect(ctx, x + 14, y + 40, 16, 20, 3, '#ffd166');
    line(ctx, x + 12, y + 34, x + 20, y + 40, '#f2c49b', 5);
  };
  shopper(52, 462, '#c44b6e', '#ffd166');
  shopper(548, 462, '#2e7d9b', '#ff8fab');
  // Potted plants flanking the cat.
  for (const x of [238, 362]) {
    triangle(ctx, x - 15, 528, x + 15, 528, x + 10, 502, '#b5563c');
    triangle(ctx, x - 15, 528, x - 10, 502, x + 10, 502, '#c96a4a');
    for (const [dx, dy, r] of [[-12, 492, 11], [0, 482, 13], [12, 492, 11]]) {
      circle(ctx, x + dx, dy, r, '#2e8b62');
    }
    circle(ctx, x - 6, 488, 3.4, '#ff8fab');
    circle(ctx, x + 8, 480, 3.4, '#ffd166');
  }
}

export function drawMarket(ctx, altered) {
  nightSky(ctx, altered);
  ferrisWheel(ctx);
  rooftops(ctx);
  stringLights(ctx);
  balloons(ctx, altered);
  bigLanterns(ctx, altered);
  fruitStall(ctx, altered);
  cakeStall(ctx, altered);
  menuSign(ctx, altered);
  groundAndShoppers(ctx);
  sittingCat(ctx, 300, 512, 1.05, '#f2e3d5', '#fff8ef', !altered);
  star(ctx, 300, 548, 5, 'rgba(255,233,168,0.8)');
  polyline(ctx, [[24, 556], [576, 556]], 'rgba(255,201,92,0.35)', 2);
}
